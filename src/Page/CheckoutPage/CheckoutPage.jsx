import React, { useState } from 'react';
import { useCart } from '../../Context/createContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'sonner';

// 1. استدعاء المكونات اللازمة
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"; // استدعاء المكون الجديد
import { Loader2 } from 'lucide-react';

function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [shippingInfo, setShippingInfo] = useState({ name: '', email: '', address: '', phone: '' });
  const [paymentMethod, setPaymentMethod] = useState('cod'); // "cod" for Cash on Delivery
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const orderData = {
      cartItems: cartItems,
      totalPrice: cartTotal,
      shippingInfo: shippingInfo,
      paymentMethod: paymentMethod, // 2. إضافة طريقة الدفع للبيانات المرسلة
    };

    try {
      await axios.post('http://localhost/dental_api/create_order.php', orderData, { withCredentials: true });
      clearCart();
      navigate('/order-success');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to place the order.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* --- العمود الأيسر: بيانات الشحن والدفع --- */}
        <div className="lg:col-span-2 space-y-8">
          {/* --- بطاقة بيانات الشحن --- */}
          <Card>
            <CardHeader>
              <CardTitle>Shipping Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2"><Label htmlFor="name">Full Name</Label><Input id="name" name="name" value={shippingInfo.name} onChange={handleChange} required /></div>
              <div className="grid gap-2"><Label htmlFor="email">Email Address</Label><Input id="email" name="email" type="email" value={shippingInfo.email} onChange={handleChange} required /></div>
              <div className="grid gap-2"><Label htmlFor="address">Shipping Address</Label><Input id="address" name="address" value={shippingInfo.address} onChange={handleChange} required /></div>
              <div className="grid gap-2"><Label htmlFor="phone">Phone Number</Label><Input id="phone" name="phone" type="tel" value={shippingInfo.phone} onChange={handleChange} required /></div>
            </CardContent>
          </Card>

          {/* --- 3. بطاقة اختيار طريقة الدفع (جديدة) --- */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup defaultValue="cod" onValueChange={setPaymentMethod} className="space-y-4">
                <div className="flex items-center space-x-3 border rounded-md p-4">
                  <RadioGroupItem value="cod" id="cod" />
                  <Label htmlFor="cod" className="text-base font-medium">Cash on Delivery (COD)</Label>
                </div>
                <div className="flex items-center space-x-3 border rounded-md p-4 bg-muted/50 opacity-50 cursor-not-allowed">
                  <RadioGroupItem value="card" id="card" disabled />
                  <Label htmlFor="card" className="text-muted-foreground">Credit Card (Coming Soon)</Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
        </div>
        
        {/* --- العمود الأيمن: ملخص الطلب --- */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader><CardTitle>Order Summary</CardTitle></CardHeader>
            <CardContent>
              {cartItems.map(item => (
                <div key={item.id} className="flex justify-between text-sm text-muted-foreground">
                  <span>{item.name} x {item.quantity}</span>
                  <span>EGP {(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
              <div className="flex justify-between font-bold text-lg mt-4 border-t pt-4">
                <span>Total</span>
                <span>EGP {cartTotal.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3 text-right mt-4">
          <Button size="lg" type="submit" disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Place Order
          </Button>
        </div>
      </form>
    </div>
  );
}

export default CheckoutPage;