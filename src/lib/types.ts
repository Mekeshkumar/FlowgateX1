export type User = {
    name: string;
    avatar: string;
    email: string;
}

export type Booking = {
    id: string;
    eventName: string;
    userName: string;
    userEmail: string;
    amount: number;
    status: 'Confirmed' | 'Pending' | 'Cancelled';
}
