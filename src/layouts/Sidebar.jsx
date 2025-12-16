import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Wallet, ArrowRightLeft, Landmark, ShieldCheck, Settings, LogOut } from 'lucide-react';
import { cn } from '../utils/cn';
import useStore from '../store/useStore';

const Sidebar = () => {
    const { sidebarOpen } = useStore();

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
        { icon: Wallet, label: 'Wallets', path: '/wallets' },
        { icon: ArrowRightLeft, label: 'Transactions', path: '/transactions' },
        { icon: Landmark, label: 'Services', path: '/services' },
        { icon: ShieldCheck, label: 'Compliance', path: '/compliance' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    return (
        <aside
            className={cn(
                "fixed left-0 top-0 z-40 h-screen w-64 -translate-x-full border-r bg-card transition-transform md:translate-x-0",
                sidebarOpen ? "translate-x-0" : "-translate-x-full"
            )}
        >
            <div className="flex h-16 items-center border-b px-6">
                <div className="flex items-center gap-2 font-bold text-xl text-primary">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        C
                    </div>
                    CryptoBank
                </div>
            </div>

            <div className="flex flex-col justify-between h-[calc(100vh-64px)] py-6">
                <nav className="space-y-1 px-3">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                )
                            }
                        >
                            <item.icon className="h-5 w-5" />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="px-3">
                    <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-destructive hover:bg-destructive/10 transition-colors">
                        <LogOut className="h-5 w-5" />
                        Logout
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
