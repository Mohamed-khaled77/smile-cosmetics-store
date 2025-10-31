import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'sonner';

// 1. استدعاء المكونات اللازمة من shadcn/ui
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

// استدعاء الأيقونات
import { Loader2, AlertCircle } from 'lucide-react';

function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // جلب كل الطلبات عند تحميل الصفحة
    axios.get('http://localhost/dental_api/get_all_orders.php', { withCredentials: true })
      .then(response => setOrders(response.data))
      .catch(err => setError('Failed to fetch orders.'))
      .finally(() => setLoading(false));
  }, []);

  // 2. دالة جديدة لتحديث حالة الطلب
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      // إرسال الطلب للباك إند لتحديث الحالة
      await axios.post('http://localhost/dental_api/update_order_status.php', 
        { orderId, status: newStatus },
        { withCredentials: true }
      );
      
      // تحديث الحالة في الواجهة فورًا بدون إعادة تحميل
      setOrders(prevOrders => 
        prevOrders.map(order => 
          order.id === orderId ? { ...order, status: newStatus } : order
        )
      );
      toast.success(`Order #${orderId} status updated to ${newStatus}.`);

    } catch (err) {
      toast.error('Failed to update order status.');
    }
  };

  if (loading) return <div className="flex justify-center p-8"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  if (error) return <p className="text-destructive">{error}</p>;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Orders</CardTitle>
        <CardDescription>View and update all customer orders here.</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full space-y-4">
          {orders.map(order => (
            <AccordionItem key={order.id} value={`order-${order.id}`}>
              <AccordionTrigger className="flex items-center justify-between rounded-md bg-muted/50 px-4 py-3 font-medium hover:bg-muted">
                <div className="flex gap-4 text-sm">
                  <span>Order #{order.id}</span>
                  <span className="text-muted-foreground">{order.customer_name}</span>
                  <span className="text-muted-foreground">{new Date(order.order_date).toLocaleDateString()}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-4 border">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-2">Shipping Details</h4>
                    <p className="text-sm"><strong>Name:</strong> {order.customer_name}</p>
                    <p className="text-sm"><strong>Email:</strong> {order.customer_email}</p>
                    <p className="text-sm"><strong>Address:</strong> {order.shipping_address}</p>
                    <p className="text-sm"><strong>Phone:</strong> {order.phone_number}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Order Summary</h4>
                    <div className="text-sm flex items-center gap-2 mb-2">
                      <strong>Status:</strong>
                      {/* --- 3. التعديل هنا: استخدام Select لتغيير الحالة --- */}
                      <Select 
                        defaultValue={order.status || 'Pending'}
                        onValueChange={(newStatus) => handleStatusChange(order.id, newStatus)}
                      >
                        <SelectTrigger className="w-[180px] h-9">
                          <SelectValue placeholder="Update status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="Shipped">Shipped</SelectItem>
                          <SelectItem value="Delivered">Delivered</SelectItem>
                          <SelectItem value="Canceled">Canceled</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <p className="text-lg font-bold">Total: EGP {parseFloat(order.total_amount).toFixed(2)}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <h4 className="font-semibold mb-2">Items Ordered</h4>
                  {order.items.map((item, index) => (
                    <div key={index} className="flex items-center gap-4 mb-2">
                      <img src={`http://localhost/dental_api/${item.image_url}`} alt={item.name} className="h-12 w-12 object-cover rounded-md" />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{`Qty: ${item.quantity} - Price: EGP ${item.price}`}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}

export default ManageOrders;