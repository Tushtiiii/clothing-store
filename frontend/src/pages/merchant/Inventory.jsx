import { PageHeading, ProductImage, StatusPill } from '../../components/common/StoreComponents';
import { useStore } from '../../services/storeHooks';

export default function MerchantInventory() {
  const { products, updateProduct } = useStore();
  const sortedProducts = [...products].sort((a, b) => (a.stock ?? Infinity) - (b.stock ?? Infinity));
  const lowCount = products.filter((product) => product.stock != null && product.stock < 5).length;
  const unknownCount = products.filter((product) => product.stock == null).length;
  const updateStock = (product, event) => {
    if (event.currentTarget.value === '') return;
    const quantity = Number(event.currentTarget.value);
    if (Number.isInteger(quantity) && quantity >= 0) {
      updateProduct(product.id, { stock: quantity });
    } else {
      event.currentTarget.value = product.stock == null ? '' : String(product.stock);
    }
  };

  return (
    <div className="merchant-page">
      <PageHeading eyebrow="EVERY PIECE, ACCOUNTED FOR" title="Inventory" description="Keep an eye on what’s ready to find a new home." />
      <div className="inventory-callout"><span className="note-icon note-amber">!</span><div><strong>{lowCount ? `${lowCount} pieces could use a restock.` : unknownCount ? 'Stock data is not provided for some pieces.' : 'Your shelves are looking well stocked.'}</strong><p>Use the quantity controls to update what’s available in the studio.</p></div></div>
      <section className="merchant-panel"><div className="responsive-table"><table className="merchant-table"><thead><tr><th>PIECE</th><th>COLLECTION</th><th>STOCK STATUS</th><th>QUANTITY</th></tr></thead><tbody>{sortedProducts.map((product) => <tr key={product.id}><td><div className="table-product"><ProductImage product={product} /><strong>{product.name}</strong></div></td><td>{product.category || 'Category not provided'}</td><td><StatusPill>{product.stock == null ? 'Stock unknown' : product.stock === 0 ? 'Sold out' : product.stock < 5 ? 'Low stock' : 'In stock'}</StatusPill></td><td><label className="stock-input"><span className="visually-hidden">Stock quantity for {product.name}</span><input type="number" min="0" step="1" defaultValue={product.stock ?? ''} key={`${product.id}-${product.stock}`} onBlur={(event) => updateStock(product, event)} /><span>pieces</span></label></td></tr>)}{!sortedProducts.length && <tr><td colSpan="4" className="table-empty">Add your first product to start tracking inventory.</td></tr>}</tbody></table></div></section>
    </div>
  );
}
