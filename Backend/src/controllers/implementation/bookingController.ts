import { Request, Response } from "express";
import { STATUS_CODES } from "../../constants/statusCode";
import { ERROR_MESSAGES } from "../../constants/errorMessage"

import IBookingService from "../../services/IBookingService";
import IBookingController from "../IBookingController";



class BookingController implements IBookingController {
    private _bookingService: IBookingService;
    constructor(bookingService: IBookingService) {
        this._bookingService = bookingService;
    }

    async createBooking(req: Request, res: Response): Promise<void> {
        try {
            const data = req.body
            const checkIn = new Date(data.checkInDate);
            const checkOut = new Date(data.checkOutDate);
            if (checkOut <= checkIn) {
                res.status(STATUS_CODES.BAD_REQUEST).json({ status: false, message: "Check-out must be after check-in" });
                return
            }
            const booking = await this._bookingService.createBooking(data);
            res.status(STATUS_CODES.CREATED).json({ status: true, message: "Booking created successfully", booking });
        } catch (error) {
            console.log("Error while register new user", error)
            res.status(STATUS_CODES.INTERNAL_SERVER_ERROR).json({ status: false, message: ERROR_MESSAGES.INTERNAL_SERVER_ERROR });
        }
    }

    async listBooking(req: Request, res: Response): Promise<void> {
        try {
            const booking = await this._bookingService.listBooking();
            res.status(STATUS_CODES.CREATED).json({ status: true, message: "Fetching Booking Data", booking });
        } catch (error) {
            console.log("Error while register new user", error)
            res.status(STATUS_CODES.INTERNAL_SERVER_ERROR).json({ status: false, message: ERROR_MESSAGES.INTERNAL_SERVER_ERROR });
        }
    }

}

export default BookingController;