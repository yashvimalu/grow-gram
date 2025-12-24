import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Search, Filter, Leaf, MapPin, Star, TrendingUp } from 'lucide-react';
import { vendors, enterprises, type Vendor, type Enterprise } from '@shared/data';

export default function Match() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('greenScore');
  const [matchType, setMatchType] = useState<'vendors' | 'enterprises'>('vendors');
  const [filteredVendors, setFilteredVendors] = useState<Vendor[]>([]);
  const [filteredEnterprises, setFilteredEnterprises] = useState<Enterprise[]>([]);

  useEffect(() => {
    const userType = localStorage.getItem('userType');
    if (userType !== 'individual') {
      navigate('/login');
      return;
    }

    // Filter and sort vendors
    let filtered = vendors.filter(vendor => {
      const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          vendor.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          vendor.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || vendor.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    if (sortBy === 'greenScore') {
      filtered.sort((a, b) => b.greenCreditScore - a.greenCreditScore);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.sustainabilityRating - a.sustainabilityRating);
    } else if (sortBy === 'credits') {
      filtered.sort((a, b) => b.totalCreditsEarned - a.totalCreditsEarned);
    }

    setFilteredVendors(filtered);

    // Filter enterprises for potential partnerships
    const enterpriseFiltered = enterprises.filter(enterprise => {
      const matchesSearch = enterprise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          enterprise.industry.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    }).sort((a, b) => b.greenCreditScore - a.greenCreditScore);

    setFilteredEnterprises(enterpriseFiltered);
  }, [searchTerm, selectedCategory, sortBy, navigate]);

  const categories = ['Solar Energy', 'Wind Power', 'Electric Vehicles', 'Sustainable Food', 'Green Building', 'Waste Management', 'Water Conservation', 'Carbon Capture'];

  const handleConnect = (id: string, type: 'vendor' | 'enterprise') => {
    // Navigate to transaction flow
    navigate(`/transaction/${type}/${id}`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/dashboard">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Link>
              </Button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Find Matches</h1>
                <p className="text-sm text-gray-500">Discover sustainable partners</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Filter className="h-5 w-5" />
              <span>Search & Filter</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="h-4 w-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, category, or description..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>{category}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="greenScore">Green Credit Score</SelectItem>
                  <SelectItem value="rating">Sustainability Rating</SelectItem>
                  <SelectItem value="credits">Total Credits</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Match Type Toggle */}
            <div className="flex bg-muted rounded-lg p-1">
              <button
                onClick={() => setMatchType('vendors')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  matchType === 'vendors' 
                    ? 'bg-white text-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Vendors ({filteredVendors.length})
              </button>
              <button
                onClick={() => setMatchType('enterprises')}
                className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                  matchType === 'enterprises' 
                    ? 'bg-white text-foreground shadow-sm' 
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Enterprises ({filteredEnterprises.length})
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Results Grid */}
        {matchType === 'vendors' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVendors.map((vendor) => (
              <Card key={vendor.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{vendor.name}</CardTitle>
                      <CardDescription className="flex items-center mt-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        {vendor.location}
                      </CardDescription>
                    </div>
                    <Badge variant="outline">{vendor.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">{vendor.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center text-muted-foreground">
                        <Leaf className="h-3 w-3 mr-1" />
                        Green Score
                      </span>
                      <span className="font-semibold text-primary">{vendor.greenCreditScore}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center text-muted-foreground">
                        <Star className="h-3 w-3 mr-1" />
                        Rating
                      </span>
                      <span className="font-semibold">★ {vendor.sustainabilityRating}/5</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center text-muted-foreground">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        Total Credits
                      </span>
                      <span className="font-semibold">{vendor.totalCreditsEarned.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Button 
                      className="w-full" 
                      onClick={() => handleConnect(vendor.id, 'vendor')}
                    >
                      Connect & Transact
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEnterprises.map((enterprise) => (
              <Card key={enterprise.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{enterprise.name}</CardTitle>
                      <CardDescription className="flex items-center mt-1">
                        <MapPin className="h-3 w-3 mr-1" />
                        {enterprise.location}
                      </CardDescription>
                    </div>
                    <Badge variant="outline">{enterprise.industry}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">{enterprise.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center text-muted-foreground">
                        <Leaf className="h-3 w-3 mr-1" />
                        Green Score
                      </span>
                      <span className="font-semibold text-primary">{enterprise.greenCreditScore}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Company Size</span>
                      <Badge variant="secondary" className="text-xs">
                        {enterprise.size.charAt(0).toUpperCase() + enterprise.size.slice(1)}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Carbon Footprint</span>
                      <span className="font-semibold">{enterprise.carbonFootprint} tons</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Button 
                      className="w-full" 
                      onClick={() => handleConnect(enterprise.id, 'enterprise')}
                    >
                      Partner & Collaborate
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Empty State */}
        {((matchType === 'vendors' && filteredVendors.length === 0) || 
          (matchType === 'enterprises' && filteredEnterprises.length === 0)) && (
          <div className="text-center py-12">
            <div className="bg-muted rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No matches found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search criteria or explore different categories.</p>
            <Button variant="outline" onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
            }}>
              Clear Filters
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
