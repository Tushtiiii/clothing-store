import React from 'react';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';

// Mock inventory data
const inventoryData = [
  { id: 101, name: 'Floral Summer Dress', category: 'Dresses', stock: 12 },
  { id: 102, name: 'Casual White T-Shirt', category: 'Tops', stock: 0 },
  { id: 103, name: 'Leather Handbag', category: 'Accessories', stock: 3 },
];

const columns = [
  { Header: 'Product Name', accessor: 'name' },
  { Header: 'Category', accessor: 'category' },
  {
    Header: 'Stock',
    accessor: 'stock',
    render: (stock) => {
      let label = 'In Stock';
      let color = 'green';
      if (stock === 0) {
        label = 'Out of Stock';
        color = 'red';
      } else if (stock < 5) {
        label = 'Low Stock';
        color = 'yellow';
      }
      return (
        <span className={`px-2 py-1 rounded text-xs font-medium bg-${color}-100 text-${color}-800`}>{label}</span>
      );
    },
  },
];

export default function Inventory() {
  return (
    <div className="space-y-6">
      <Card title="Inventory Management">
        <Table columns={columns} data={inventoryData} />
      </Card>
    </div>
  );
}
