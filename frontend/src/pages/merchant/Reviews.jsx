import { useState } from 'react';
import { EmptyState, PageHeading } from '../../components/common/StoreComponents';
import { useStore } from '../../services/storeHooks';

export default function MerchantReviews() {
  const { reviews, setReviews } = useStore();
  const [filter, setFilter] = useState('All reviews');
  const [drafts, setDrafts] = useState({});
  const visible = reviews.filter((review) => filter === 'All reviews' || (filter === 'Needs a reply' ? !review.reply : Boolean(review.reply)));

  const saveReply = (reviewId) => {
    const reply = (drafts[reviewId] || '').trim();
    if (!reply) return;
    setReviews((current) => current.map((review) => review.id === reviewId ? { ...review, reply } : review));
    setDrafts((current) => ({ ...current, [reviewId]: '' }));
  };

  return (
    <div className="merchant-page">
      <PageHeading eyebrow="KIND WORDS, KEPT CLOSE" title="Reviews" description="Listen to your community and let them know you’re here." />
      <div className="filter-pills merchant-filter-pills">{['All reviews', 'Needs a reply', 'Replied'].map((value) => <button key={value} className={filter === value ? 'filter-pill active' : 'filter-pill'} onClick={() => setFilter(value)}>{value}</button>)}</div>
      {visible.length ? <div className="feedback-list">{visible.map((review) => <article className="feedback-card" key={review.id}><div className="feedback-card-top"><div><strong>{review.name}</strong><span>{review.productName} · {new Date(review.createdAt).toLocaleDateString('en-IN')}</span></div><span className="review-stars" aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span></div><p className="feedback-message">{review.comment}</p>{review.reply ? <div className="merchant-reply"><span>Your studio replied</span><p>{review.reply}</p></div> : <div className="reply-form"><label className="visually-hidden" htmlFor={`reply-${review.id}`}>Write a reply to {review.name}</label><input id={`reply-${review.id}`} value={drafts[review.id] || ''} onChange={(event) => setDrafts((current) => ({ ...current, [review.id]: event.target.value }))} placeholder="Write a thoughtful reply…" /><button className="button button-dark button-small" onClick={() => saveReply(review.id)}>Reply</button></div>}</article>)}</div> : <section className="merchant-panel"><EmptyState title={filter === 'All reviews' ? 'Your first review is on its way.' : 'You’re all caught up.'}>Customer reviews will appear here after shoppers leave a note on a product.</EmptyState></section>}
    </div>
  );
}
