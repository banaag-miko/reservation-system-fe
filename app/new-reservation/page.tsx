'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from "sonner"
import { ArrowLeft, Copy, Check } from 'lucide-react';
import { ReservationFormData, reservationSchema } from '@/features/new-reservation/schemas';
import { useCreateReservation } from '@/features/new-reservation/mutations';

export default function NewReservationPage() {
  const router = useRouter();
  const [reservation, setReservation] = useState<ReservationResponse | null>(null);
  const [copied, setCopied] = useState(false);
  const { createReservation, isPending, isError, error } = useCreateReservation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
  });

  const onSubmit = async (data: ReservationFormData) => {
    try {
      const reservationDateTime = new Date(data.reservationTime).toISOString();

      const result = await createReservation({ ...data, reservationTime: reservationDateTime });
      setReservation(result.data);

      toast.success('Reservation Created!', {
        description: 'Your PIN code has been generated. Please save it.',
      });
    } catch (error: any) {
      toast.error('Failed to create reservation', { description: error.message || 'Failed to create reservation' });
    } 
  };

  const copyToClipboard = async () => {
    if (reservation?.pinCode) {
      await navigator.clipboard.writeText(reservation.pinCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.info('Copied!', {
        description: 'PIN code copied to clipboard',
      });
    }
  };

  const getMinDateTime = () => {
    const now = new Date();
    now.setHours(now.getHours() + 1);
    return now.toISOString().slice(0, 16);
  };

  if (reservation) {
    return (
      <div className="container mx-auto py-10 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="border-green-500">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
                <Check className="h-10 w-10 text-green-600" />
              </div>
              <CardTitle className="text-2xl">Reservation Confirmed!</CardTitle>
              <CardDescription>
                Your reservation has been successfully created
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 text-center">
                <p className="text-sm text-blue-900 mb-2 font-semibold">Your PIN Code</p>
                <div className="flex items-center justify-center gap-3">
                  <p className="text-4xl font-mono font-bold text-blue-600 tracking-wider">
                    {reservation.pinCode}
                  </p>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={copyToClipboard}
                    className="h-10 w-10"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                <p className="text-xs text-blue-700 mt-3">
                  Save this PIN - it will only be shown once!
                </p>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <h3 className="font-semibold text-amber-900 mb-2">Important Information</h3>
                <ul className="text-sm text-amber-800 space-y-2">
                  <li>• Your PIN becomes valid <strong>15 minutes before</strong> your reservation time</li>
                  <li>• The PIN remains valid for <strong>30 minutes</strong> (may be extended if there's a queue)</li>
                  <li>• You can confirm your reservation on the main page by entering this PIN</li>
                  <li>• This PIN will not be shown again - please save it now!</li>
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="font-semibold text-lg">Reservation Details</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Name</p>
                    <p className="font-semibold">
                      {reservation.firstName} {reservation.lastName}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Phone</p>
                    <p className="font-semibold">{reservation.phoneNumber}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground">Reservation Time</p>
                    <p className="font-semibold">
                      {format(new Date(reservation.reservationTime), 'EEEE, MMMM dd, yyyy')}
                    </p>
                    <p className="font-semibold text-lg">
                      {format(new Date(reservation.reservationTime), 'HH:mm')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => router.push('/')}
                  className="flex-1"
                >
                  View All Reservations
                </Button>
                <Button
                  onClick={() => {
                    setReservation(null);
                    router.refresh();
                  }}
                  variant="outline"
                  className="flex-1"
                >
                  Create Another
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Reservations
            </Button>
          </Link>
          <h1 className="text-4xl font-bold mb-2">New Reservation</h1>
          <p className="text-muted-foreground">
            Schedule your visit to the police station
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Reservation Information</CardTitle>
            <CardDescription>
              Fill in your details to create a reservation. You'll receive a PIN code that becomes valid 15 minutes before your scheduled time.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  placeholder="John"
                  {...register('firstName')}
                  className={errors.firstName ? 'border-red-500' : ''}
                />
                {errors.firstName && (
                  <p className="text-sm text-red-500">{errors.firstName.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  placeholder="Doe"
                  {...register('lastName')}
                  className={errors.lastName ? 'border-red-500' : ''}
                />
                {errors.lastName && (
                  <p className="text-sm text-red-500">{errors.lastName.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="phoneNumber">Phone Number *</Label>
                <Input
                  id="phoneNumber"
                  type="tel"
                  placeholder="+1234567890"
                  {...register('phoneNumber')}
                  className={errors.phoneNumber ? 'border-red-500' : ''}
                />
                {errors.phoneNumber && (
                  <p className="text-sm text-red-500">{errors.phoneNumber.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="reservationTime">Reservation Time *</Label>
                <Input
                  id="reservationTime"
                  type="datetime-local"
                  min={getMinDateTime()}
                  {...register('reservationTime')}
                  className={errors.reservationTime ? 'border-red-500' : ''}
                />
                {errors.reservationTime && (
                  <p className="text-sm text-red-500">{errors.reservationTime.message}</p>
                )}
                <p className="text-xs text-muted-foreground">
                  Select a time at least 1 hour from now
                </p>
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={isPending}>
                {isPending ? 'Creating Reservation...' : 'Create Reservation'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
