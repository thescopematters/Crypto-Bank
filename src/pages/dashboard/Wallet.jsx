import React, { useState } from 'react';
import { Copy, QrCode, ArrowUpRight, ArrowDownLeft, MoreHorizontal, CreditCard } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import useStore from '../../store/useStore';
import { cn } from '../../utils/cn';

const Wallet = () => {
    const { wallets } = useStore();
    const [selectedWallet, setSelectedWallet] = useState(wallets[0]);

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Wallets</h2>
                <p className="text-muted-foreground">Manage your crypto and fiat assets.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-12">
                {/* Wallet List */}
                <div className="md:col-span-4 space-y-4">
                    {wallets.map((wallet) => (
                        <Card
                            key={wallet.id}
                            className={cn(
                                "cursor-pointer transition-colors hover:bg-accent/50",
                                selectedWallet.id === wallet.id ? "border-primary bg-accent/50" : ""
                            )}
                            onClick={() => setSelectedWallet(wallet)}
                        >
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                                            {wallet.currency}
                                        </div>
                                        <div>
                                            <div className="font-semibold">{wallet.currency} Wallet</div>
                                            <div className="text-xs text-muted-foreground capitalize">{wallet.type}</div>
                                        </div>
                                    </div>
                                    {wallet.type === 'fiat' ? (
                                        <Badge variant="outline">Bank</Badge>
                                    ) : (
                                        <Badge variant="secondary">On-Chain</Badge>
                                    )}
                                </div>
                                <div>
                                    <div className="text-2xl font-bold">
                                        {wallet.type === 'fiat' ? '$' : ''}{wallet.balance.toLocaleString()} {wallet.type !== 'fiat' && wallet.currency}
                                    </div>
                                    {wallet.type !== 'fiat' && (
                                        <div className="text-sm text-muted-foreground">
                                            ≈ ${(wallet.balance * wallet.price).toLocaleString()} USD
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))}

                    <Button variant="outline" className="w-full border-dashed">
                        + Add New Wallet
                    </Button>
                </div>

                {/* Wallet Details */}
                <div className="md:col-span-8">
                    <Card className="h-full">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>{selectedWallet.currency} Wallet</CardTitle>
                                <CardDescription>
                                    {selectedWallet.type === 'fiat' ? selectedWallet.bankName : 'Custodial Wallet'}
                                </CardDescription>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="outline" size="icon">
                                    <QrCode className="h-4 w-4" />
                                </Button>
                                <Button variant="outline" size="icon">
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-8">
                            <div className="p-6 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 text-white dark:from-slate-800 dark:to-slate-900">
                                <div className="flex justify-between items-start mb-8">
                                    <div className="text-sm text-slate-400">Total Balance</div>
                                    <CreditCard className="h-6 w-6 text-slate-400" />
                                </div>
                                <div className="text-4xl font-bold mb-2">
                                    {selectedWallet.type === 'fiat' ? '$' : ''}{selectedWallet.balance.toLocaleString()} {selectedWallet.currency}
                                </div>
                                {selectedWallet.type !== 'fiat' && (
                                    <div className="text-slate-400">
                                        ≈ ${(selectedWallet.balance * selectedWallet.price).toLocaleString()} USD
                                    </div>
                                )}

                                <div className="mt-8 pt-6 border-t border-slate-700">
                                    <div className="text-xs text-slate-400 mb-2">
                                        {selectedWallet.type === 'fiat' ? 'Account Number' : 'Wallet Address'}
                                    </div>
                                    <div className="flex items-center gap-2 font-mono text-sm bg-black/20 p-2 rounded">
                                        <span className="truncate">
                                            {selectedWallet.type === 'fiat' ? selectedWallet.accountNumber : selectedWallet.address}
                                        </span>
                                        <Button variant="ghost" size="icon" className="h-6 w-6 hover:bg-white/10 hover:text-white">
                                            <Copy className="h-3 w-3" />
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <Button className="h-auto py-4 flex flex-col gap-2">
                                    <div className="p-2 rounded-full bg-primary-foreground/10">
                                        <ArrowDownLeft className="h-5 w-5" />
                                    </div>
                                    <span>Deposit</span>
                                </Button>
                                <Button variant="secondary" className="h-auto py-4 flex flex-col gap-2">
                                    <div className="p-2 rounded-full bg-background/10">
                                        <ArrowUpRight className="h-5 w-5" />
                                    </div>
                                    <span>Withdraw</span>
                                </Button>
                            </div>

                            <div>
                                <h3 className="font-semibold mb-4">Recent Activity</h3>
                                <div className="rounded-md border">
                                    <div className="p-4 text-center text-muted-foreground text-sm">
                                        No recent transactions for this wallet.
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Wallet;
