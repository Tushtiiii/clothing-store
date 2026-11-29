import React from 'react';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';
import Modal from '../components/ui/Modal';
import { useState } from 'react';

// Mock data
const initialCategories = [
  { id: 1, name: 'Dresses', image: 'https://via.placeholder.com/40' },
  { id: 2, name: 'Tops', image: 'https://via.placeholder.com/40' },
  { id: 3, name: 'Accessories', image: 'https://via.placeholder.com/40' },
];

export default function Categories() {
  const [categories, setCategories] = useState(initialCategories);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', image: '' });

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', image: '' });
    setModalOpen(true);
  };
  const openEdit = (cat) => {
    setEditing(cat);
    setForm({ name: cat.name, image: cat.image });
    setModalOpen(true);
  };
  const handleSave = () => {
    if (editing) {
      setCategories((prev) =>
        prev.map((c) => (c.id === editing.id ? { ...c, ...form } : c))
      );
    } else {
      const newCat = {
        id: Date.now(),
        ...form,
      };
      setCategories((prev) => [...prev, newCat]);
    }
    setModalOpen(false);
  };
  const handleDelete = (id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  const columns = [
    {
      Header: 'Image',
      accessor: 'image',
      render: (url) => (
        <img src={url} alt="cat" className="h-10 w-10 object-cover rounded" />
      ),
    },
    { Header: 'Name', accessor: 'name' },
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
      <Card title="Categories Management">
        <div className="flex justify-between mb-4">
          <h2 className="text-xl font-semibold">Categories</h2>
          <button
            onClick={openAdd}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add Category
          </button>
        </div>
        <Table columns={columns} data={categories} />
      </Card>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Category' : 'Add Category'}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image URL
            </label>
            <input
              type="text"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
            />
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
