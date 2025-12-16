import React from 'react';
import { ShieldAlert, UserCheck, Activity, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { COMPLIANCE_ALERTS } from '../../data/mockData';

const Compliance = () => {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Compliance Center</h2>
                <p className="text-muted-foreground">Monitor risk, AML alerts, and KYC status.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending KYC</CardTitle>
                        <UserCheck className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12</div>
                        <p className="text-xs text-muted-foreground">Requires review</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Open Alerts</CardTitle>
                        <ShieldAlert className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-500">3</div>
                        <p className="text-xs text-muted-foreground">High priority</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">System Health</CardTitle>
                        <Activity className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-500">99.9%</div>
                        <p className="text-xs text-muted-foreground">Operational</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Alerts</CardTitle>
                        <CardDescription>Automated risk detection alerts.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {COMPLIANCE_ALERTS.map((alert) => (
                                <div key={alert.id} className="flex items-start gap-4 p-4 border rounded-lg bg-red-500/5 border-red-500/20">
                                    <AlertTriangle className="h-5 w-5 text-red-500 mt-0.5" />
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <h4 className="font-semibold text-red-700 dark:text-red-400 capitalize">{alert.type.replace('_', ' ')}</h4>
                                            <Badge variant="destructive">{alert.severity}</Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground mt-1">{alert.message}</p>
                                        <div className="flex gap-2 mt-3">
                                            <Button size="sm" variant="outline" className="h-8">Investigate</Button>
                                            <Button size="sm" variant="ghost" className="h-8">Dismiss</Button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <div className="flex items-start gap-4 p-4 border rounded-lg">
                                <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5" />
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <h4 className="font-semibold text-yellow-700 dark:text-yellow-400">Large Transaction</h4>
                                        <Badge variant="warning">Medium</Badge>
                                    </div>
                                    <p className="text-sm text-muted-foreground mt-1">User u1 initiated a withdrawal of &gt;$10,000 equivalent.</p>
                                    <div className="flex gap-2 mt-3">
                                        <Button size="sm" variant="outline" className="h-8">Investigate</Button>
                                        <Button size="sm" variant="ghost" className="h-8">Dismiss</Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>KYC Approval Queue</CardTitle>
                        <CardDescription>Users waiting for identity verification.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {[
                                { name: 'John Doe', email: 'john@example.com', date: '2024-05-14', status: 'Pending Docs' },
                                { name: 'Jane Smith', email: 'jane@example.com', date: '2024-05-13', status: 'Manual Review' },
                                { name: 'Robert Johnson', email: 'robert@example.com', date: '2024-05-12', status: 'Watchlist Match' },
                            ].map((user, i) => (
                                <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center font-bold text-xs">
                                            {user.name[0]}
                                        </div>
                                        <div>
                                            <div className="font-medium">{user.name}</div>
                                            <div className="text-xs text-muted-foreground">{user.email}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Badge variant="outline">{user.status}</Badge>
                                        <Button size="icon" variant="ghost" className="h-8 w-8 text-green-500">
                                            <CheckCircle className="h-4 w-4" />
                                        </Button>
                                        <Button size="icon" variant="ghost" className="h-8 w-8 text-red-500">
                                            <XCircle className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Compliance;
