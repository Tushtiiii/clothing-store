import { useState } from 'react';
import { EmptyState, PageHeading } from '../../components/common/StoreComponents';
import { useStore } from '../../services/storeHooks';

export default function MerchantInquiries() {
  const { inquiries, setInquiries } = useStore();
  const [filter, setFilter] = useState('All questions');
  const [drafts, setDrafts] = useState({});
  const visible = inquiries.filter((inquiry) => filter === 'All questions' || (filter === 'Needs a reply' ? !inquiry.reply : Boolean(inquiry.reply)));

  const sendReply = (inquiryId) => {
    const reply = (drafts[inquiryId] || '').trim();
    if (!reply) return;
    setInquiries((current) => current.map((inquiry) => inquiry.id === inquiryId ? { ...inquiry, reply } : inquiry));
    setDrafts((current) => ({ ...current, [inquiryId]: '' }));
  };

  return (
    <div className="merchant-page">
      <PageHeading eyebrow="A PERSONAL TOUCH GOES A LONG WAY" title="Studio inbox" description="Questions from your customers, all gathered in one place." />
      <div className="filter-pills merchant-filter-pills">{['All questions', 'Needs a reply', 'Replied'].map((value) => <button key={value} className={filter === value ? 'filter-pill active' : 'filter-pill'} onClick={() => setFilter(value)}>{value}</button>)}</div>
      {visible.length ? <div className="feedback-list">{visible.map((inquiry) => <article className="feedback-card" key={inquiry.id}><div className="feedback-card-top"><div><strong>{inquiry.name}</strong><span>{inquiry.email} · {new Date(inquiry.createdAt).toLocaleDateString('en-IN')}</span></div><span className="inquiry-product">{inquiry.productName}</span></div><p className="feedback-message">{inquiry.message}</p>{inquiry.reply ? <div className="merchant-reply"><span>Your studio replied</span><p>{inquiry.reply}</p></div> : <div className="reply-form"><label className="visually-hidden" htmlFor={`reply-${inquiry.id}`}>Write a reply to {inquiry.name}</label><input id={`reply-${inquiry.id}`} value={drafts[inquiry.id] || ''} onChange={(event) => setDrafts((current) => ({ ...current, [inquiry.id]: event.target.value }))} placeholder="Write a thoughtful reply…" /><button className="button button-dark button-small" onClick={() => sendReply(inquiry.id)}>Send reply</button></div>}</article>)}</div> : <section className="merchant-panel"><EmptyState title={filter === 'All questions' ? 'No questions in your inbox.' : 'Your inbox is all caught up.'}>Product questions sent from the storefront will arrive here.</EmptyState></section>}
    </div>
  );
}
