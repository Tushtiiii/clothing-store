import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import Modal from '../components/ui/Modal';

// Mock reviews data
const reviews = [
  { id: 1, customer: 'Alice', rating: 5, comment: 'Great quality!', reply: '' },
  { id: 2, customer: 'Bob', rating: 4, comment: 'Fast shipping.', reply: '' },
];

// Mock inquiries data
const inquiries = [
  { id: 1, customer: 'Charlie', message: 'Do you have this dress in size M?', reply: '' },
  { id: 2, customer: 'Diana', message: 'What is the return policy?', reply: '' },
];

export default function Reviews() {
  const [reviewList, setReviewList] = useState(reviews);
  const [inquiryList, setInquiryList] = useState(inquiries);
  const [modalOpen, setModalOpen] = useState(false);
  const [current, setCurrent] = useState(null); // {type: 'review'|'inquiry', id}
  const [replyText, setReplyText] = useState('');

  const openReply = (type, id) => {
    setCurrent({ type, id });
    const item = type === 'review' ? reviewList.find((r) => r.id === id) : inquiryList.find((i) => i.id === id);
    setReplyText(item?.reply || '');
    setModalOpen(true);
  };

  const saveReply = () => {
    if (!current) return;
    if (current.type === 'review') {
      setReviewList((list) =>
        list.map((r) => (r.id === current.id ? { ...r, reply: replyText } : r))
      );
    } else {
      setInquiryList((list) =>
        list.map((i) => (i.id === current.id ? { ...i, reply: replyText } : i))
      );
    }
    setModalOpen(false);
  };

  const reviewColumns = [
    { Header: 'Customer', accessor: 'customer' },
    { Header: 'Rating', accessor: 'rating' },
    { Header: 'Comment', accessor: 'comment' },
    {
      Header: 'Reply',
      accessor: 'reply',
      render: (reply, row) => (
        <button
          className="text-blue-600 hover:underline"
          onClick={() => openReply('review', row.id)}
        >
          {reply ? 'Edit Reply' : 'Reply'}
        </button>
      ),
    },
  ];

  const inquiryColumns = [
    { Header: 'Customer', accessor: 'customer' },
    { Header: 'Message', accessor: 'message' },
    {
      Header: 'Reply',
      accessor: 'reply',
      render: (reply, row) => (
        <button
          className="text-blue-600 hover:underline"
          onClick={() => openReply('inquiry', row.id)}
        >
          {reply ? 'Edit Reply' : 'Reply'}
        </button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <Card title="Customer Reviews">
        <Table columns={reviewColumns} data={reviewList} />
      </Card>
      <Card title="Customer Inquiries">
        <Table columns={inquiryColumns} data={inquiryList} />
      </Card>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Reply">
        <div className="space-y-4">
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            rows={4}
            className="w-full border border-gray-300 rounded-md p-2"
          />
          <div className="flex justify-end space-x-2">
            <button onClick={saveReply} className="bg-green-600 text-white px-4 py-2 rounded">
              Save
            </button>
            <button onClick={() => setModalOpen(false)} className="bg-gray-300 text-gray-800 px-4 py-2 rounded">
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
