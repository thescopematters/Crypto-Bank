import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Upload, User, Building, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { cn } from '../../utils/cn';

const KYC = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);

    const steps = [
        { id: 1, title: 'Identity', icon: User },
        { id: 2, title: 'Documents', icon: Upload },
        { id: 3, title: 'Review', icon: Shield },
    ];

    const handleNext = () => {
        if (step < 3) {
            setStep(step + 1);
        } else {
            setIsLoading(true);
            setTimeout(() => {
                setIsLoading(false);
                navigate('/');
            }, 1500);
        }
    };

    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
            <Card className="w-full max-w-2xl">
                <CardHeader>
                    <div className="flex justify-between items-center mb-6">
                        {steps.map((s, i) => (
                            <div key={s.id} className="flex flex-col items-center gap-2 relative z-10">
                                <div className={cn(
                                    "h-10 w-10 rounded-full flex items-center justify-center border-2 transition-colors",
                                    step >= s.id ? "bg-primary border-primary text-primary-foreground" : "bg-background border-muted text-muted-foreground"
                                )}>
                                    <s.icon className="h-5 w-5" />
                                </div>
                                <span className={cn(
                                    "text-xs font-medium",
                                    step >= s.id ? "text-primary" : "text-muted-foreground"
                                )}>{s.title}</span>
                            </div>
                        ))}
                        {/* Progress Bar Background - Simplified for now */}
                    </div>
                    <CardTitle>Identity Verification</CardTitle>
                    <CardDescription>Complete the following steps to verify your account.</CardDescription>
                </CardHeader>
                <CardContent>
                    {step === 1 && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">First Name</label>
                                    <Input placeholder="John" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Last Name</label>
                                    <Input placeholder="Doe" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Date of Birth</label>
                                <Input type="date" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Nationality</label>
                                <Input placeholder="Select country" />
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-6">
                            <div className="border-2 border-dashed rounded-lg p-8 text-center hover:bg-accent/50 transition-colors cursor-pointer">
                                <Upload className="h-8 w-8 mx-auto mb-4 text-muted-foreground" />
                                <h4 className="font-medium mb-1">Upload ID Document</h4>
                                <p className="text-sm text-muted-foreground">Passport, Driver's License, or National ID</p>
                            </div>
                            <div className="border-2 border-dashed rounded-lg p-8 text-center hover:bg-accent/50 transition-colors cursor-pointer">
                                <Upload className="h-8 w-8 mx-auto mb-4 text-muted-foreground" />
                                <h4 className="font-medium mb-1">Upload Proof of Address</h4>
                                <p className="text-sm text-muted-foreground">Utility Bill or Bank Statement (Max 3 months old)</p>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="text-center space-y-4 py-4">
                            <div className="h-16 w-16 bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto">
                                <CheckCircle className="h-8 w-8" />
                            </div>
                            <h3 className="text-xl font-bold">Ready to Submit</h3>
                            <p className="text-muted-foreground max-w-md mx-auto">
                                Please review your information. Once submitted, our compliance team will review your application within 24-48 hours.
                            </p>
                        </div>
                    )}
                </CardContent>
                <CardFooter className="flex justify-between">
                    <Button variant="outline" onClick={handleBack} disabled={step === 1}>
                        Back
                    </Button>
                    <Button onClick={handleNext} isLoading={isLoading}>
                        {step === 3 ? 'Submit Application' : 'Continue'}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    );
};

export default KYC;
