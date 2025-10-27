import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeft, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Footer from '@/components/Footer';

export default function ContactPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    address: '',
    furnitureType: '',
    message: ''
  });
  const [errors, setErrors] = useState({});

  // Mumbai coordinates - exact location
  const mumbaiLatitude = 19.187820;
  const mumbaiLongitude = 73.046676;


  const furnitureOptions = [
    'Living Room Furniture',
    'Bedroom Furniture',
    'Dining Room Furniture',
    'Office Furniture',
    'Outdoor Furniture',
    'Storage & Cabinets',
    'Custom Furniture',
    'Other'
  ];

  // Validate form fields
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.mobile.replace(/\s/g, ''))) {
      newErrors.mobile = 'Please enter a valid mobile number';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }

    if (!formData.furnitureType) {
      newErrors.furnitureType = 'Please select a furniture type';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    if (!validateForm()) {
      toast.error("Please fix the errors in the form");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData(event.target);
      formData.append("access_key", "84c6c700-af7f-4049-94f3-70ef32751ad2");
      formData.append("subject", "New Furniture Inquiry from Vighnaharta Website");
      formData.append("from_name", "Vighnaharta Website Contact Form");

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        toast.success("✅ Thank you! Your inquiry has been submitted successfully. We'll contact you soon.");
        
        // Reset form
        setFormData({
          name: "",
          mobile: "",
          address: "",
          furnitureType: "",
          message: "",
        });
        setErrors({});
      } else {
        throw new Error(data.message || 'Form submission failed');
      }
      
    } catch (error) {
      console.error("Form Error:", error);
      toast.error("❌ Failed to send inquiry. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field) => (e) => {
    const value = e.target.value;
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSelectChange = (value) => {
    setFormData(prev => ({ ...prev, furnitureType: value }));
    
    // Clear error when user selects an option
    if (errors.furnitureType) {
      setErrors(prev => ({ ...prev, furnitureType: undefined }));
    }
  };

  // Generate Google Maps embed URL with exact coordinates
  const getMapEmbedUrl = () => {
    //return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.75583729284!2d72.87546741490145!3d19.075984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1698765432101!5m2!1sen!2sin`;
    return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.122324189714!2d73.04448731490345!3d19.18781999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDExJzE2LjEiTiA3M8KwMDInNDguMCJF!5e0!3m2!1sen!2sin!4v1698765432101`;
   };
  // Generate Google Maps directions URL
  const getDirectionsUrl = () => {
    return `https://www.google.com/maps/dir/?api=1&destination=${mumbaiLatitude},${mumbaiLongitude}&destination_place_id=ChIJwe1EZjDG5zsRaYxkjY_tpF0`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="group"
            aria-label="Go back to home page"
          >
            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Home
          </Button>
        </div>
      </header>

      {/* Contact Form Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground mb-4">
              Get In <span className="text-gradient-primary">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have questions about our furniture? We're here to help you find the perfect pieces for your space.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Contact Information Cards */}
            <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-700 delay-150">
              <Card className="border-2 hover:border-primary transition-smooth shadow-card hover:shadow-elegant">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Phone</CardTitle>
                  <CardDescription>
                    Call us for immediate assistance
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <a 
                    href="tel:+919324079760" 
                    className="text-foreground font-medium hover:text-primary transition-colors"
                  >
                    +91 93240 79760<br/>
                    +91 85911 26435
                  </a>
                  <p className="text-muted-foreground text-sm mt-1">Mon-Sat: 9AM - 7PM</p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary transition-smooth shadow-card hover:shadow-elegant">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Email</CardTitle>
                  <CardDescription>
                    Send us your inquiries
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <a 
                    href="mailto:vighnahartafurniture@gmail.com" 
                    className="text-foreground font-medium break-all hover:text-primary transition-colors"
                  >
                    vighnahartafurniture@gmail.com
                  </a>
                  <p className="text-muted-foreground text-sm mt-1">We reply within 24 hours</p>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary transition-smooth shadow-card hover:shadow-elegant">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">Location</CardTitle>
                  <CardDescription>
                    Visit our showroom
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <br /> 
                  <p className="text-foreground font-medium">Shop no. 03, Gajanan Apartment</p>
                  <p className="text-muted-foreground text-sm mt-1">
                    Near relience Tower, Mumbradevi Colony Road<br/>
                    Diva (E), Thane-400612<br/>
                    <span className="text-xs">Lat: {mumbaiLatitude}, Lng: {mumbaiLongitude}</span>
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <Card className="md:col-span-2 border-2 shadow-elegant animate-in fade-in slide-in-from-right-4 duration-700 delay-150">
              <CardHeader>
                <CardTitle className="text-2xl font-display">Send us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you as soon as possible.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form 
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  noValidate
                >
                  {/* Web3Forms configuration */}
                  <input type="hidden" name="access_key" value="84c6c700-af7f-4049-94f3-70ef32751ad2" />
                  <input type="hidden" name="subject" value="New Furniture Inquiry from Vighnaharta Website" />
                  <input type="hidden" name="from_name" value="Vighnaharta Website Contact Form" />
                  
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleInputChange('name')}
                      required
                      className="transition-smooth focus:border-primary"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "name-error" : undefined}
                    />
                    {errors.name && (
                      <p id="name-error" className="text-sm text-destructive mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mobile">Mobile Number *</Label>
                    <Input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.mobile}
                      onChange={handleInputChange('mobile')}
                      required
                      className="transition-smooth focus:border-primary"
                      aria-invalid={!!errors.mobile}
                      aria-describedby={errors.mobile ? "mobile-error" : undefined}
                    />
                    {errors.mobile && (
                      <p id="mobile-error" className="text-sm text-destructive mt-1">
                        {errors.mobile}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address *</Label>
                    <Textarea
                      id="address"
                      name="address"
                      placeholder="Enter your complete address"
                      value={formData.address}
                      onChange={handleInputChange('address')}
                      required
                      rows={3}
                      className="transition-smooth focus:border-primary resize-none"
                      aria-invalid={!!errors.address}
                      aria-describedby={errors.address ? "address-error" : undefined}
                    />
                    {errors.address && (
                      <p id="address-error" className="text-sm text-destructive mt-1">
                        {errors.address}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="furnitureType">Furniture Type *</Label>
                    <Select
                      value={formData.furnitureType}
                      onValueChange={handleSelectChange}
                    >
                      <SelectTrigger 
                        className="transition-smooth focus:border-primary"
                        aria-invalid={!!errors.furnitureType}
                        aria-describedby={errors.furnitureType ? "furnitureType-error" : undefined}
                      >
                        <SelectValue placeholder="Select furniture type" />
                      </SelectTrigger>
                      <SelectContent>
                        {furnitureOptions.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {/* Hidden input to submit select value with Web3Forms */}
                    <input 
                      type="hidden" 
                      name="furnitureType" 
                      value={formData.furnitureType} 
                    />
                    {errors.furnitureType && (
                      <p id="furnitureType-error" className="text-sm text-destructive mt-1">
                        {errors.furnitureType}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Additional Message (Optional)</Label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us more about your requirements..."
                      value={formData.message}
                      onChange={handleInputChange('message')}
                      rows={4}
                      className="transition-smooth focus:border-primary resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={loading}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-soft hover:shadow-elegant transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Submitting...
                      </>
                    ) : (
                      'Submit Inquiry'
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map Section */}
        <div className="max-w-6xl mx-auto mt-16 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <Card className="border-2 shadow-elegant overflow-hidden">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl font-display">Visit Our Showroom</CardTitle>
              <CardDescription>
                Find us at our furniture showroom in Mumbai. We're open Monday to Saturday, 9 AM - 7 PM.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="relative w-full h-[450px] bg-muted">
                <iframe
                  src={getMapEmbedUrl()}
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Vighnaharta Furniture Works Location"
                  className="w-full h-full"
                />
              </div>
              
              {/* Location Details Below Map */}
              <div className="p-6 bg-card border-t border-border">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Address</h4>
                      <p className="text-sm text-muted-foreground">
                        Shop no. 03, Gajanan Apartment,<br />
                        Near Reliance Tower,<br/>
                        Mumbradevi Colony Road,<br/>
                        Diva (E),Thane-400612
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Coordinates: {mumbaiLatitude}, {mumbaiLongitude}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Call Us</h4>
                      <a href="tel:+919876543210" className="text-sm text-primary hover:underline">
                        +91 9324079760<br/>
                        +91 8591126435
                      </a>
                      <p className="text-xs text-muted-foreground mt-1">Mon-Sat: 9AM - 7PM</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Email Us</h4>
                      <a href="mailto:vighnahartafurniture@gmail.com" className="text-sm text-primary hover:underline break-all">
                        vighnahartafurnitures@gmail.com
                      </a>
                      <p className="text-xs text-muted-foreground mt-1">Reply within 24 hours</p>
                    </div>
                  </div>
                </div>
                
                {/* Directions Button */}
                <div className="text-center mt-6">
                  <a
                    href={getDirectionsUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors shadow-soft hover:shadow-elegant"
                  >
                    <MapPin className="h-4 w-4 mr-2" />
                    Get Directions on Google Maps
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}