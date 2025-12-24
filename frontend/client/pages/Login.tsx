import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Leaf, Building2, User } from 'lucide-react';

export default function Login() {
    const [userType, setUserType] = useState<'individual' | 'enterprise'>('individual');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    // Login handler: try remote login but always fall back to local demo behavior
    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        // Try calling the API (optional). Failure (CORS/network) should not block navigation.
        try {
            await fetch('https://user-service-978692978958.europe-west1.run.app/api/v1/user/login/vendors', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
        } catch (err) {
            // Common during local development due to CORS — log and continue with demo flow
            // eslint-disable-next-line no-console
            console.warn('Remote login failed (continuing with demo):', err);
        }

        // Persist minimal session info expected by the app
        localStorage.setItem('userType', userType);
        localStorage.setItem('userEmail', email);

        // Navigate to appropriate dashboard
        if (userType === 'individual') {
            navigate('/dashboard');
        } else {
            navigate('/enterprise-dashboard');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md space-y-6">
                {/* Header */}
                <div className="text-center space-y-2">
                    <div className="flex items-center justify-center mb-4">
                        <div className="bg-primary rounded-full p-3">
                            <Leaf className="h-8 w-8 text-white" />
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900">GrowGram</h1>
                    <p className="text-gray-600">Sustainable investments, verified impact</p>
                </div>

                {/* Login Form */}
                <Card className="shadow-lg border-0">
                    <CardHeader className="space-y-1">
                        <CardTitle className="text-2xl font-semibold text-center">Sign In</CardTitle>
                        <CardDescription className="text-center">
                            Choose your account type and sign in to continue
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs value={userType} onValueChange={(value) => setUserType(value as 'individual' | 'enterprise')} className="w-full">
                            <TabsList className="grid w-full grid-cols-2 mb-6">
                                <TabsTrigger value="individual" className="flex items-center gap-2">
                                    <User className="h-4 w-4" />
                                    Individual
                                </TabsTrigger>
                                <TabsTrigger value="enterprise" className="flex items-center gap-2">
                                    <Building2 className="h-4 w-4" />
                                    Enterprise
                                </TabsTrigger>
                            </TabsList>

                            <TabsContent value="individual" className="space-y-4">
                                <form onSubmit={handleLogin} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="your@email.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="password">Password</Label>
                                        <Input
                                            id="password"
                                            type="password"
                                            placeholder="Enter your password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <Button type="submit" className="w-full" >
                                        Sign In as Individual
                                    </Button>
                                </form>
                            </TabsContent>

                            <TabsContent value="enterprise" className="space-y-4">
                                <form onSubmit={handleLogin} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="enterprise-email">Enterprise Email</Label>
                                        <Input
                                            id="enterprise-email"
                                            type="email"
                                            placeholder="admin@company.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="enterprise-password">Password</Label>
                                        <Input
                                            id="enterprise-password"
                                            type="password"
                                            placeholder="Enter your password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                    </div>
                                    <Button type="submit" className="w-full">
                                        Sign In as Enterprise
                                    </Button>
                                </form>
                            </TabsContent>
                        </Tabs>

                        <div className="mt-6 text-center space-y-2">
                            <p className="text-sm text-gray-600">
                                Don't have an account?{' '}
                                <Link to="/register" className="text-primary hover:underline">
                                    Sign up
                                </Link>
                            </p>
                            <p className="text-xs text-gray-500">
                                Demo credentials: Use any email/password to sign in
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Features */}
                <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="bg-white/70 backdrop-blur rounded-lg p-4">
                        <h3 className="font-semibold text-green-700">For Individuals</h3>
                        <p className="text-xs text-gray-600 mt-1">Earn green credits through sustainable purchases</p>
                    </div>
                    <div className="bg-white/70 backdrop-blur rounded-lg p-4">
                        <h3 className="font-semibold text-green-700">For Enterprises</h3>
                        <p className="text-xs text-gray-600 mt-1">Connect with verified sustainable vendors</p>
                    </div>
                </div>
            </div>
        </div>
    );
}