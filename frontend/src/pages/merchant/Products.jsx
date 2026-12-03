import { useState } from 'react';
import { PageHeading, ProductImage, StatusPill } from '../../components/common/StoreComponents';
import { useStore, formatPrice } from '../../services/storeHooks';

const emptyProduct = { name: '', category: '', price: '', discount: '0', description: '', stock: '1' };

export default function MerchantProducts() {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useStore();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyProduct);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const visibleProducts = products.filter((product) => `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase()));

  const startAdd = () => { setEditingId(null); setForm({ ...emptyProduct, category: categories[0] || '' }); setError(''); setShowForm(true); };
  const startEdit = (product) => { setEditingId(product.id); setForm({ name: product.name, category: product.category, price: product.price == null ? '' : String(product.price), discount: String(product.discount || 0), description: product.description, stock: product.stock == null ? '' : String(product.stock) }); setError(''); setShowForm(true); };
  const update = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
  const submit = (event) => {
    event.preventDefault();
    const price = Number(form.price);
    const stock = Number(form.stock);
    const discount = Number(form.discount);
    if (!Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0 || discount < 0 || discount >= 1) {
      setError('Enter a price above zero, whole-number stock, and a discount between 0 and 1.');
      return;
    }
    const values = { ...form, price, stock, discount };
    if (editingId) updateProduct(editingId, values);
    else addProduct(values);
    setShowForm(false);
  };

  return (
    <div className="merchant-page">
      <PageHeading eyebrow="YOUR CRAFT, BEAUTIFULLY PRESENTED" title="Products" description="Keep your collection feeling fresh and distinctly yours." action={<button className="button button-dark" onClick={startAdd}>+ Add a piece</button>} />
      <section className="merchant-panel">
        <div className="table-toolbar"><label className="table-search"><span>⌕</span><input aria-label="Search products" placeholder="Search your collection…" value={query} onChange={(event) => setQuery(event.target.value)} /></label><span className="result-count">{visibleProducts.length} pieces</span></div>
        <div className="responsive-table"><table className="merchant-table"><thead><tr><th>PIECE</th><th>COLLECTION</th><th>PRICE</th><th>STOCK</th><th>STATUS</th><th><span className="visually-hidden">Actions</span></th></tr></thead><tbody>
          {visibleProducts.map((product) => <tr key={product.id}><td><div className="table-product"><ProductImage product={product} /><strong>{product.name}</strong></div></td><td>{product.category || 'Category not provided'}</td><td>{product.price == null ? 'Price unavailable' : formatPrice(product.price)}</td><td>{product.stock ?? 'Not provided'}</td><td><StatusPill>{product.stock == null ? 'Stock unknown' : product.stock === 0 ? 'Sold out' : product.stock < 5 ? 'Low stock' : 'In stock'}</StatusPill></td><td><div className="row-actions"><button onClick={() => startEdit(product)}>Edit</button><button className="danger-action" onClick={() => { if (window.confirm(`Remove ${product.name} from the collection?`)) deleteProduct(product.id); }}>Remove</button></div></td></tr>)}
          {!visibleProducts.length && <tr><td colSpan="6" className="table-empty">No pieces match that search. Try another name or add a new product.</td></tr>}
        </tbody></table></div>
      </section>
      {showForm && <div className="modal-backdrop" role="presentation"><form className="merchant-modal" onSubmit={submit}><div className="modal-heading"><div><p className="eyebrow">{editingId ? 'REFINE YOUR EDIT' : 'GROW YOUR COLLECTION'}</p><h2>{editingId ? 'Edit piece' : 'Add a piece'}</h2></div><button type="button" className="modal-close" onClick={() => setShowForm(false)} aria-label="Close">×</button></div><label className="field"><span>Piece name</span><input value={form.name} onChange={update('name')} required /></label><label className="field"><span>Collection</span><select value={form.category} onChange={update('category')} required><option value="" disabled>Choose collection</option>{categories.map((category) => <option key={category}>{category}</option>)}</select></label><div className="form-grid"><label className="field"><span>Price (₹)</span><input type="number" min="1" value={form.price} onChange={update('price')} required /></label><label className="field"><span>Discount (0–0.99)</span><input type="number" min="0" max="0.99" step="0.01" value={form.discount} onChange={update('discount')} required /></label><label className="field"><span>Stock quantity</span><input type="number" min="0" step="1" value={form.stock} onChange={update('stock')} required /></label></div><label className="field"><span>Description</span><textarea rows="3" value={form.description} onChange={update('description')} required /></label>{error && <p className="form-error" role="alert">{error}</p>}<p className="quiet-note">New pieces use the studio’s current collection image. Product data is saved in this browser.</p><div className="modal-actions"><button type="button" className="button button-outline" onClick={() => setShowForm(false)}>Cancel</button><button className="button button-dark" type="submit">{editingId ? 'Save changes' : 'Add to collection'}</button></div></form></div>}
    </div>
  );
}
