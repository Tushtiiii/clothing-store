import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import Modal from '../components/ui/Modal';

// Mock categories for selection
const mockCategories = [
  { id: 1, name: 'Dresses' },
  { id: 2, name: 'Tops' },
  { id: 3, name: 'Accessories' },
];

// Mock product data
const initialProducts = [
  {
    id: 101,
    name: 'Floral Summer Dress',
    categoryId: 1,
    price: 49.99,
    discountPrice: 39.99,
    delivery: true,
    stock: 12,
    image: 'https://via.placeholder.com/60',
    specs: [{ key: 'Size', value: 'M' }, { key: 'Color', value: 'Red' }],
  },
  {
    id: 102,
    name: 'Casual White T-Shirt',
    categoryId: 2,
    price: 19.99,
    discountPrice: null,
    delivery: false,
    stock: 0,
    image: 'https://via.placeholder.com/60',
    specs: [{ key: 'Size', value: 'L' }, { key: 'Material', value: 'Cotton' }],
  },
];

export default function Products() {
  const [products, setProducts] = useState(initialProducts);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const emptyForm = {
    name: '',
    categoryId: mockCategories[0].id,
    price: '',
    discountPrice: '',
    delivery: false,
    stock: '',
    image: '',
    specs: [],
  };
  const [form, setForm] = useState(emptyForm);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (product) => {
    setEditing(product);
    setForm({
      ...product,
      // Ensure specs is a copy
      specs: product.specs ? [...product.specs] : [],
    });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (editing) {
      setProducts((prev) =>
        prev.map((p) => (p.id === editing.id ? { ...form, id: editing.id } : p))
      );
    } else {
      const newProd = {
        ...form,
        id: Date.now(),
      };
      setProducts((prev) => [...prev, newProd]);
    }
    setModalOpen(false);
    setForm(emptyForm);
    setEditing(null);
  };

  const handleDelete = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // Spec rows handling
  const addSpecRow = () => {
    setForm((f) => ({ ...f, specs: [...f.specs, { key: '', value: '' }] }));
  };
  const updateSpec = (index, field, value) => {
    setForm((f) => {
      const newSpecs = f.specs.map((s, i) =>
        i === index ? { ...s, [field]: value } : s
      );
      return { ...f, specs: newSpecs };
    });
  };
  const removeSpec = (index) => {
    setForm((f) => ({ ...f, specs: f.specs.filter((_, i) => i !== index) }));
  };

  const columns = [
    {
      Header: 'Image',
      accessor: 'image',
      render: (url) => (
        <img src={url} alt="prod" className="h-12 w-12 object-cover rounded" />
      ),
    },
    { Header: 'Name', accessor: 'name' },
    {
      Header: 'Category',
      accessor: 'categoryId',
      render: (catId) => {
        const cat = mockCategories.find((c) => c.id === catId);
        return cat ? cat.name : 'Unknown';
      },
    },
    { Header: 'Price', accessor: 'price', render: (p) => `$${p}` },
    {
      Header: 'Discount',
      accessor: 'discountPrice',
      render: (d) => (d ? `$${d}` : '-'),
    },
    {
      Header: 'Delivery',
      accessor: 'delivery',
      render: (d) => (d ? 'Yes' : 'No'),
    },
    { Header: 'Stock', accessor: 'stock' },
    {
      Header: 'Actions',
      accessor: 'id',
      render: (_, row) => (
        <div className="space-x-2">
          <button
            className="text-blue-600 hover:underline"
            onClick={() => openEdit(row)}
          >
            Edit
          </button>
          <button
            className="text-red-600 hover:underline"
            onClick={() => handleDelete(row.id)}
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <Card title="Products Management">
        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-semibold">Products</h2>
          <button
            onClick={openAdd}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add Product
          </button>
        </div>
        <Table columns={columns} data={products} />
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Product' : 'Add Product'}
      >
        <div className="space-y-4 max-h-96 overflow-y-auto p-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: Number(e.target.value) })}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
            >
              {mockCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
              <input
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Discount Price</label>
              <input
                type="number"
                value={form.discountPrice}
                onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
              />
            </div>
          </div>
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={form.delivery}
              onChange={(e) => setForm({ ...form, delivery: e.target.checked })}
              className="h-4 w-4 text-blue-600 border-gray-300 rounded"
            />
            <span className="ml-2 text-sm text-gray-700">Home Delivery Available</span>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stock Count</label>
            <input
              type="number"
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
            <input
              type="text"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="mt-1 block w-full border border-gray-300 rounded-md p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Specifications</label>
            {form.specs.map((spec, idx) => (
              <div key={idx} className="grid grid-cols-3 gap-2 mb-2 items-center">
                <input
                  type="text"
                  placeholder="Key"
                  value={spec.key}
                  onChange={(e) => updateSpec(idx, 'key', e.target.value)}
                  className="border border-gray-300 rounded p-1"
                />
                <input
                  type="text"
                  placeholder="Value"
                  value={spec.value}
                  onChange={(e) => updateSpec(idx, 'value', e.target.value)}
                  className="border border-gray-300 rounded p-1"
                />
                <button
                  type="button"
                  onClick={() => removeSpec(idx)}
                  className="text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={addSpecRow}
              className="bg-gray-200 text-gray-800 px-2 py-1 rounded"
            >
              + Add Spec
            </button>
          </div>
          <div className="flex justify-end space-x-2">
            <button
              onClick={handleSave}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Save
            </button>
            <button
              onClick={() => setModalOpen(false)}
              className="bg-gray-300 text-gray-800 px-4 py-2 rounded"
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
