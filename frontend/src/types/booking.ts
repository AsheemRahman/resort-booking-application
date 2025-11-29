export type RoomType = "standard" | "deluxe" | "suite";

export interface Booking {
    _id?: string;
    fullName: string;
    email: string;
    phone: string;
    guests: number;
    roomType: RoomType;
    checkInDate: string;
    checkOutDate: string;
    specialRequests?: string;
    createdAt?: string;
}
