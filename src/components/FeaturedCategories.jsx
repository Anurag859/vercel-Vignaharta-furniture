import { Sofa, Bed, UtensilsCrossed, Armchair, DoorOpen, Boxes } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const categories = [
  { name: 'Living Room', icon: Sofa, count: '150+ Items', color: 'from-primary to-primary/80' },
  { name: 'Bedroom', icon: Bed, count: '200+ Items', color: 'from-secondary to-secondary/80' },
  { name: 'Dining', icon: UtensilsCrossed, count: '100+ Items', color: 'from-accent to-accent/80' },
  { name: 'Office', icon: Armchair, count: '75+ Items', color: 'from-primary to-secondary' },
  { name: 'Storage', icon: DoorOpen, count: '120+ Items', color: 'from-secondary to-accent' },
  { name: 'Custom', icon: Boxes, count: 'Unlimited', color: 'from-accent to-primary' }
];

export default function FeaturedCategories() {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            Explore Our <span className="text-gradient-primary">Categories</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            From elegant living room sets to functional office furniture, we have everything to furnish your dream space.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.name}
                className="group cursor-pointer border-2 hover:border-primary transition-all duration-300 shadow-card hover:shadow-elegant overflow-hidden animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-soft`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-foreground mb-1 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{category.count}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}