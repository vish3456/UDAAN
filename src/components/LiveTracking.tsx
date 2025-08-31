import React, { useState, useEffect } from 'react';
import { Bus, MapPin, Clock, Users, Navigation, Wifi } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';

export function LiveTracking() {
  const [liveBuses, setLiveBuses] = useState([]);
  const [selectedBus, setSelectedBus] = useState<string | null>(null);
  const [isConnected, setIsConnected] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Fetch live bus updates every 5 seconds
  useEffect(() => {
    let isMounted = true;

    async function fetchLiveData() {
      try {
        const response = await fetch('https://api.example.com/live-buses'); // Replace with your API
        if (!response.ok) {
          setError('Failed to fetch live bus data');
          setIsConnected(false);
          return;
        }
        const data = await response.json();
        if (isMounted) {
          setLiveBuses(data);
          setLastUpdated(new Date());
          setIsConnected(true);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError('Error fetching live data');
          setIsConnected(false);
        }
      }
    }

    fetchLiveData();
    const intervalId = setInterval(fetchLiveData, 5000); // Poll every 5 seconds

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'on_time': return 'text-green-600 bg-green-100';
      case 'delayed': return 'text-yellow-600 bg-yellow-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'on_time': return 'On Time';
      case 'delayed': return 'Delayed';
      case 'cancelled': return 'Cancelled';
      default: return 'Unknown';
    }
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2>Live Bus Tracking</h2>
        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-1 text-sm ${isConnected ? 'text-green-600' : 'text-red-600'}`}>
            <Wifi className="h-3 w-3" />
            {isConnected ? 'Live' : 'Offline'}
          </div>
          <Badge variant="secondary">{liveBuses.length} Active</Badge>
        </div>
      </div>

      {error && <div className="text-red-600">{error}</div>}

      <div className="space-y-3">
        {liveBuses.map((bus) => (
          <Card key={bus.id} className="overflow-hidden">
            <div
              className="p-4 cursor-pointer"
              onClick={() => setSelectedBus(selectedBus === bus.id ? null : bus.id)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Bus className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">Route {bus.route}</h3>
                    <p className="text-sm text-muted-foreground">{bus.busNumber}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                      <MapPin className="h-3 w-3" />
                      {bus.currentLocation}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <Badge className={getStatusColor(bus.status)}>
                    {getStatusText(bus.status)}
                  </Badge>
                  {bus.delay > 0 && (
                    <p className="text-xs text-yellow-600 mt-1">+{bus.delay} min delay</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Next: {bus.nextStop}</span>
                  <div className="flex items-center gap-1 text-primary font-medium">
                    <Clock className="h-3 w-3" />
                    {bus.eta}
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Route Progress</span>
                    <span>{bus.progress.toFixed(0)}%</span>
                  </div>
                  <Progress value={bus.progress} className="h-2" />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3 text-muted-foreground" />
                    <span>{bus.passengers}/{bus.capacity}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Navigation className="h-3 w-3 text-muted-foreground" />
                    <span>{bus.speed} km/h</span>
                  </div>
                </div>
              </div>
            </div>

            {selectedBus === bus.id && (
              <div className="border-t bg-muted/50 p-4">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium mb-2">Driver Information</h4>
                    <p className="text-sm text-muted-foreground">{bus.driver}</p>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Current Status</h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">Location:</span>
                        <p>{bus.currentLocation}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Speed:</span>
                        <p>{bus.speed} km/h</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Occupancy:</span>
                        <p>{Math.round((bus.passengers / bus.capacity) * 100)}%</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Last Update:</span>
                        <p>{bus.lastUpdate ? new Date(bus.lastUpdate).toLocaleTimeString() : 'N/A'}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button size="sm" className="flex-1">
                      <MapPin className="h-3 w-3 mr-1" />
                      Track on Map
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      Set Alert
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </Card>
        ))}
      </div>

      <div className="text-center text-xs text-muted-foreground">
        Updates every 5 seconds • Last updated: {lastUpdated ? lastUpdated.toLocaleTimeString() : '—'}
      </div>
    </div>
  );
}
