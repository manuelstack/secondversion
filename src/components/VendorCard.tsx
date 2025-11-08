import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, MapPin, Star, Flag } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

interface VendorCardProps {
  vendor: {
    id: string;
    name: string;
    category: string;
    location: string;
    description: string;
    verified: boolean;
    rating: number;
    image: string;
  };
  onViewDetails: () => void;
  onReport: () => void;
}

const VendorCard = ({ vendor, onViewDetails, onReport }: VendorCardProps) => {
  const { user, updateUser } = useAuth();
  const [isFavorite, setIsFavorite] = useState(user?.favorites?.includes(vendor.id) || false);

  const toggleFavorite = () => {
    if (!user) {
      toast.error('Please login to add favorites');
      return;
    }

    const newFavorites = isFavorite
      ? user.favorites.filter(id => id !== vendor.id)
      : [...user.favorites, vendor.id];

    updateUser({ favorites: newFavorites });
    setIsFavorite(!isFavorite);
    toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites');
  };

  return (
    <Card className="overflow-hidden transition-smooth hover:shadow-lg">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={vendor.image} 
          alt={vendor.name}
          className="w-full h-full object-cover transition-transform hover:scale-105"
        />
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 bg-background/80 backdrop-blur hover:bg-background"
          onClick={toggleFavorite}
        >
          <Heart className={`h-5 w-5 ${isFavorite ? 'fill-destructive text-destructive' : ''}`} />
        </Button>
      </div>

      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-semibold">{vendor.name}</h3>
              {vendor.verified && (
                <Badge variant="default" className="text-xs">✓ Verified</Badge>
              )}
            </div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="h-3 w-3" />
              {vendor.location}
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-warning text-warning" />
            <span className="text-sm font-medium">{vendor.rating}</span>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <Badge variant="secondary" className="mb-2">{vendor.category}</Badge>
        <p className="text-sm text-muted-foreground line-clamp-2">{vendor.description}</p>
      </CardContent>

      <CardFooter className="flex gap-2">
        <Button variant="default" className="flex-1" onClick={onViewDetails}>
          View Details
        </Button>
        <Button variant="outline" size="icon" onClick={onReport}>
          <Flag className="h-4 w-4" />
        </Button>
      </CardFooter>

      <div className="px-4 pb-4">
        <p className="text-xs text-muted-foreground italic">
          ⚠️ Always meet in public places and verify items before payment
        </p>
      </div>
    </Card>
  );
};

export default VendorCard;
