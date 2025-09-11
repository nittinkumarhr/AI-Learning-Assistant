export interface AppVersion {
  version: string;
  buildNumber: number;
  releaseDate: Date;
  features: string[];
  fixes: string[];
  size: number;
}

export interface UpdateStatus {
  hasUpdate: boolean;
  currentVersion: string;
  latestVersion: string;
  updateSize: number;
  mandatory: boolean;
  downloadProgress?: number;
}

export class AutoUpdateManager {
  private static instance: AutoUpdateManager;
  private currentVersion: string = '1.0.0';
  private checkInterval: NodeJS.Timeout | null = null;
  private updateCallback?: (status: UpdateStatus) => void;
  private isOnline = navigator.onLine;

  static getInstance(): AutoUpdateManager {
    if (!AutoUpdateManager.instance) {
      AutoUpdateManager.instance = new AutoUpdateManager();
    }
    return AutoUpdateManager.instance;
  }

  constructor() {
    this.setupNetworkListeners();
    this.loadCurrentVersion();
  }

  // Initialize auto-update system
  initialize(updateCallback: (status: UpdateStatus) => void): void {
    this.updateCallback = updateCallback;
    this.startPeriodicCheck();
    
    // Check immediately if online
    if (this.isOnline) {
      this.checkForUpdates();
    }
  }

  // Setup network listeners to detect connectivity
  private setupNetworkListeners(): void {
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.checkForUpdates();
    });

    window.addEventListener('offline', () => {
      this.isOnline = false;
      this.stopPeriodicCheck();
    });
  }

  // Load current app version from storage
  private loadCurrentVersion(): void {
    const stored = localStorage.getItem('app-version');
    if (stored) {
      this.currentVersion = stored;
    }
  }

  // Start periodic update checks (every 30 minutes when online)
  private startPeriodicCheck(): void {
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
    }
    
    this.checkInterval = setInterval(() => {
      if (this.isOnline) {
        this.checkForUpdates();
      }
    }, 30 * 60 * 1000); // 30 minutes
  }

  private stopPeriodicCheck(): void {
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
      this.checkInterval = null;
    }
  }

  // Silent background update check
  async checkForUpdates(): Promise<UpdateStatus> {
    if (!this.isOnline) {
      return {
        hasUpdate: false,
        currentVersion: this.currentVersion,
        latestVersion: this.currentVersion,
        updateSize: 0,
        mandatory: false
      };
    }

    try {
      const response = await fetch('/api/check-updates', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          currentVersion: this.currentVersion,
          platform: this.getPlatformInfo(),
          language: localStorage.getItem('app-language') || 'en'
        })
      });

      if (!response.ok) {
        throw new Error('Update check failed');
      }

      const updateInfo = await response.json();
      const status: UpdateStatus = {
        hasUpdate: updateInfo.hasUpdate,
        currentVersion: this.currentVersion,
        latestVersion: updateInfo.latestVersion,
        updateSize: updateInfo.updateSize,
        mandatory: updateInfo.mandatory
      };

      // Cache the update info
      localStorage.setItem('update-info', JSON.stringify(updateInfo));

      // Notify callback if update is available
      if (status.hasUpdate && this.updateCallback) {
        this.updateCallback(status);
      }

      return status;
    } catch (error) {
      console.error('Update check failed:', error);
      return {
        hasUpdate: false,
        currentVersion: this.currentVersion,
        latestVersion: this.currentVersion,
        updateSize: 0,
        mandatory: false
      };
    }
  }

  // Download and apply update
  async downloadUpdate(
    onProgress?: (progress: number) => void
  ): Promise<boolean> {
    try {
      const updateInfo = JSON.parse(localStorage.getItem('update-info') || '{}');
      
      if (!updateInfo.hasUpdate) {
        return false;
      }

      // Download update in chunks for better reliability
      const response = await fetch(`/api/download-update/${updateInfo.latestVersion}`);
      
      if (!response.ok) {
        throw new Error('Update download failed');
      }

      const reader = response.body?.getReader();
      const contentLength = parseInt(response.headers.get('content-length') || '0');
      
      let receivedLength = 0;
      const chunks = [];

      while (reader) {
        const { done, value } = await reader.read();
        
        if (done) break;
        
        chunks.push(value);
        receivedLength += value.length;
        
        const progress = (receivedLength / contentLength) * 100;
        onProgress?.(progress);
      }

      // Combine chunks
      const updateData = new Uint8Array(receivedLength);
      let position = 0;
      for (const chunk of chunks) {
        updateData.set(chunk, position);
        position += chunk.length;
      }

      // Verify update integrity
      const isValid = await this.verifyUpdate(updateData, updateInfo.checksum);
      
      if (!isValid) {
        throw new Error('Update integrity check failed');
      }

      // Apply update
      await this.applyUpdate(updateData, updateInfo.latestVersion);
      
      return true;
    } catch (error) {
      console.error('Update download failed:', error);
      return false;
    }
  }

  // Verify update integrity using checksum
  private async verifyUpdate(data: Uint8Array, expectedChecksum: string): Promise<boolean> {
    try {
      const hashBuffer = await crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const actualChecksum = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      
      return actualChecksum === expectedChecksum;
    } catch (error) {
      return false;
    }
  }

  // Apply the downloaded update
  private async applyUpdate(updateData: Uint8Array, newVersion: string): Promise<void> {
    try {
      // Store update data temporarily
      const updateBlob = new Blob([updateData]);
      const updateText = await updateBlob.text();
      const updateContent = JSON.parse(updateText);

      // Apply content updates
      for (const [key, value] of Object.entries(updateContent.files || {})) {
        localStorage.setItem(`app-file-${key}`, JSON.stringify(value));
      }

      // Update translations if included
      if (updateContent.translations) {
        localStorage.setItem('app-translations', JSON.stringify(updateContent.translations));
      }

      // Update configuration
      if (updateContent.config) {
        localStorage.setItem('app-config', JSON.stringify(updateContent.config));
      }

      // Update version
      this.currentVersion = newVersion;
      localStorage.setItem('app-version', newVersion);
      localStorage.setItem('app-updated-at', new Date().toISOString());

      // Clear old update info
      localStorage.removeItem('update-info');

      // Schedule restart notification
      setTimeout(() => {
        if (this.updateCallback) {
          this.updateCallback({
            hasUpdate: false,
            currentVersion: newVersion,
            latestVersion: newVersion,
            updateSize: 0,
            mandatory: false
          });
        }
      }, 1000);

    } catch (error) {
      throw new Error(`Failed to apply update: ${error}`);
    }
  }

  // Get platform information for targeted updates
  private getPlatformInfo(): any {
    return {
      userAgent: navigator.userAgent,
      language: navigator.language,
      platform: navigator.platform,
      screen: {
        width: screen.width,
        height: screen.height
      },
      connection: (navigator as any).connection?.effectiveType || 'unknown'
    };
  }

  // Force immediate update check
  async forceUpdateCheck(): Promise<UpdateStatus> {
    return this.checkForUpdates();
  }

  // Get current version
  getCurrentVersion(): string {
    return this.currentVersion;
  }

  // Check if app was recently updated
  isRecentlyUpdated(): boolean {
    const updatedAt = localStorage.getItem('app-updated-at');
    if (!updatedAt) return false;

    const updateTime = new Date(updatedAt);
    const now = new Date();
    const hoursSinceUpdate = (now.getTime() - updateTime.getTime()) / (1000 * 60 * 60);

    return hoursSinceUpdate < 24; // Within last 24 hours
  }

  // Get update history
  getUpdateHistory(): AppVersion[] {
    const history = localStorage.getItem('update-history');
    return history ? JSON.parse(history) : [];
  }

  // Clear update data (for debugging/reset)
  clearUpdateData(): void {
    localStorage.removeItem('update-info');
    localStorage.removeItem('app-updated-at');
    localStorage.removeItem('update-history');
  }

  // Cleanup on destruction
  destroy(): void {
    this.stopPeriodicCheck();
    window.removeEventListener('online', this.checkForUpdates);
    window.removeEventListener('offline', this.stopPeriodicCheck);
  }
}

export default AutoUpdateManager;