import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Search, Award, MapPin, Users } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/10">
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Find Your Perfect Yoga Teacher Training in India
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Discover certified yoga teacher training programs across India. 
                From 100-hour foundations to comprehensive 500-hour certifications.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="shadow-warm">
                  <Link to="/schools">
                    <Search className="mr-2 h-5 w-5" />
                    Browse Schools
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/about">Learn More</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/yoga-ttc-hero.dim_1600x600.png"
                alt="Yoga Teacher Training in India"
                className="rounded-2xl shadow-warm w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Why Choose Yoga TTC India?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Your trusted resource for finding authentic yoga teacher training programs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-6 text-center space-y-3">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Search className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Easy Search</h3>
                <p className="text-sm text-muted-foreground">
                  Filter by program hours and location to find your ideal training
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-6 text-center space-y-3">
                <div className="mx-auto w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Certified Programs</h3>
                <p className="text-sm text-muted-foreground">
                  All schools offer recognized 100, 200, 300, or 500-hour certifications
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-6 text-center space-y-3">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold">All of India</h3>
                <p className="text-sm text-muted-foreground">
                  From Rishikesh to Goa, discover schools across the country
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-6 text-center space-y-3">
                <div className="mx-auto w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Trusted Community</h3>
                <p className="text-sm text-muted-foreground">
                  Join thousands finding their path to becoming yoga teachers
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Ready to Begin Your Journey?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Explore our comprehensive directory of yoga teacher training schools and find the perfect program for you.
          </p>
          <Button asChild size="lg" className="shadow-warm">
            <Link to="/schools">
              <Search className="mr-2 h-5 w-5" />
              Explore Schools Now
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
