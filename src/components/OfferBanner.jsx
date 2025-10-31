import React from 'react';
import { Button } from '@/components/ui/button';
import { TicketPercent } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function OfferBanner() {
  const navigate = useNavigate();
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="container mx-auto flex items-center justify-center gap-4 py-3 text-center text-sm font-medium">
        <TicketPercent className="h-5 w-5" />
        <p>
          Free Shipping on All Orders Over EGP 1000!
        </p>
        <Button variant="secondary" size="sm" onClick={() => navigate('/shop')} className="hidden sm:inline-flex">
          Shop Now
        </Button>
      </div>
    </div>
  );
}

export default OfferBanner;