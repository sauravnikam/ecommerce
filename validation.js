import { z } from "zod";

export const checkoutSchema = z.object({

    fullName: z.string()
        .trim()
        .min(2, "Name must contain at least 2 characters"),

    email: z.string()
        .email("Enter a valid email"),

    phone: z.string()
        .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),

    address: z.string()
        .min(8, "Enter a complete address"),

    city: z.string()
        .min(2, "Enter your city"),

    pincode: z.string()
        .regex(/^\d{6}$/, "Enter a valid PIN code")

});