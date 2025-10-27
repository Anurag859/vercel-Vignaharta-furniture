import { useState } from 'react';
import { Heart, ShoppingCart, Eye } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { toast } from 'sonner';

const products = [
  {
    id: 1,
    name: 'Classic Wooden Dining Set',
    category: 'Dining Room',
    price: '₹45,000',
    image: 'https://images.unsplash.com/photo-1487015307662-6ce6210680f1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBmdXJuaXR1cmV8ZW58MHx8fHwxNzYxNTAwMDM1fDA&ixlib=rb-4.1.0&q=85',
    description: 'Elegant 6-seater dining set crafted from premium teak wood with intricate detailing.',
    featured: true
  },
  {
    id: 2,
    name: 'Modern Dining Table',
    category: 'Dining Room',
    price: '₹38,000',
    image: 'https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwyfHx3b29kZW4lMjBmdXJuaXR1cmV8ZW58MHx8fHwxNzYxNTAwMDM1fDA&ixlib=rb-4.1.0&q=85',
    description: 'Contemporary 4-seater dining table with sleek design and durable finish.',
    featured: false
  },
  {
    id: 3,
    name: 'Traditional Wooden Cabinet',
    category: 'Storage',
    price: '₹32,000',
    image: 'https://images.unsplash.com/photo-1577176434922-803273eba97a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwzfHx3b29kZW4lMjBmdXJuaXR1cmV8ZW58MHx8fHwxNzYxNTAwMDM1fDA&ixlib=rb-4.1.0&q=85',
    description: 'Spacious storage cabinet with traditional Indian craftsmanship and ample shelving.',
    featured: true
  },
  {
    id: 4,
    name: 'Nested Coffee Tables',
    category: 'Living Room',
    price: '₹18,000',
    image: 'https://images.unsplash.com/photo-1611486212355-d276af4581c0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHw0fHx3b29kZW4lMjBmdXJuaXR1cmV8ZW58MHx8fHwxNzYxNTAwMDM1fDA&ixlib=rb-4.1.0&q=85',
    description: 'Set of 3 nesting tables perfect for modern living spaces with versatile usage.',
    featured: false
  },
  {
    id: 5,
    name: 'Carved Wooden Chairs',
    category: 'Living Room',
    price: '₹25,000',
    image: 'https://images.unsplash.com/photo-1611633249734-d344363b0048?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBzb2ZhfGVufDB8fHx8MTc2MTUwMDA0NHww&ixlib=rb-4.1.0&q=85',
    description: 'Pair of intricately carved wooden chairs with comfortable seating and timeless design.',
    featured: false
  },
  {
    id: 6,
    name: 'Contemporary Living Set',
    category: 'Living Room',
    price: '₹55,000',
    image: 'https://images.unsplash.com/photo-1734470793522-8a990afdcf72?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwyfHx3b29kZW4lMjBzb2ZhfGVufDB8fHx8MTc2MTUwMDA0NHww&ixlib=rb-4.1.0&q=85',
    description: 'Complete living room furniture set with sofa, chairs, and coffee table.',
    featured: true
  },
  {
    id: 7,
    name: 'Traditional Wooden Chairs',
    category: 'Dining Room',
    price: '₹15,000',
    image: 'https://images.pexels.com/photos/6314326/pexels-photo-6314326.jpeg',
    description: 'Set of 4 traditional dining chairs with ergonomic design and sturdy build.',
    featured: false
  },
  {
    id: 8,
    name: 'Ornate Wooden Seating',
    category: 'Living Room',
    price: '₹28,000',
    image: 'https://images.pexels.com/photos/6314329/pexels-photo-6314329.jpeg',
    description: 'Beautifully crafted wooden seating with ornate details and plush cushioning.',
    featured: false
  }
];

export default function ProductCatalog() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = (productId) => {
    setFavorites(prev => {
      if (prev.includes(productId)) {
        toast.info('Removed from favorites');
        return prev.filter(id => id !== productId);
      } else {
        toast.success('Added to favorites');
        return [...prev, productId];
      }
    });
  };

  const handleAddToCart = (product) => {
    // Mock cart functionality
    const cart = JSON.parse(localStorage.getItem('furnitureCart') || '[]');
    cart.push({ ...product, addedAt: new Date().toISOString() });
    localStorage.setItem('furnitureCart', JSON.stringify(cart));
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <section id="catalog" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4">
            Our Furniture <span className="text-gradient-primary">Catalog</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Browse our curated collection of handcrafted wooden furniture pieces.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-2 hover:border-primary transition-all duration-300 shadow-card hover:shadow-elegant animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {product.featured && (
                  <Badge className="absolute top-3 left-3 bg-secondary text-secondary-foreground">
                    Featured
                  </Badge>
                )}
                
                {/* Overlay Actions */}
                <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                  <Button
                    size="icon"
                    variant="secondary"
                    className="rounded-full shadow-elegant transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="rounded-full shadow-elegant transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75"
                    onClick={() => toggleFavorite(product.id)}
                  >
                    <Heart
                      className={`h-4 w-4 ${favorites.includes(product.id) ? 'fill-destructive text-destructive' : ''}`}
                    />
                  </Button>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="rounded-full shadow-elegant transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-150"
                    onClick={() => handleAddToCart(product)}
                  >
                    <ShoppingCart className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Product Info */}
              <CardContent className="p-4">
                <Badge variant="outline" className="mb-2 text-xs">
                  {product.category}
                </Badge>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2 line-clamp-1 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary">{product.price}</span>
                  <Button
                    size="sm"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    onClick={() => handleAddToCart(product)}
                  >
                    Add to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Product Detail Modal */}
      <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
        <DialogContent className="max-w-3xl">
          {selectedProduct && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-display">{selectedProduct.name}</DialogTitle>
                <DialogDescription>
                  <Badge variant="outline" className="mt-2">{selectedProduct.category}</Badge>
                </DialogDescription>
              </DialogHeader>
              <div className="grid md:grid-cols-2 gap-6 mt-4">
                <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                  <img
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col justify-between">
                  <div>
                    <p className="text-muted-foreground mb-4">{selectedProduct.description}</p>
                    <p className="text-3xl font-bold text-primary mb-6">{selectedProduct.price}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="text-muted-foreground">Material:</span>
                        <span className="font-medium">Premium Teak Wood</span>
                      </div>
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="text-muted-foreground">Finish:</span>
                        <span className="font-medium">Natural Polish</span>
                      </div>
                      <div className="flex justify-between border-b border-border pb-2">
                        <span className="text-muted-foreground">Warranty:</span>
                        <span className="font-medium">2 Years</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-6">
                    <Button
                      className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                      onClick={() => {
                        handleAddToCart(selectedProduct);
                        setSelectedProduct(null);
                      }}
                    >
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Add to Cart
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => toggleFavorite(selectedProduct.id)}
                    >
                      <Heart
                        className={`h-4 w-4 ${favorites.includes(selectedProduct.id) ? 'fill-destructive text-destructive' : ''}`}
                      />
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}