import React from 'react';
import { cn } from '@/lib/utils';
import { Check, Package, Truck, Home } from 'lucide-react';

// تعريف كل الخطوات الممكنة
const steps = [
  { id: 'Pending', label: 'Order Placed', icon: <Check /> },
  { id: 'Shipped', label: 'Shipped', icon: <Package /> },
  { id: 'In Transit', label: 'In Transit', icon: <Truck /> }, // خطوة إضافية لتحسين التجربة
  { id: 'Delivered', label: 'Delivered', icon: <Home /> },
];

function OrderStatusTracker({ currentStatus }) {
  // تحديد مؤشر الخطوة الحالية (أو الأخيرة المكتملة)
  const currentStepIndex = steps.findIndex(step => step.id === currentStatus);

  return (
    <div className="flex items-center w-full">
      {steps.map((step, index) => {
        const isActive = index <= currentStepIndex;
        const isLastStep = index === steps.length - 1;

        return (
          <React.Fragment key={step.id}>
            {/* الدائرة والأيقونة */}
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex items-center justify-center w-10 h-10 rounded-full border-2",
                  isActive ? "bg-primary border-primary text-primary-foreground" : "bg-muted border-muted-foreground/30 text-muted-foreground"
                )}
              >
                {step.icon}
              </div>
              <p className={cn("text-xs mt-2", isActive ? "font-semibold" : "text-muted-foreground")}>
                {step.label}
              </p>
            </div>

            {/* الخط الواصل بين الدوائر */}
            {!isLastStep && (
              <div
                className={cn(
                  "flex-1 h-1 mx-2",
                  isActive ? "bg-primary" : "bg-muted-foreground/30"
                )}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default OrderStatusTracker;