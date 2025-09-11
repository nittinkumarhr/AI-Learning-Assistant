import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Globe } from "lucide-react";

interface LanguageSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'mr', name: 'मराठी', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
];

export function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
  const currentLanguage = languages.find(lang => lang.code === value) || languages[0];
  
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-48 bg-white/80 backdrop-blur-sm border-gray-200/50 hover:bg-white/90 transition-all duration-200 rounded-xl shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full">
            <Globe className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="flex items-center gap-2">
            <span className="text-lg">{currentLanguage.flag}</span>
            <span className="font-medium text-gray-700">{currentLanguage.name}</span>
          </span>
        </div>
      </SelectTrigger>
      <SelectContent className="bg-white/95 backdrop-blur-sm border-gray-200/50 shadow-xl rounded-xl">
        {languages.map((lang) => (
          <SelectItem 
            key={lang.code} 
            value={lang.code}
            className="hover:bg-blue-50/80 focus:bg-blue-50/80 rounded-lg m-1 transition-colors duration-200"
          >
            <span className="flex items-center gap-3">
              <span className="text-lg">{lang.flag}</span>
              <span className="font-medium">{lang.name}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}