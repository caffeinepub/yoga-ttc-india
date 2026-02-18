import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Search, Filter, Loader2, AlertCircle, RefreshCw } from 'lucide-react';
import { useSchools } from '@/hooks/useSchools';
import SchoolCard from '@/components/schools/SchoolCard';
import { ProgramHour } from '@/backend';

export default function SchoolsDirectoryPage() {
  const { data: schools, isLoading, error, refetch, isRefetching } = useSchools();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedHours, setSelectedHours] = useState<ProgramHour[]>([]);

  const programHourOptions = [
    { value: ProgramHour.p100, label: '100 Hours' },
    { value: ProgramHour.p200, label: '200 Hours' },
    { value: ProgramHour.p300, label: '300 Hours' },
    { value: ProgramHour.p500, label: '500 Hours' },
  ];

  const toggleHourFilter = (hour: ProgramHour) => {
    setSelectedHours((prev) =>
      prev.includes(hour) ? prev.filter((h) => h !== hour) : [...prev, hour]
    );
  };

  const filteredSchools = useMemo(() => {
    if (!schools) return [];

    let filtered = schools;

    // Apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter((school) =>
        school.name.toLowerCase().includes(query) ||
        school.city.toLowerCase().includes(query) ||
        school.stateOrProvince.toLowerCase().includes(query)
      );
    }

    // Apply program hour filters
    if (selectedHours.length > 0) {
      filtered = filtered.filter((school) =>
        selectedHours.some((hour) => school.programHours.includes(hour))
      );
    }

    // Sort by name A-Z
    return filtered.sort((a, b) => a.name.localeCompare(b.name));
  }, [schools, searchQuery, selectedHours]);

  const handleRetry = () => {
    console.log('Retrying schools fetch...');
    refetch();
  };

  // Log error details to console for debugging
  if (error) {
    console.error('Schools directory error:', error);
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-3">
          Yoga Teacher Training Schools
        </h1>
        <p className="text-muted-foreground text-lg">
          Discover certified yoga teacher training programs across India
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Filters Sidebar */}
        <aside className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardContent className="pt-6 space-y-6">
              <div>
                <h3 className="font-serif text-lg font-semibold mb-3 flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filters
                </h3>
              </div>

              {/* Search */}
              <div className="space-y-2">
                <Label htmlFor="search">Search</Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="search"
                    placeholder="School name or city..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              {/* Program Hours */}
              <div className="space-y-3">
                <Label>Program Hours</Label>
                <div className="space-y-2">
                  {programHourOptions.map((option) => (
                    <div key={option.value} className="flex items-center space-x-2">
                      <Checkbox
                        id={option.value}
                        checked={selectedHours.includes(option.value)}
                        onCheckedChange={() => toggleHourFilter(option.value)}
                      />
                      <Label
                        htmlFor={option.value}
                        className="text-sm font-normal cursor-pointer"
                      >
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Clear Filters */}
              {(searchQuery || selectedHours.length > 0) && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedHours([]);
                  }}
                  className="w-full"
                >
                  Clear Filters
                </Button>
              )}
            </CardContent>
          </Card>
        </aside>

        {/* Schools Grid */}
        <div className="lg:col-span-3">
          {(isLoading || isRefetching) && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}

          {error && !isLoading && !isRefetching && (
            <Card className="border-destructive">
              <CardContent className="pt-6 pb-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <AlertCircle className="h-12 w-12 text-destructive" />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Failed to load schools</h3>
                    <p className="text-muted-foreground mb-4">
                      We couldn't load the schools directory. Please try again.
                    </p>
                  </div>
                  <Button onClick={handleRetry} variant="default" className="gap-2">
                    <RefreshCw className="h-4 w-4" />
                    Retry
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {!isLoading && !isRefetching && !error && filteredSchools.length === 0 && (
            <Card>
              <CardContent className="pt-6 text-center py-12">
                <p className="text-muted-foreground">
                  No schools found matching your criteria. Try adjusting your filters.
                </p>
              </CardContent>
            </Card>
          )}

          {!isLoading && !isRefetching && !error && filteredSchools.length > 0 && (
            <>
              <div className="mb-4 text-sm text-muted-foreground">
                Showing {filteredSchools.length} {filteredSchools.length === 1 ? 'school' : 'schools'}
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {filteredSchools.map((school) => (
                  <SchoolCard key={school.id.toString()} school={school} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
