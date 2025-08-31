import React, { useState, useEffect } from 'react';
import { Search, MapPin, Clock } from 'lucide-react';
import { Input } from './ui/input';
import { Card } from './ui/card';

// Removed static popularRoutes from top-level

export function BusSearch() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [popularRoutes, setPopularRoutes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch popular routes on initial load
  useEffect(() => {
    async function fetchPopularRoutes() {
      try {
        setLoading(true);
        // Replace with your API endpoint to get popular routes
        const response = await fetch('https://api.example.com/popular-routes');
        if (!response.ok) throw new Error('Failed to fetch popular routes');
        const data = await response.json();

        // Optionally transform data if needed
        setPopularRoutes(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPopularRoutes();
  }, []);

  // Search routes as user types
  const handleSearch = async (query: string) => {
    setSearchQuery(query);

    if (query.length > 2) {
      try {
        setLoading(true);
        // Replace with your API endpoint to search routes by query
        const response = await fetch(`https://api.example.com/search-routes?q=${encodeURIComponent(query)}`);
        if (!response.ok) throw new Error('Search failed');
        const results = await response.json();

        // Optionally transform data here
        setSearchResults(results);
        setError(null);
      } catch (err) {
        setError(err.message);
        setSearchResults([]);
      } finally {
        setLoading(false);
      }
    } else {
      setSearchResults([]);
    }
  };

  return (
    <div className="p-4 space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search routes, stops, or destinations"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="pl-10 h-12"
          disabled={loading}
        />
      </div>

      {error && <div className="text-red-600">Error: {error}</div>}



      {searchResults.length > 0 && !loading && (
        <div className="space-y-2">
          <h3 className="font-medium">Search Results</h3>
          {searchResults.map((route) => (
            <Card key={route.id} className="p-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{route.name}</div>
                  <div className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {route.from} → {route.to}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {route.duration}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}


    </div>
  );
}
