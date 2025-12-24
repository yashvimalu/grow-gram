import { useState, useEffect,ChangeEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { ArrowLeft, TrendingUp, Shield, Target, Leaf, DollarSign, Clock } from 'lucide-react';
import { sampleInvestmentPlans, type InvestmentPlan } from '@shared/data';
import { Input } from '@/components/ui/input';
import Chatbot from '@/components/Chatbot';

type RiskLevel = 'Low' | 'Medium' | 'High';
type GrowthType = 'Stable' | 'Moderate' | 'Aggressive';

export default function InvestmentRecommendations() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [riskAppetite, setRiskAppetite] = useState<RiskLevel>('Medium');
  const [growthPreference, setGrowthPreference] = useState<GrowthType>('Moderate');
  const [recommendations, setRecommendations] = useState<InvestmentPlan[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [transactionAmount, setTransactionAmount] = useState(0);
  const [horizon, setHorizon] = useState(0);

  useEffect(() => {
    const userType = localStorage.getItem('userType');
    if (userType !== 'individual') {
      navigate('/login');
      return;
    }

    // Get transaction details from URL params
    const amount = searchParams.get('amount');
    if (amount) {
      setTransactionAmount(parseFloat(amount));
    }
  }, [navigate, searchParams]);

  useEffect(() => {
    if (riskAppetite && growthPreference) {
      generateRecommendations();
    }
  }, [riskAppetite, growthPreference, transactionAmount]);

  const generateRecommendations = async () => {
    setIsLoading(true);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // AI-like logic to generate personalized investment recommendations
    const baseAmount = Math.max(transactionAmount * 0.1, 100); // Suggest 10% of transaction amount minimum $100
    
    const aiGeneratedPlans: InvestmentPlan[] = [
      {
        id: `ai_${Date.now()}_1`,
        name: `${riskAppetite} Risk Green Portfolio`,
        risk: riskAppetite,
        growth: growthPreference,
        description: generateDescription(riskAppetite, growthPreference, 'portfolio'),
        suggestedAmount: Math.round(baseAmount * getRiskMultiplier(riskAppetite)),
        expectedReturn: getExpectedReturn(riskAppetite, growthPreference),
        duration: getDuration(growthPreference),
        greenImpact: getGreenImpact(riskAppetite, growthPreference),
      },
      {
        id: `ai_${Date.now()}_2`,
        name: `${growthPreference} Climate Fund`,
        risk: riskAppetite,
        growth: growthPreference,
        description: generateDescription(riskAppetite, growthPreference, 'climate'),
        suggestedAmount: Math.round(baseAmount * 1.5),
        expectedReturn: getExpectedReturn(riskAppetite, growthPreference) + 1.2,
        duration: getDuration(growthPreference),
        greenImpact: getGreenImpact(riskAppetite, growthPreference),
      },
      {
        id: `ai_${Date.now()}_3`,
        name: 'Personalized Sustainability Mix',
        risk: riskAppetite,
        growth: growthPreference,
        description: generateDescription(riskAppetite, growthPreference, 'mixed'),
        suggestedAmount: Math.round(baseAmount * 2),
        expectedReturn: getExpectedReturn(riskAppetite, growthPreference) - 0.5,
        duration: getDuration(growthPreference),
        greenImpact: getGreenImpact(riskAppetite, growthPreference),
      },
    ];

    // Add some pre-existing plans that match criteria
    const matchingPlans = sampleInvestmentPlans.filter(plan => 
      plan.risk === riskAppetite && plan.growth === growthPreference
    );

    setRecommendations([...aiGeneratedPlans, ...matchingPlans]);
    setIsLoading(false);
  };
  const handleAmountChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTransactionAmount(parseFloat(e.target.value) || 0);
  };

  const handleHorizon = (e: ChangeEvent<HTMLInputElement>) => {
    setHorizon(parseFloat(e.target.value) || 0);
  };

  const generateDescription = (risk: RiskLevel, growth: GrowthType, type: string): string => {
    const riskDesc = {
      Low: 'conservative approach with stable returns',
      Medium: 'balanced strategy with moderate growth potential',
      High: 'aggressive approach targeting high returns'
    };

    const growthDesc = {
      Stable: 'focus on preservation and steady income',
      Moderate: 'balance between growth and stability',
      Aggressive: 'maximize capital appreciation over time'
    };

    const typeDesc = {
      portfolio: 'diversified across multiple green sectors',
      climate: 'specialized in cutting-edge climate technologies',
      mixed: 'combining established and emerging opportunities'
    };

    return `AI-optimized ${type} investment with ${riskDesc[risk]} and ${growthDesc[growth]}. This plan is ${typeDesc[type]} based on your transaction history and preferences.`;
  };

  const getRiskMultiplier = (risk: RiskLevel): number => {
    return { Low: 0.8, Medium: 1.0, High: 1.3 }[risk];
  };

  const getExpectedReturn = (risk: RiskLevel, growth: GrowthType): number => {
    const baseReturn = { Low: 4, Medium: 7, High: 12 }[risk];
    const growthBonus = { Stable: 0, Moderate: 1, Aggressive: 3 }[growth];
    return baseReturn + growthBonus + Math.random() * 2; // Add some randomness
  };

  const getDuration = (growth: GrowthType): string => {
    return { Stable: '6-12 months', Moderate: '12-18 months', Aggressive: '18-36 months' }[growth];
  };

  const getGreenImpact = (risk: RiskLevel, growth: GrowthType): string => {
    const impacts = {
      'Low-Stable': 'Steady renewable energy investments',
      'Low-Moderate': 'Energy efficiency and conservation projects',
      'Low-Aggressive': 'Established clean technology companies',
      'Medium-Stable': 'Mixed renewable and efficiency portfolio',
      'Medium-Moderate': 'Emerging green technologies with proven track record',
      'Medium-Aggressive': 'Growth-stage clean tech companies',
      'High-Stable': 'High-yield green bonds and infrastructure',
      'High-Moderate': 'Disruptive clean energy innovations',
      'High-Aggressive': 'Next-generation climate solutions and carbon capture'
    };
    return impacts[`${risk}-${growth}` as keyof typeof impacts] || 'Diversified environmental impact';
  };

  const handleInvest = (plan: InvestmentPlan) => {
    // Store investment in portfolio (mock)
    const existingPortfolio = JSON.parse(localStorage.getItem('userPortfolio') || '[]');
    const newInvestment = {
      ...plan,
      investedDate: new Date().toISOString().split('T')[0],
      currentValue: plan.suggestedAmount,
      id: `investment_${Date.now()}`
    };
    existingPortfolio.push(newInvestment);
    localStorage.setItem('userPortfolio', JSON.stringify(existingPortfolio));

    // Navigate to portfolio
    navigate('/portfolio');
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
                <h1 className="text-xl font-bold text-gray-900">Investment Recommendations</h1>
                <p className="text-sm text-gray-500">AI-powered sustainable investment plans</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Risk & Growth Preferences */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Investment Preferences</span>
            </CardTitle>
            <CardDescription>
              Customize your recommendations based on your risk tolerance and growth expectations
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label>Risk Appetite</Label>
              <Select value={riskAppetite} onValueChange={(value: RiskLevel) => setRiskAppetite(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Low">
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4 text-green-600" />
                      <span>Low Risk - Safe & Stable</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="Medium">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="h-4 w-4 text-yellow-600" />
                      <span>Medium Risk - Balanced Growth</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="High">
                    <div className="flex items-center space-x-2">
                      <Target className="h-4 w-4 text-red-600" />
                      <span>High Risk - Maximum Returns</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Investment Amount</Label>
              <Input
                id="amount"
                type="number"
                placeholder="Enter amount"
                value={transactionAmount > 0 ? transactionAmount.toString() : ''}
                onChange={handleAmountChange}/>
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Enter Horizon</Label>
              <Input
                id="amount"
                type="number"
                placeholder="Enter horizon"
                value={horizon > 0 ? horizon.toString() : ''}
                onChange={handleHorizon}/>
            </div>
            <div className="space-y-2">
              <Label>Growth Preference</Label>
              <Select value={growthPreference} onValueChange={(value: GrowthType) => setGrowthPreference(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Stable">Stable - Preserve Capital</SelectItem>
                  <SelectItem value="Moderate">Moderate - Steady Growth</SelectItem>
                  <SelectItem value="Aggressive">Aggressive - Rapid Expansion</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
       <div className="space-y-2">
              <Button className="w-full" >
                {/* onClick={handleShowRecommendations} */}
                <Link to = "/aiRecommendations">Show AI Recommendations </Link>
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link to="/explore">Explore Options</Link>
              </Button>
            </div>
        {/* Navigation Actions */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="outline" asChild>
            <Link to="/portfolio">View My Portfolio</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/dashboard">Back to Dashboard</Link>
          </Button>
        </div>
      </main>
            {/* AI Chatbot */}
      <Chatbot />
    </div>
  );
}