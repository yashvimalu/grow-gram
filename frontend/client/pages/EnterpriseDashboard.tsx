import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Building2, TrendingUp, Users, ArrowRight, LogOut, Leaf, ShoppingCart } from 'lucide-react';
import { sampleTransactions, vendors, type Transaction, type Vendor } from '@shared/data';
import Chatbot from '@/components/Chatbot';

export default function EnterpriseDashboard() {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState('');
  const [greenCredits, setGreenCredits] = useState(8500);
  const [pastTransactions, setPastTransactions] = useState<Transaction[]>([]);
  const [recommendedVendors, setRecommendedVendors] = useState<Vendor[]>([]);

  useEffect(() => {
    const email = localStorage.getItem('userEmail');
    const userType = localStorage.getItem('userType');
    
    if (!email || userType !== 'enterprise') {
      navigate('/login');
      return;
    }
    
    setUserEmail(email);
    setPastTransactions(sampleTransactions.slice(0, 4));
    setRecommendedVendors(vendors.slice(0, 4));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userType');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="bg-primary rounded-full p-2">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">GreenCredit</h1>
                <p className="text-sm text-gray-500">Enterprise Dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600 hidden sm:block">{userEmail}</span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Enterprise Portal</h2>
          <p className="text-gray-600">Manage your vendor relationships and sustainability initiatives.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Green Credits</CardTitle>
              <Leaf className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{greenCredits.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+8% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Credit Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">92</div>
              <p className="text-xs text-muted-foreground">Excellent rating</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Vendors</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">3 new this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$47.2K</div>
              <p className="text-xs text-muted-foreground">This quarter</p>
            </CardContent>
          </Card>
        </div>

        {/* Past Vendor Transactions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Past Vendor Transactions
              <Button variant="outline" size="sm" asChild>
                <Link to="/enterprise-transactions">View All</Link>
              </Button>
            </CardTitle>
            <CardDescription>Recent purchases and vendor collaborations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pastTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="bg-primary/10 rounded-full p-2">
                      <Building2 className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">{transaction.date}</p>
                      <Badge variant="outline" className="mt-1">
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${transaction.amount.toLocaleString()}</p>
                    <p className="text-sm text-success">+{transaction.greenCreditsEarned} credits</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Vendor Matching */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Recommended Vendors
              <Button variant="outline" size="sm" asChild>
                <Link to="/vendor-match">
                  Match Vendors
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </CardTitle>
            <CardDescription>Vendors that align with your sustainability goals and product demands</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {recommendedVendors.map((vendor) => (
                <div key={vendor.id} className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-sm">{vendor.name}</h3>
                    <Badge variant="outline" className="text-xs">
                      {vendor.category}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{vendor.description}</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Green Score:</span>
                      <span className="font-medium text-primary">{vendor.greenCreditScore}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Rating:</span>
                      <span className="font-medium">★ {vendor.sustainabilityRating}/5</span>
                    </div>
                    <Button size="sm" className="w-full mt-2" asChild>
                      <Link to={`/vendor/${vendor.id}`}>Connect</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-primary" />
                <span>Find Vendors</span>
              </CardTitle>
              <CardDescription>Search and connect with sustainable vendors</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" asChild>
                <Link to="/vendor-match">Browse Vendors</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span>Investment Plans</span>
              </CardTitle>
              <CardDescription>Explore investment opportunities for vendors</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline" asChild>
                <Link to="/enterprise-investment">View Plans</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Leaf className="h-5 w-5 text-primary" />
                <span>Sustainability Report</span>
              </CardTitle>
              <CardDescription>Track your environmental impact</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline" asChild>
                <Link to="/sustainability-report">Generate Report</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* AI Chatbot */}
      <Chatbot />
    </div>
  );
}