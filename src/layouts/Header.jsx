import React from 'react';
import { Menu, Bell, Sun, Moon, Search } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import useStore from '../store/useStore';

const Header = () => {
    const { toggleSidebar, theme, toggleTheme, user } = useStore();

    return (
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleSidebar}>
                <Menu className="h-5 w-5" />
            </Button>

            <div className="flex w-full max-w-sm items-center gap-2">
                <div className="relative w-full">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search transactions, assets..."
                        className="w-full bg-background pl-9 md:w-[300px] lg:w-[300px]"
                    />
                </div>
            </div>

            <div className="ml-auto flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={toggleTheme}>
                    {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </Button>

                <Button variant="ghost" size="icon" className="relative">
                    <Bell className="h-5 w-5" />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-destructive" />
                </Button>

                <div className="flex items-center gap-3 border-l pl-4">
                    <div className="hidden text-right md:block">
                        <p className="text-sm font-medium leading-none">{user?.name}</p>
                        <p className="text-xs text-muted-foreground">{user?.email}</p>
                    </div>
                    <div className="h-9 w-9 overflow-hidden rounded-full border bg-muted">
                        <img src={user?.avatar} alt="Avatar" className="h-full w-full object-cover" />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
