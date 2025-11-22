import { useEffect } from "react";
import { useLocation, Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Calendar, Clock, Mail, Phone, MapPin, Wrench, Home, FileText } from "lucide-react";

export default function Confirmation() {
  const [, setLocation] = useLocation();
  
  useEffect(() => {
    const appointmentData = sessionStorage.getItem("lastAppointment");
    if (!appointmentData) {
      setLocation("/");
    }
  }, [setLocation]);

  const appointmentData = sessionStorage.getItem("lastAppointment");
  if (!appointmentData) {
    return null;
  }

  const appointment = JSON.parse(appointmentData);

  const handleAddToCalendar = () => {
    const title = `Home Renovation Consultation - ${appointment.serviceType}`;
    const details = `Consultation with RenovatePro\n\nService: ${appointment.serviceType}\nProject Details: ${appointment.projectDetails}\n\nContact: ${appointment.phone}`;
    const location = appointment.address;
    
    const startDate = new Date(appointment.preferredDate + " " + appointment.preferredTime);
    const endDate = new Date(startDate.getTime() + 60 * 60 * 1000);
    
    const formatDate = (date: Date) => {
      return date.toISOString().replace(/-|:|\.\d+/g, "");
    };
    
    const calendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${formatDate(startDate)}/${formatDate(endDate)}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
    
    window.open(calendarUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/10 mb-4">
            <CheckCircle2 className="w-10 h-10 text-green-600 dark:text-green-400" />
          </div>
          <h1 className="text-4xl font-semibold mb-2" data-testid="text-confirmation-title">Appointment Requested!</h1>
          <p className="text-lg text-muted-foreground">
            We've received your consultation request and will contact you shortly to confirm.
          </p>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Appointment Details</CardTitle>
              <Badge className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20">
                Pending Confirmation
              </Badge>
            </div>
            <CardDescription>
              Please review your consultation request details below
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground mb-2">
                    <Calendar className="h-4 w-4" />
                    Date & Time
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-semibold" data-testid="text-appointment-date">{appointment.preferredDate}</span>
                    <span className="text-muted-foreground">at</span>
                    <span className="text-lg font-semibold" data-testid="text-appointment-time">{appointment.preferredTime}</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground mb-2">
                    <Wrench className="h-4 w-4" />
                    Service Type
                  </div>
                  <p className="font-medium" data-testid="text-service-type">{appointment.serviceType}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground mb-2">
                    <Mail className="h-4 w-4" />
                    Email
                  </div>
                  <p data-testid="text-email">{appointment.email}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground mb-2">
                    <Phone className="h-4 w-4" />
                    Phone
                  </div>
                  <p data-testid="text-phone">{appointment.phone}</p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground mb-2">
                <MapPin className="h-4 w-4" />
                Project Address
              </div>
              <p data-testid="text-address">{appointment.address}</p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-muted-foreground mb-2">
                <FileText className="h-4 w-4" />
                Project Details
              </div>
              <p className="text-sm leading-relaxed" data-testid="text-project-details">{appointment.projectDetails}</p>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button 
            onClick={handleAddToCalendar} 
            variant="outline" 
            className="flex-1"
            data-testid="button-add-to-calendar"
          >
            <Calendar className="mr-2 h-4 w-4" />
            Add to Calendar
          </Button>
          <Button asChild className="flex-1" data-testid="button-back-home">
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Return to Home
            </Link>
          </Button>
        </div>

        <div className="mt-8 p-6 bg-card rounded-lg border">
          <h3 className="font-semibold mb-2">What happens next?</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
              <span>You'll receive a confirmation email at <strong>{appointment.email}</strong></span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
              <span>Our team will call you at <strong>{appointment.phone}</strong> within 24 hours</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
              <span>We'll discuss your project details and provide a free estimate</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
