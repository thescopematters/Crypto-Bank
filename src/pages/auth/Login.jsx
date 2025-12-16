import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import useStore from '../../store/useStore';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useStore();
    const [step, setStep] = useState('credentials'); // credentials, mfa
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [mfaCode, setMfaCode] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setStep('mfa');
        }, 1000);
    };

    const handleMfaVerify = (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            login(email, password);
            setIsLoading(false);
            navigate('/');
        }, 1000);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="space-y-1">
                    <div className="flex justify-center mb-4">
                        <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold text-2xl">
                            C
                        </div>
                    </div>
                    <CardTitle className="text-2xl text-center font-bold">
                        {step === 'credentials' ? 'Welcome back' : 'Two-Factor Authentication'}
                    </CardTitle>
                    <CardDescription className="text-center">
                        {step === 'credentials'
                            ? 'Enter your email to sign in to your account'
                            : 'Enter the 6-digit code from your authenticator app'}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {step === 'credentials' ? (
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="email">
                                    Email
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="email"
                                        placeholder="name@example.com"
                                        type="email"
                                        className="pl-9"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="password">
                                    Password
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                    <Input
                                        id="password"
                                        type="password"
                                        className="pl-9"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            <Button className="w-full" type="submit" isLoading={isLoading}>
                                Sign In <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </form>
                    ) : (
                        <form onSubmit={handleMfaVerify} className="space-y-4">
                            <div className="flex justify-center py-4">
                                <ShieldCheck className="h-16 w-16 text-primary/20" />
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-center gap-2">
                                    {[...Array(6)].map((_, i) => (
                                        <Input
                                            key={i}
                                            className="w-10 h-12 text-center text-lg font-bold p-0"
                                            maxLength={1}
                                            value={mfaCode[i] || ''}
                                            onChange={(e) => {
                                                const val = e.target.value;
                                                if (val.length <= 1) {
                                                    const newCode = mfaCode.split('');
                                                    newCode[i] = val;
                                                    setMfaCode(newCode.join(''));
                                                    // Focus next input logic could go here
                                                }
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                            <Button className="w-full" type="submit" isLoading={isLoading}>
                                Verify <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                            <Button variant="ghost" className="w-full" onClick={() => setStep('credentials')}>
                                Back to Login
                            </Button>
                        </form>
                    )}
                </CardContent>
                <CardFooter className="flex flex-col space-y-2 text-center text-sm text-muted-foreground">
                    {step === 'credentials' && (
                        <>
                            <a href="#" className="hover:text-primary underline underline-offset-4">Forgot your password?</a>
                            <div>
                                Don't have an account? <a href="#" className="hover:text-primary underline underline-offset-4">Sign up</a>
                            </div>
                        </>
                    )}
                </CardFooter>
            </Card>
        </div>
    );
};

export default Login;
