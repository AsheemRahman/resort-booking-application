import { IBooking } from "../models/booking";


interface IBookingRepository {
    create(data: Partial<IBooking>): Promise<IBooking | null>;
    findAll(): Promise<IBooking[] | null>;
}


export default IBookingRepository;