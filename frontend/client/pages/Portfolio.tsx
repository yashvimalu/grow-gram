import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, TrendingUp, TrendingDown, DollarSign, Calendar, Leaf, PieChart } from 'lucide-react';
import Chatbot from '@/components/Chatbot';

interface PortfolioInvestment {
  id: string;
  name: string;
  risk: 'Low' | 'Medium' | 'High';
  growth: 'Stable' | 'Moderate' | 'Aggressive';
  suggestedAmount: number;
  currentValue: number;
  expectedReturn: number;
  investedDate: string;
  duration: string;
  greenImpact: string;
}

export default function Portfolio() {
  const navigate = useNavigate();
  const [portfolio, setPortfolio] = useState<PortfolioInvestment[]>([]);
  const [totalInvested, setTotalInvested] = useState(0);
  const [totalCurrentValue, setTotalCurrentValue] = useState(0);
  const [totalReturn, setTotalReturn] = useState(0);

  useEffect(() => {
    const userType = localStorage.getItem('userType');
    if (userType !== 'individual') {
      navigate('/login');
      return;
    }

    // Load portfolio from localStorage
    const savedPortfolio = JSON.parse(localStorage.getItem('userPortfolio') || '[]');
    
    // Simulate growth over time
    const updatedPortfolio = savedPortfolio.map((investment: PortfolioInvestment) => {
      const daysSinceInvestment = Math.floor(
        (new Date().getTime() - new Date(investment.investedDate).getTime()) / (1000 * 60 * 60 * 24)
      );
      
      // Simulate market fluctuations
      const volatility = investment.risk === 'High' ? 0.1 : investment.risk === 'Medium' ? 0.05 : 0.02;
      const dailyGrowthRate = (investment.expectedReturn / 100) / 365;
      const randomFactor = 1 + (Math.random() - 0.5) * volatility;
      
      const growthMultiplier = Math.pow(1 + dailyGrowthRate, daysSinceInvestment) * randomFactor;
      const currentValue = investment.suggestedAmount * growthMultiplier;
      
      return {
        ...investment,
        currentValue: Math.round(currentValue * 100) / 100
      };
    });

    setPortfolio(updatedPortfolio);

    // Calculate totals
    const invested = updatedPortfolio.reduce((sum: number, inv: PortfolioInvestment) => sum + inv.suggestedAmount, 0);
    const current = updatedPortfolio.reduce((sum: number, inv: PortfolioInvestment) => sum + inv.currentValue, 0);
    const returnValue = current - invested;

    setTotalInvested(invested);
    setTotalCurrentValue(current);
    setTotalReturn(returnValue);
  }, [navigate]);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'text-green-600 bg-green-50 border-green-200';
      case 'Medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'High': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getReturnColor = (value: number) => {
    return value >= 0 ? 'text-success' : 'text-destructive';
  };

  const calculateReturnPercentage = (current: number, initial: number) => {
    return ((current - initial) / initial * 100).toFixed(2);
  };

  if (portfolio.length === 0) {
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
                  <h1 className="text-xl font-bold text-gray-900">My Portfolio</h1>
                  <p className="text-sm text-gray-500">Track your green investments</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Empty State */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <div className="bg-muted rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <PieChart className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No investments yet</h3>
            <p className="text-gray-600 mb-6">Start building your green portfolio with sustainable investments.</p>
            <div className="space-y-3">
              <Button asChild>
                <Link to="/investment">Explore Investment Plans</Link>
              </Button>
              <br />
              <Button variant="outline" asChild>
                <Link to="/match">Find Partners & Transact</Link>
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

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
                <h1 className="text-xl font-bold text-gray-900">My Portfolio</h1>
                <p className="text-sm text-gray-500">Track your green investments</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Portfolio Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Invested</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalInvested.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Principal amount</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Value</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalCurrentValue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">Market value today</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Return</CardTitle>
              {totalReturn >= 0 ? (
                <TrendingUp className="h-4 w-4 text-success" />
              ) : (
                <TrendingDown className="h-4 w-4 text-destructive" />
              )}
            </CardHeader>
            <CardContent>
              <div className={`text-2xl font-bold ${getReturnColor(totalReturn)}`}>
                {totalReturn >= 0 ? '+' : ''}${totalReturn.toLocaleString()}
              </div>
              <p className={`text-xs ${getReturnColor(totalReturn)}`}>
                {totalInvested > 0 ? calculateReturnPercentage(totalCurrentValue, totalInvested) : '0.00'}%
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Investments</CardTitle>
              <PieChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{portfolio.length}</div>
              <p className="text-xs text-muted-foreground">Active investments</p>
            </CardContent>
          </Card>
        </div>

        {/* Investment List */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Your Investments</h2>
            <Button asChild>
              <Link to="/investment">Add New Investment</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {portfolio.map((investment) => {
              const returnValue = investment.currentValue - investment.suggestedAmount;
              const returnPercentage = calculateReturnPercentage(investment.currentValue, investment.suggestedAmount);
              const isPositive = returnValue >= 0;

              return (
                <Card key={investment.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{investment.name}</CardTitle>
                        <CardDescription className="flex items-center mt-1">
                          <Calendar className="h-3 w-3 mr-1" />
                          Invested on {new Date(investment.investedDate).toLocaleDateString()}
                        </CardDescription>
                      </div>
                      <div className="flex flex-col items-end space-y-1">
                        <Badge className={getRiskColor(investment.risk)}>
                          {investment.risk} Risk
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {investment.growth}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Performance */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Invested</p>
                        <p className="font-semibold">${investment.suggestedAmount.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Current Value</p>
                        <p className="font-semibold">${investment.currentValue.toLocaleString()}</p>
                      </div>
                    </div>

                    {/* Return */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Return</span>
                        <span className={`font-semibold ${getReturnColor(returnValue)}`}>
                          {isPositive ? '+' : ''}${returnValue.toLocaleString()} ({isPositive ? '+' : ''}{returnPercentage}%)
                        </span>
                      </div>
                      
                      <Progress 
                        value={Math.min(Math.abs(parseFloat(returnPercentage)), 100)} 
                        className="h-2"
                      />
                    </div>

                    {/* Green Impact */}
                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
                      <h4 className="font-medium text-primary text-sm mb-1 flex items-center">
                        <Leaf className="h-3 w-3 mr-1" />
                        Green Impact
                      </h4>
                      <p className="text-xs text-muted-foreground">{investment.greenImpact}</p>
                    </div>

                    {/* Duration */}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-medium">{investment.duration}</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Portfolio Growth Estimate */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span>Portfolio Growth Estimate</span>
            </CardTitle>
            <CardDescription>
              Projected performance based on your current investments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <h3 className="font-semibold text-lg mb-2">6 Months</h3>
                <p className="text-2xl font-bold text-primary">
                  ${(totalCurrentValue * 1.03).toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">+3% estimated growth</p>
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-lg mb-2">1 Year</h3>
                <p className="text-2xl font-bold text-primary">
                  ${(totalCurrentValue * 1.08).toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">+8% estimated growth</p>
              </div>
              <div className="text-center">
                <h3 className="font-semibold text-lg mb-2">2 Years</h3>
                <p className="text-2xl font-bold text-primary">
                  ${(totalCurrentValue * 1.18).toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">+18% estimated growth</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-4">
              Estimates based on current portfolio composition and historical green investment performance
            </p>
          </CardContent>
        </Card>
      </main>
      {/* AI Chatbot */}
      <Chatbot />
    </div>
  );
}
