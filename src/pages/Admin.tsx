import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, ShoppingBag, DollarSign, AlertCircle, Package, CheckCircle, XCircle, Tag, Flag } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { getTimeBasedGreeting } from '@/utils/greeting';
import usersData from '@/data/users.json';
import vendorsData from '@/data/vendors.json';
import transactionsData from '@/data/transactions.json';
import productsData from '@/data/products.json';
import { toast } from 'sonner';

interface Product {
  id: string;
  name: string;
  vendorId: string;
  price: number;
  category: string;
  description: string;
  stock: number;
  image: string;
  status: 'pending' | 'approved' | 'rejected';
}

const Admin = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>(() => {
    const storedProducts = localStorage.getItem('products');
    return storedProducts ? JSON.parse(storedProducts) : (productsData as Product[]);
  });

  if (user?.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  const totalUsers = usersData.length;
  const totalVendors = vendorsData.length;
  const totalRevenue = transactionsData
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);
  const pendingIssues = transactionsData.filter(t => t.status === 'escrow').length;
  const pendingProducts = products.filter(p => p.status === 'pending').length;

  const handleApproveVendor = (vendorId: string) => {
    toast.success('Vendor approved successfully');
  };

  const handleSuspendVendor = (vendorId: string) => {
    toast.success('Vendor suspended');
  };

  const handleApproveProduct = (productId: string) => {
    const updatedProducts = products.map(p =>
      p.id === productId ? { ...p, status: 'approved' as const } : p
    );
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
    toast.success('Product approved');
  };

  const handleRejectProduct = (productId: string) => {
    const updatedProducts = products.map(p =>
      p.id === productId ? { ...p, status: 'rejected' as const } : p
    );
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
    toast.success('Product rejected');
  };

  const getVendorName = (vendorId: string) => {
    const vendor = vendorsData.find(v => v.id === vendorId);
    return vendor?.name || 'Unknown Vendor';
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">{getTimeBasedGreeting(user?.name || 'Admin')}</h1>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Users className="h-8 w-8 text-primary" />
                <p className="text-3xl font-bold">{totalUsers}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Vendors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-8 w-8 text-primary" />
                <p className="text-3xl font-bold">{totalVendors}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <DollarSign className="h-8 w-8 text-success" />
                <p className="text-3xl font-bold">${totalRevenue.toFixed(2)}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Issues</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <AlertCircle className="h-8 w-8 text-warning" />
                <p className="text-3xl font-bold">{pendingIssues}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Products</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Package className="h-8 w-8 text-info" />
                <p className="text-3xl font-bold">{pendingProducts}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs for different management sections */}
        <Tabs defaultValue="products" className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="products">Product Approvals</TabsTrigger>
            <TabsTrigger value="vendors">Vendor Management</TabsTrigger>
            <TabsTrigger value="tags">Verification Tags</TabsTrigger>
            <TabsTrigger value="reports">Reported Vendors</TabsTrigger>
          </TabsList>

          {/* Product Approvals Tab */}
          <TabsContent value="products">
            <Card>
              <CardHeader>
                <CardTitle>Product Approvals</CardTitle>
                <CardDescription>Review and approve vendor product submissions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {products.map((product) => (
                    <div key={product.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {getVendorName(product.vendorId)} • {product.category} • ${product.price}
                          </p>
                          <p className="text-xs text-muted-foreground">{product.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={
                          product.status === 'approved' ? 'default' : 
                          product.status === 'rejected' ? 'destructive' : 
                          'secondary'
                        }>
                          {product.status}
                        </Badge>
                        {product.status === 'pending' && (
                          <>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleApproveProduct(product.id)}
                            >
                              <CheckCircle className="h-4 w-4 mr-1" />
                              Approve
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleRejectProduct(product.id)}
                            >
                              <XCircle className="h-4 w-4 mr-1" />
                              Reject
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                  {products.length === 0 && (
                    <div className="text-center py-12">
                      <p className="text-muted-foreground">No products to review</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Vendors Management Tab */}
          <TabsContent value="vendors">
            <Card>
              <CardHeader>
                <CardTitle>Vendor Management</CardTitle>
                <CardDescription>Approve or suspend vendors</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {vendorsData.map((vendor) => (
                    <div key={vendor.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <img 
                          src={vendor.image} 
                          alt={vendor.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-medium">{vendor.name}</p>
                          <p className="text-sm text-muted-foreground">{vendor.category} • {vendor.location}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={vendor.verified ? 'default' : 'secondary'}>
                          {vendor.verified ? '✓ Verified' : 'Pending'}
                        </Badge>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleApproveVendor(vendor.id)}
                        >
                          Approve
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleSuspendVendor(vendor.id)}
                        >
                          Suspend
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Verification Tags Tab */}
          <TabsContent value="tags">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Tag className="h-5 w-5" />
                  Manage Verification Tags
                </CardTitle>
                <CardDescription>Assign and manage vendor verification tags</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {vendorsData.map((vendor) => (
                    <div key={vendor.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <img
                          src={vendor.image}
                          alt={vendor.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-medium">{vendor.name}</p>
                          <p className="text-sm text-muted-foreground">{vendor.category}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={vendor.verified ? 'default' : 'secondary'}>
                          {vendor.verified ? '✓ Verified' : 'Unverified'}
                        </Badge>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleApproveVendor(vendor.id)}
                        >
                          {vendor.verified ? 'Remove Tag' : 'Add Tag'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reported Vendors Tab */}
          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Flag className="h-5 w-5" />
                  Reported Vendors
                </CardTitle>
                <CardDescription>Review and handle vendor reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No reported vendors at this time</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Reports will appear here when students flag suspicious activity
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Transactions Tab */}
          <TabsContent value="transactions">
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Monitor all platform transactions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {transactionsData.slice(0, 10).map((transaction) => (
                    <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium capitalize">{transaction.type}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(transaction.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">${transaction.amount.toFixed(2)}</p>
                        <Badge variant={transaction.status === 'completed' ? 'default' : 'secondary'}>
                          {transaction.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;
