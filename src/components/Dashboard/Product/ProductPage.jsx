import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../../../Context/createContext';
import { toast } from 'sonner';

// 1. استدعاء كل المكونات اللازمة
import StarRating from '../../StarRating';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, ShoppingCart, Loader2, AlertCircle, Star } from 'lucide-react';

function ProductPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const user = JSON.parse(localStorage.getItem('user'));

  // State للمنتج والمراجعات
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // State لنموذج المراجعة
  const [newRating, setNewRating] = useState(0);
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- الجزء المنطقي (يبقى كما هو) ---
  const fetchData = async () => {
    try {
      setLoading(true);
      const [productResponse, reviewsResponse] = await Promise.all([
        axios.get(`http://localhost/dental_api/get_product_details.php?id=${productId}`),
        axios.get(`http://localhost/dental_api/get_reviews.php?product_id=${productId}`)
      ]);
      setProduct(productResponse.data);
      setReviews(reviewsResponse.data);
    } catch (err) {
      setError('Data not found or an error occurred.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [productId]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (newRating === 0) {
      toast.error('Please select a star rating.');
      return;
    }
    setIsSubmitting(true);
    try {
      await axios.post('http://localhost/dental_api/add_review.php', 
        { product_id: productId, rating: newRating, comment: newComment },
        { withCredentials: true }
      );
      toast.success('Thank you! Your review has been submitted.');
      setNewRating(0);
      setNewComment('');
      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddToCart = () => { if (product) addToCart(product); };

  if (loading) return <div className="flex justify-center min-h-[60vh] items-center"><Loader2 className="h-10 w-10 animate-spin" /></div>;
  if (error) return <div className="container mx-auto py-8"><Alert variant="destructive"><AlertCircle className="h-4 w-4" /><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert></div>;
  if (!product) return null;

  const averageRating = reviews.length > 0 ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length : 0;

  // --- الجزء المرئي (تم إعادة بنائه بالكامل) ---
  return (
    <div className="container mx-auto py-8">
      <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Shop
      </Button>

      {/* --- قسم تفاصيل المنتج --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* العمود الأيسر: الصورة */}
        <div>
          <img src={`http://localhost/dental_api/${product.image_url}`} alt={product.name} className="w-full aspect-square object-cover rounded-lg border" />
        </div>
        {/* العمود الأيمن: التفاصيل */}
        <div className="flex flex-col space-y-4">
          <Badge variant="outline" className="w-fit">{product.category_name || 'Uncategorized'}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{product.name}</h1>
          <div className="flex items-center gap-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => <Star key={i} className={`h-5 w-5 ${i < Math.round(averageRating) ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`} />)}
            </div>
            <span className="text-muted-foreground text-sm">({reviews.length} Reviews)</span>
          </div>
          <p className="text-3xl font-bold text-primary">EGP {parseFloat(product.price).toFixed(2)}</p>
          <p className="text-muted-foreground leading-relaxed flex-grow">{product.description}</p>
          <Button size="lg" onClick={handleAddToCart} disabled={product.stock <= 0}>
            {product.stock > 0 ? (<><ShoppingCart className="mr-2 h-5 w-5" />Add to Cart</>) : "Out of Stock"}
          </Button>
        </div>
      </div>

      <Separator className="my-12" />

      {/* --- قسم المراجعات الجديد --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* العمود الأيسر: نموذج الإضافة */}
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Leave a Review</CardTitle>
            </CardHeader>
            <CardContent>
              {user ? (
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div className="grid gap-2">
                    <Label>Your Rating</Label>
                    <StarRating rating={newRating} onRatingChange={setNewRating} />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="comment">Your Comment</Label>
                    <Textarea id="comment" value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder="Tell us what you think..." required />
                  </div>
                  <Button type="submit" disabled={isSubmitting} className="w-full">
                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Submit Review
                  </Button>
                </form>
              ) : (
                <p className="text-sm text-muted-foreground">Please <Link to="/login" className="font-medium text-primary hover:underline">log in</Link> to leave a review.</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* العمود الأيمن: قائمة المراجعات */}
        <div className="md:col-span-2 space-y-6">
          <h3 className="text-2xl font-bold">What Others Are Saying</h3>
          {reviews.length > 0 ? (
            reviews.map(review => (
              <div key={review.id} className="flex gap-4">
                <Avatar>
                  <AvatarFallback>{review.user_name.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{review.user_name}</p>
                    <p className="text-xs text-muted-foreground">{new Date(review.created_at).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`} />)}
                  </div>
                  <p className="text-muted-foreground mt-2 text-sm">{review.comment}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-muted-foreground text-center py-8">No reviews yet. Be the first to write one!</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductPage;