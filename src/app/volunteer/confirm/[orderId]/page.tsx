import { getCropById, getOrderById } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import ConfirmationForm from '@/components/agrikart/ConfirmationForm';

export default function ConfirmOrderPage({ params }: { params: { orderId: string } }) {
  const order = getOrderById(params.orderId);
  if (!order) {
    notFound();
  }
  const crop = getCropById(order.cropId);
  if (!crop) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-2xl p-4 py-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Confirm Order: {order.id}</CardTitle>
          <CardDescription>
            You are confirming an order for{' '}
            <span className="font-semibold text-foreground">{order.distributorName}</span>.
            The requested crop is{' '}
            <span className="font-semibold text-foreground">{order.quantityKg} kg of {crop.name}</span>.
          </CardDescription>
        </CardHeader>
        <CardContent>
            <ConfirmationForm />
        </CardContent>
      </Card>
    </div>
  );
}
