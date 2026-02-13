import * as z from 'zod';


export const reservationSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters').max(50, 'First name is too long'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters').max(50, 'Last name is too long'),
  phoneNumber: z.string().min(10, 'Phone number must be at least 10 digits').max(15, 'Phone number is too long'),
  reservationTime: z.string().min(1, 'Reservation time is required'),
});

export type ReservationFormData = z.infer<typeof reservationSchema>;
 