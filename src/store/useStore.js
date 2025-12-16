import { create } from 'zustand';
import { USERS, WALLETS, TRANSACTIONS } from '../data/mockData';

const useStore = create((set) => ({
    user: USERS[0], // Mock logged in user
    wallets: WALLETS,
    transactions: TRANSACTIONS,
    theme: 'dark',
    sidebarOpen: true,

    toggleTheme: () => set((state) => {
        const newTheme = state.theme === 'dark' ? 'light' : 'dark';
        if (newTheme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        return { theme: newTheme };
    }),

    toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

    login: (email, password) => {
        // Mock login logic
        console.log("Logging in with", email, password);
        set({ user: USERS[0] });
    },

    logout: () => set({ user: null }),
}));

export default useStore;
