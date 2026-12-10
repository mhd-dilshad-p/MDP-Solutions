import { z } from 'zod';

export const SERVICE_OPTIONS = [
  'Mobile app',
  'Website',
  'Admin dashboard',
  'Backend and maintenance',
  'Not sure yet',
] as const;

export const TIMELINE_OPTIONS = [
  'As soon as possible',
  'Within 1 month',
  '1 to 3 months',
  'Just exploring',
] as const;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(120, 'Name is too long.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(180, 'Email is too long.'),
  phone: z
    .string()
    .trim()
    .max(40, 'Phone or WhatsApp number is too long.')
    .optional()
    .default(''),
  service: z.enum(SERVICE_OPTIONS, {
    errorMap: () => ({ message: 'Please choose what you need.' }),
  }),
  details: z
    .string()
    .trim()
    .min(20, 'Please share at least 20 characters about your project.')
    .max(3000, 'Please keep the summary under 3,000 characters.'),
  timeline: z.enum(TIMELINE_OPTIONS, {
    errorMap: () => ({ message: 'Please select a timeline.' }),
  }),
  website: z.string().optional().default(''),
});

export type EnquiryPayload = z.infer<typeof enquirySchema>;
