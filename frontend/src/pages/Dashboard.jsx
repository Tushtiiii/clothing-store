import React from 'react';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';

// Mock data
const overviewStats = [
  { label: 'Total Products', value: 124 },
  { label: 'Total Orders', value: 58 },
  { label: 'Total Revenue', value: '$12,340' },
  { label: 'Low‑stock Products', value: 7 },
];

const recentOrders = [
  { id: '#001', customer: 'Alice', amount: '$120', status: 'Paid' },
  { id: '#002', customer: 'Bob', amount: '$85', status: 'Pending' },
  { id: '#003', customer: 'Charlie', amount: '$45', status: 'Paid' },
];

const orderColumns = [
  { Header: 'Order ID', accessor: 'id' },
  { Header: 'Customer', accessor: 'customer' },
  { Header: 'Amount', accessor: 'amount' },
  { Header: 'Status', accessor: 'status' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {overviewStats.map((stat) => (
          <Card key={stat.label} title={stat.label}>
            <p className="text-2xl font-bold">{stat.value}</p>
          </Card>
        ))}
      </div>

      {/* Recent orders table */}
      <Card title="Recent Orders">
        <Table columns={orderColumns} data={recentOrders} />
      </Card>
    </div>
  );
}
