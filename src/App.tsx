import { useState } from 'react';
import { MapSection } from './components/MapSection';
import { BusSearch } from './components/BusSearch';
import { BusRoutes } from './components/BusRoutes';
import { BusStops } from './components/BusStops';
import { LiveTracking } from './components/LiveTracking';
import { BottomNavigation } from './components/BottomNavigation';
import { Header } from './components/Header';
import 'leaflet/dist/leaflet.css';

type ActiveTab = 'home' | 'routes' | 'stops' | 'live';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'routes':
        return <BusRoutes />;
      case 'stops':
        return <BusStops />;
      case 'live':
        return <LiveTracking />;
      default:
        return (
          <div className="space-y-4">
            <BusSearch />
            <MapSection />
            <div className="px-4">
              <h2 className="mb-3">Quick Access</h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setActiveTab('routes')}
                  className="p-4 bg-primary text-primary-foreground rounded-lg"
                >
                  View Routes
                </button>
                  
                <button
                  onClick={() => setActiveTab('live')}
                  className="p-4 bg-secondary text-secondary-foreground rounded-lg"
                >
                  Live Tracking
                </button>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 pb-20">
        {renderContent()}
      </main>

      <BottomNavigation
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    </div>
  );
}