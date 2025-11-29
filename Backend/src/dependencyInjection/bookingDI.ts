import BookingRepository from '../repository/implementation/bookingRepository';
import BookingService from '../services/implementation/bookingService';
import BookingController from '../controllers/implementation/bookingController';
import IBookingController from '../controllers/IBookingController';


const bookingRepositoryInstance = new BookingRepository();
const bookingServiceInstance = new BookingService(bookingRepositoryInstance);
const controllerInstance: IBookingController = new BookingController(bookingServiceInstance);


export { controllerInstance };