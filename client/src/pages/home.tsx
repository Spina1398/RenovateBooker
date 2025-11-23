import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
import { Calendar as CalendarIcon, Check, Home as HomeIcon, Wrench, PaintBucket, Hammer, Layers, Sparkles, Shield, Users, Award, Phone, Mail, MapPin, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { insertAppointmentSchema, type InsertAppointment } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { format } from "date-fns";
import heroImage from "@assets/generated_images/modern_renovated_kitchen_hero.png";
import kitchenBefore from "@assets/generated_images/kitchen_before_renovation.png";
import bathroomAfter from "@assets/generated_images/modern_bathroom_after_renovation.png";
import bathroomBefore from "@assets/generated_images/bathroom_before_renovation.png";
import livingRoom from "@assets/generated_images/living_room_after_renovation.png";
import homeAddition from "@assets/generated_images/home_addition_exterior.png";
import testimonial1 from "@assets/generated_images/client_testimonial_headshot_1.png";
import testimonial2 from "@assets/generated_images/client_testimonial_headshot_2.png";
import testimonial3 from "@assets/generated_images/client_testimonial_headshot_3.png";
import testimonial4 from "@assets/generated_images/client_testimonial_headshot_4.png";

const services = [
  {
    icon: Wrench,
    title: "Kitchen Remodeling",
    description: "Transform your kitchen into a modern, functional space with custom cabinetry and premium finishes."
  },
  {
    icon: Sparkles,
    title: "Bathroom Renovation",
    description: "Create your dream bathroom with elegant fixtures, spa-like features, and expert craftsmanship."
  },
  {
    icon: HomeIcon,
    title: "Home Additions",
    description: "Expand your living space with seamlessly integrated additions that match your home's architecture."
  },
  {
    icon: Layers,
    title: "Flooring Installation",
    description: "Premium hardwood, tile, and luxury vinyl flooring installed with precision and care."
  },
  {
    icon: PaintBucket,
    title: "Interior Painting",
    description: "Professional painting services that bring fresh color and life to every room in your home."
  },
  {
    icon: Hammer,
    title: "General Repairs",
    description: "Expert handyman services for all your home repair and maintenance needs."
  }
];

const portfolioItems = [
  { image: kitchenBefore, label: "Before", type: "Kitchen Remodel" },
  { image: heroImage, label: "After", type: "Kitchen Remodel" },
  { image: bathroomBefore, label: "Before", type: "Bathroom Renovation" },
  { image: bathroomAfter, label: "After", type: "Bathroom Renovation" },
  { image: livingRoom, label: "After", type: "Living Room Update" },
  { image: homeAddition, label: "After", type: "Home Addition" }
];

const stats = [
  { icon: Award, number: "15+", label: "Years Experience" },
  { icon: Users, number: "500+", label: "Happy Clients" },
  { icon: Shield, number: "Licensed", label: "& Insured" },
  { icon: Check, number: "Free", label: "Estimates" }
];

const testimonials = [
  {
    name: "Robert Thompson",
    image: testimonial1,
    project: "Kitchen Remodel",
    rating: 5,
    quote: "Outstanding work! They transformed our outdated kitchen into a beautiful modern space. The attention to detail was incredible, and they finished on time and within budget."
  },
  {
    name: "Jennifer Martinez",
    image: testimonial2,
    project: "Bathroom Renovation",
    rating: 5,
    quote: "Professional from start to finish. Our new bathroom looks like something out of a magazine. The team was respectful, clean, and incredibly skilled."
  },
  {
    name: "The Anderson Family",
    image: testimonial3,
    project: "Home Addition",
    rating: 5,
    quote: "We added a second story to our home and couldn't be happier. The craftsmanship is superb and it blends perfectly with the original structure. Highly recommend!"
  },
  {
    name: "Margaret Williams",
    image: testimonial4,
    project: "Full Home Renovation",
    rating: 5,
    quote: "After 30 years in my home, I needed updates throughout. They handled everything beautifully and made the process stress-free. My home feels brand new!"
  }
];

const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM"
];

export default function Home() {
  const [date, setDate] = useState<Date>();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toast } = useToast();
  const [, setLocation] = useLocation();

  const form = useForm<InsertAppointment>({
    resolver: zodResolver(insertAppointmentSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
      serviceType: "",
      projectDetails: "",
      preferredDate: "",
      preferredTime: ""
    }
  });

  const selectedDate = form.watch("preferredDate");
  
  const { data: availabilityData, isLoading: isLoadingAvailability } = useQuery<{ bookedTimes: string[] }>({
    queryKey: ["/api/appointments/availability", selectedDate],
    enabled: !!selectedDate,
  });

  const bookedTimes = availabilityData?.bookedTimes || [];

  const createAppointmentMutation = useMutation({
    mutationFn: async (data: InsertAppointment) => {
      return await apiRequest("POST", "/api/appointments", data);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/appointments/availability"] });
      queryClient.invalidateQueries({ queryKey: ["/api/appointments"] });
      
      sessionStorage.setItem("lastAppointment", JSON.stringify(variables));
      
      setLocation("/confirmation");
    },
    onError: (error: any) => {
      let errorMessage = "Failed to submit appointment. Please try again.";
      
      if (error?.message) {
        try {
          const parts = error.message.split(': ');
          if (parts.length > 1) {
            const jsonPart = parts.slice(1).join(': ');
            const parsed = JSON.parse(jsonPart);
            errorMessage = parsed.error || errorMessage;
          }
        } catch {
          errorMessage = error.message;
        }
      }
      
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive"
      });
    }
  });

  const onSubmit = (data: InsertAppointment) => {
    createAppointmentMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HomeIcon className="h-6 w-6 text-primary" />
              <span className="text-xl font-semibold">RenovatePro</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#services" className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md" data-testid="link-services">Services</a>
              <a href="#portfolio" className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md" data-testid="link-portfolio">Portfolio</a>
              <a href="#booking" className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md" data-testid="link-booking">Book Now</a>
              <a href="#testimonials" className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md" data-testid="link-testimonials">Testimonials</a>
            </div>

            <div className="hidden md:block">
              <Button asChild data-testid="button-cta-nav">
                <a href="#booking">Schedule Consultation</a>
              </Button>
            </div>

            <button 
              className="md:hidden p-2" 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className="w-full h-0.5 bg-foreground"></span>
                <span className="w-full h-0.5 bg-foreground"></span>
                <span className="w-full h-0.5 bg-foreground"></span>
              </div>
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col gap-2">
              <a href="#services" className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md" onClick={() => setMobileMenuOpen(false)}>Services</a>
              <a href="#portfolio" className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md" onClick={() => setMobileMenuOpen(false)}>Portfolio</a>
              <a href="#booking" className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md" onClick={() => setMobileMenuOpen(false)}>Book Now</a>
              <a href="#testimonials" className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md" onClick={() => setMobileMenuOpen(false)}>Testimonials</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Beautiful renovated kitchen" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6" data-testid="text-hero-title">
            Transform Your Home with Expert Renovations
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8" data-testid="text-hero-subtitle">
            Licensed & insured professionals bringing your vision to life with quality craftsmanship
          </p>
          <div className="backdrop-blur-md bg-white/10 rounded-lg p-1 inline-block">
            <Button size="lg" className="text-lg px-8 py-6" asChild data-testid="button-hero-cta">
              <a href="#booking">Schedule Free Consultation</a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-white text-sm">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              <span>Licensed & Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              <span>500+ Projects</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-current" />
              <span>5-Star Rated</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4" data-testid="text-services-title">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From concept to completion, we handle every aspect of your home renovation project
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-service-${index}`}>
                <CardHeader>
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg" data-testid="button-all-services">
              <Link href="/services">View All Services with Pricing</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="py-20 px-6 bg-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4" data-testid="text-portfolio-title">Our Work</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See the transformations we've created for homeowners just like you
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioItems.map((item, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden rounded-xl aspect-[4/3] hover-elevate"
                data-testid={`portfolio-item-${index}`}
              >
                <img 
                  src={item.image} 
                  alt={`${item.type} - ${item.label}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <div className="text-sm font-semibold mb-1">{item.label}</div>
                    <div className="text-lg font-semibold">{item.type}</div>
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 text-black text-xs font-semibold rounded-full">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4" data-testid="text-booking-title">Book Your Consultation</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose a convenient time and tell us about your project
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Calendar */}
            <Card>
              <CardHeader>
                <CardTitle>Select Date & Time</CardTitle>
                <CardDescription>Choose your preferred consultation date</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <div className="space-y-6">
                    <FormField
                      control={form.control}
                      name="preferredDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Preferred Date</FormLabel>
                          <FormControl>
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={(newDate) => {
                                setDate(newDate);
                                if (newDate) {
                                  field.onChange(format(newDate, "yyyy-MM-dd"));
                                } else {
                                  field.onChange("");
                                }
                                form.setValue("preferredTime", "");
                              }}
                              disabled={(date) => {
                                const today = new Date();
                                today.setHours(0, 0, 0, 0);
                                const threeMonthsFromNow = new Date();
                                threeMonthsFromNow.setMonth(threeMonthsFromNow.getMonth() + 3);
                                return date < today || date > threeMonthsFromNow || date.getDay() === 0;
                              }}
                              className="rounded-md border w-full"
                              data-testid="calendar-appointment"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {date && (
                      <FormField
                        control={form.control}
                        name="preferredTime"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>
                              Available Time Slots
                              {isLoadingAvailability && (
                                <span className="text-xs text-muted-foreground ml-2">(Checking availability...)</span>
                              )}
                            </FormLabel>
                            <FormControl>
                              <div className="grid grid-cols-3 gap-2">
                                {timeSlots.map((time) => {
                                  const isBooked = bookedTimes.includes(time);
                                  const isSelected = field.value === time;
                                  
                                  return (
                                    <Button
                                      key={time}
                                      type="button"
                                      variant={isSelected ? "default" : "outline"}
                                      size="sm"
                                      disabled={isBooked || isLoadingAvailability}
                                      onClick={() => field.onChange(time)}
                                      className={isBooked ? "opacity-50 cursor-not-allowed" : ""}
                                      data-testid={`button-timeslot-${time.replace(/[:\s]/g, '-').toLowerCase()}`}
                                    >
                                      {time}
                                      {isBooked && <span className="ml-1 text-xs">(Booked)</span>}
                                    </Button>
                                  );
                                })}
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                  </div>
                </Form>
              </CardContent>
            </Card>

            {/* Booking Form */}
            <Card>
              <CardHeader>
                <CardTitle>Your Information</CardTitle>
                <CardDescription>Tell us about yourself and your project</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Smith" {...field} data-testid="input-name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="john@example.com" {...field} data-testid="input-email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="(555) 123-4567" {...field} data-testid="input-phone" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Project Address</FormLabel>
                          <FormControl>
                            <Input placeholder="123 Main St, City, State" {...field} data-testid="input-address" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="serviceType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Service Type</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-service-type">
                                <SelectValue placeholder="Select a service" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="kitchen-remodeling">Kitchen Remodeling</SelectItem>
                              <SelectItem value="bathroom-renovation">Bathroom Renovation</SelectItem>
                              <SelectItem value="home-additions">Home Additions</SelectItem>
                              <SelectItem value="flooring">Flooring Installation</SelectItem>
                              <SelectItem value="painting">Interior Painting</SelectItem>
                              <SelectItem value="general-repairs">General Repairs</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="projectDetails"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Project Details</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell us about your renovation project, timeline, and any specific requirements..."
                              className="min-h-24"
                              {...field}
                              data-testid="textarea-project-details"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full" 
                      size="lg"
                      disabled={createAppointmentMutation.isPending}
                      data-testid="button-submit-appointment"
                    >
                      {createAppointmentMutation.isPending ? "Submitting..." : "Request Appointment"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center" data-testid={`stat-${index}`}>
                <div className="flex justify-center mb-4">
                  <div className="h-16 w-16 rounded-full bg-primary-foreground/10 flex items-center justify-center">
                    <stat.icon className="h-8 w-8" />
                  </div>
                </div>
                <div className="text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-lg font-medium opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4" data-testid="text-testimonials-title">What Our Clients Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Don't just take our word for it - hear from homeowners we've helped
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-testimonial-${index}`}>
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="h-16 w-16 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-lg">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.project}</div>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed">{testimonial.quote}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <HomeIcon className="h-6 w-6 text-primary" />
                <span className="text-xl font-semibold">RenovatePro</span>
              </div>
              <p className="text-muted-foreground mb-4">
                Transforming homes with expert craftsmanship and dedication to quality since 2009.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-primary" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-primary" />
                  <span>info@renovatepro.com</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>123 Builder Ave, City, ST 12345</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Services</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#services" className="hover-elevate active-elevate-2 inline-block px-2 py-1 rounded-md">Kitchen Remodeling</a></li>
                <li><a href="#services" className="hover-elevate active-elevate-2 inline-block px-2 py-1 rounded-md">Bathroom Renovation</a></li>
                <li><a href="#services" className="hover-elevate active-elevate-2 inline-block px-2 py-1 rounded-md">Home Additions</a></li>
                <li><a href="#services" className="hover-elevate active-elevate-2 inline-block px-2 py-1 rounded-md">Flooring Installation</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Office Hours</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Monday - Friday: 8:00 AM - 6:00 PM</li>
                <li>Saturday: 9:00 AM - 4:00 PM</li>
                <li>Sunday: Closed</li>
              </ul>
              <div className="mt-6">
                <Button asChild className="w-full" data-testid="button-footer-cta">
                  <a href="#booking">Get Free Estimate</a>
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} RenovatePro. All rights reserved. Licensed & Insured.</p>
            <Link href="/admin">
              <a className="text-xs hover:text-primary transition-colors mt-2 inline-block">Admin Dashboard</a>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
