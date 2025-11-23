import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Mail, MapPin, Phone, User, Wrench, Check, X } from "lucide-react";
import { Link } from "wouter";
import { type Appointment } from "@shared/schema";
import { format } from "date-fns";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Admin() {
  const { toast } = useToast();
  
  const { data: appointments, isLoading } = useQuery<Appointment[]>({
    queryKey: ["/api/appointments"],
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      return await apiRequest("PATCH", `/api/appointments/${id}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/appointments"] });
      toast({
        title: "Status Updated",
        description: "Appointment status has been updated successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update appointment status.",
        variant: "destructive",
      });
    },
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20";
      case "confirmed":
        return "bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20";
      case "cancelled":
        return "bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20";
      default:
        return "bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-500/20";
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading appointments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <Wrench className="h-6 w-6 text-primary" />
            <h1 className="text-2xl font-semibold" data-testid="text-admin-title">Admin Dashboard</h1>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" size="sm" data-testid="button-services">
              <Link href="/admin/services">Services</Link>
            </Button>
            <Button asChild variant="outline" data-testid="button-back-home">
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-semibold mb-2">Appointments</h2>
          <p className="text-muted-foreground">
            Manage all consultation requests
          </p>
        </div>

        {!appointments || appointments.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16">
              <Calendar className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No appointments yet</h3>
              <p className="text-muted-foreground text-center mb-4">
                When clients book consultations, they'll appear here
              </p>
              <Button asChild>
                <Link href="/#booking">Go to Booking Form</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {appointments.map((appointment) => (
              <Card key={appointment.id} className="hover-elevate" data-testid={`appointment-card-${appointment.id}`}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="flex items-center gap-2 mb-2">
                        <User className="h-5 w-5" />
                        {appointment.name}
                      </CardTitle>
                      <CardDescription className="flex flex-col gap-1">
                        <span className="flex items-center gap-2">
                          <Mail className="h-4 w-4" />
                          {appointment.email}
                        </span>
                        <span className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          {appointment.phone}
                        </span>
                        <span className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {appointment.address}
                        </span>
                      </CardDescription>
                    </div>
                    <Badge className={getStatusColor(appointment.status)} data-testid={`badge-status-${appointment.id}`}>
                      {appointment.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-muted-foreground">
                        Appointment Details
                      </h4>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{appointment.preferredDate}</span>
                          <span className="text-muted-foreground">at {appointment.preferredTime}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Wrench className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{appointment.serviceType}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-muted-foreground">
                        Project Details
                      </h4>
                      <p className="text-sm leading-relaxed">{appointment.projectDetails}</p>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t space-y-4">
                    <span className="text-xs text-muted-foreground block">
                      Requested {format(new Date(appointment.createdAt), "PPp")}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {appointment.status === "pending" && (
                        <>
                          <Button 
                            size="sm" 
                            variant="default"
                            onClick={() => updateStatusMutation.mutate({ id: appointment.id, status: "confirmed" })}
                            disabled={updateStatusMutation.isPending}
                            data-testid={`button-confirm-${appointment.id}`}
                          >
                            <Check className="mr-2 h-4 w-4" />
                            Confirm
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive"
                            onClick={() => updateStatusMutation.mutate({ id: appointment.id, status: "cancelled" })}
                            disabled={updateStatusMutation.isPending}
                            data-testid={`button-cancel-${appointment.id}`}
                          >
                            <X className="mr-2 h-4 w-4" />
                            Cancel
                          </Button>
                        </>
                      )}
                      <Button variant="outline" size="sm" data-testid={`button-contact-${appointment.id}`}>
                        <Mail className="mr-2 h-4 w-4" />
                        Contact Client
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
