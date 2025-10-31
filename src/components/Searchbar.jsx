import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

function Searchbar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }

    // استخدام setTimeout لتجنب إرسال طلب مع كل حرف
    const delayDebounceFn = setTimeout(() => {
      axios.get(`http://localhost/dental_api/search_products.php?q=${query}`)
        .then(res => setResults(res.data))
        .catch(err => console.error(err));
    }, 300); // الانتظار 300ms بعد آخر حرف

    return () => clearTimeout(delayDebounceFn);
  }, [query]);

  return (
    <div className="relative w-full max-w-md">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
      <Input
        type="search"
        placeholder="Search for products..."
        className="w-full pl-10"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setTimeout(() => setIsFocused(false), 200)} // تأخير لإتاحة فرصة الضغط على الرابط
      />
      {isFocused && results.length > 0 && (
        <div className="absolute top-full mt-2 w-full rounded-md border bg-background shadow-lg z-50">
          <ul className="py-2">
            {results.map(product => (
              <li key={product.id}>
                <Link to={`/product/${product.id}`} className="flex items-center gap-4 px-4 py-2 hover:bg-muted">
                  <img src={`http://localhost/dental_api/${product.image_url}`} alt={product.name} className="h-12 w-12 object-cover rounded-md" />
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-muted-foreground">EGP {product.price}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Searchbar;