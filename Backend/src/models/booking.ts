import mongoose, { Schema, Document } from "mongoose";


export interface IBooking extends Document {
    fullName: string;
    email: string;
    phone: string;
    guests: number;
    roomType: "standard" | "deluxe" | "suite";
    checkInDate: Date;
    checkOutDate: Date;
    specialRequests?: string;
    createdAt: Date;
}


const BookingSchema = new Schema<IBooking>({
    fullName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    guests: {
        type: Number,
        required: true,
        min: 1
    },
    roomType: {
        type: String,
        required: true,
        enum: ["standard", "deluxe", "suite"]
    },
    checkInDate: {
        type: Date,
        required: true
    },
    checkOutDate: {
        type: Date,
        required: true
    },
    specialRequests: {
        type: String,
        trim: true
    }
}, { timestamps: true });


export const Booking = mongoose.model<IBooking>("Booking", BookingSchema);