const WOMENS_CLOTHING_URL = 'https://fakestoreapi.com/products/category/women%27s%20clothing';

exports.getWomensClothing = async (req, res) => {
  let upstream;
  try {
    upstream = await fetch(WOMENS_CLOTHING_URL, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(15000),
    });
  } catch (error) {
    console.error('FakeStoreAPI request failed:', error.message);
    return res.status(502).json({ message: 'Unable to reach the FakeStoreAPI product service.' });
  }

  let products;
  try {
    products = await upstream.json();
  } catch (error) {
    console.error('FakeStoreAPI returned invalid JSON:', error.message);
    return res.status(502).json({ message: 'FakeStoreAPI returned an invalid response.' });
  }

  if (!upstream.ok) {
    return res.status(502).json({ message: `FakeStoreAPI returned ${upstream.status}.` });
  }
  if (!Array.isArray(products)) {
    return res.status(502).json({ message: 'FakeStoreAPI returned an unexpected product response.' });
  }

  res.set('Cache-Control', 'public, max-age=300');
  return res.json(products);
};
