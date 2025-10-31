import React, { useState, useEffect } from 'react';
import axios from 'axios';
// 1. إعادة استدعاء ResponsiveContainer من recharts مباشرة
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// استدعاء مكونات shadcn/ui الأساسية
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

// استدعاء الأيقونات
import { Loader2, AlertCircle } from 'lucide-react';

function SalesChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get('http://localhost/dental_api/get_sales_data.php', { withCredentials: true })
      .then(response => {
        setData(response.data);
      })
      .catch(error => {
        console.error("Error fetching sales data:", error);
        setError('Failed to load sales data.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Card className="flex items-center justify-center h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </Card>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive" className="mt-4">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Sales Analytics</CardTitle>
        <CardDescription>Your sales performance over the last 30 days.</CardDescription>
      </CardHeader>
      <CardContent>
        {/* 2. استخدام ResponsiveContainer بدلاً من ChartContainer */}
        <ResponsiveContainer width="100%" height={350}>
          <LineChart
            data={data}
            margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
          >
            {/* استخدام ألوان ثابتة لضمان عمل المخطط */}
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis
              dataKey="date"
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => value.slice(5)}
            />
            <YAxis
              stroke="#888888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `EGP ${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #cccccc',
                borderRadius: '0.5rem',
              }}
            />
            <Line
              type="monotone"
              dataKey="sales"
              name="Sales (EGP)"
              stroke="#8884d8"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 8, style: { fill: '#8884d8' } }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export default SalesChart;