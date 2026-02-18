import { useParams, Link } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, MapPin, Award, Loader2 } from 'lucide-react';
import { useSchool } from '@/hooks/useSchool';
import { programHourToLabel } from '@/lib/programHours';
import SchoolsSlider from '@/components/home/SchoolsSlider';

export default function SchoolDetailPage() {
  const { schoolId } = useParams({ from: '/schools/$schoolId' });
  const { data: school, isLoading, error } = useSchool(BigInt(schoolId));

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-center py-24">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (error || !school) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card className="border-destructive max-w-2xl mx-auto">
          <CardContent className="pt-6 text-center py-12">
            <p className="text-destructive mb-4">
              {error ? 'Failed to load school details.' : 'School not found.'}
            </p>
            <Button asChild variant="outline">
              <Link to="/schools">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Schools
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="mb-6">
          <Button asChild variant="ghost" size="sm">
            <Link to="/schools">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Schools
            </Link>
          </Button>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="shadow-warm">
            <CardHeader className="space-y-4">
              <div>
                <CardTitle className="font-serif text-3xl md:text-4xl mb-3">
                  {school.name}
                </CardTitle>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-5 w-5" />
                  <span className="text-lg">
                    {school.city}, {school.stateOrProvince}, {school.country}
                  </span>
                </div>
              </div>
            </CardHeader>

            <Separator />

            <CardContent className="pt-6 space-y-6">
              {/* Program Hours */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Award className="h-5 w-5 text-primary" />
                  <h3 className="font-serif text-xl font-semibold">
                    Teacher Training Programs
                  </h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  This school offers the following certified yoga teacher training programs:
                </p>
                <div className="flex flex-wrap gap-2">
                  {school.programHours.map((hour) => (
                    <Badge
                      key={hour}
                      variant="secondary"
                      className="text-base px-4 py-2"
                    >
                      {programHourToLabel(hour)}
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Location Details */}
              <div>
                <h3 className="font-serif text-xl font-semibold mb-3">Location</h3>
                <div className="space-y-2 text-muted-foreground">
                  <p>
                    <span className="font-medium text-foreground">City:</span> {school.city}
                  </p>
                  <p>
                    <span className="font-medium text-foreground">State:</span> {school.stateOrProvince}
                  </p>
                  <p>
                    <span className="font-medium text-foreground">Country:</span> {school.country}
                  </p>
                </div>
              </div>

              <Separator />

              {/* Additional Info */}
              <div className="bg-muted/50 rounded-lg p-6">
                <h3 className="font-serif text-lg font-semibold mb-2">
                  Interested in this school?
                </h3>
                <p className="text-muted-foreground mb-4">
                  Contact the school directly to learn more about their programs, schedules, 
                  and enrollment process.
                </p>
                <Button asChild>
                  <Link to="/contact">Get in Touch</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* School Gallery Slider */}
      <SchoolsSlider />
    </div>
  );
}
