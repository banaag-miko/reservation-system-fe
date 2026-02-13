import * as z from 'zod';

export const pinSchema = z.object({
  pinCode: z.string().length(6, 'PIN must be exactly 6 digits').regex(/^\d+$/, 'PIN must contain only numbers'),
});

export type PinFormData = z.infer<typeof pinSchema>;