import { PageHeading, StatusPill } from '../components/StoreUI';
import { useStore } from '../services/storeHooks';

export default function MerchantInventory() {
  const { products, updateProduct } = useStore();
  const sortedProducts = [...products].sort((a, b) => a.stock - b.stock);
  const lowCount = products.filter((product) => product.stock < 5).length;
  const updateStock = (product, event) => {
    const quantity = Number(event.currentTarget.value);
    if (Number.isInteger(quantity) && quantity >= 0) {
      updateProduct(product.id, { stock: quantity });
    } else {
      event.currentTarget.value = String(product.stock);
    }
  };

  return (
    <div className="merchant-page">
      <PageHeading eyebrow="EVERY PIECE, ACCOUNTED FOR" title="Inventory" description="Keep an eye on what’s ready to find a new home." />
      <div className="inventory-callout"><span className="note-icon note-amber">!</span><div><strong>{lowCount ? `${lowCount} pieces could use a restock.` : 'Your shelves are looking well stocked.'}</strong><p>Use the quantity controls to update what’s available in the studio.</p></div></div>
      <section className="merchant-panel"><div className="responsive-table"><table className="merchant-table"><thead><tr><th>PIECE</th><th>COLLECTION</th><th>STOCK STATUS</th><th>QUANTITY</th></tr></thead><tbody>{sortedProducts.map((product) => <tr key={product.id}><td><div className="table-product"><img src={product.images?.[0]} alt="" /><strong>{product.name}</strong></div></td><td>{product.category}</td><td><StatusPill>{product.stock === 0 ? 'Sold out' : product.stock < 5 ? 'Low stock' : 'In stock'}</StatusPill></td><td><label className="stock-input"><span className="visually-hidden">Stock quantity for {product.name}</span><input type="number" min="0" step="1" defaultValue={product.stock} key={`${product.id}-${product.stock}`} onBlur={(event) => updateStock(product, event)} /><span>pieces</span></label></td></tr>)}{!sortedProducts.length && <tr><td colSpan="4" className="table-empty">Add your first product to start tracking inventory.</td></tr>}</tbody></table></div></section>
    </div>
  );
}
