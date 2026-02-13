

export interface Reservation {
    id: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    reservationTime: string;
    confirmed: boolean;
    confirmedAt?: string;
    createdAt: string;
}