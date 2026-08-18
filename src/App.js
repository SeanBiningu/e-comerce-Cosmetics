import { useState } from 'react';
import { Routes, Route, Link, useSearchParams, useNavigate } from 'react-router-dom';
import './App.css';

const categories = [
  ['Lotions', 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=700&q=80'], ['Face & Body Creams', 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80'], ['Body Sprays', 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=80'], ['Shower & Bath', 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=80'], ['Hair & Braids', 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=700&q=80'], ['Gift Boxes & Bags', 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=80'], ['Sunglasses', 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80'], ['Body Oils', 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=80'], ['Sanitary Care', 'https://images.unsplash.com/photo-1583947582886-f40ec95dd752?auto=format&fit=crop&w=700&q=80'], ['Face Wash & Scrubs', 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=700&q=80'], ['Earrings & Bracelets', 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80'], ['Toiletries', 'https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?auto=format&fit=crop&w=700&q=80']
];

const initialProducts = [
  { id: 1, name: 'Nourishing Body Lotion', category: 'BODY CARE', price: 'R95', image: categories[0][1], mediaType: 'image', giftable: true },
  { id: 2, name: 'Bloom Body Mist', category: 'FRAGRANCE', price: 'R120', image: 'https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?auto=format&fit=crop&w=700&q=80', mediaType: 'image', giftable: true },
  { id: 3, name: 'Radiance Face Cream', category: 'SKINCARE', price: 'R145', image: categories[1][1], mediaType: 'image', giftable: true }
];

function Home({ cart, setCart, products }) {
  return (
    <>
      <section className="hero" id="home"><div className="hero-copy"><p className="eyebrow">BEAUTY, MADE PERSONAL</p><h1>Everyday beauty,<br/><em>euniquely</em> yours.</h1><p className="hero-text">Your little beauty haven for feel-good essentials, finishing touches and thoughtful gifts.</p><Link to="/shop" className="primary">Shop the collection <span>→</span></Link></div><div className="hero-image"><img src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1200&q=85" alt="Two perfumes for men and women"/><div className="hero-sticker">MADE FOR<br/>YOUR GLOW <b>✦</b></div></div><div className="hero-side">SHOP 53:110 <span>—</span> BEAUTY ESSENTIALS</div></section>
      
      <section className="featured"><div className="feature-heading"><p className="eyebrow">CURRENTLY COVETING</p><h2>Little luxuries,<br/><em>big joy.</em></h2><Link to="/shop">Shop all products <span>→</span></Link></div><div className="product-list">{products.map((p) => <article className="product" key={p.id}><div className="product-image relative">
        {p.mediaType === 'video' ? (
          <video src={p.image} autoPlay loop muted playsInline style={{ height: '100%', width: '100%', objectFit: 'cover' }} />
        ) : (
          <img src={p.image} alt={p.name}/>
        )}
        <button className="bg-black text-white font-medium py-2 px-6 rounded-full hover:bg-gray-800 transition-colors shadow-md absolute bottom-4 left-1/2 -translate-x-1/2 w-11/12 opacity-90 hover:opacity-100" onClick={() => setCart(cart+1)}>+ Add to bag</button></div><p>{p.category}</p><h3>{p.name}</h3><strong>{p.price}</strong></article>)}</div></section>
    </>
  );
}

function Shop({ cart, setCart, products }) {
  const [searchParams] = useSearchParams();
  const filterCategory = searchParams.get('category');

  // Filter products if a category is specified in the URL
  const displayProducts = filterCategory 
    ? products.filter(p => p.category.toLowerCase() === filterCategory.toLowerCase()) 
    : products;

  const groupedProducts = displayProducts.reduce((acc, p) => {
    if (!acc[p.category]) acc[p.category] = [];
    acc[p.category].push(p);
    return acc;
  }, {});

  return (
    <>
      <section className="intro" id="shop"><p className="eyebrow">THE EUNIQUE EDIT</p><h2>Beautiful things for your<br/>everyday <em>ritual.</em></h2><p>Explore carefully chosen skincare, scent, hair, accessories and more — for everybody and every occasion.</p></section>
      
      {Object.entries(groupedProducts).map(([categoryName, items]) => (
        <section className="featured" key={categoryName}>
          <div className="feature-heading" style={{ marginBottom: '2rem' }}>
            <h2>{categoryName}</h2>
          </div>
          <div className="product-list">
            {items.map((p) => (
              <article className="product" key={p.id}>
                <div className="product-image relative">
                  {p.mediaType === 'video' ? (
                    <video src={p.image} autoPlay loop muted playsInline style={{ height: '100%', width: '100%', objectFit: 'cover' }} />
                  ) : (
                    <img src={p.image} alt={p.name}/>
                  )}
                  <button className="bg-black text-white font-medium py-2 px-6 rounded-full hover:bg-gray-800 transition-colors shadow-md absolute bottom-4 left-1/2 -translate-x-1/2 w-11/12 opacity-90 hover:opacity-100" onClick={() => setCart(cart+1)}>+ Add to bag</button>
                </div>
                <p>{p.category}</p>
                <h3>{p.name}</h3>
                <strong>{p.price}</strong>
              </article>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

function Categories() {
  return (
    <section className="categories" id="categories"><div className="section-top"><div><p className="eyebrow">SHOP BY CATEGORY</p><h2>Find your <em>favourites.</em></h2></div><Link to="/shop">View all categories <span>→</span></Link></div><div className="category-grid">{categories.map(([name,image]) => <Link to={`/shop?category=${encodeURIComponent(name.toUpperCase())}`} className="category" key={name}><img src={image} alt=""/><div><i>✦</i><span>{name}</span><b>→</b></div></Link>)}</div></section>
  );
}

function Gifting({ products, cart, setCart }) {
  const [search, setSearch] = useState('');
  const giftProducts = products.filter(p => p.giftable);
  const results = giftProducts.filter(p => `${p.name} ${p.category}`.toLowerCase().includes(search.toLowerCase()));
  return <><section className="gift-hero" id="gifting"><div className="gift-image"><img src="https://images.unsplash.com/photo-1481391032119-d89fee407e44?auto=format&fit=crop&w=1100&q=85" alt="A beautifully wrapped gift set"/></div><div className="gift-copy"><p className="eyebrow">GIVE A LITTLE LOVE</p><h2>Gifts that feel<br/><em>thoughtfully chosen.</em></h2><p>Discover our hand-picked collection of giftable beauty essentials, accessories and ready-to-give treats.</p><div className="gift-search"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search gifts, fragrance, skincare…"/></div></div></section><section className="gift-collection"><div className="section-top"><div><p className="eyebrow">GIFTABLE COLLECTION</p><h2>{search ? `Results for “${search}”` : <>Find their <em>perfect gift.</em></>}</h2></div><span className="gift-count">{results.length} gifts available</span></div>{results.length ? <div className="product-list gift-product-list">{results.map(p => <article className="product" key={p.id}><div className="product-image"><img src={p.image} alt={p.name}/><button onClick={() => setCart(cart + 1)}>+ Add to bag</button></div><p>{p.category}</p><h3>{p.name}</h3><strong>{p.price}</strong></article>)}</div> : <div className="empty-gifts"><p>No gifts match that search.</p><button onClick={() => setSearch('')}>View all gift ideas</button></div>}</section>{!search && <section className="gift-suggestions"><p className="eyebrow">NOT SURE WHERE TO START?</p><h2>Our <em>gift suggestions.</em></h2><div className="suggestion-row">{giftProducts.slice(0,3).map(p => <button key={p.id} onClick={() => setSearch(p.name)}><img src={p.image} alt=""/><span><small>GIFT IDEA</small>{p.name}<b>{p.price} →</b></span></button>)}</div></section>}</>;
}

function Visit() {
  return (
    <section className="visit" id="visit"><p className="eyebrow">COME SAY HELLO</p><h2>Beauty is better <em>in person.</em></h2><div className="visit-info"><div><span>FIND US</span><p>Shop 53:110<br/>Your local beauty destination</p></div><div><span>HOURS</span><p>Mon – Sat: 9am – 6pm<br/>Sunday: 10am – 3pm</p></div><a href="https://maps.google.com" className="outline">Get directions <span>↗</span></a></div></section>
  );
}

function Profile() {
  return (
    <section className="page-section" style={{ textAlign: 'center' }}>
      <h2 style={{ fontSize: '47px', marginBottom: '20px', fontFamily: 'Playfair Display' }}>Your Profile</h2>
      <div className="profile-card" style={{ textAlign: 'center', maxWidth: '500px', margin: '0 auto' }}>
        <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: '#f3ded8', color: '#d7686e', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', fontFamily: 'Playfair Display', margin: '0 auto 20px' }}>
          JD
        </div>
        <h3 style={{ fontSize: '32px', fontFamily: 'Playfair Display', margin: '0 0 5px' }}>Jane Doe</h3>
        <p style={{ color: '#817a70', font: '12px "DM Mono"', letterSpacing: '0.1em', marginBottom: '30px', textTransform: 'uppercase' }}>VIP Member since Aug '26</p>
        
        <div style={{ textAlign: 'left', borderTop: '1px solid var(--line)', paddingTop: '25px' }}>
          <p style={{ marginBottom: '15px' }}><strong>Email:</strong> jane.doe@example.com</p>
          <p style={{ marginBottom: '15px' }}><strong>Phone:</strong> +27 82 123 4567</p>
          <p style={{ marginBottom: '15px' }}><strong>Shipping:</strong> 123 Beauty Lane, Cape Town</p>
        </div>
        <button className="primary" style={{ width: '100%', marginTop: '20px', border: 'none', cursor: 'pointer' }}>Edit Details <span>→</span></button>
      </div>
    </section>
  );
}

function AdminDashboard({ products, setProducts }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(categories[0][0]);
  const [price, setPrice] = useState('');
  const [mediaType, setMediaType] = useState('image');
  const [image, setImage] = useState('');
  const [giftable, setGiftable] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    const newProduct = {
      id: Date.now(),
      name,
      category: category.toUpperCase(),
      price: `R${price}`,
      mediaType,
      image: image || 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=700&q=80', giftable
    };
    setProducts([...products, newProduct]);
    setName('');
    setPrice('');
    setImage('');
    setMediaType('image');
    setGiftable(false);
  };

  const handleRemove = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <section className="page-section">
      <h2 style={{ fontSize: '47px', marginBottom: '40px', fontFamily: 'Playfair Display' }}>Admin Dashboard</h2>
      
      <div className="admin-card">
        <h3 style={{ fontFamily: 'Playfair Display', fontSize: '24px', marginBottom: '20px', marginTop: '0' }}>Add New Product</h3>
        <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column' }}>
          <input className="form-input" placeholder="Product Name" value={name} onChange={e => setName(e.target.value)} required />
          <select className="form-input" value={category} onChange={e => setCategory(e.target.value)}>
            {categories.map(([catName]) => <option key={catName} value={catName}>{catName}</option>)}
          </select>
          <input className="form-input" type="number" placeholder="Price (ZAR)" value={price} onChange={e => setPrice(e.target.value)} required />
          <select className="form-input" value={mediaType} onChange={e => setMediaType(e.target.value)}>
            <option value="image">Image</option>
            <option value="video">Short Video</option>
          </select>
          <input className="form-input" placeholder={`${mediaType === 'video' ? 'Video URL (.mp4, etc)' : 'Image URL'} (optional)`} value={image} onChange={e => setImage(e.target.value)} />
          <label className="giftable-toggle"><input type="checkbox" checked={giftable} onChange={e => setGiftable(e.target.checked)} /> Include this product in the Giftable Collection</label>
          <button type="submit" className="primary" style={{ border: 'none', cursor: 'pointer', marginTop: '10px' }}>Add Product <span>→</span></button>
        </form>
      </div>

      <h3 style={{ fontFamily: 'Playfair Display', fontSize: '24px', marginBottom: '20px', marginTop: '40px' }}>Manage Products</h3>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {products.map(p => (
          <div key={p.id} className="admin-item">
            <div className="admin-item-info">
              {p.mediaType === 'video' ? (
                <video src={p.image} autoPlay loop muted playsInline style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
              ) : (
                <img src={p.image} alt={p.name} />
              )}
              <div>
                <h4>{p.name}</h4>
                <span>{p.category} - {p.price}{p.giftable ? ' · Giftable' : ''}</span>
              </div>
            </div>
            <button onClick={() => handleRemove(p.id)} className="btn-remove">Remove</button>
          </div>
        ))}
        {products.length === 0 && <p style={{ textAlign: 'center', color: '#817a70' }}>No products available.</p>}
      </div>
    </section>
  );
}

function App() { 
  const [cart, setCart] = useState(0); 
  const [menu, setMenu] = useState(false); 
  const [products, setProducts] = useState(initialProducts);
  const navigate = useNavigate();

  return (
    <main>
      <div className="announcement">Complimentary delivery on orders over R500 <span>✦</span> Visit us at Shop 53:110</div>
      <nav>
        <button onClick={() => navigate(-1)} className="nav-back-button" title="Go back">←</button>
        <Link className="logo" to="/"><i>e</i><span>EUNIQUE<small>COSMETICS & NAIL BAR</small></span></Link>
        <button className="menu-button md:hidden text-2xl hover:text-gray-600 transition-colors" onClick={() => setMenu(!menu)}>☰</button>
        <div className={menu ? 'nav-links open' : 'nav-links'}>
          <Link to="/shop">Shop</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/gifting">Gifting</Link>
          <Link to="/visit">Visit us</Link>
          <Link to="/admin" className="font-bold text-pink-600">Admin</Link>
        </div>
        <div className="nav-actions flex items-center gap-4 text-xl">
          <button className="hover:text-gray-600 transition-colors">⌕</button>
          <Link to="/profile" className="hover:text-gray-600 transition-colors flex items-center" title="User Profile">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" style={{ width: '24px', height: '24px', display: 'block' }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
          </Link>
          <button className="bag flex items-center gap-2 hover:text-gray-600 transition-colors text-base font-medium">Bag <b className="bg-black text-white rounded-full h-5 w-5 flex items-center justify-center text-xs">{cart}</b></button>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home cart={cart} setCart={setCart} products={products} />} />
        <Route path="/shop" element={<Shop cart={cart} setCart={setCart} products={products} />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/gifting" element={<Gifting products={products} cart={cart} setCart={setCart} />} />
        <Route path="/visit" element={<Visit />} />
        <Route path="/admin" element={<AdminDashboard products={products} setProducts={setProducts} />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>

      <footer>
        <Link className="logo" to="/"><i>e</i><span>EUNIQUE<small>COSMETICS & NAIL BAR</small></span></Link>
        <p>Glow your own way. © 2026 Eunique Cosmetics.</p>
        <div>
          <Link to="/shop">Instagram</Link>
          <Link to="/shop">Facebook</Link>
          <Link to="/shop">WhatsApp</Link>
        </div>
      </footer>
    </main>
  );
}

export default App;
