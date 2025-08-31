import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Clock, Bus } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function BusStops() {
  const [searchQuery, setSearchQuery] = useState('');
  const [busStops, setBusStops] = useState([]);
  const [selectedStop, setSelectedStop] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<{latitude: number, longitude: number} | null>(null);

  // Fetch user location and nearby stops on mount
  useEffect(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });

        try {
          // Replace with your API endpoint that accepts lat,lng, radius
          const response = await fetch(
            `https://api.example.com/nearby-stops?lat=${latitude}&lng=${longitude}&radius=500`
          );
          if (!response.ok) throw new Error('Failed to fetch nearby stops');
          const data = await response.json();

          // Optionally transform API data as needed here
          setBusStops(data);
          setError(null);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setError(`Failed to get location: ${err.message}`);
        setLoading(false);
      }
    );
  }, []);

  // Filter stops by search query
  const filteredStops = busStops.filter(stop =>
    stop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stop.routes.some(route => route.includes(searchQuery))
  );

  const getFacilityIcon = (facility: string) => {
    switch (facility) {
      case 'shelter': return '🏠';
      case 'seating': return '💺';
      case 'digital_display': return '📱';
      case 'wheelchair_access': return '♿';
      default: return '✓';
    }
  };

  const refreshLocation = () => {
    setError(null);
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });

        try {
          const response = await fetch(
            `https://api.example.com/nearby-stops?lat=${latitude}&lng=${longitude}&radius=500`
          );
          if (!response.ok) throw new Error('Failed to fetch nearby stops');
          const data = await response.json();
          setBusStops(data);
          setError(null);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setError(`Failed to get location: ${err.message}`);
        setLoading(false);
      }
    );
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2>Nearby Bus Stops</h2>
        <Button size="sm" variant="outline" onClick={refreshLocation} disabled={loading}>
          <Navigation className="h-4 w-4 mr-1" />
          Refresh Location
        </Button>
      </div>

      <Input
        placeholder="Search stops or routes..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="h-10"
        disabled={loading}
      />

      {loading && <div>Loading nearby stops...</div>}
      {error && <div className="text-red-600">{error}</div>}

      <div className="space-y-3">
        {filteredStops.length > 0 ? (
          filteredStops.map((stop) => (
            <Card key={stop.id} className="overflow-hidden">
              <div
                className="p-4 cursor-pointer"
                onClick={() => setSelectedStop(selectedStop === stop.id ? null : stop.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-medium">{stop.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                      <MapPin className="h-3 w-3" />
                      <span>{stop.distance} away</span>
                    </div>
                  </div>
                  <Badge variant="secondary">
                    {stop.routes.length} routes
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-1 mb-3">
                  {stop.routes.map((route) => (
                    <Badge key={route} variant="outline" className="text-xs">
                      {route}
                    </Badge>
                  ))}
                </div>

                <div className="space-y-1">
                  {stop.nextBuses.slice(0, 2).map((bus, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Bus className="h-3 w-3 text-muted-foreground" />
                        <span>Route {bus.route}</span>
                        <span className="text-muted-foreground">→ {bus.destination}</span>
                      </div>
                      <div className="flex items-center gap-1 text-primary font-medium">
                        <Clock className="h-3 w-3" />
                        {bus.time}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                  <span>Facilities:</span>
                  {stop.facilities.map((facility, index) => (
                    <span key={index} title={facility.replace('_', ' ')}>
                      {getFacilityIcon(facility)}
                    </span>
                  ))}
                </div>
              </div>

              {selectedStop === stop.id && (
                <div className="border-t bg-muted/50 p-4">
                  <h4 className="font-medium mb-3">All Buses</h4>
                  <div className="space-y-2">
                    {stop.nextBuses.map((bus, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{bus.route}</Badge>
                          <span className="text-sm">{bus.destination}</span>
                        </div>
                        <div className="flex items-center gap-1 text-primary font-medium">
                          <Clock className="h-3 w-3" />
                          <span className="text-sm">{bus.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex gap-2">
                    <Button size="sm" className="flex-1">
                      <MapPin className="h-3 w-3 mr-1" />
                      Directions
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1">
                      Set Alert
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          ))
        ) : (
          !loading && (
            <div className="text-center py-8 text-muted-foreground">
              <MapPin className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No bus stops found</p>
              <p className="text-sm">Try adjusting your search or location</p>
            </div>
          )
        )}
      </div>
    </div>
  );
}
