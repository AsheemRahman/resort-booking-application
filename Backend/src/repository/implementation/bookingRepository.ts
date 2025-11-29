import IBookingRepository from "../IBookingRepository";
import { Booking, IBooking } from "../../models/booking";


class BookingRepository implements IBookingRepository {

    async create(data: Partial<IBooking>): Promise<IBooking | null> {
        const createdBooking = await Booking.create(data);
        return createdBooking;
    };

    async findAll(): Promise<IBooking[] | null> {
        const bookings = await Booking.find().sort({ createdAt: -1 });
        return bookings;
    }

}

export default BookingRepository;