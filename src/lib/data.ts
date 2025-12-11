import type { User, Booking } from '@/lib/types';

export const revenueData = [
  { month: 'Jan', revenue: Math.floor(Math.random() * 5000) + 1000 },
  { month: 'Feb', revenue: Math.floor(Math.random() * 5000) + 1000 },
  { month: 'Mar', revenue: Math.floor(Math.random() * 5000) + 1000 },
  { month: 'Apr', revenue: Math.floor(Math.random() * 5000) + 1000 },
  { month: 'May', revenue: Math.floor(Math.random() * 5000) + 2000 },
  { month: 'Jun', revenue: Math.floor(Math.random() * 5000) + 3000 },
  { month: 'Jul', revenue: Math.floor(Math.random() * 5000) + 2500 },
  { month: 'Aug', revenue: Math.floor(Math.random() * 5000) + 3200 },
  { month: 'Sep', revenue: Math.floor(Math.random() * 5000) + 4000 },
  { month: 'Oct', revenue: Math.floor(Math.random() * 5000) + 4500 },
  { month: 'Nov', revenue: Math.floor(Math.random() * 5000) + 4800 },
  { month: 'Dec', revenue: Math.floor(Math.random() * 5000) + 5500 },
];

export const user: User = {
    name: 'Admin',
    avatar: '1',
    email: 'admin@flowgatex.com'
}

export const recentBookings: Booking[] = [
    {
        id: 'BK-8765',
        eventName: 'Quantum Beats Festival',
        userName: 'Olivia Martin',
        userEmail: 'olivia@email.com',
        amount: 150.00,
        status: 'Confirmed'
    },
    {
        id: 'BK-8766',
        eventName: 'AI Innovators Summit',
        userName: 'Jackson Lee',
        userEmail: 'jackson@email.com',
        amount: 250.00,
        status: 'Confirmed'
    },
    {
        id: 'BK-8767',
        eventName: 'Synthwave Night',
        userName: 'Isabella Nguyen',
        userEmail: 'isabella@email.com',
        amount: 75.50,
        status: 'Pending'
    },
    {
        id: 'BK-8768',
        eventName: 'CyberSec Conference 2024',
        userName: 'William Kim',
        userEmail: 'will@email.com',
        amount: 450.00,
        status: 'Confirmed'
    },
    {
        id: 'BK-8769',
        eventName: 'Local Hack Day',
        userName: 'Sophia Garcia',
        userEmail: 'sophia@email.com',
        amount: 15.00,
        status: 'Cancelled'
    }
];
