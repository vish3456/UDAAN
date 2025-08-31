import { Bell, Menu, MapPin } from 'lucide-react';
import { Button } from './ui/button';

export function Header() {
  return (
    <header className="bg-primary text-primary-foreground p-4 sticky top-0 z-50">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="text-primary-foreground">
            <Menu className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="font-medium">BusTracker</h1>
            <div className="flex items-center gap-1 text-sm opacity-90">
              <MapPin className="h-3 w-3" />
              <span>Current Location</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-primary-foreground">
            <Bell className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}