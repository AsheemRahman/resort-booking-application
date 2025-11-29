import { Request, Response } from "express";


interface IBookingController {
    createBooking(req: Request, res: Response): Promise<void>;
    listBooking(req: Request, res: Response): Promise<void>;
}

export default IBookingController;