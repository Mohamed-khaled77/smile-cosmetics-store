import React from 'react';
import { Link } from 'react-router-dom';

// 1. استدعاء مكونات shadcn/ui
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// 2. استدعاء الأيقونات من lucide-react
import { CheckCircle2 } from 'lucide-react';

function OrderSuccessPage() {
  return (
    // استخدام Tailwind CSS للتوسيط والهيكل
    <div className="flex items-center justify-center min-h-[70vh]">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CheckCircle2 className="mx-auto h-16 w-16 text-green-500" />
          <CardTitle className="mt-4 text-2xl font-bold">
            Thank You For Your Order!
          </CardTitle>
          <CardDescription>
            Your order has been placed successfully.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild size="lg">
            <Link to="/shop">Continue Shopping</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default OrderSuccessPage;