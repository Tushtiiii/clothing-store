import React from 'react';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';

// Mock orders data
const orders = [
  { id: '#001', customer: 'Alice', amount: '$120', payment: 'Paid', delivery: 'Home Delivery', status: 'Shipped' },
  { id: '#002', customer: 'Bob', amount: '$85', payment: 'Pending', delivery: 'Store Pickup', status: 'Processing' },
  { id: '#003', customer: 'Charlie', amount: '$45', payment: 'Paid', delivery: 'Home Delivery', status: 'Delivered' },
];

const columns = [
  { Header: 'Order ID', accessor: 'id' },
  { Header: 'Customer', accessor: 'customer' },
  { Header: 'Amount', accessor: 'amount' },
  { Header: 'Payment', accessor: 'payment' },
  { Header: 'Delivery', accessor: 'delivery' },
  { Header: 'Status', accessor: 'status' },
];

export default function Orders() {
  return (
    <div className="space-y-6">
      <Card title="Orders Management">
        <Table columns={columns} data={orders} />
      </Card>
    </div>
  );
}
