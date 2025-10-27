import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/80 to-foreground/70 z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwyfHx3b29kZW4lMjBmdXJuaXR1cmV8ZW58MHx8fHwxNzYxNTAwMDM1fDA&ixlib=rb-4.1.0&q=85"
          alt="Wooden Furniture"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-32 relative z-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-primary/20 backdrop-blur-sm border border-primary/30 rounded-full px-4 py-2 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Sparkles className="h-4 w-4 text-secondary" />
            <span className="text-sm font-medium text-background">Handcrafted Excellence Since 1995</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-background mb-6 leading-tight animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
            Transform Your Space with
            <span className="block mt-2 bg-gradient-to-r from-secondary via-accent to-secondary bg-clip-text text-transparent animate-gradient">
              Premium Wooden Furniture
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl text-background/90 mb-10 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            Discover our exquisite collection of handcrafted furniture that blends traditional craftsmanship with modern design.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
            <a href="#catalog">
              <Button
                size="lg"
                className="group bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-elegant hover:shadow-xl transition-all duration-300 px-8 py-6 text-base"
              >
                Browse Catalog
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </a>
            <Link to="/contact">
              <Button
                size="lg"
                variant="outline"
                className="bg-background/10 hover:bg-background/20 text-background border-2 border-background/30 hover:border-background/50 backdrop-blur-sm font-semibold shadow-soft hover:shadow-elegant transition-all duration-300 px-8 py-6 text-base"
              >
                Get Custom Quote
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-8 mt-16 pt-16 border-t border-background/20 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-700">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-display font-bold text-secondary mb-2">500+</div>
              <div className="text-sm text-background/80">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-display font-bold text-secondary mb-2">1000+</div>
              <div className="text-sm text-background/80">Furniture Pieces</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-display font-bold text-secondary mb-2">25+</div>
              <div className="text-sm text-background/80">Years Experience</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10"></div>
    </section>
  );
}

// Add gradient animation to tailwind config if needed
// @keyframes gradient {
//   0%, 100% { background-position: 0% 50%; }
//   50% { background-position: 100% 50%; }
// }