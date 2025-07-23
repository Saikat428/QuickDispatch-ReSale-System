import { Navigation } from "@/components/Navigation";
import { QuickDealCard } from "@/components/QuickDealCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Zap, Leaf, DollarSign } from "lucide-react";
import { useState } from "react";

const mockDeals = [
  {
    id: "1",
    restaurant: "Bella's Italian Kitchen",
    dish: "Margherita Pizza",
    originalPrice: 18.99,
    discountedPrice: 13.29,
    discount: 30,
    timeLeft: 8,
    distance: "0.8 km",
    rating: 4.5,
    image: "/placeholder.svg",
    tags: ["Hot", "Vegetarian", "Fresh"]
  },
  {
    id: "2",
    restaurant: "Spice Garden",
    dish: "Chicken Biryani",
    originalPrice: 15.50,
    discountedPrice: 10.85,
    discount: 30,
    timeLeft: 12,
    distance: "1.2 km",
    rating: 4.7,
    image: "/placeholder.svg",
    tags: ["Spicy", "Large Portion"]
  },
  {
    id: "3",
    restaurant: "Fresh Sushi Co",
    dish: "Salmon Roll Set",
    originalPrice: 24.99,
    discountedPrice: 17.49,
    discount: 30,
    timeLeft: 5,
    distance: "0.5 km",
    rating: 4.8,
    image: "/placeholder.svg",
    tags: ["Premium", "Fresh", "Limited"]
  },
  {
    id: "4",
    restaurant: "Green Bowl Cafe",
    dish: "Buddha Bowl",
    originalPrice: 12.99,
    discountedPrice: 9.09,
    discount: 30,
    timeLeft: 15,
    distance: "1.5 km",
    rating: 4.3,
    image: "/placeholder.svg",
    tags: ["Healthy", "Vegan", "Organic"]
  }
];

const QuickDeals = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="min-h-screen bg-background">
      <Navigation userType="customer" />
      
      <div className="container mx-auto p-6 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-2">
            <Zap className="w-6 h-6 text-primary" />
            <h1 className="text-3xl font-bold">QuickDeals</h1>
            <Badge variant="secondary" className="text-sm">
              Live
            </Badge>
          </div>
          <p className="text-muted-foreground text-lg">
            Fresh food from canceled orders at amazing discounts
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gradient-to-r from-success/10 to-success/5 p-4 rounded-lg border border-success/20">
            <div className="flex items-center space-x-2">
              <Leaf className="w-5 h-5 text-success" />
              <span className="font-semibold text-success">Food Saved Today</span>
            </div>
            <p className="text-2xl font-bold text-success">127 meals</p>
          </div>
          
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-4 rounded-lg border border-primary/20">
            <div className="flex items-center space-x-2">
              <DollarSign className="w-5 h-5 text-primary" />
              <span className="font-semibold text-primary">Revenue Recovered</span>
            </div>
            <p className="text-2xl font-bold text-primary">$2,340</p>
          </div>
          
          <div className="bg-gradient-to-r from-accent/10 to-accent/5 p-4 rounded-lg border border-accent/20">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-accent-foreground" />
              <span className="font-semibold text-accent-foreground">Active Deals</span>
            </div>
            <p className="text-2xl font-bold text-accent-foreground">{mockDeals.length}</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search for food, restaurants..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline" className="shrink-0">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        {/* QuickDeals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockDeals.map((deal) => (
            <QuickDealCard key={deal.id} deal={deal} />
          ))}
        </div>

        {/* Empty State for Search */}
        {searchTerm && mockDeals.length === 0 && (
          <div className="text-center py-12">
            <Zap className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No deals found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or check back later for new QuickDeals
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuickDeals;