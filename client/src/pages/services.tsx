import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { type Service } from "@shared/schema";
import { DollarSign, Clock, ArrowRight } from "lucide-react";

export default function Services() {
  const { data: services, isLoading } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const formatPrice = (cents: number) => {
    return (cents / 100).toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-bold hover-elevate" data-testid="link-home">
              HomeReno
            </Link>
            <Button asChild variant="outline" data-testid="button-book">
              <Link href="/">← Back to Home</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Services Section */}
      <main className="max-w-6xl mx-auto px-4 py-16">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-4" data-testid="text-services-title">Our Services</h1>
          <p className="text-lg text-muted-foreground" data-testid="text-services-description">
            Explore our comprehensive range of home renovation services
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader className="h-32 bg-muted" />
              </Card>
            ))}
          </div>
        ) : services && services.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card key={service.id} className="hover-elevate flex flex-col" data-testid={`card-service-${service.id}`}>
                <CardHeader>
                  <CardTitle className="text-xl">{service.name}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col justify-between">
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center gap-2 text-sm" data-testid={`text-price-${service.id}`}>
                      <DollarSign className="h-4 w-4 text-primary" />
                      <span className="font-semibold">{formatPrice(service.estimatedPrice)}</span>
                      <span className="text-muted-foreground">estimated</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm" data-testid={`text-days-${service.id}`}>
                      <Clock className="h-4 w-4 text-primary" />
                      <span className="font-semibold">{service.estimatedDays}</span>
                      <span className="text-muted-foreground">
                        day{service.estimatedDays !== 1 ? "s" : ""}
                      </span>
                    </div>
                  </div>
                  <Button asChild className="w-full" data-testid={`button-book-${service.id}`}>
                    <Link href="/">
                      Book Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <p className="text-muted-foreground" data-testid="text-no-services">
              No services available yet. Check back soon!
            </p>
          </Card>
        )}
      </main>
    </div>
  );
}
