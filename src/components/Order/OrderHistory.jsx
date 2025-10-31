import React, { useState, useEffect } from 'react';
import axios from 'axios';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Loader2, AlertCircle } from 'lucide-react';
import OrderStatusTracker from './OrderStatusTracker'; // 1. استدعاء المكون الجديد

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('http://localhost/dental_api/get_user_orders_detailed.php', { withCredentials: true })
      .then(response => setOrders(response.data))
      .catch(err => setError('Failed to fetch order history.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center p-8"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  if (error) return <Alert variant="destructive" className="mt-4"><AlertCircle className="h-4 w-4" /><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>;

  return (
    <div className="py-6">
      {orders.length > 0 ? (
        <Accordion type="single" collapsible className="w-full space-y-4">
          {orders.map(order => (
            <AccordionItem key={order.id} value={`order-${order.id}`}>
              <AccordionTrigger className="flex items-center justify-between rounded-md bg-muted/50 px-4 py-3 text-sm font-medium hover:bg-muted">
                <div className="flex flex-wrap items-center gap-4">
                  <span>Order #{order.id}</span>
                  <span className="text-muted-foreground">Date: {new Date(order.order_date).toLocaleDateString()}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-4 border-t">
                
                {/* --- 2. التعديل هنا: إضافة متتبع الحالة --- */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-4">Order Status</h4>
                  <OrderStatusTracker currentStatus={order.status || 'Pending'} />
                </div>
                
                <h4 className="font-semibold mb-2">Items</h4>
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <Avatar className="h-16 w-16 rounded-md">
                        <AvatarImage src={`http://localhost/dental_api/${item.image_url}`} />
                        <AvatarFallback>{item.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 space-y-1">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {`Quantity: ${item.quantity} - Price: EGP ${item.price}`}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t text-right">
                  <p className="text-lg font-semibold">
                    Total: EGP {parseFloat(order.total_amount).toFixed(2)}
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      ) : (
        <p className="text-center text-muted-foreground py-8">You have no orders yet.</p>
      )}
    </div>
  );
}

export default OrderHistory;