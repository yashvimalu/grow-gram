import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Leaf, TrendingUp, Clock, Users, ArrowRight, LogOut, Menu, PieChart, DollarSign } from 'lucide-react';
import { sampleTransactions, vendors, type Transaction, type Vendor } from '@shared/data';
import Chatbot from '@/components/Chatbot';

export default function Dashboard() {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState('');
  const [greenCredits, setGreenCredits] = useState(1250);
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([]);
  const [matchSuggestions, setMatchSuggestions] = useState<Vendor[]>([]);
  const [portfolio, setPortfolio] = useState<any[]>([]);
  const [portfolioValue, setPortfolioValue] = useState(0);
  const [portfolioReturn, setPortfolioReturn] = useState(0);

  useEffect(() => {
    const email = localStorage.getItem('userEmail');
    const userType = localStorage.getItem('userType');
    
    if (!email || userType !== 'individual') {
      navigate('/login');
      return;
    }
    
    setUserEmail(email);
    setRecentTransactions(sampleTransactions.slice(0, 3));
    setMatchSuggestions(vendors.slice(0, 3));

    // Load portfolio data
    const savedPortfolio = JSON.parse(localStorage.getItem('userPortfolio') || '[]');

    // Simulate growth over time for portfolio items
    const updatedPortfolio = savedPortfolio.map((investment: any) => {
      const daysSinceInvestment = Math.floor(
        (new Date().getTime() - new Date(investment.investedDate || new Date()).getTime()) / (1000 * 60 * 60 * 24)
      );

      const volatility = investment.risk === 'High' ? 0.1 : investment.risk === 'Medium' ? 0.05 : 0.02;
      const dailyGrowthRate = ((investment.expectedReturn || 5) / 100) / 365;
      const randomFactor = 1 + (Math.random() - 0.5) * volatility;

      const growthMultiplier = Math.pow(1 + dailyGrowthRate, daysSinceInvestment) * randomFactor;
      const currentValue = (investment.suggestedAmount || 1000) * growthMultiplier;

      return {
        ...investment,
        currentValue: Math.round(currentValue * 100) / 100
      };
    });

    setPortfolio(updatedPortfolio.slice(0, 3)); // Show top 3 investments

    // Calculate portfolio totals
    const invested = updatedPortfolio.reduce((sum: number, inv: any) => sum + (inv.suggestedAmount || 0), 0);
    const current = updatedPortfolio.reduce((sum: number, inv: any) => sum + (inv.currentValue || 0), 0);

    setPortfolioValue(current);
    setPortfolioReturn(current - invested);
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
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">GrowGram</h1>
                <p className="text-sm text-gray-500">Individual Dashboard</p>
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
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back!</h2>
          <p className="text-gray-600">Track your green impact and discover new sustainable opportunities.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Green Credits</CardTitle>
              <Leaf className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{greenCredits.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Balance</CardTitle>
              <Leaf className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{greenCredits.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+8.5% from last month</p>
            </CardContent>
          </Card>


          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">3 this week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Match Score</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">87%</div>
              <p className="text-xs text-muted-foreground">Above average</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Transactions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Recent Transactions
              <Button variant="outline" size="sm" asChild>
                <Link to="/transactions">View All</Link>
              </Button>
            </CardTitle>
            <CardDescription>Your latest green credit activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentTransactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="bg-success/10 rounded-full p-2">
                      <TrendingUp className="h-4 w-4 text-success" />
                    </div>
                    <div>
                      <p className="font-medium">{transaction.description}</p>
                      <p className="text-sm text-muted-foreground">{transaction.date}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/investment">Invest</Link>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/investment">Encash</Link>
                  </Button>
                  <div className="text-right">
                    <Badge variant="secondary" className="mb-1">
                      +{transaction.greenCreditsEarned} credits
                    </Badge>
                    <p className="text-sm text-muted-foreground">${transaction.amount}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Match Suggestions */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Recommended Matches
              <Button variant="outline" size="sm" asChild>
                <Link to="/match">
                  Explore All
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </CardTitle>
            <CardDescription>Vendors that match your sustainability preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {matchSuggestions.map((vendor) => (
                <div key={vendor.id} className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-sm">{vendor.name}</h3>
                    <Badge variant="outline" className="text-xs">
                      {vendor.category}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{vendor.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      <Leaf className="h-3 w-3 text-primary" />
                      <span className="text-xs font-medium">{vendor.greenCreditScore}</span>
                    </div>
                    <Button size="sm" variant="outline" asChild>
                      <Link to={`/vendor/${vendor.id}`}>View</Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Portfolio Overview */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Portfolio Overview
              <Button variant="outline" size="sm" asChild>
                <Link to="/portfolio">
                  View Full Portfolio
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </CardTitle>
            <CardDescription>Your green investment performance at a glance</CardDescription>
          </CardHeader>
          <CardContent>
            {portfolio.length > 0 ? (
              <>
                {/* Portfolio Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Portfolio Value</span>
                    </div>
                    <div className="text-xl font-bold">${portfolioValue.toLocaleString()}</div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Total Return</span>
                    </div>
                    <div className={`text-xl font-bold ${portfolioReturn >= 0 ? 'text-success' : 'text-destructive'}`}>
                      {portfolioReturn >= 0 ? '+' : ''}${portfolioReturn.toLocaleString()}
                    </div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-1">
                      <PieChart className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Investments</span>
                    </div>
                    <div className="text-xl font-bold">{portfolio.length}</div>
                  </div>
                </div>

                {/* Recent Investments */}
                <div className="space-y-3">
                  <h4 className="font-medium">Recent Investments</h4>
                  {portfolio.map((investment, index) => {
                    const returnValue = (investment.currentValue || 0) - (investment.suggestedAmount || 0);
                    const isPositive = returnValue >= 0;

                    return (
                      <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="bg-primary/10 rounded-full p-2">
                            <Leaf className="h-3 w-3 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-sm">{investment.name || `Investment ${index + 1}`}</p>
                            <p className="text-xs text-muted-foreground">
                              {investment.risk || 'Medium'} Risk • {investment.growth || 'Moderate'} Growth
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-sm">${(investment.currentValue || 0).toLocaleString()}</p>
                          <p className={`text-xs ${isPositive ? 'text-success' : 'text-destructive'}`}>
                            {isPositive ? '+' : ''}${returnValue.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <div className="bg-muted rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                  <PieChart className="h-6 w-6 text-muted-foreground" />
                </div>
                <h4 className="font-medium mb-2">No investments yet</h4>
                <p className="text-sm text-muted-foreground mb-4">Start building your green portfolio today</p>
                <Button size="sm" asChild>
                  <Link to="/investment">Get Investment Recommendations</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span>Investment Plans</span>
              </CardTitle>
              <CardDescription>Grow your green credits with smart investments</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" asChild>
                <Link to="/investment">Explore Investment Options</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-primary" />
                <span>Find Vendors</span>
              </CardTitle>
              <CardDescription>Discover sustainable vendors and earn credits</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline" asChild>
                <Link to="/match">Browse Vendors</Link>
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