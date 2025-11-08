import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { getTimeBasedGreeting } from '@/utils/greeting';
import { ShoppingBag, Wallet, User, TrendingUp, Star } from 'lucide-react';

const UserHome = () => {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  const greeting = getTimeBasedGreeting(user.name);

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Greeting */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">{greeting}</h1>
          <p className="text-muted-foreground">Welcome back to CollegeVendors!</p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Wallet Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Wallet className="h-8 w-8 text-primary" />
                <p className="text-3xl font-bold">${user.wallet.toFixed(2)}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Favorite Vendors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Star className="h-8 w-8 text-primary" />
                <p className="text-3xl font-bold">{user.favorites.length}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-8 w-8 text-primary" />
                <p className="text-3xl font-bold">0</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Account Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <User className="h-8 w-8 text-success" />
                <p className="text-lg font-semibold text-success">Active</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5" />
                Browse Vendors
              </CardTitle>
              <CardDescription>Discover and shop from verified campus vendors</CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/vendors">
                <Button className="w-full" variant="hero">
                  Shop Now
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="h-5 w-5" />
                Manage Wallet
              </CardTitle>
              <CardDescription>Add funds and view your transaction history</CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/wallet">
                <Button className="w-full" variant="outline">
                  View Wallet
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest transactions and interactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12">
              <p className="text-muted-foreground">No recent activity yet</p>
              <p className="text-sm text-muted-foreground mt-2">
                Start shopping to see your activity here!
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UserHome;
