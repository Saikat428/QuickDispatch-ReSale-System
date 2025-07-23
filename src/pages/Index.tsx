import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Zap, 
  Leaf, 
  DollarSign, 
  TrendingUp, 
  ShoppingBag,
  Utensils,
  Truck,
  Users,
  ArrowRight,
  Clock
} from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation userType="admin" />
      
      <div className="container mx-auto p-6 max-w-7xl">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Zap className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold">QuickDispatch & ReSale System</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Transform last-minute food order cancellations into revenue opportunities. 
            Reduce waste, recover costs, and delight customers with instant QuickDeals.
          </p>
          <div className="flex items-center justify-center space-x-4 mt-6">
            <Badge variant="secondary" className="text-sm px-3 py-1">
              <Leaf className="w-4 h-4 mr-1" />
              Sustainability Focused
            </Badge>
            <Badge variant="secondary" className="text-sm px-3 py-1">
              <DollarSign className="w-4 h-4 mr-1" />
              Revenue Recovery
            </Badge>
            <Badge variant="secondary" className="text-sm px-3 py-1">
              <Clock className="w-4 h-4 mr-1" />
              Real-time Processing
            </Badge>
          </div>
        </div>

        {/* Platform Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue Recovered</CardTitle>
              <DollarSign className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">$47,320</div>
              <p className="text-xs text-muted-foreground">
                <TrendingUp className="inline w-3 h-3 mr-1" />
                +18% this month
              </p>
            </CardContent>
          </Card>

          <Card className="border-success/20 bg-gradient-to-br from-success/5 to-success/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Meals Saved</CardTitle>
              <Leaf className="h-5 w-5 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-success">2,847</div>
              <p className="text-xs text-muted-foreground">
                Zero waste achieved 12 days
              </p>
            </CardContent>
          </Card>

          <Card className="border-accent/20 bg-gradient-to-br from-accent/5 to-accent/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active QuickDeals</CardTitle>
              <Zap className="h-5 w-5 text-accent-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent-foreground">23</div>
              <p className="text-xs text-muted-foreground">
                Average: 4.2 min to sell
              </p>
            </CardContent>
          </Card>

          <Card className="border-secondary/20 bg-gradient-to-br from-secondary/5 to-secondary/10">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Recovery Rate</CardTitle>
              <TrendingUp className="h-5 w-5 text-secondary-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-secondary-foreground">82%</div>
              <p className="text-xs text-muted-foreground">
                Industry leading performance
              </p>
            </CardContent>
          </Card>
        </div>

        {/* User Type Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Link to="/quickdeals">
            <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group border-primary/20">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <ShoppingBag className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="group-hover:text-primary transition-colors">
                      Customer View
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">Browse QuickDeals</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Discover discounted meals from canceled orders with instant delivery
                </p>
                <div className="flex items-center text-primary text-sm font-medium">
                  View QuickDeals
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/restaurant">
            <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group border-success/20">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-success/10 rounded-lg">
                    <Utensils className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <CardTitle className="group-hover:text-success transition-colors">
                      Restaurant Dashboard
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">Manage recoveries</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Track revenue recovery, food waste reduction, and cancellation insights
                </p>
                <div className="flex items-center text-success text-sm font-medium">
                  View Dashboard
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link to="/rider">
            <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group border-accent/20">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <Truck className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <CardTitle className="group-hover:text-accent-foreground transition-colors">
                      Rider Interface
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">Delivery management</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-3">
                  Handle re-assignments and earn bonuses from QuickDeal deliveries
                </p>
                <div className="flex items-center text-accent-foreground text-sm font-medium">
                  View Interface
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* How It Works */}
        <Card>
          <CardHeader>
            <CardTitle className="text-center">How QDR System Works</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="p-3 bg-destructive/10 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-destructive">1</span>
                </div>
                <h3 className="font-semibold mb-2">Cancellation Detected</h3>
                <p className="text-sm text-muted-foreground">
                  Last-minute order cancellation is instantly flagged by our intelligent system
                </p>
              </div>
              
              <div className="text-center">
                <div className="p-3 bg-accent/10 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-accent-foreground">2</span>
                </div>
                <h3 className="font-semibold mb-2">QuickDeal Created</h3>
                <p className="text-sm text-muted-foreground">
                  Food is instantly listed at 30% discount for nearby hungry customers
                </p>
              </div>
              
              <div className="text-center">
                <div className="p-3 bg-success/10 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-success">3</span>
                </div>
                <h3 className="font-semibold mb-2">Revenue Recovered</h3>
                <p className="text-sm text-muted-foreground">
                  Order is re-assigned and delivered, turning waste into profit
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Index;
