import React from 'react';
import { Link } from 'react-router-dom';

// 1. استدعاء المكونات والأيقونات اللازمة
import { Button } from '@/components/ui/button';
import { Sparkles, FlaskConical, HeartHandshake } from 'lucide-react';

// مصفوفة لسهولة عرض القيم
const values = [
  {
    icon: <Sparkles className="h-10 w-10 text-primary" />,
    title: "Uncompromising Quality",
    description: "We source only the finest, safest ingredients to ensure every product delivers exceptional results you can trust."
  },
  {
    icon: <FlaskConical className="h-10 w-10 text-primary" />,
    title: "Innovative Formulas",
    description: "Our team is dedicated to research and development, bringing you the latest advancements in dental cosmetic science."
  },
  {
    icon: <HeartHandshake className="h-10 w-10 text-primary" />,
    title: "Customer-Centric Approach",
    description: "Your confidence is our priority. We are committed to providing outstanding support and ensuring your satisfaction."
  }
];

function About() {
  return (
    <div className="bg-background">
      {/* --- القسم الأول: الهيرو --- */}
      <section className="py-12 md:py-20 bg-muted/40">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Your Smile, Our Passion</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            We believe everyone deserves a smile they can be proud of. Discover the story behind Smile Cosmetics.
          </p>
        </div>
      </section>

      {/* --- القسم الثاني: قصتنا --- */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="/public/Our Mission.jpg" 
              alt="Our Mission"
              className="rounded-lg shadow-lg"
            />
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              Smile Cosmetics was founded with a simple mission: to make professional-grade dental beauty accessible and affordable for everyone. We were tired of seeing effective treatments confined to expensive clinics. Our goal is to empower you with innovative, safe, and easy-to-use products that deliver real results from the comfort of your home.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Every product we create is backed by science and a commitment to quality, ensuring you can enhance your smile with complete peace of mind.
            </p>
          </div>
        </div>
      </section>

      {/* --- القسم الثالث: قيمنا --- */}
      <section className="py-12 md:py-20 bg-muted/40">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 border rounded-lg bg-background">
                <div className="flex justify-center mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- القسم الرابع: دعوة للعمل --- */}
      <section className="py-12 md:py-20 text-center">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold tracking-tight">Ready to Transform Your Smile?</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Explore our curated collection of products and start your journey towards a more confident you.
          </p>
          <Button asChild size="lg" className="mt-6">
            <Link to="/shop">Explore Our Products</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

export default About;