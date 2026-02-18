import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, ArrowRight } from 'lucide-react';
import { School } from '@/backend';
import { programHourToLabel } from '@/lib/programHours';

interface SchoolCardProps {
  school: School;
}

export default function SchoolCard({ school }: SchoolCardProps) {
  return (
    <Card className="flex flex-col hover:shadow-warm transition-shadow">
      <CardHeader>
        <CardTitle className="font-serif text-xl">
          {school.name}
        </CardTitle>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{school.city}, {school.stateOrProvince}</span>
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="space-y-2">
          <p className="text-sm font-medium">Programs Offered:</p>
          <div className="flex flex-wrap gap-2">
            {school.programHours.map((hour) => (
              <Badge key={hour} variant="secondary">
                {programHourToLabel(hour)}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>

      <CardFooter>
        <Button asChild variant="outline" className="w-full group">
          <Link 
            to="/schools/$schoolId" 
            params={{ schoolId: school.id.toString() }}
          >
            View Details
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
