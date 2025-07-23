import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  DollarSign, 
  Leaf, 
  Clock, 
  AlertCircle,
  CheckCircle,
  ArrowUp
} from "lucide-react";

const RestaurantDashboard = () => {
  const recentCancellations = [
    {
      id: "C001",
      dish: "Margherita Pizza",
      originalPrice: 18.99,
      status: "Re-sold",
      recoveredAmount: 13.29,
      timeToRecover: "3 minutes",
      customerReason: "Change of mind"
    },
    {
      id: "C002", 
      dish: "Caesar Salad",
      originalPrice: 12.50,
      status: "Re-sold",
      recoveredAmount: 8.75,
      timeToRecover: "7 minutes",
      customerReason: "Wrong address"
    },
    {
      id: "C003",
      dish: "Pasta Carbonara",
      originalPrice: 16.99,
      status: "Pending",
      recoveredAmount: 0,
      timeToRecover: "2 minutes active",
      customerReason: "Payment issue"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation userType="restaurant" />
      
      <div className="container mx-auto p-6 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Restaurant Dashboard</h1>
          <p className="text-muted-foreground">
            Bella's Italian Kitchen - QDR System Insights
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue Recovered</CardTitle>
              <DollarSign className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">$847.20</div>
              <p className="text-xs text-muted-foreground">
                <ArrowUp className="inline w-3 h-3 mr-1" />
                +12% from last week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Food Saved</CardTitle>
              <Leaf className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">47 meals</div>
              <p className="text-xs text-muted-foreground">
                This week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Recovery Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">78%</div>
              <Progress value={78} className="mt-2" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Recovery Time</CardTitle>
              <Clock className="h-4 w-4 text-accent-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4.2 min</div>
              <p className="text-xs text-muted-foreground">
                Average time to re-sell
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 text-warning" />
                <span>Recent Cancellations</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentCancellations.map((cancellation) => (
                  <div key={cancellation.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{cancellation.dish}</div>
                      <div className="text-sm text-muted-foreground">
                        Original: ${cancellation.originalPrice}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Reason: {cancellation.customerReason}
                      </div>
                    </div>
                    <div className="text-right space-y-1">
                      <Badge variant={cancellation.status === "Re-sold" ? "default" : "secondary"}>
                        {cancellation.status}
                      </Badge>
                      {cancellation.status === "Re-sold" ? (
                        <div className="text-sm text-success font-medium">
                          +${cancellation.recoveredAmount}
                        </div>
                      ) : (
                        <div className="text-sm text-muted-foreground">
                          {cancellation.timeToRecover}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-success" />
                <span>Success Stories</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <Leaf className="w-4 h-4 text-success" />
                    <span className="font-medium text-success">Zero Waste Day!</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Yesterday, all 8 canceled orders were successfully re-sold through QuickDeals
                  </p>
                </div>
                
                <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span className="font-medium text-primary">Best Recovery Time</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Your Chicken Alfredo was re-sold in just 45 seconds!
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button variant="outline">
                View Detailed Analytics
              </Button>
              <Button variant="outline">
                Download Recovery Report
              </Button>
              <Button variant="outline">
                Update Cancellation Settings
              </Button>
              <Button>
                Contact QDR Support
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RestaurantDashboard;