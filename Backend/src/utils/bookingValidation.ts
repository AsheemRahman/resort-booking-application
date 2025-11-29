import { z } from "zod";

export const bookingValidation = z.object({
    fullName: z
        .string()
        .min(3, "Full name should be at least 3 characters")
        .max(100)
        .trim(),

    email: z
        .string()
        .email("Invalid email format")
        .trim()
        .toLowerCase(),

    phone: z
        .string()
        .min(10, "Phone must be at least 10 digits")
        .max(15)
        .regex(/^[0-9]+$/, "Phone must contain only numbers"),

    guests: z
        .number()
        .min(1, "Guests must be at least 1")
        .max(20),

    roomType: z.enum(["standard", "deluxe", "suite"]),

    checkInDate: z
        .string()
        .refine((v) => !isNaN(Date.parse(v)), "Invalid date"),

    checkOutDate: z
        .string()
        .refine((v) => !isNaN(Date.parse(v)), "Invalid date"),

    specialRequests: z
        .string()
        .max(500)
        .trim()
        .optional(),
});
