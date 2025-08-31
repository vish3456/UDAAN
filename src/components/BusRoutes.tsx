import React, { useState, useEffect } from 'react';
import { Clock, MapPin, IndianRupee } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function BusRoutes() {
  const [busRoutes, setBusRoutes] = useState([]);
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRoutes() {
      try {
        setLoading(true);
        // Replace with your actual API endpoint
        const response = await fetch('https://api.example.com/bus-routes');
        if (!response.ok) throw new Error(`Error fetching routes: ${response.statusText}`);
        const data = await response.json();

        // Optional: transform data if API structure differs from UI expectation
        // Example transformation (adjust fields according to your API):
        // const transformed = data.map(route => ({
        //   id: route.id,
        //   name: route.name,
        //   from: route.origin,
        //   to: route.destination,
        //   distance: route.distance,
        //   duration: route.duration,
        //   fare: route.fare,
        //   frequency: route.frequency,
        //   status: route.status,
        //   nextBus: route.nextBus,
        //   buses: route.buses,
        // }));
        // setBusRoutes(transformed);

        setBusRoutes(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchRoutes();
  }, []);

  const handleRouteSelect = (routeId: string) => {
    setSelectedRoute(selectedRoute === routeId ? null : routeId);
  };

  if (loading) {
    return <div>Loading bus routes...</div>;
  }

  if (error) {
    return <div>Error loading bus routes: {error}</div>;
  }

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2>Bus Routes</h2>
        <Badge variant="secondary">{busRoutes.length} Active Routes</Badge>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">All Routes</TabsTrigger>
          <TabsTrigger value="express">Express</TabsTrigger>
          <TabsTrigger value="local">Local</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-3 mt-4">
          {busRoutes.map((route) => (
            <Card key={route.id} className="overflow-hidden">
              <div
                className="p-4 cursor-pointer"
                onClick={() => handleRouteSelect(route.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-medium">{route.name}</h3>
                    <div className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <MapPin className="h-3 w-3" />
                      {route.from} → {route.to}
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={route.status === 'active' ? 'default' : 'secondary'}>
                      Next: {route.nextBus}
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3 text-muted-foreground" />
                    <span>{route.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <IndianRupee className="h-3 w-3 text-muted-foreground" />
                    <span>₹{route.fare}</span>
                  </div>
                </div>

                <div className="mt-2 text-xs text-muted-foreground">
                  Every {route.frequency} • {route.distance}
                </div>
              </div>

              {selectedRoute === route.id && (
                <div className="border-t bg-muted/50 p-4">
                  <h4 className="font-medium mb-3">Upcoming Buses</h4>
                  <div className="space-y-2">
                    {route.buses.map((bus, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${
                            bus.status === 'live' ? 'bg-green-500 animate-pulse' :
                            bus.status === 'departed' ? 'bg-gray-400' :
                            'bg-blue-500'
                          }`} />
                          <span>{bus.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {bus.status === 'live' && (
                            <span className="text-green-600">
                              At {bus.location}
                            </span>
                          )}
                          <Badge
                            variant={
                              bus.status === 'live' ? 'default' :
                              bus.status === 'departed' ? 'secondary' :
                              'outline'
                            }
                            className="text-xs"
                          >
                            {bus.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex gap-2">
                    <Button size="sm" className="flex-1">
                      Track Live
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      Set Alert
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="express" className="mt-4">
          <div className="text-center text-muted-foreground py-8">
            Express routes filter - integrate with API
          </div>
        </TabsContent>
        <TabsContent value="local" className="mt-4">
                  <div className="text-center text-muted-foreground py-8">
                    Local routes filter - integrate with API
                  </div>
                </TabsContent>


      </Tabs>
    </div>
  );
}
