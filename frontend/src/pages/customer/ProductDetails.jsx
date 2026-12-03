import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState, Field, ProductImage } from '../../components/common/StoreComponents';
import { useStore, formatPrice } from '../../services/storeHooks';
import { fetchProductById } from '../../services/productApi';

export default function Details() {
  const { productId } = useParams();
  const { products, cacheProducts, cart, addToCart, reviews, addReview, addInquiry } = useStore();
  const [productRequest, setProductRequest] = useState({ id: '', status: 'loading', product: null, error: '' });
  const [retry, setRetry] = useState(0);
  const cachedProduct = products.find((item) => String(item.id) === productId);
  const requestMatchesProduct = productRequest.id === productId;
  const loading = !requestMatchesProduct || productRequest.status === 'loading';
  const loadError = requestMatchesProduct ? productRequest.error : '';
  const loadedProduct = requestMatchesProduct ? productRequest.product : null;
  const product = loadedProduct || cachedProduct;
  const [message, setMessage] = useState('');
  const [activeForm, setActiveForm] = useState('');
  const [reviewForm, setReviewForm] = useState({ name: '', rating: '5', comment: '' });
  const [questionForm, setQuestionForm] = useState({ name: '', email: '', message: '' });
  const productReviews = reviews.filter((review) => review.productId === productId);

  useEffect(() => {
    let active = true;

    fetchProductById(productId).then((result) => {
      if (!active) return;
      const [availableProduct] = cacheProducts([result]);
      setProductRequest({
        id: productId,
        status: 'success',
        product: availableProduct || null,
        error: availableProduct ? '' : 'This product is no longer available.',
      });
    }).catch((error) => {
      if (active) setProductRequest({ id: productId, status: 'error', product: null, error: error.message });
    });

    return () => { active = false; };
  }, [cacheProducts, productId, retry]);

  if (!product && loading) {
    return (
      <section className="store-section product-detail-page" aria-busy="true" aria-label="Loading product">
        <div className="product-detail-skeleton"><div /><div><span /><span /><span /><span /></div></div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="store-section">
        <EmptyState
          title={loadError ? 'We couldn’t load that piece.' : 'We couldn’t find that piece.'}
          action={loadError
            ? <button className="button button-outline" onClick={() => setRetry((current) => current + 1)}>Try again</button>
            : <Link className="button button-dark" to="/products">Back to the collection</Link>}
        >
          {loadError}
        </EmptyState>
      </section>
    );
  }

  const submitReview = (event) => {
    event.preventDefault();
    addReview({ ...reviewForm, rating: Number(reviewForm.rating), productId, productName: product.name });
    setReviewForm({ name: '', rating: '5', comment: '' });
    setActiveForm('');
    setMessage('Thank you — your review has been added.');
  };

  const submitQuestion = (event) => {
    event.preventDefault();
    addInquiry({ ...questionForm, productId, productName: product.name });
    setQuestionForm({ name: '', email: '', message: '' });
    setActiveForm('');
    setMessage('Your question has been sent to the studio.');
  };

  return (
    <section className="store-section product-detail-page">
      <Link to="/products" className="back-link">← Back to the collection</Link>
      <div className="product-detail">
        <div className="detail-image-wrap"><ProductImage product={product} /></div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category ? `${product.category} · The Aaranya edit` : 'The Aaranya edit'}</p>
          <h1>{product.name}</h1>
          {product.rating == null
            ? <p className="detail-rating">Rating not provided</p>
            : <p className="detail-rating">★ {Number(product.rating).toFixed(1)} {product.reviews == null ? null : <span>({product.reviews} studio reviews)</span>}</p>}
          <div className="detail-price">{product.price == null ? 'Price not provided' : formatPrice(product.price * (1 - (product.discount || 0)))} {product.discount > 0 && product.price != null && <del>{formatPrice(product.price)}</del>}</div>
          <p className="detail-description">{product.description}</p>
          <div className="detail-specs">
            {Object.entries(product.specs || {}).map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
            <div><span>Availability</span><strong>{product.stock == null ? 'Not provided' : product.stock > 0 ? `${product.stock} in studio` : 'Currently sold out'}</strong></div>
          </div>
          <button className="button button-dark button-wide" disabled={product.stock === 0 || product.price == null} onClick={() => { addToCart(product.id); setMessage('Added to your bag.'); }}>
            {product.stock === 0 ? 'Currently unavailable' : product.price == null ? 'Price unavailable' : cart.some((item) => String(item.productId) === String(product.id)) ? 'Add another to bag' : 'Add to bag'}
          </button>
          {message && <p className="inline-success" role="status">{message}</p>}
          <p className="shipping-note">Carefully packed · Complimentary delivery over ₹5,000</p>
          <div className="detail-actions"><button className="text-link" onClick={() => { setActiveForm(activeForm === 'review' ? '' : 'review'); setMessage(''); }}>Write a review</button><button className="text-link" onClick={() => { setActiveForm(activeForm === 'question' ? '' : 'question'); setMessage(''); }}>Ask the studio</button></div>
          {activeForm === 'review' && <form className="detail-form" onSubmit={submitReview}><h3>Leave a little love</h3><Field label="Your name" value={reviewForm.name} onChange={(event) => setReviewForm({ ...reviewForm, name: event.target.value })} required /><label className="field"><span>Your rating</span><select value={reviewForm.rating} onChange={(event) => setReviewForm({ ...reviewForm, rating: event.target.value })}><option value="5">5 — Loved it</option><option value="4">4 — Beautiful</option><option value="3">3 — Lovely</option><option value="2">2 — Could be better</option><option value="1">1 — Not for me</option></select></label><Field label="Your review" as="textarea" rows="3" value={reviewForm.comment} onChange={(event) => setReviewForm({ ...reviewForm, comment: event.target.value })} required /><button className="button button-dark" type="submit">Share review</button></form>}
          {activeForm === 'question' && <form className="detail-form" onSubmit={submitQuestion}><h3>Ask our studio</h3><Field label="Your name" value={questionForm.name} onChange={(event) => setQuestionForm({ ...questionForm, name: event.target.value })} required /><Field label="Email address" type="email" value={questionForm.email} onChange={(event) => setQuestionForm({ ...questionForm, email: event.target.value })} required /><Field label="How can we help?" as="textarea" rows="3" value={questionForm.message} onChange={(event) => setQuestionForm({ ...questionForm, message: event.target.value })} required /><button className="button button-dark" type="submit">Send your question</button></form>}
        </div>
      </div>
      <section className="review-section">
        <div className="section-heading"><div><p className="eyebrow">Notes from our community</p><h2>Kind words</h2></div><span className="rating-summary">{product.rating == null ? 'Rating not provided' : `★ ${Number(product.rating).toFixed(1)} average`}</span></div>
        {productReviews.length
          ? <div className="review-grid">{productReviews.map((review) => <article className="review-card" key={review.id}><span className="product-rating">{'★'.repeat(review.rating)}</span><p>{review.comment}</p><strong>{review.name}</strong></article>)}</div>
          : <p className="quiet-note">Be the first to share a note about this piece.</p>}
      </section>
    </section>
  );
}
