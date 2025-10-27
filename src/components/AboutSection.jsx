import { Award, Hammer, Users, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const features = [
  {
    icon: Hammer,
    title: 'Expert Craftsmanship',
    description: 'Each piece is meticulously handcrafted by skilled artisans with decades of experience.'
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'We use only the finest wood materials to ensure durability and timeless beauty.'
  },
  {
    icon: Users,
    title: 'Customer Focused',
    description: 'Personalized service and custom designs tailored to your unique requirements.'
  },
  {
    icon: Clock,
    title: '25+ Years Experience',
    description: 'A legacy of excellence in furniture making spanning over two decades.'
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-muted to-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="animate-in fade-in slide-in-from-left-4 duration-700">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
              Crafting <span className="text-gradient-primary">Timeless</span> Furniture
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              At Vighnaharta Furniture Works, we believe that furniture is more than just functional pieces – it's an expression of your lifestyle and personality. Since 1995, we've been dedicated to creating beautiful, durable wooden furniture that transforms houses into homes.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Our commitment to quality craftsmanship, premium materials, and personalized service has made us a trusted name in the furniture industry. Every piece that leaves our workshop carries the pride of our skilled artisans and the warmth of our heritage.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="text-center p-4 bg-card rounded-lg border-2 border-border hover:border-primary transition-colors shadow-card">
                <div className="text-3xl font-display font-bold text-primary mb-1">500+</div>
                <div className="text-sm text-muted-foreground">Happy Clients</div>
              </div>
              <div className="text-center p-4 bg-card rounded-lg border-2 border-border hover:border-primary transition-colors shadow-card">
                <div className="text-3xl font-display font-bold text-primary mb-1">1000+</div>
                <div className="text-sm text-muted-foreground">Projects Done</div>
              </div>
              <div className="text-center p-4 bg-card rounded-lg border-2 border-border hover:border-primary transition-colors shadow-card">
                <div className="text-3xl font-display font-bold text-primary mb-1">25+</div>
                <div className="text-sm text-muted-foreground">Years Legacy</div>
              </div>
            </div>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="grid sm:grid-cols-2 gap-6 animate-in fade-in slide-in-from-right-4 duration-700 delay-150">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.title}
                  className="border-2 hover:border-primary transition-all duration-300 shadow-card hover:shadow-elegant"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}