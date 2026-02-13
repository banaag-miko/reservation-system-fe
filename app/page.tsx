'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { format } from 'date-fns';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { toast } from "sonner"
import { zodResolver } from '@hookform/resolvers/zod';
import { PinFormData, pinSchema } from '@/features/reservations/schemas';
import { useFetchReservations } from '@/features/reservations/queries';
import { IQueryParams } from '@/lib/@types';
import CustomPagination from '@/components/custom-pagination';
import { useConfirmReservation } from '@/features/reservations/mutations';
import { ApiError } from '@/lib/http/axios.client';

export default function ReservationsPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<PinFormData>({
    resolver: zodResolver(pinSchema),
  });

  const [params, setParams] = useState<IQueryParams>({ page: 1, limit: 10 });
  const { data, isLoading, refetch } = useFetchReservations(params);
  const reservations = data?.data.items || [];
  const { confirmReservation, isPending } = useConfirmReservation();

  const onSubmit = async (data: PinFormData) => {
    try {
      const result = await confirmReservation(data);
      if (result.data.success) {
        toast.success('Success!');
        reset();
        refetch();
      } else {
        toast.error(`Validation failed: ${result.data.message}`);
      }
    } catch (error) {
      const err = error as ApiError;
      toast.error(err.message || 'Failed to confirm reservation');
    } finally {
    }
  };

  return (
    <div className="container mx-auto py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Police Station Reservations</h1>
            <p className="text-muted-foreground">View all reservations and confirm your visit with PIN</p>
          </div>
          <Link href="/new-reservation">
            <Button size="lg">New Reservation</Button>
          </Link>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Confirm Your Reservation</CardTitle>
            <CardDescription>
              Enter your 6-digit PIN code to confirm your arrival. Your PIN becomes valid 15 minutes before your scheduled time.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="flex gap-4 items-end">
              <div className="flex-1 max-w-xs">
                <Label htmlFor="pinCode" className='mb-2'>PIN Code</Label>
                <Input
                  id="pinCode"
                  placeholder="Enter 6-digit PIN"
                  maxLength={6}
                  {...register('pinCode')}
                  className={errors.pinCode ? 'border-red-500' : ''}
                />
                {errors.pinCode && (
                  <p className="text-sm text-red-500 mt-1">{errors.pinCode.message}</p>
                )}
              </div>
              <Button type="submit" disabled={isPending}>
                {isPending ? 'Confirming...' : 'Confirm Reservation'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div>
          <h2 className="text-2xl font-semibold mb-4">All Reservations</h2>

          {isLoading ? (
            <div className="text-center py-10">
              <p className="text-muted-foreground">Loading reservations...</p>
            </div>
          ) : reservations.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center">
                <AlertCircle className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No reservations found</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {reservations.map((reservation) => (
                <Card key={reservation.id} className={reservation.confirmed ? 'border-green-500' : ''}>
                  <CardContent className="py-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">Name</p>
                          <p className="font-semibold">
                            {reservation.firstName} {reservation.lastName}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Phone</p>
                          <p className="font-semibold">{reservation.phoneNumber}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Reservation Time</p>
                          <p className="font-semibold">
                            {format(new Date(reservation.reservationTime), 'MMM dd, yyyy HH:mm')}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Created</p>
                          <p className="font-semibold">
                            {format(new Date(reservation.createdAt), 'MMM dd, yyyy HH:mm')}
                          </p>
                        </div>
                      </div>
                      <div className="ml-4">
                        {reservation.confirmed ? (
                          <div className="flex items-center gap-2 text-green-600">
                            <CheckCircle className="h-6 w-6" />
                            <div>
                              <p className="font-semibold">Confirmed</p>
                              {reservation.confirmedAt && (
                                <p className="text-xs text-muted-foreground">
                                  {format(new Date(reservation.confirmedAt), 'HH:mm')}
                                </p>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-amber-600">
                            <Clock className="h-6 w-6" />
                            <p className="font-semibold">Pending</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              <CustomPagination
                page={data?.data.meta.page || 1}
                limit={data?.data.meta.limit || 10}
                params={params}
                onPageChange={(newParams) => setParams(newParams)}
                total={data?.data.meta.total || 0}
                totalPages={data?.data.meta.totalPages || 0}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
