import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import useStore from '../store/useStore';
import { cn } from '../utils/cn';

const DashboardLayout = () => {
    const { sidebarOpen } = useStore();

    return (
        <div className="min-h-screen bg-background font-sans antialiased">
            <Sidebar />
            <div className={cn("flex flex-col transition-all duration-300", "md:pl-64")}>
                <Header />
                <main className="flex-1 p-6 md:p-8 pt-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
