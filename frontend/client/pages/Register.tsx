import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Leaf, Building2, User } from 'lucide-react';

export default function Register() {
    const [userType, setUserType] = useState<'individual' | 'enterprise'>('individual');
    const [name, setName] = useState('');
    const [company, setCompany] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!email || !password) {
            setError('Email and password are required.');
            return;
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        // Try remote registration (non-blocking on failure for local demo)
        try {
            await fetch('http://localhost:4000/api/v1/user/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: userType,
                    name: userType === 'individual' ? name : undefined,
                    company: userType === 'enterprise' ? company : undefined,
                    email,
                    password
                })
            });
        } catch (err) {
            // eslint-disable-next-line no-console
            console.warn('Remote register failed (continuing with demo):', err);
        }

        // Minimal local session for demo
        localStorage.setItem('userType', userType);
        localStorage.setItem('userEmail', email);

        if (userType === 'individual') {
            navigate('/dashboard');
        } else {
            navigate('/enterprise-dashboard');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
            <div className="w-full max-w-md space-y-6">
                <div className="text-center space-y-2">
                    <div className="flex items-center justify-center mb-4">
                        <div className="bg-primary rounded-full p-3">
                            <Leaf className="h-8 w-8 text-white" />
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900">GrowGram</h1>
                    <p className="text-gray-600">Create an account to start investing sustainably</p>
                </div>

                <Card className="shadow-lg border-0">
                    <CardHeader className="space-y-1">
                        <CardTitle className="text-2xl font-semibold text-center">Create Account</CardTitle>
                        <CardDescription className="text-center">
                            Choose account type and complete the form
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
                                <form onSubmit={handleRegister} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Full Name</Label>
                                        <Input
                                            id="name"
                                            type="text"
                                            placeholder="Your name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="you@example.com"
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
                                            placeholder="Create a password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="confirm-password">Confirm Password</Label>
                                        <Input
                                            id="confirm-password"
                                            type="password"
                                            placeholder="Repeat your password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                        />
                                    </div>

                                    {error && <p className="text-sm text-red-600">{error}</p>}

                                    <Button type="submit" className="w-full">
                                        Sign Up as Individual
                                    </Button>
                                </form>
                            </TabsContent>

                            <TabsContent value="enterprise" className="space-y-4">
                                <form onSubmit={handleRegister} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="company">Company Name</Label>
                                        <Input
                                            id="company"
                                            type="text"
                                            placeholder="Your company"
                                            value={company}
                                            onChange={(e) => setCompany(e.target.value)}
                                            required
                                        />
                                    </div>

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
                                            placeholder="Create a password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="enterprise-confirm-password">Confirm Password</Label>
                                        <Input
                                            id="enterprise-confirm-password"
                                            type="password"
                                            placeholder="Repeat your password"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                            required
                                        />
                                    </div>

                                    {error && <p className="text-sm text-red-600">{error}</p>}

                                    <Button type="submit" className="w-full">
                                        Create Enterprise Account
                                    </Button>
                                </form>
                            </TabsContent>
                        </Tabs>

                        <div className="mt-6 text-center space-y-2">
                            <p className="text-sm text-gray-600">
                                Already have an account?{' '}
                                <Link to="/login" className="text-primary hover:underline">
                                    Sign in
                                </Link>
                            </p>
                            <p className="text-xs text-gray-500">By creating an account you agree to our terms.</p>
                        </div>
                    </CardContent>
                </Card>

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