import React, { useState, useEffect } from "react";
import axios from "axios";
import TopProductsList from "./Product/TopProductsList"; // سنقوم بتحديث هذا الملف أيضًا

// 1. استدعاء مكونات shadcn/ui
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

// 2. استدعاء الأيقونات من lucide-react
import {
  Package,
  Users,
  Shapes,
  ReceiptText,
  Loader2,
  AlertCircle,
} from "lucide-react";
import SalesChart from "../Chart/SalesChart";

// --- مكون جديد لبطاقة الإحصائيات باستخدام shadcn/ui ---
const StatCard = ({ title, value, icon: Icon }) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium text-muted-foreground">
        {title}
      </CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
    </CardContent>
  </Card>
);

function DashboardStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get(
          "http://localhost/dental_api/get_stats.php"
        );
        setStats(response.data);
      } catch (err) {
        setError("Failed to load dashboard data.");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-8 ">
      <h2 className="text-3xl font-bold tracking-tight">Dashboard Overview</h2>

      {/* الجزء الأول: بطاقات الإحصائيات */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Products"
          value={stats.totalProducts}
          icon={Package}
        />
        <StatCard title="Total Users" value={stats.totalUsers} icon={Users} />
        <StatCard
          title="Total Categories"
          value={stats.totalCategories}
          icon={Shapes}
        />
        <StatCard
          title="Total Orders"
          value={stats.totalOrders}
          icon={ReceiptText}
        />
      </div>

      {/* الجزء الثاني: المخطط البياني وقائمة أفضل المنتجات */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>
              {" "}
              <SalesChart />
            </CardTitle>
          </CardHeader>
        </Card>

        <TopProductsList />
      </div>
    </div>
  );
}

export default DashboardStats;
