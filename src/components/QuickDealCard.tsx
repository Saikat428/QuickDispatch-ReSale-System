import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Star, Zap } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface QuickDeal {
  id: string;
  restaurant: string;
  dish: string;
  originalPrice: number;
  discountedPrice: number;
  discount: number;
  timeLeft: number;
  distance: string;
  rating: number;
  image: string;
  tags: string[];
}

interface QuickDealCardProps {
  deal: QuickDeal;
}

export const QuickDealCard = ({ deal }: QuickDealCardProps) => {
  const [claimed, setClaimed] = useState(false);
  const { toast } = useToast();

  const handleClaim = () => {
    setClaimed(true);
    toast({
      title: "QuickDeal Claimed! 🎉",
      description: `${deal.dish} from ${deal.restaurant} is being prepared for delivery!`,
    });
  };

  const formatTime = (minutes: number) => {
    return `${minutes}m left`;
  };

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200 relative overflow-hidden">
      <div className="absolute top-2 right-2 z-10">
        <Badge variant="destructive" className="bg-accent text-accent-foreground">
          -{deal.discount}%
        </Badge>
      </div>
      
      <CardHeader className="p-0">
        <div className="relative h-32 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
          <Zap className="w-8 h-8 text-primary" />
          <div className="absolute bottom-2 left-2">
            <Badge variant="secondary" className="text-xs">
              <Clock className="w-3 h-3 mr-1" />
              {formatTime(deal.timeLeft)}
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-4">
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold text-lg leading-tight">{deal.dish}</h3>
            <p className="text-sm text-muted-foreground">{deal.restaurant}</p>
          </div>
          
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Star className="w-4 h-4 mr-1 text-warning fill-current" />
              {deal.rating}
            </div>
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              {deal.distance}
            </div>
          </div>
          
          <div className="flex flex-wrap gap-1">
            {deal.tags.map((tag, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
          
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-primary">
                  ${deal.discountedPrice}
                </span>
                <span className="text-sm text-muted-foreground line-through">
                  ${deal.originalPrice}
                </span>
              </div>
              <p className="text-xs text-success">
                Save ${(deal.originalPrice - deal.discountedPrice).toFixed(2)}
              </p>
            </div>
            
            <Button 
              onClick={handleClaim}
              disabled={claimed}
              className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
            >
              {claimed ? "Claimed!" : "Claim Deal"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};