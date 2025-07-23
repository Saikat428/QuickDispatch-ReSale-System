import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Truck, 
  MapPin, 
  Clock, 
  DollarSign,
  Navigation as NavigationIcon,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

const RiderDashboard = () => {
  const activeDeliveries = [
    {
      id: "D001",
      type: "regular",
      restaurant: "Bella's Italian Kitchen",
      dish: "Seafood Pasta",
      customer: "John D.",
      address: "123 Oak Street",
      status: "pickup_ready",
      earnings: 8.50,
      distance: "2.3 km",
      timeEstimate: "15 min"
    },
    {
      id: "D002",
      type: "quickdeal",
      restaurant: "Spice Garden", 
      dish: "Chicken Biryani",
      customer: "Sarah M.",
      address: "456 Pine Avenue",
      status: "reassigned",
      earnings: 6.75,
      distance: "1.8 km",
      timeEstimate: "12 min",
      originalCustomer: "Mike R."
    }
  ];

  const recentReassignments = [
    {
      id: "R001",
      dish: "Margherita Pizza",
      from: "Mike R. - 789 Elm St",
      to: "Lisa K. - 321 Maple Ave",
      bonus: 2.00,
      time: "5 min ago"
    },
    {
      id: "R002", 
      dish: "Sushi Roll Set",
      from: "Tom B. - 654 Cedar Rd",
      to: "Alex P. - 987 Birch Ln",
      bonus: 1.50,
      time: "12 min ago"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation userType="rider" />
      
      <div className="container mx-auto p-6 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Rider Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back, Alex! You have 2 active deliveries
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today's Earnings</CardTitle>
              <DollarSign className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">$127.50</div>
              <p className="text-xs text-muted-foreground">
                Including $15 QDR bonuses
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Deliveries</CardTitle>
              <Truck className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">23</div>
              <p className="text-xs text-muted-foreground">
                3 were QuickDeal reassignments
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Delivery Time</CardTitle>
              <Clock className="h-4 w-4 text-accent-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">18 min</div>
              <p className="text-xs text-muted-foreground">
                2 min faster than average
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">QDR Bonus</CardTitle>
              <Badge className="h-4 w-4 text-xs p-0 flex items-center justify-center">QDR</Badge>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">$15.00</div>
              <p className="text-xs text-muted-foreground">
                From 3 reassignments today
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Active Deliveries */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Truck className="w-5 h-5" />
              <span>Active Deliveries</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeDeliveries.map((delivery) => (
                <div key={delivery.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-medium">{delivery.dish}</h3>
                        {delivery.type === "quickdeal" && (
                          <Badge variant="secondary" className="text-xs">
                            QuickDeal
                          </Badge>
                        )}
                        {delivery.status === "reassigned" && (
                          <Badge variant="outline" className="text-xs">
                            Reassigned
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{delivery.restaurant}</p>
                      
                      {delivery.type === "quickdeal" && (
                        <div className="mt-2 p-2 bg-accent/10 border border-accent/20 rounded text-xs">
                          <AlertTriangle className="w-3 h-3 inline mr-1" />
                          Reassigned from {delivery.originalCustomer} to {delivery.customer}
                        </div>
                      )}
                    </div>
                    
                    <div className="text-right">
                      <div className="text-lg font-semibold text-success">
                        ${delivery.earnings}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {delivery.distance} • {delivery.timeEstimate}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{delivery.address}</span>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <NavigationIcon className="w-4 h-4 mr-1" />
                        Navigate
                      </Button>
                      <Button size="sm">
                        {delivery.status === "pickup_ready" ? "Pickup" : "Deliver"}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Reassignments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-success" />
              <span>Recent QDR Reassignments</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentReassignments.map((reassignment) => (
                <div key={reassignment.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="font-medium">{reassignment.dish}</div>
                    <div className="text-sm text-muted-foreground">
                      From: {reassignment.from}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      To: {reassignment.to}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-success font-medium">
                      +${reassignment.bonus} bonus
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {reassignment.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RiderDashboard;