import * as z from "zod";

export const AddAdSchema = z.object({
    title: z.string().min(1, "Title is required").max(255, "Title must be at most 255 characters"),
    description: z.string().min(1, "Description is required").max(500, "Description must be at most 500 characters"),
    userId: z.number().int().positive("User ID must be a positive integer"),
    price: z.number().int().positive("Price must be a positive integer"),
    quality: z.string().min(1, "Quality is required"),
    place: z.string().min(1, "Place is required"),
});

AddAdSchema.parse({
    title: "Sample Ad",
    description: "This is a sample ad description.",
    user: 1,
    price: 100,
    quality: "New",
    createdAt: "2024-06-01",
    place: "Sample Place",
});





