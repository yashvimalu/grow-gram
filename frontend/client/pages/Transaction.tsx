import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Leaf, DollarSign, CreditCard, CheckCircle } from 'lucide-react';
import { vendors, enterprises, type Vendor, type Enterprise } from '@shared/data';

export default function Transaction() {
  const navigate = useNavigate();
  const { type, id } = useParams<{ type: 'vendor' | 'enterprise'; id: string }>();
  const [partner, setPartner] = useState<Vendor | Enterprise | null>(null);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [transactionData, setTransactionData] = useState<any>(null);

  useEffect(() => {
    const userType = localStorage.getItem('userType');
    if (userType !== 'individual') {
      navigate('/login');
      return;
    }

    if (type === 'vendor' && id) {
      const vendor = vendors.find(v => v.id === id);
      setPartner(vendor || null);
    } else if (type === 'enterprise' && id) {
      const enterprise = enterprises.find(e => e.id === id);
      setPartner(enterprise || null);
    }
  }, [type, id, navigate]);

  const calculateGreenCredits = (transactionAmount: number): number => {
    const baseRate = 0.1; // 10% of transaction amount as green credits
    const partnerScore = partner ? ('greenCreditScore' in partner ? partner.greenCreditScore : partner.greenCreditScore) : 50;
    const multiplier = partnerScore / 100;
    return Math.round(transactionAmount * baseRate * multiplier);
  };

  const handleTransaction = async () => {
    if (!amount || !partner) return;

    setIsProcessing(true);

    // Simulate transaction processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    const transactionAmount = parseFloat(amount);
    const greenCreditsEarned = calculateGreenCredits(transactionAmount);
    
    const newTransaction = {
      id: `tx_${Date.now()}`,
      partnerId: partner.id,
      partnerName: partner.name,
      amount: transactionAmount,
      greenCreditsEarned,
      type: type as 'vendor' | 'enterprise',
      description: description || `Transaction with ${partner.name}`,
      date: new Date().toISOString().split('T')[0],
      status: 'completed'
    };

    setTransactionData(newTransaction);
    setIsProcessing(false);
    setIsCompleted(true);

    // Update user's green credits in localStorage (mock)
    const currentCredits = parseInt(localStorage.getItem('userGreenCredits') || '1250');
    localStorage.setItem('userGreenCredits', (currentCredits + greenCreditsEarned).toString());
  };

  const handleContinue = () => {
    // Navigate to investment recommendations
    navigate(`/investment-recommendations?amount=${amount}&partner=${partner?.id}&type=${type}`);
  };

  if (!partner) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="text-center py-8">
            <h2 className="text-xl font-semibold mb-2">Partner not found</h2>
            <p className="text-muted-foreground mb-4">The selected partner could not be found.</p>
            <Button asChild>
              <Link to="/match">Back to Matches</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isCompleted && transactionData) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="bg-white border-b border-border shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-4">
                <div className="bg-success rounded-full p-2">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Transaction Complete</h1>
                  <p className="text-sm text-gray-500">Green credits earned!</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Success Content */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="mb-8">
            <CardHeader className="text-center">
              <div className="bg-success/10 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
              <CardTitle className="text-2xl text-success">Transaction Successful!</CardTitle>
              <CardDescription>Your green credits have been updated</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Transaction Summary */}
              <div className="bg-muted rounded-lg p-6">
                <h3 className="font-semibold mb-4">Transaction Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Partner</p>
                    <p className="font-medium">{transactionData.partnerName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Amount</p>
                    <p className="font-medium">${transactionData.amount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Green Credits Earned</p>
                    <p className="font-medium text-success flex items-center">
                      <Leaf className="h-4 w-4 mr-1" />
                      +{transactionData.greenCreditsEarned}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Date</p>
                    <p className="font-medium">{transactionData.date}</p>
                  </div>
                </div>
                {transactionData.description && (
                  <div className="mt-4">
                    <p className="text-sm text-muted-foreground">Description</p>
                    <p className="font-medium">{transactionData.description}</p>
                  </div>
                )}
              </div>

              {/* Green Credits Impact */}
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
                <h3 className="font-semibold text-primary mb-2">🌱 Environmental Impact</h3>
                <p className="text-sm text-muted-foreground">
                  Your transaction with {partner.name} helped support sustainable practices and earned you{' '}
                  <span className="font-semibold text-primary">{transactionData.greenCreditsEarned} green credits</span>.
                  These credits can be used for future investments or traded with other users.
                </p>
              </div>

              {/* Next Steps */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="flex-1" onClick={handleContinue}>
                  Get Investment Recommendations
                </Button>
                <Button variant="outline" className="flex-1" asChild>
                  <Link to="/dashboard">Back to Dashboard</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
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
                <Link to="/match">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Link>
              </Button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">New Transaction</h1>
                <p className="text-sm text-gray-500">Complete your sustainable transaction</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Partner Information */}
          <Card>
            <CardHeader>
              <CardTitle>Partner Details</CardTitle>
              <CardDescription>
                {type === 'vendor' ? 'Vendor' : 'Enterprise'} you're transacting with
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">{partner.name}</h3>
                <p className="text-sm text-muted-foreground">{partner.location}</p>
              </div>
              
              <div className="flex items-center space-x-2">
                <Badge variant="outline">
                  {'category' in partner ? partner.category : partner.industry}
                </Badge>
                {'size' in partner && (
                  <Badge variant="secondary">
                    {partner.size.charAt(0).toUpperCase() + partner.size.slice(1)}
                  </Badge>
                )}
              </div>

              <p className="text-sm">{partner.description}</p>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center text-muted-foreground">
                    <Leaf className="h-3 w-3 mr-1" />
                    Green Credit Score
                  </span>
                  <span className="font-semibold text-primary">{partner.greenCreditScore}</span>
                </div>
                
                {'sustainabilityRating' in partner && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Sustainability Rating</span>
                    <span className="font-semibold">★ {partner.sustainabilityRating}/5</span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Transaction Form */}
          <Card>
            <CardHeader>
              <CardTitle>Transaction Details</CardTitle>
              <CardDescription>Enter the transaction amount and details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Transaction Amount ($)</Label>
                <div className="relative">
                  <DollarSign className="h-4 w-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="pl-10"
                    min="1"
                    step="0.01"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the transaction purpose..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                />
              </div>

              {amount && (
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                  <h4 className="font-semibold text-primary mb-2">Green Credits Preview</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">You will earn:</span>
                    <span className="font-semibold text-primary flex items-center">
                      <Leaf className="h-4 w-4 mr-1" />
                      {calculateGreenCredits(parseFloat(amount) || 0)} credits
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Based on transaction amount and partner's green credit score
                  </p>
                </div>
              )}

              <Button 
                className="w-full" 
                onClick={handleTransaction}
                disabled={!amount || parseFloat(amount) <= 0 || isProcessing}
              >
                {isProcessing ? (
                  <>
                    <CreditCard className="h-4 w-4 mr-2 animate-pulse" />
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4 mr-2" />
                    Complete Transaction
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                This is a demo transaction. No real money will be processed.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
