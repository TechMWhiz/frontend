import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { GraduationCap, MapPin, Users, Award, Settings, LogIn, LogOut } from "lucide-react";

interface UniversityHeaderProps {
  onAdminToggle: () => void;
  isAdminMode: boolean;
  isAuthenticated?: boolean;
}

export default function UniversityHeader({ onAdminToggle, isAdminMode, isAuthenticated = false }: UniversityHeaderProps) {
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 bg-primary text-primary-foreground rounded-lg">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">SorSU-Bulan</h1>
              <p className="text-muted-foreground">Sorsogon State University - Bulan Campus</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            {!isAdminMode && (
              <>
                <a href="#programs" className="hover:text-primary transition-colors">Programs</a>
                <a href="#campus" className="hover:text-primary transition-colors">Campus</a>
                <a href="#departments" className="hover:text-primary transition-colors">Departments</a>
                <a href="#faculty" className="hover:text-primary transition-colors">Faculty</a>
                <a href="#announcements" className="hover:text-primary transition-colors">Announcements</a>
                <a href="#events" className="hover:text-primary transition-colors">Events</a>
                <Button>Apply Now</Button>
              </>
            )}
            <Button 
              variant={isAdminMode ? "default" : "outline"} 
              onClick={onAdminToggle}
              className="flex items-center gap-2"
            >
              {isAdminMode && isAuthenticated ? (
                <>
                  <LogOut className="w-4 h-4" />
                  Logout
                </>
              ) : (
                <>
                  {isAdminMode ? <Settings className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
                  {isAdminMode ? "Admin Dashboard" : "Admin Login"}
                </>
              )}
            </Button>
          </nav>
        </div>
        
        <div className="flex items-center gap-6 mt-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>Bulan, Sorsogon, Philippines</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>3,500+ Students</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4" />
            <span>AACCUP Level II Accredited</span>
          </div>
        </div>
      </div>
    </header>
  );
}