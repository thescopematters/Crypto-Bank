import React, { useState } from 'react';
import { RefreshCw, TrendingUp, CreditCard, Landmark, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { cn } from '../../utils/cn';

const Services = () => {
    const [activeTab, setActiveTab] = useState('exchange');

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Financial Services</h2>
                <p className="text-muted-foreground">Exchange, Lend, and Earn with your assets.</p>
            </div>

            <div className="flex space-x-2 border-b">
                <button
                    onClick={() => setActiveTab('exchange')}
                    className={cn(
                        "px-4 py-2 text-sm font-medium transition-colors border-b-2",
                        activeTab === 'exchange' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    Exchange
                </button>
                <button
                    onClick={() => setActiveTab('lending')}
                    className={cn(
                        "px-4 py-2 text-sm font-medium transition-colors border-b-2",
                        activeTab === 'lending' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    Lending
                </button>
                <button
                    onClick={() => setActiveTab('earn')}
                    className={cn(
                        "px-4 py-2 text-sm font-medium transition-colors border-b-2",
                        activeTab === 'earn' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    Earn
                </button>
            </div>

            <div className="mt-6">
                {activeTab === 'exchange' && <ExchangeTab />}
                {activeTab === 'lending' && <LendingTab />}
                {activeTab === 'earn' && <EarnTab />}
            </div>
        </div>
    );
};

const ExchangeTab = () => {
    return (
        <div className="grid gap-6 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Swap Assets</CardTitle>
                    <CardDescription>Instant exchange between crypto and fiat.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">From</label>
                        <div className="flex gap-2">
                            <Input type="number" placeholder="0.00" />
                            <Button variant="outline" className="w-24">BTC</Button>
                        </div>
                        <div className="text-xs text-muted-foreground text-right">Balance: 0.45 BTC</div>
                    </div>

                    <div className="flex justify-center">
                        <Button variant="ghost" size="icon" className="rounded-full">
                            <RefreshCw className="h-4 w-4" />
                        </Button>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">To</label>
                        <div className="flex gap-2">
                            <Input type="number" placeholder="0.00" />
                            <Button variant="outline" className="w-24">USDC</Button>
                        </div>
                    </div>

                    <div className="pt-4">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-muted-foreground">Exchange Rate</span>
                            <span>1 BTC = 65,000 USDC</span>
                        </div>
                        <div className="flex justify-between text-sm mb-4">
                            <span className="text-muted-foreground">Fee</span>
                            <span>0.1%</span>
                        </div>
                        <Button className="w-full">Preview Swap</Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Market Trends</CardTitle>
                    <CardDescription>Top movers in the last 24 hours.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[
                            { name: 'Bitcoin', symbol: 'BTC', price: '$65,000', change: '+2.5%' },
                            { name: 'Ethereum', symbol: 'ETH', price: '$3,500', change: '-1.2%' },
                            { name: 'Solana', symbol: 'SOL', price: '$145', change: '+5.8%' },
                        ].map((asset) => (
                            <div key={asset.symbol} className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-xs text-primary">
                                        {asset.symbol[0]}
                                    </div>
                                    <div>
                                        <div className="font-medium">{asset.name}</div>
                                        <div className="text-xs text-muted-foreground">{asset.symbol}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-medium">{asset.price}</div>
                                    <div className={cn("text-xs", asset.change.startsWith('+') ? "text-green-500" : "text-red-500")}>
                                        {asset.change}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

const LendingTab = () => {
    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Total Borrowed</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$3,500.00</div>
                        <p className="text-xs text-muted-foreground">Across 1 loan</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Health Factor</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-500">1.85</div>
                        <p className="text-xs text-muted-foreground">Low Risk</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Available to Borrow</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$12,000.00</div>
                        <p className="text-xs text-muted-foreground">Based on collateral</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Active Loans</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-muted/50 text-muted-foreground">
                                <tr>
                                    <th className="h-10 px-4 font-medium">Asset</th>
                                    <th className="h-10 px-4 font-medium">Amount</th>
                                    <th className="h-10 px-4 font-medium">Collateral</th>
                                    <th className="h-10 px-4 font-medium">APY</th>
                                    <th className="h-10 px-4 font-medium">Status</th>
                                    <th className="h-10 px-4 font-medium text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b">
                                    <td className="p-4 font-medium">USDC</td>
                                    <td className="p-4">3,500.00</td>
                                    <td className="p-4">2.0 ETH</td>
                                    <td className="p-4">5.5%</td>
                                    <td className="p-4"><Badge variant="success">Active</Badge></td>
                                    <td className="p-4 text-right">
                                        <Button size="sm" variant="outline">Repay</Button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

const EarnTab = () => {
    return (
        <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-3">
                {[
                    { asset: 'USDC', apy: '12.5%', type: 'Stablecoin' },
                    { asset: 'ETH', apy: '4.2%', type: 'Staking' },
                    { asset: 'BTC', apy: '1.5%', type: 'Lending' },
                ].map((item) => (
                    <Card key={item.asset}>
                        <CardHeader>
                            <div className="flex justify-between items-center">
                                <CardTitle>{item.asset}</CardTitle>
                                <Badge variant="secondary">{item.type}</Badge>
                            </div>
                            <CardDescription>Earn up to {item.apy} APY</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-primary mb-4">{item.apy}</div>
                            <Button className="w-full">Start Earning</Button>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>My Earnings</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                                    USDC
                                </div>
                                <div>
                                    <div className="font-medium">USDC Staking</div>
                                    <div className="text-sm text-muted-foreground">Started May 1, 2024</div>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="font-bold text-green-500">+$45.20</div>
                                <div className="text-sm text-muted-foreground">Total Profit</div>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Services;
