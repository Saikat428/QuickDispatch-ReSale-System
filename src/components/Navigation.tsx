import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Home, ShoppingBag, BarChart3, Truck, Utensils } from "lucide-react";
import { useLocation, Link } from "react-router-dom";

interface NavigationProps {
  userType: 'customer' | 'restaurant' | 'rider' | 'admin';
}

export const Navigation = ({ userType }: NavigationProps) => {
  const location = useLocation();

  const getNavItems = () => {
    switch (userType) {
      case 'customer':
        return [
          { path: '/', icon: Home, label: 'Home' },
          { path: '/quickdeals', icon: ShoppingBag, label: 'QuickDeals', badge: '3' },
          { path: '/orders', icon: Utensils, label: 'My Orders' },
        ];
      case 'restaurant':
        return [
          { path: '/restaurant', icon: Home, label: 'Dashboard' },
          { path: '/restaurant/orders', icon: Utensils, label: 'Orders' },
          { path: '/restaurant/analytics', icon: BarChart3, label: 'Analytics' },
        ];
      case 'rider':
        return [
          { path: '/rider', icon: Home, label: 'Dashboard' },
          { path: '/rider/deliveries', icon: Truck, label: 'Deliveries' },
        ];
      case 'admin':
        return [
          { path: '/admin', icon: Home, label: 'Dashboard' },
          { path: '/admin/analytics', icon: BarChart3, label: 'Analytics' },
          { path: '/quickdeals', icon: ShoppingBag, label: 'QuickDeals' },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <nav className="flex items-center justify-between p-4 bg-card border-b border-border">
      <div className="flex items-center space-x-2">
        <div className="text-xl font-bold text-primary">QDR System</div>
        <Badge variant="secondary" className="text-xs">Prototype</Badge>
      </div>
      
      <div className="flex items-center space-x-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link key={item.path} to={item.path}>
              <Button 
                variant={isActive ? "default" : "ghost"} 
                size="sm"
                className="relative"
              >
                <Icon className="w-4 h-4 mr-2" />
                {item.label}
                {item.badge && (
                  <Badge 
                    variant="destructive" 
                    className="ml-2 text-xs px-1 py-0 min-w-5 h-5"
                  >
                    {item.badge}
                  </Badge>
                )}
              </Button>
            </Link>
          );
        })}
        
        <Button variant="ghost" size="sm" className="relative">
          <Bell className="w-4 h-4" />
          <Badge 
            variant="destructive" 
            className="absolute -top-1 -right-1 text-xs px-1 py-0 min-w-5 h-5"
          >
            2
          </Badge>
        </Button>
      </div>
    </nav>
  );
};