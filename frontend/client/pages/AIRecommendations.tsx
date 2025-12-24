import { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, TrendingUp, Shield, Target, Leaf, DollarSign, Clock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { sampleInvestmentPlans, type InvestmentPlan } from '@shared/data';

type RiskLevel = 'Low' | 'Medium' | 'High';
type GrowthType = 'Stable' | 'Moderate' | 'Aggressive';

export default function AIRecommendations() {
  const navigate = useNavigate();
  const location = useLocation();
  const { data } = location.state || {}; // Default to an empty object if state is undefined
  const [searchParams] = useSearchParams();
  const [recommendations, setRecommendations] = useState<InvestmentPlan[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [riskAppetite, setRiskAppetite] = useState<RiskLevel>('Medium');
  const [growthPreference, setGrowthPreference] = useState<GrowthType>('Moderate');
  const [transactionAmount, setTransactionAmount] = useState(0);
 
  useEffect(() => {
    const userType = localStorage.getItem('userType');
    if (userType !== 'individual') {
      navigate('/login');
      return;
    }

    generateRecommendations();
  }, [navigate, searchParams, riskAppetite, growthPreference, transactionAmount]);

  const generateRecommendations = useCallback(async () => {
    setIsLoading(true);

    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 500));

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
        expectedReturn: getExpectedReturn(riskAppetite, growthPreference),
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
        expectedReturn: getExpectedReturn(riskAppetite, growthPreference),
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
  }, [riskAppetite, growthPreference, transactionAmount]);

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
    // Store investment in portfolio (mock - not fully implemented yet)
    const existingPortfolio = JSON.parse(localStorage.getItem('userPortfolio') || '[]');
    const newInvestment = {
      ...plan,
      investedDate: new Date().toISOString().split('T')[0],
      currentValue: plan.suggestedAmount,
      id: `investment_${Date.now()}`
    };
    existingPortfolio.push(newInvestment); // Add the new investment to the array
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
                <Link to="/investment">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Link>
              </Button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">AI Recommendations</h1>
                <p className="text-sm text-gray-500">AI-powered sustainable investment plans</p>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div>
          {/* AI Recommendations */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <TrendingUp className="h-8 w-8 text-primary animate-pulse" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Generating AI Recommendations</h3>
            <p className="text-gray-600">Analyzing your preferences and transaction history...</p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Recommended for You</h2>
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                AI-Powered
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((plan, index) => (
                <Card key={plan.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{plan.name}</CardTitle>
                        <div className="flex items-center space-x-2 mt-2">
                          <Badge variant={plan.risk === 'Low' ? 'secondary' : plan.risk === 'Medium' ? 'default' : 'destructive'}>
                            {plan.risk} Risk
                          </Badge>
                          <Badge variant="outline">{plan.growth}</Badge>
                        </div>
                      </div>
                      {index < 3 && (
                        <Badge className="bg-primary/10 text-primary border-primary/20">
                          AI
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground line-clamp-3">{plan.description}</p>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center text-muted-foreground">
                          <DollarSign className="h-3 w-3 mr-1" />
                          Suggested Amount
                        </span>
                        <span className="font-semibold">${plan.suggestedAmount.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center text-muted-foreground">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          Expected Return
                        </span>
                        <span className="font-semibold text-success">{plan.expectedReturn.toFixed(1)}%</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center text-muted-foreground">
                          <Clock className="h-3 w-3 mr-1" />
                          Duration
                        </span>
                        <span className="font-semibold">{plan.duration}</span>
                      </div>
                    </div>

                    <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
                      <h4 className="font-medium text-primary text-sm mb-1 flex items-center">
                        <Leaf className="h-3 w-3 mr-1" />
                        Green Impact
                      </h4>
                      <p className="text-xs text-muted-foreground">{plan.greenImpact}</p>
                    </div>

                    <Button 
                      className="w-full" 
                      onClick={() => handleInvest(plan)}
                    >
                      Invest ${plan.suggestedAmount.toLocaleString()}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
        </div>

      </main>
    </div>
  );
}