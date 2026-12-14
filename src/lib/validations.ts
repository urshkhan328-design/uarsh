import { z } from "zod";

export const checkoutSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters)."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact telephone number."),
  street: z
    .string()
    .trim()
    .min(5, "Please enter your street address."),
  apartment: z.string().trim().optional(),
  city: z.string().trim().min(2, "Please enter your city."),
  state: z.string().trim().min(2, "Please enter your state or region."),
  postalCode: z
    .string()
    .trim()
    .min(3, "Please enter a valid postal or ZIP code."),
  country: z.string().trim().min(2, "Please select or enter a country."),
  shippingMethod: z.enum(["white-glove", "express-insured"]),
  deliveryNotes: z.string().trim().max(300, "Keep notes under 300 characters.").optional(),
  acknowledgeTestMode: z
    .boolean()
    .refine((val) => val === true, {
      message: "Please confirm you understand this checkout runs in Test Mode with payment disabled.",
    }),
});

export type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters."),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const signupSchema = z
  .object({
    name: z.string().trim().min(2, "Full name must be at least 2 characters."),
    email: z.string().trim().email("Please enter a valid email address."),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters."),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

export type SignupFormValues = z.infer<typeof signupSchema>;

export const adminProductSchema = z.object({
  name: z.string().trim().min(3, "Product name must be at least 3 characters."),
  subtitle: z.string().trim().min(4, "Subtitle is required."),
  description: z.string().trim().min(20, "Provide at least 20 characters of editorial description."),
  price: z.coerce.number().positive("Price must be greater than zero."),
  compareAtPrice: z.preprocess(
    (val) => (val === "" || val === undefined || val === null ? undefined : Number(val)),
    z.number().positive("Compare-at price must be positive.").optional()
  ),
  category: z.enum([
    "fashion",
    "watches",
    "accessories",
    "bags",
    "home-decor",
    "beauty",
  ]),
  image: z.string().trim().min(1, "Product image path or URL is required."),
  badge: z
    .enum(["None", "Atelier", "Limited Edition", "Bestseller", "New Arrival"])
    .optional(),
  stockCount: z.coerce.number().int().min(0, "Stock cannot be negative."),
  featured: z.boolean(),
  origin: z.string().trim().min(2, "Origin is required."),
  materials: z.string().trim().min(3, "Materials summary is required."),
  variantsText: z.string().trim().optional(),
});

export type AdminProductFormValues = z.infer<typeof adminProductSchema>;
