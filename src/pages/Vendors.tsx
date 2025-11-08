import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import VendorCard from '@/components/VendorCard';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import vendorsData from '@/data/vendors.json';
import productsData from '@/data/products.json';
import { Search } from 'lucide-react';
import { toast } from 'sonner';

const Vendors = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [reportVendor, setReportVendor] = useState<any>(null);



  const storedProducts = localStorage.getItem('products');
  const productsDataToUse = storedProducts ? JSON.parse(storedProducts) : productsData;
  const approvedProducts = productsDataToUse.filter((p: any) => p.status === 'approved');
  const categories = ['all', ...Array.from(new Set(vendorsData.map(v => v.category)))];
  const locations = ['all', ...Array.from(new Set(vendorsData.map(v => v.location)))];

  const filteredVendors = vendorsData.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || vendor.category === categoryFilter;
    const matchesLocation = locationFilter === 'all' || vendor.location === locationFilter;
    return matchesSearch && matchesCategory && matchesLocation;
  });

  const handleViewDetails = (vendor: any) => {
    navigate(`/vendors/${vendor.id}`);
  };

  const handleReport = () => {
    toast.success('Report submitted. Admin will review shortly.');
    setReportVendor(null);
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Browse Vendors</h1>

        {/* Search and Filters */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search vendors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map(cat => (
                <SelectItem key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={locationFilter} onValueChange={setLocationFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              {locations.map(loc => (
                <SelectItem key={loc} value={loc}>
                  {loc.charAt(0).toUpperCase() + loc.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Vendor Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVendors.map(vendor => (
            <VendorCard
              key={vendor.id}
              vendor={vendor}
              onViewDetails={() => handleViewDetails(vendor)}
              onReport={() => setReportVendor(vendor)}
            />
          ))}
        </div>

        {filteredVendors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No vendors found matching your criteria</p>
          </div>
        )}
      </div>

      {/* Report Dialog */}
      <AlertDialog open={!!reportVendor} onOpenChange={() => setReportVendor(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Report Vendor</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to report <strong>{reportVendor?.name}</strong>?
              This will notify the admin team who will investigate the issue.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleReport}>Report</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default Vendors;
