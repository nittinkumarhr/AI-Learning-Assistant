import { useState } from "react";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Badge } from "./ui/badge";
import { LanguageSelector } from "./LanguageSelector";
import { useTranslation, Language } from "../utils/translations";
import { AuthUser } from "./AuthSystem";
import { 
  Brain, 
  User, 
  Settings, 
  LogOut, 
  Bell, 
  HelpCircle,
  Moon,
  Sun,
  GraduationCap,
  Users
} from "lucide-react";

interface NavbarProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
  user: AuthUser;
  onLogout: () => void;
  onSwitchRole: () => void;
}

export function Navbar({ language, onLanguageChange, user, onLogout, onSwitchRole }: NavbarProps) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notifications] = useState(3); // Mock notification count
  const t = useTranslation(language);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const getUserInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 py-3 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo and Title */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 rounded-lg">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-gray-900 dark:text-white">
              {t.appTitle}
            </h1>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {user.role === 'student' ? (
                  <>
                    <GraduationCap className="w-3 h-3 mr-1" />
                    {t.studentRole}
                  </>
                ) : (
                  <>
                    <Users className="w-3 h-3 mr-1" />
                    {t.teacherRole}
                  </>
                )}
              </Badge>
              {user.grade && (
                <Badge variant="secondary" className="text-xs">
                  {t.grade} {user.grade}
                </Badge>
              )}
              {user.subject && (
                <Badge variant="secondary" className="text-xs">
                  {user.subject}
                </Badge>
              )}
            </div>
          </div>
        </div>

        {/* Center - Welcome Message */}
        <div className="hidden md:block text-center">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            {t.welcomeBack}, {user.name}!
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {user.role === 'student' ? t.continueJourning : t.teacherDashboard}
          </p>
        </div>

        {/* Right Side - Controls */}
        <div className="flex items-center gap-3">
          {/* Language Selector */}
          <LanguageSelector value={language} onChange={onLanguageChange} />

          {/* Dark Mode Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleDarkMode}
            className="p-2"
            title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDarkMode ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="sm" className="p-2 relative">
            <Bell className="w-4 h-4" />
            {notifications > 0 && (
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
              >
                {notifications}
              </Badge>
            )}
          </Button>

          {/* Help */}
          <Button variant="ghost" size="sm" className="p-2">
            <HelpCircle className="w-4 h-4" />
          </Button>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="p-1">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} />
                  <AvatarFallback className="bg-blue-600 text-white text-sm">
                    {getUserInitials(user.name)}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="px-2 py-1.5">
                <p className="font-medium text-sm">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                {t.profile}
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                {t.settings || 'Settings'}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onSwitchRole}>
                {user.role === 'student' ? (
                  <>
                    <Users className="mr-2 h-4 w-4" />
                    {t.switchToTeacher || 'Switch to Teacher'}
                  </>
                ) : (
                  <>
                    <GraduationCap className="mr-2 h-4 w-4" />
                    {t.switchToStudent || 'Switch to Student'}
                  </>
                )}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onLogout} className="text-red-600">
                <LogOut className="mr-2 h-4 w-4" />
                {t.logout || 'Logout'}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Mobile Welcome Message */}
      <div className="md:hidden mt-2 text-center">
        <p className="text-sm text-gray-600 dark:text-gray-300">
          {t.welcomeBack}, {user.name}!
        </p>
      </div>
    </nav>
  );
}