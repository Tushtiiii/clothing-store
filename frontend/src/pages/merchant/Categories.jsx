import { useState } from 'react';
import { PageHeading } from '../../components/common/StoreComponents';
import { useStore } from '../../services/storeHooks';

export default function MerchantCategories() {
  const { categories, products, setCategories } = useStore();
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const add = (event) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    if (categories.some((category) => category.toLowerCase() === trimmed.toLowerCase())) {
      setError('That collection already exists.');
      return;
    }
    setCategories((current) => [...current, trimmed]);
    setName('');
    setError('');
    setMessage(`${trimmed} has been added to your collections.`);
  };

  const remove = (category) => {
    if (products.some((product) => product.category === category)) {
      setError(`Move or remove the products in ${category} before deleting this collection.`);
      setMessage('');
      return;
    }
    setCategories((current) => current.filter((item) => item !== category));
    setError('');
    setMessage(`${category} has been removed.`);
  };

  return (
    <div className="merchant-page">
      <PageHeading eyebrow="A PLACE FOR EVERY KIND OF MOMENT" title="Collections" description="Group your pieces into collections your customers can explore." />
      <div className="category-management-layout">
        <section className="merchant-panel"><div className="merchant-panel-heading"><div><p className="eyebrow">YOUR COLLECTIONS</p><h2>{categories.length} collections</h2></div></div><div className="managed-category-list">{categories.map((category, index) => {
          const count = products.filter((product) => product.category === category).length;
          const product = products.find((item) => item.category === category);
          return <article className="managed-category" key={category}><div className={`category-monogram tone-${index % 3}`}>{category.slice(0, 1)}</div>{product?.images?.[0] && <img className="managed-category-image" src={product.images[0]} alt="" />}<div className="managed-category-info"><strong>{category}</strong><span>{count} {count === 1 ? 'piece' : 'pieces'}</span></div><button className="subtle-button danger-action" onClick={() => remove(category)}>Remove</button></article>;
        })}{!categories.length && <p className="table-empty">No collections yet. Add one to get started.</p>}</div></section>
        <section className="merchant-panel add-category-panel"><p className="eyebrow">GROW YOUR EDIT</p><h2>Add a collection</h2><p>Give your pieces a thoughtful home. Collections appear in the storefront as soon as they’re added.</p><form onSubmit={add}><label className="field"><span>Collection name</span><input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Festive favourites" maxLength="40" required /></label>{error && <p className="form-error" role="alert">{error}</p>}{message && <p className="inline-success" role="status">{message}</p>}<button className="button button-dark button-wide" type="submit">Add collection</button></form></section>
      </div>
    </div>
  );
}
