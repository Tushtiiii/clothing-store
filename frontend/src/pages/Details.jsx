import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { EmptyState, Field } from '../components/StoreUI';
import { useStore, formatPrice } from '../services/storeHooks';

export default function Details() {
  const { productId } = useParams();
  const { products, cart, addToCart, reviews, addReview, addInquiry } = useStore();
  const product = products.find((item) => item.id === productId);
  const [message, setMessage] = useState('');
  const [activeForm, setActiveForm] = useState('');
  const [reviewForm, setReviewForm] = useState({ name: '', rating: '5', comment: '' });
  const [questionForm, setQuestionForm] = useState({ name: '', email: '', message: '' });
  const productReviews = reviews.filter((review) => review.productId === productId);

  if (!product) {
    return <section className="store-section"><EmptyState title="We couldn’t find that piece." action={<Link className="button button-dark" to="/products">Back to the collection</Link>} /></section>;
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
        <div className="detail-image-wrap"><img src={product.images?.[0]} alt={product.name} /></div>
        <div className="detail-copy">
          <p className="eyebrow">{product.category} · The Aaranya edit</p>
          <h1>{product.name}</h1>
          <p className="detail-rating">★ {Number(product.rating || 0).toFixed(1)} <span>({product.reviews || 0} studio reviews)</span></p>
          <div className="detail-price">{formatPrice(product.price * (1 - (product.discount || 0)))} {product.discount > 0 && <del>{formatPrice(product.price)}</del>}</div>
          <p className="detail-description">{product.description}</p>
          <div className="detail-specs">
            {Object.entries(product.specs || {}).map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
            <div><span>Availability</span><strong>{product.stock > 0 ? `${product.stock} in studio` : 'Currently sold out'}</strong></div>
          </div>
          <button className="button button-dark button-wide" disabled={product.stock < 1} onClick={() => { addToCart(product.id); setMessage('Added to your bag.'); }}>
            {product.stock < 1 ? 'Currently unavailable' : cart.some((item) => item.productId === product.id) ? 'Add another to bag' : 'Add to bag'}
          </button>
          {message && <p className="inline-success" role="status">{message}</p>}
          <p className="shipping-note">Carefully packed · Complimentary delivery over ₹5,000</p>
          <div className="detail-actions"><button className="text-link" onClick={() => { setActiveForm(activeForm === 'review' ? '' : 'review'); setMessage(''); }}>Write a review</button><button className="text-link" onClick={() => { setActiveForm(activeForm === 'question' ? '' : 'question'); setMessage(''); }}>Ask the studio</button></div>
          {activeForm === 'review' && <form className="detail-form" onSubmit={submitReview}><h3>Leave a little love</h3><Field label="Your name" value={reviewForm.name} onChange={(event) => setReviewForm({ ...reviewForm, name: event.target.value })} required /><label className="field"><span>Your rating</span><select value={reviewForm.rating} onChange={(event) => setReviewForm({ ...reviewForm, rating: event.target.value })}><option value="5">5 — Loved it</option><option value="4">4 — Beautiful</option><option value="3">3 — Lovely</option><option value="2">2 — Could be better</option><option value="1">1 — Not for me</option></select></label><Field label="Your review" as="textarea" rows="3" value={reviewForm.comment} onChange={(event) => setReviewForm({ ...reviewForm, comment: event.target.value })} required /><button className="button button-dark" type="submit">Share review</button></form>}
          {activeForm === 'question' && <form className="detail-form" onSubmit={submitQuestion}><h3>Ask our studio</h3><Field label="Your name" value={questionForm.name} onChange={(event) => setQuestionForm({ ...questionForm, name: event.target.value })} required /><Field label="Email address" type="email" value={questionForm.email} onChange={(event) => setQuestionForm({ ...questionForm, email: event.target.value })} required /><Field label="How can we help?" as="textarea" rows="3" value={questionForm.message} onChange={(event) => setQuestionForm({ ...questionForm, message: event.target.value })} required /><button className="button button-dark" type="submit">Send your question</button></form>}
        </div>
      </div>
      <section className="review-section">
        <div className="section-heading"><div><p className="eyebrow">Notes from our community</p><h2>Kind words</h2></div><span className="rating-summary">★ {Number(product.rating || 0).toFixed(1)} average</span></div>
        {productReviews.length
          ? <div className="review-grid">{productReviews.map((review) => <article className="review-card" key={review.id}><span className="product-rating">{'★'.repeat(review.rating)}</span><p>{review.comment}</p><strong>{review.name}</strong></article>)}</div>
          : <p className="quiet-note">Be the first to share a note about this piece.</p>}
      </section>
    </section>
  );
}
