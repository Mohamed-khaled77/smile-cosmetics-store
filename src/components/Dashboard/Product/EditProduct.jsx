import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'sonner';

// استدعاء مكونات shadcn/ui
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

// استدعاء الأيقونات من lucide-react
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';

function EditProduct() {
  const { productId } = useParams();
  const navigate = useNavigate();

  const [productData, setProductData] = useState({ name: '', price: '', description: '', stock: 0 });
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await axios.get(`http://localhost/dental_api/get_product_details.php?id=${productId}`);
        setProductData(response.data);
      } catch (err) {
        setError('Failed to fetch product details.');
      } finally {
        setLoading(false);
      }
    };
    fetchProductDetails();
  }, [productId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');
    setUpdating(true);

    try {
      const formData = new FormData();
      formData.append('id', productId);
      formData.append('name', productData.name);
      formData.append('price', productData.price);
      formData.append('stock', productData.stock);
      formData.append('description', productData.description);
      
      // --- ✅ التصحيح هنا: إضافة withCredentials: true ---
      const response = await axios.post('http://localhost/dental_api/update_product.php', formData, {
        withCredentials: true,
      });
      
      setSuccess(response.data.message + " Redirecting...");
      setTimeout(() => {
        navigate('/dashboard/products');
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update product.');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center h-64"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  if (error && !productData.id) return <Alert variant="destructive"><AlertCircle className="h-4 w-4" /><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <CardTitle>Edit Product</CardTitle>
            <CardDescription>Update the details for product ID: {productData.id}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-2">
            <Label htmlFor="name">Product Name</Label>
            <Input id="name" name="name" value={productData.name || ''} onChange={handleChange} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="price">Price (EGP)</Label>
            <Input id="price" name="price" type="number" value={productData.price || ''} onChange={handleChange} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="stock">Stock Quantity</Label>
            <Input id="stock" name="stock" type="number" value={productData.stock || 0} onChange={handleChange} required />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" value={productData.description || ''} onChange={handleChange} rows={6} />
          </div>
          
          {error && <Alert variant="destructive"><AlertCircle className="h-4 w-4" /><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}
          {success && <Alert><AlertTitle>Success</AlertTitle><AlertDescription>{success}</AlertDescription></Alert>}

          <Button type="submit" disabled={updating} className="w-full">
            {updating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Save Changes
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default EditProduct;