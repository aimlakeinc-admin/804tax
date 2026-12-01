import { z } from "zod";

export const consultationSchema = z.object({
  fullName: z.string().min(2, "Full name is required").max(120),
  email: z.string().email("Valid email required"),
  phone: z.string().min(7, "Phone number is required").max(20),
  service: z.string().min(1, "Select a service"),
  clientType: z.enum(["individual", "business"]),
  preferredDate: z.string().optional(),
  locationPreference: z.string().optional(),
  message: z.string().max(2000).optional(),
  consent: z
    .boolean()
    .refine((value) => value === true, "Privacy consent is required"),
  website: z.string().max(0).optional(), // honeypot
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
});

export type ConsultationPayload = z.infer<typeof consultationSchema>;