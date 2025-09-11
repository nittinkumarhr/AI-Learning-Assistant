export interface ContentChunk {
  id: string;
  data: Blob;
  checksum: string;
  size: number;
  index: number;
  total: number;
}

export interface VideoQuality {
  resolution: '144p' | '240p' | '360p';
  bitrate: number;
  size: number;
}

export interface LearningPacket {
  id: string;
  week: number;
  grade: string;
  subjects: string[];
  content: {
    lessons: any[];
    quizzes: any[];
    videos: any[];
  };
  size: number;
  downloadedAt?: Date;
  version: string;
}

export class ContentDeliveryManager {
  private static instance: ContentDeliveryManager;
  private downloadProgress = new Map<string, number>();
  private chunkStorage = new Map<string, ContentChunk[]>();
  private networkSpeed = 'good'; // 'poor', 'fair', 'good'

  static getInstance(): ContentDeliveryManager {
    if (!ContentDeliveryManager.instance) {
      ContentDeliveryManager.instance = new ContentDeliveryManager();
    }
    return ContentDeliveryManager.instance;
  }

  // Adaptive streaming based on network speed
  getOptimalVideoQuality(): VideoQuality {
    switch (this.networkSpeed) {
      case 'poor':
        return { resolution: '144p', bitrate: 100, size: 5 }; // MB
      case 'fair':
        return { resolution: '240p', bitrate: 300, size: 12 };
      case 'good':
      default:
        return { resolution: '360p', bitrate: 500, size: 20 };
    }
  }

  // Monitor network speed
  async detectNetworkSpeed(): Promise<void> {
    try {
      const startTime = Date.now();
      const response = await fetch('/api/speed-test', { 
        method: 'GET',
        cache: 'no-cache'
      });
      const endTime = Date.now();
      const duration = endTime - startTime;
      
      if (duration > 3000) {
        this.networkSpeed = 'poor';
      } else if (duration > 1000) {
        this.networkSpeed = 'fair';
      } else {
        this.networkSpeed = 'good';
      }
    } catch (error) {
      this.networkSpeed = 'poor'; // Assume poor network if test fails
    }
  }

  // Chunk-based downloading with resume capability
  async downloadWithChunks(
    url: string, 
    onProgress?: (progress: number) => void
  ): Promise<Blob> {
    const response = await fetch(url, { method: 'HEAD' });
    const totalSize = parseInt(response.headers.get('content-length') || '0');
    const chunkSize = 1024 * 1024; // 1MB chunks
    const totalChunks = Math.ceil(totalSize / chunkSize);
    
    const chunks: ContentChunk[] = [];
    
    for (let i = 0; i < totalChunks; i++) {
      const start = i * chunkSize;
      const end = Math.min(start + chunkSize - 1, totalSize - 1);
      
      try {
        const chunkResponse = await fetch(url, {
          headers: {
            'Range': `bytes=${start}-${end}`
          }
        });
        
        const chunkData = await chunkResponse.blob();
        const chunk: ContentChunk = {
          id: `${url}-${i}`,
          data: chunkData,
          checksum: await this.calculateChecksum(chunkData),
          size: chunkData.size,
          index: i,
          total: totalChunks
        };
        
        chunks.push(chunk);
        this.storeChunk(url, chunk);
        
        const progress = ((i + 1) / totalChunks) * 100;
        onProgress?.(progress);
        
      } catch (error) {
        // Resume from stored chunks if download fails
        const storedChunk = this.getStoredChunk(url, i);
        if (storedChunk) {
          chunks.push(storedChunk);
        } else {
          throw new Error(`Failed to download chunk ${i}`);
        }
      }
    }
    
    return this.combineChunks(chunks);
  }

  // Delta updates - only download changed content
  async checkForUpdates(currentVersion: string): Promise<boolean> {
    try {
      const response = await fetch('/api/version-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentVersion })
      });
      
      const { latestVersion, hasUpdates } = await response.json();
      return hasUpdates;
    } catch (error) {
      return false;
    }
  }

  async downloadDeltaUpdate(currentVersion: string): Promise<any> {
    const response = await fetch(`/api/delta-update/${currentVersion}`);
    return response.json();
  }

  // Weekly learning packet download
  async downloadWeeklyPacket(
    grade: string, 
    week: number,
    onProgress?: (progress: number) => void
  ): Promise<LearningPacket> {
    const packetUrl = `/api/weekly-packet/${grade}/${week}`;
    const content = await this.downloadWithChunks(packetUrl, onProgress);
    
    const packet: LearningPacket = {
      id: `packet-${grade}-${week}`,
      week,
      grade,
      subjects: [], // Will be populated from downloaded content
      content: JSON.parse(await content.text()),
      size: content.size,
      downloadedAt: new Date(),
      version: '1.0'
    };
    
    this.storePacket(packet);
    return packet;
  }

  // Text-first responses for weak networks
  shouldUseTextMode(): boolean {
    return this.networkSpeed === 'poor';
  }

  // Private helper methods
  private async calculateChecksum(data: Blob): Promise<string> {
    const buffer = await data.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }

  private storeChunk(url: string, chunk: ContentChunk): void {
    if (!this.chunkStorage.has(url)) {
      this.chunkStorage.set(url, []);
    }
    this.chunkStorage.get(url)!.push(chunk);
    
    // Store in localStorage for persistence
    localStorage.setItem(`chunk-${chunk.id}`, JSON.stringify({
      data: chunk.data,
      checksum: chunk.checksum,
      size: chunk.size,
      index: chunk.index,
      total: chunk.total
    }));
  }

  private getStoredChunk(url: string, index: number): ContentChunk | null {
    const stored = localStorage.getItem(`chunk-${url}-${index}`);
    if (stored) {
      return JSON.parse(stored);
    }
    return null;
  }

  private combineChunks(chunks: ContentChunk[]): Blob {
    const sortedChunks = chunks.sort((a, b) => a.index - b.index);
    const dataArray = sortedChunks.map(chunk => chunk.data);
    return new Blob(dataArray);
  }

  private storePacket(packet: LearningPacket): void {
    const packetKey = `packet-${packet.id}`;
    localStorage.setItem(packetKey, JSON.stringify(packet));
  }

  getStoredPacket(id: string): LearningPacket | null {
    const stored = localStorage.getItem(`packet-${id}`);
    return stored ? JSON.parse(stored) : null;
  }

  // Get all stored packets
  getAllStoredPackets(): LearningPacket[] {
    const packets: LearningPacket[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('packet-')) {
        const packet = localStorage.getItem(key);
        if (packet) {
          packets.push(JSON.parse(packet));
        }
      }
    }
    return packets;
  }

  // Clean up old content
  cleanupOldContent(daysToKeep: number = 7): void {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);
    
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);
      if (key?.startsWith('packet-') || key?.startsWith('chunk-')) {
        const item = localStorage.getItem(key);
        if (item) {
          try {
            const parsedItem = JSON.parse(item);
            const itemDate = new Date(parsedItem.downloadedAt || parsedItem.timestamp);
            if (itemDate < cutoffDate) {
              localStorage.removeItem(key);
            }
          } catch (error) {
            // Remove corrupted items
            localStorage.removeItem(key);
          }
        }
      }
    }
  }
}

export default ContentDeliveryManager;