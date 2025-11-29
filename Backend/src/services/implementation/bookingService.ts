import IBookingService from "../IBookingService";
import IBookingRepository from "../../repository/IBookingRepository";
import { IBooking } from "../../models/booking";


class BookingService implements IBookingService {
    private _bookingRepository: IBookingRepository;
    constructor(bookingRepository: IBookingRepository) {
        this._bookingRepository = bookingRepository;
    };

    async createBooking(data: Partial<IBooking>): Promise<IBooking | null> {
        const booking = await this._bookingRepository.create(data);
        return booking;
    };

    async listBooking(): Promise<IBooking[] | null> {
        const bookings = await this._bookingRepository.findAll();
        return bookings;
    };
}


export default BookingService;