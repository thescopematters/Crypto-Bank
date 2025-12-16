import React, { useState } from 'react';
import { Search, Filter, ArrowUpRight, ArrowDownLeft, RefreshCw, TrendingUp, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import useStore from '../../store/useStore';
import { cn } from '../../utils/cn';

const Transactions = () => {
    const { transactions } = useStore();
    const [filter, setFilter] = useState('all');
    const [search, setSearch] = useState('');

    const filteredTransactions = transactions.filter(tx => {
        const matchesFilter = filter === 'all' || tx.type === filter;
        const matchesSearch = tx.description.toLowerCase().includes(search.toLowerCase()) ||
            tx.amount.toString().includes(search) ||
            tx.currency.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Transactions</h2>
                    <p className="text-muted-foreground">View and manage your transaction history.</p>
                </div>
                <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" /> Export CSV
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row gap-4 justify-between">
                        <div className="flex gap-2">
                            <Button
                                variant={filter === 'all' ? 'default' : 'outline'}
                                onClick={() => setFilter('all')}
                                size="sm"
                            >
                                All
                            </Button>
                            <Button
                                variant={filter === 'deposit' ? 'default' : 'outline'}
                                onClick={() => setFilter('deposit')}
                                size="sm"
                            >
                                Deposits
                            </Button>
                            <Button
                                variant={filter === 'withdrawal' ? 'default' : 'outline'}
                                onClick={() => setFilter('withdrawal')}
                                size="sm"
                            >
                                Withdrawals
                            </Button>
                            <Button
                                variant={filter === 'swap' ? 'default' : 'outline'}
                                onClick={() => setFilter('swap')}
                                size="sm"
                            >
                                Swaps
                            </Button>
                        </div>
                        <div className="relative w-full md:w-64">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search transactions..."
                                className="pl-9"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-muted/50 text-muted-foreground">
                                <tr>
                                    <th className="h-12 px-4 font-medium align-middle">Type</th>
                                    <th className="h-12 px-4 font-medium align-middle">Description</th>
                                    <th className="h-12 px-4 font-medium align-middle">Date</th>
                                    <th className="h-12 px-4 font-medium align-middle">Status</th>
                                    <th className="h-12 px-4 font-medium align-middle text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredTransactions.length > 0 ? (
                                    filteredTransactions.map((tx) => (
                                        <tr key={tx.id} className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                            <td className="p-4 align-middle">
                                                <div className="flex items-center gap-2">
                                                    <div className={cn(
                                                        "flex h-8 w-8 items-center justify-center rounded-full border",
                                                        tx.type === 'deposit' && "bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400",
                                                        tx.type === 'withdrawal' && "bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400",
                                                        tx.type === 'swap' && "bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
                                                        tx.type === 'earn' && "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400"
                                                    )}>
                                                        {tx.type === 'deposit' && <ArrowDownLeft className="h-4 w-4" />}
                                                        {tx.type === 'withdrawal' && <ArrowUpRight className="h-4 w-4" />}
                                                        {tx.type === 'swap' && <RefreshCw className="h-4 w-4" />}
                                                        {tx.type === 'earn' && <TrendingUp className="h-4 w-4" />}
                                                    </div>
                                                    <span className="capitalize font-medium">{tx.type}</span>
                                                </div>
                                            </td>
                                            <td className="p-4 align-middle">{tx.description}</td>
                                            <td className="p-4 align-middle text-muted-foreground">{new Date(tx.date).toLocaleDateString()} {new Date(tx.date).toLocaleTimeString()}</td>
                                            <td className="p-4 align-middle">
                                                <Badge variant={tx.status === 'completed' ? 'success' : 'warning'}>
                                                    {tx.status}
                                                </Badge>
                                            </td>
                                            <td className="p-4 align-middle text-right font-medium">
                                                {tx.type === 'withdrawal' ? '-' : '+'}{tx.amount} {tx.currency}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="p-4 text-center text-muted-foreground">
                                            No transactions found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Transactions;
