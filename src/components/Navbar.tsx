import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { useTheme } from '@/contexts/ThemeContext';
import { Moon, Sun, ShoppingBag, User, Home, Info, Mail, LogOut, Wallet, Shield, Menu, X, ShoppingCart, Plus, Minus, Trash2 } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const { getCartItems, getTotalPrice, getCartItemCount, updateQuantity, removeFromCart } = useCart();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const cartItemCount = getCartItemCount();
  const cartItems = getCartItems();
  const totalPrice = getTotalPrice();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <ShoppingBag className="h-6 w-6 text-primary" />
            <span className="text-[#28a745] text-1.5rem font-bold ml-2">CollegeVendors</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {isAuthenticated && user?.role === 'student' && (
              <>
                <Link to="/vendors" className={`flex items-center gap-2 transition-colors ${isActive('/vendors') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                  <ShoppingBag className="h-4 w-4" />
                  Vendors
                </Link>
                <Link to="/wallet" className={`flex items-center gap-2 transition-colors ${isActive('/wallet') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                  <Wallet className="h-4 w-4" />
                  Wallet
                </Link>
                <Link to="/profile" className={`flex items-center gap-2 transition-colors ${isActive('/profile') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                  <User className="h-4 w-4" />
                  Profile
                </Link>
              </>
            )}
            {isAuthenticated && user?.role === 'vendor' && (
              <>
                <Link to="/vendor-dashboard" className={`flex items-center gap-2 transition-colors ${isActive('/vendor-dashboard') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                  <ShoppingBag className="h-4 w-4" />
                  Dashboard
                </Link>
                <Link to="/wallet" className={`flex items-center gap-2 transition-colors ${isActive('/wallet') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                  <Wallet className="h-4 w-4" />
                  Wallet
                </Link>
                <Link to="/profile" className={`flex items-center gap-2 transition-colors ${isActive('/profile') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                  <User className="h-4 w-4" />
                  Profile
                </Link>
              </>
            )}
            {isAuthenticated && user?.role === 'admin' && (
              <>
                <Link to="/admin" className={`flex items-center gap-2 transition-colors ${isActive('/admin') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                  <Shield className="h-4 w-4" />
                  Admin Dashboard
                </Link>
                <Link to="/vendors" className={`flex items-center gap-2 transition-colors ${isActive('/vendors') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                  <ShoppingBag className="h-4 w-4" />
                  Vendors
                </Link>
                <Link to="/profile" className={`flex items-center gap-2 transition-colors ${isActive('/profile') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                  <User className="h-4 w-4" />
                  Profile
                </Link>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={toggleTheme}>
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </Button>

            {/* Cart Button */}
            <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="relative">
                  <ShoppingCart className="h-5 w-5" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Shopping Cart</SheetTitle>
                    <SheetDescription>
                      Review your items before checkout
                    </SheetDescription>
                  </SheetHeader>
                  <div className="mt-6 space-y-4">
                    {cartItems.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">Your cart is empty</p>
                    ) : (
                      <>
                        {cartItems.map(item => (
                          <div key={item.productId} className="flex items-center gap-3">
                            <img
                              src={item.product?.image}
                              alt={item.product?.name}
                              className="w-12 h-12 rounded object-cover"
                            />
                            <div className="flex-1">
                              <p className="font-medium text-sm">{item.product?.name}</p>
                              <p className="text-sm text-muted-foreground">${item.product?.price}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="w-8 text-center">{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => removeFromCart(item.productId)}
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        ))}
                        <Separator />
                        <div className="flex justify-between items-center">
                          <span className="font-semibold">Total: ${totalPrice.toFixed(2)}</span>
                          <Button onClick={() => { setIsCartOpen(false); navigate('/checkout'); }}>
                            Checkout
                          </Button>
                        </div>
                      </>
                    )}
                  </div>
                </SheetContent>
              </Sheet>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>

            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-3">
                <span className="text-sm text-muted-foreground">
                  {user?.name}
                </span>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login">
                  <Button variant="ghost" size="sm">Login</Button>
                </Link>
                <Link to="/signup">
                  <Button variant="hero" size="sm">Sign Up</Button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background/95 backdrop-blur">
            <div className="container mx-auto px-4 py-4">
              <div className="flex flex-col gap-4">
                {isAuthenticated && user?.role === 'student' && (
                  <>
                    <Link
                      to="/vendors"
                      className={`flex items-center gap-2 transition-colors ${isActive('/vendors') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Vendors
                    </Link>
                    <Link
                      to="/wallet"
                      className={`flex items-center gap-2 transition-colors ${isActive('/wallet') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Wallet className="h-4 w-4" />
                      Wallet
                    </Link>
                    <Link
                      to="/profile"
                      className={`flex items-center gap-2 transition-colors ${isActive('/profile') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <User className="h-4 w-4" />
                      Profile
                    </Link>
                  </>
                )}
                {isAuthenticated && user?.role === 'vendor' && (
                  <>
                    <Link
                      to="/vendor-dashboard"
                      className={`flex items-center gap-2 transition-colors ${isActive('/vendor-dashboard') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Dashboard
                    </Link>
                    <Link
                      to="/wallet"
                      className={`flex items-center gap-2 transition-colors ${isActive('/wallet') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Wallet className="h-4 w-4" />
                      Wallet
                    </Link>
                    <Link
                      to="/profile"
                      className={`flex items-center gap-2 transition-colors ${isActive('/profile') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <User className="h-4 w-4" />
                      Profile
                    </Link>
                  </>
                )}
                {isAuthenticated && user?.role === 'admin' && (
                  <>
                    <Link
                      to="/admin"
                      className={`flex items-center gap-2 transition-colors ${isActive('/admin') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Shield className="h-4 w-4" />
                      Admin Dashboard
                    </Link>
                    <Link
                      to="/vendors"
                      className={`flex items-center gap-2 transition-colors ${isActive('/vendors') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Vendors
                    </Link>
                    <Link
                      to="/profile"
                      className={`flex items-center gap-2 transition-colors ${isActive('/profile') ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <User className="h-4 w-4" />
                      Profile
                    </Link>
                  </>
                )}
                {isAuthenticated && (
                  <div className="border-t border-border pt-4 mt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {user?.name}
                      </span>
                      <Button variant="outline" size="sm" onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}>
                        <LogOut className="h-4 w-4 mr-2" />
                        Logout
                      </Button>
                    </div>
                  </div>
                )}
                {!isAuthenticated && (
                  <div className="border-t border-border pt-4 mt-4 flex gap-2">
                    <Link to="/login" className="flex-1" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button variant="ghost" size="sm" className="w-full">Login</Button>
                    </Link>
                    <Link to="/signup" className="flex-1" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button variant="hero" size="sm" className="w-full">Sign Up</Button>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
