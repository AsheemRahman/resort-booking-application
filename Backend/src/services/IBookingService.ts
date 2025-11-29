import { IBooking } from "../models/booking";


interface IBookingService {
    createBooking(data: Partial<IBooking>): Promise<IBooking | null>;
    listBooking(): Promise<IBooking[] | null>;
}

export default IBookingService;