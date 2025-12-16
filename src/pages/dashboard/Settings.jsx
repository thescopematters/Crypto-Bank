import React from 'react';
import { User, Shield, Bell, Smartphone, Key, Lock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import useStore from '../../store/useStore';

const Settings = () => {
    const { user } = useStore();

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
                <p className="text-muted-foreground">Manage your account settings and security preferences.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-12">
                <div className="md:col-span-4 space-y-4">
                    <Card>
                        <CardContent className="p-6">
                            <div className="flex flex-col items-center text-center">
                                <div className="h-24 w-24 rounded-full border-2 border-primary overflow-hidden mb-4">
                                    <img src={user?.avatar} alt="Avatar" className="h-full w-full object-cover" />
                                </div>
                                <h3 className="text-xl font-bold">{user?.name}</h3>
                                <p className="text-sm text-muted-foreground">{user?.email}</p>
                                <div className="mt-4 flex gap-2">
                                    <Badge variant="success">Verified</Badge>
                                    <Badge variant="secondary">Premium</Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <nav className="space-y-1">
                        <Button variant="ghost" className="w-full justify-start">
                            <User className="mr-2 h-4 w-4" /> Profile
                        </Button>
                        <Button variant="ghost" className="w-full justify-start bg-accent">
                            <Shield className="mr-2 h-4 w-4" /> Security
                        </Button>
                        <Button variant="ghost" className="w-full justify-start">
                            <Bell className="mr-2 h-4 w-4" /> Notifications
                        </Button>
                        <Button variant="ghost" className="w-full justify-start">
                            <Smartphone className="mr-2 h-4 w-4" /> Devices
                        </Button>
                    </nav>
                </div>

                <div className="md:col-span-8 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Security Settings</CardTitle>
                            <CardDescription>Protect your account and assets.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between py-4 border-b last:border-0">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 rounded-full bg-primary/10 text-primary">
                                        <Lock className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <div className="font-medium">Password</div>
                                        <div className="text-sm text-muted-foreground">Last changed 3 months ago</div>
                                    </div>
                                </div>
                                <Button variant="outline">Change</Button>
                            </div>

                            <div className="flex items-center justify-between py-4 border-b last:border-0">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 rounded-full bg-primary/10 text-primary">
                                        <Smartphone className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <div className="font-medium">Two-Factor Authentication</div>
                                        <div className="text-sm text-muted-foreground">Enabled via Authenticator App</div>
                                    </div>
                                </div>
                                <Button variant="destructive">Disable</Button>
                            </div>

                            <div className="flex items-center justify-between py-4 border-b last:border-0">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 rounded-full bg-primary/10 text-primary">
                                        <Key className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <div className="font-medium">API Keys</div>
                                        <div className="text-sm text-muted-foreground">Manage access for third-party apps</div>
                                    </div>
                                </div>
                                <Button variant="outline">Manage</Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Session Management</CardTitle>
                            <CardDescription>Active sessions on your account.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                                            <Smartphone className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <div className="font-medium">iPhone 13 Pro</div>
                                            <div className="text-sm text-muted-foreground">San Francisco, US • Active now</div>
                                        </div>
                                    </div>
                                    <Badge variant="success">Current</Badge>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                                            <User className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <div className="font-medium">MacBook Pro</div>
                                            <div className="text-sm text-muted-foreground">New York, US • 2 hours ago</div>
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">Revoke</Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Settings;
