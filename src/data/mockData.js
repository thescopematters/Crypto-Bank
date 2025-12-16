export const USERS = [
    {
        id: "u1",
        name: "Alex Morgan",
        email: "alex.morgan@example.com",
        avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
        kycStatus: "verified", // verified, pending, rejected, unverified
        role: "user", // user, admin
        settings: {
            mfaEnabled: true,
            currency: "USD",
            theme: "dark",
        },
    },
];

export const WALLETS = [
    {
        id: "w1",
        userId: "u1",
        type: "fiat",
        currency: "USD",
        balance: 12500.00,
        accountNumber: "US893700000023456789",
        bankName: "CryptoBank Prime",
    },
    {
        id: "w2",
        userId: "u1",
        type: "crypto",
        currency: "BTC",
        balance: 0.45,
        address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
        price: 65000, // Mock current price
    },
    {
        id: "w3",
        userId: "u1",
        type: "crypto",
        currency: "ETH",
        balance: 12.5,
        address: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
        price: 3500,
    },
    {
        id: "w4",
        userId: "u1",
        type: "crypto",
        currency: "USDC",
        balance: 5000,
        address: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
        price: 1,
    },
];

export const TRANSACTIONS = [
    {
        id: "tx1",
        userId: "u1",
        type: "deposit", // deposit, withdrawal, transfer, swap, earn
        amount: 1000,
        currency: "USD",
        status: "completed", // completed, pending, failed
        date: "2024-05-10T10:30:00Z",
        description: "Bank Transfer Deposit",
        hash: "N/A",
    },
    {
        id: "tx2",
        userId: "u1",
        type: "swap",
        amount: 0.1,
        currency: "BTC",
        toAmount: 6500,
        toCurrency: "USDC",
        status: "completed",
        date: "2024-05-11T14:20:00Z",
        description: "Swap BTC to USDC",
        hash: "0x3a...4b1c",
    },
    {
        id: "tx3",
        userId: "u1",
        type: "withdrawal",
        amount: 500,
        currency: "USDC",
        status: "pending",
        date: "2024-05-12T09:15:00Z",
        description: "Withdrawal to External Wallet",
        hash: "0x8f...9e2d",
    },
    {
        id: "tx4",
        userId: "u1",
        type: "earn",
        amount: 15.50,
        currency: "USDC",
        status: "completed",
        date: "2024-05-13T00:00:00Z",
        description: "Staking Rewards",
        hash: "N/A",
    },
];

export const LOANS = [
    {
        id: "l1",
        userId: "u1",
        collateralAmount: 2,
        collateralCurrency: "ETH",
        loanAmount: 3500,
        loanCurrency: "USDC",
        interestRate: 5.5,
        ltv: 50,
        status: "active",
        startDate: "2024-04-01T10:00:00Z",
    }
];

export const COMPLIANCE_ALERTS = [
    {
        id: "a1",
        userId: "u1",
        type: "velocity_check",
        severity: "medium",
        message: "Unusual withdrawal frequency detected.",
        date: "2024-05-12T09:20:00Z",
        status: "open", // open, resolved, dismissed
    }
];

export const ASSETS = [
    { symbol: "BTC", name: "Bitcoin", price: 65000, change24h: 2.5 },
    { symbol: "ETH", name: "Ethereum", price: 3500, change24h: -1.2 },
    { symbol: "SOL", name: "Solana", price: 145, change24h: 5.8 },
    { symbol: "USDC", name: "USD Coin", price: 1.00, change24h: 0.01 },
    { symbol: "USDT", name: "Tether", price: 1.00, change24h: 0.00 },
];
