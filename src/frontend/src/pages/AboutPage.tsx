import { Card, CardContent } from '@/components/ui/card';
import { Award, Heart, MapPin, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            About Yoga TTC India
          </h1>
          <p className="text-lg text-muted-foreground">
            Your trusted guide to finding authentic yoga teacher training programs across India
          </p>
        </div>

        <div className="space-y-8">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <h2 className="font-serif text-2xl font-semibold">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                Yoga TTC India was created to help aspiring yoga teachers find the perfect 
                training program in India, the birthplace of yoga. We understand that choosing 
                the right teacher training is a significant decision, and our directory makes 
                it easier to discover schools that offer certified programs ranging from 
                100-hour foundations to comprehensive 500-hour certifications.
              </p>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="pt-6 space-y-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Certified Programs</h3>
                <p className="text-sm text-muted-foreground">
                  All schools in our directory offer recognized yoga teacher training 
                  certifications, ensuring you receive quality education that meets 
                  international standards.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 space-y-3">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-2">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Across India</h3>
                <p className="text-sm text-muted-foreground">
                  From the spiritual hub of Rishikesh to the beaches of Goa, discover 
                  yoga schools in diverse locations throughout India, each offering 
                  unique experiences and teaching styles.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 space-y-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Community Focused</h3>
                <p className="text-sm text-muted-foreground">
                  We're building a community of yoga practitioners and teachers, 
                  connecting students with schools that align with their values 
                  and teaching philosophy.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 space-y-3">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-2">
                  <Heart className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-serif text-xl font-semibold">Authentic Experience</h3>
                <p className="text-sm text-muted-foreground">
                  We prioritize schools that honor the traditional roots of yoga 
                  while embracing modern teaching methods, ensuring an authentic 
                  and transformative learning experience.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="pt-6 space-y-4">
              <h2 className="font-serif text-2xl font-semibold">
                Understanding Yoga Teacher Training Hours
              </h2>
              <div className="space-y-3 text-muted-foreground">
                <p>
                  <span className="font-semibold text-foreground">100-Hour Programs:</span> Perfect 
                  for beginners or those looking to deepen their personal practice without committing 
                  to full teacher certification.
                </p>
                <p>
                  <span className="font-semibold text-foreground">200-Hour Programs:</span> The 
                  foundational certification recognized worldwide, qualifying you to teach yoga 
                  professionally.
                </p>
                <p>
                  <span className="font-semibold text-foreground">300-Hour Programs:</span> Advanced 
                  training for certified teachers looking to deepen their knowledge and teaching skills.
                </p>
                <p>
                  <span className="font-semibold text-foreground">500-Hour Programs:</span> Comprehensive 
                  training combining 200 and 300-hour programs, representing the highest level of 
                  yoga teacher certification.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
