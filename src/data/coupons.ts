import type { Coupon } from "@/types";

export const DEMO_COUPONS: Coupon[] = [
  {
    code: "LUXE10",
    description: "10% Private Client Courtesy",
    discountType: "percentage",
    value: 10,
    minSubtotal: 250,
  },
  {
    code: "ATELIER20",
    description: "20% Atelier Seasonal Privilege",
    discountType: "percentage",
    value: 20,
    minSubtotal: 1500,
  },
  {
    code: "PRIVATE500",
    description: "$500 Complimentary Salon Credit",
    discountType: "fixed",
    value: 500,
    minSubtotal: 2500,
  },
];
