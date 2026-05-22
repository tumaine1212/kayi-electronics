const products = [
  { id: 1,  name: "iPhone X",          storage: "",      price: 220000,  oldPrice: 260000, tier: "budget",  rating: 4.3, reviews: 1240, badge: "",    img: "images/iphone-x-silver-select-2017.png",
    features: ["Super Retina 5.8\" OLED Display","Face ID","A11 Bionic Chip","12MP Dual Camera","Wireless Charging"] },
  { id: 2,  name: "iPhone XR",         storage: "",      price: 250000,  oldPrice: 290000, tier: "budget",  rating: 4.4, reviews: 1850, badge: "",    img: "images/iphone-xr-white-select-201809.png",
    features: ["Liquid Retina 6.1\" LCD","Face ID","A12 Bionic Chip","12MP Camera","All-Day Battery"] },
  { id: 3,  name: "iPhone XS",         storage: "",      price: 240000,  oldPrice: 280000, tier: "budget",  rating: 4.4, reviews: 980,  badge: "",    img: "images/iphone-xs-silver-select-2018.png",
    features: ["Super Retina 5.8\" OLED","Face ID","A12 Bionic Chip","12MP Dual Camera","IP68 Water Resistant"] },
  { id: 4,  name: "iPhone XS Max",     storage: "",      price: 270000,  oldPrice: 310000, tier: "budget",  rating: 4.5, reviews: 1100, badge: "",    img: "images/iphone-xs-max-silver-select-2018.png",
    features: ["Super Retina 6.5\" OLED","Face ID","A12 Bionic Chip","12MP Dual Camera","IP68 Water Resistant"] },
  { id: 5,  name: "iPhone 11",         storage: "",      price: 320000,  oldPrice: 370000, tier: "budget",  rating: 4.6, reviews: 3200, badge: "",    img: "images/iphone-12-white-select-2020.png",
    features: ["Liquid Retina 6.1\" LCD","Face ID","A13 Bionic Chip","Dual 12MP Camera","Night Mode"] },
  { id: 6,  name: "iPhone 11 Pro",     storage: "64GB",  price: 350000,  oldPrice: 400000, tier: "budget",  rating: 4.7, reviews: 2100, badge: "",    img: "images/iphone-11-pro-silver-select-2019.png",
    features: ["Super Retina XDR 5.8\"","Triple 12MP Camera","A13 Bionic","Night Mode","IP68"] },
  { id: 7,  name: "iPhone 11 Pro",     storage: "256GB", price: 380000,  oldPrice: 430000, tier: "budget",  rating: 4.7, reviews: 1800, badge: "",    img: "images/iphone-11-pro-silver-select-2019.png",
    features: ["Super Retina XDR 5.8\"","Triple 12MP Camera","A13 Bionic","Night Mode","IP68"] },
  { id: 8,  name: "iPhone 11 Pro Max", storage: "64GB",  price: 400000,  oldPrice: 460000, tier: "budget",  rating: 4.7, reviews: 1600, badge: "",    img: "images/iphone-11-pro-max-silver-select-2019.png",
    features: ["Super Retina XDR 6.5\"","Triple 12MP Camera","A13 Bionic","Longest Battery Life","IP68"] },
  { id: 9,  name: "iPhone 11 Pro Max", storage: "256GB", price: 430000,  oldPrice: 490000, tier: "budget",  rating: 4.8, reviews: 1400, badge: "",    img: "images/iphone-11-pro-max-silver-select-2019.png",
    features: ["Super Retina XDR 6.5\"","Triple 12MP Camera","A13 Bionic","Longest Battery Life","IP68"] },
  { id: 10, name: "iPhone 12",         storage: "",      price: 400000,  oldPrice: 460000, tier: "budget",  rating: 4.7, reviews: 4100, badge: "",    img: "images/iphone-12-white-select-2020.png",
    features: ["Super Retina XDR 6.1\"","5G Capable","A14 Bionic","Ceramic Shield","MagSafe"] },
  { id: 11, name: "iPhone 12 Pro",     storage: "",      price: 470000,  oldPrice: 540000, tier: "budget",  rating: 4.8, reviews: 2800, badge: "",    img: "images/iphone-12-pro-max-silver-select.jpg",
    features: ["Super Retina XDR 6.1\"","ProRAW Camera","A14 Bionic","LiDAR Scanner","5G"] },
  { id: 12, name: "iPhone 12 Pro Max", storage: "",      price: 600000,  oldPrice: 680000, tier: "mid",     rating: 4.8, reviews: 2200, badge: "",    img: "images/iphone-12-pro-max-silver-select.jpg",
    features: ["Super Retina XDR 6.7\"","ProRAW Camera","A14 Bionic","LiDAR Scanner","5G"] },
  { id: 13, name: "iPhone 13",         storage: "",      price: 500000,  oldPrice: 570000, tier: "mid",     rating: 4.8, reviews: 5600, badge: "",    img: "images/iphone-13-starlight-select-2021.png",
    features: ["Super Retina XDR 6.1\"","Cinematic Mode","A15 Bionic","All-Day Battery","5G"] },
  { id: 14, name: "iPhone 13 Pro",     storage: "128GB", price: 670000,  oldPrice: 750000, tier: "mid",     rating: 4.9, reviews: 3400, badge: "",    img: "images/iphone-13-pro-silver-select.png",
    features: ["ProMotion 120Hz 6.1\"","Triple Pro Camera","A15 Bionic","LiDAR","ProRes Video"] },
  { id: 15, name: "iPhone 13 Pro",     storage: "256GB", price: 700000,  oldPrice: 790000, tier: "mid",     rating: 4.9, reviews: 3100, badge: "",    img: "images/iphone-13-pro-silver-select.png",
    features: ["ProMotion 120Hz 6.1\"","Triple Pro Camera","A15 Bionic","LiDAR","ProRes Video"] },
  { id: 16, name: "iPhone 13 Pro Max", storage: "",      price: 800000,  oldPrice: 900000, tier: "mid",     rating: 4.9, reviews: 2900, badge: "",    img: "images/iphone-13-pro-max-silver-select.png",
    features: ["ProMotion 120Hz 6.7\"","Triple Pro Camera","A15 Bionic","Best Battery Life","ProRes Video"] },
  { id: 17, name: "iPhone 14",         storage: "",      price: 700000,  oldPrice: 790000, tier: "mid",     rating: 4.8, reviews: 4800, badge: "",    img: "images/iphone-14-starlight-select-202209.png",
    features: ["Super Retina XDR 6.1\"","Crash Detection","A15 Bionic","Emergency SOS","48MP Camera"] },
  { id: 18, name: "iPhone 14 Pro",     storage: "",      price: 850000,  oldPrice: 960000, tier: "mid",     rating: 4.9, reviews: 3700, badge: "",    img: "images/iphone-14-pro-silver-select-202209.jpg",
    features: ["Always-On ProMotion 6.1\"","Dynamic Island","A16 Bionic","48MP Pro Camera","ProRes Video"] },
  { id: 19, name: "iPhone 14 Pro Max", storage: "",      price: 920000,  oldPrice: 1050000,tier: "mid",     rating: 4.9, reviews: 3200, badge: "",    img: "images/iphone-14-pro-max-silver-select-202209.jpg",
    features: ["Always-On ProMotion 6.7\"","Dynamic Island","A16 Bionic","48MP Pro Camera","Best Battery"] },
  { id: 20, name: "iPhone 15",         storage: "",      price: 900000,  oldPrice: 1020000,tier: "mid",     rating: 4.9, reviews: 5100, badge: "",    img: "images/iphone-15-starlight-select-202309",
    features: ["Super Retina XDR 6.1\"","USB-C","A16 Bionic","48MP Camera","Dynamic Island"] },
  { id: 21, name: "iPhone 15 Pro",     storage: "",      price: 1100000, oldPrice: 1250000,tier: "premium", rating: 4.9, reviews: 4200, badge: "",    img: "images/iphone-15-pro-naturaltitanium-select.png",
    features: ["ProMotion 6.1\" Titanium","A17 Pro Chip","Action Button","USB 3 Speed","ProRes Video"] },
  { id: 22, name: "iPhone 15 Pro Max", storage: "",      price: 1250000, oldPrice: 1420000,tier: "premium", rating: 4.9, reviews: 3800, badge: "",    img: "images/iphone-15-pro-max-naturaltitanium-select.png",
    features: ["ProMotion 6.7\" Titanium","A17 Pro Chip","5x Optical Zoom","USB 3 Speed","Largest Battery"] },
  { id: 23, name: "iPhone 16",         storage: "",      price: 1300000, oldPrice: 1480000,tier: "premium", rating: 4.9, reviews: 3600, badge: "",    img: "images/iphone-16-starlight-select-202409.jpg",
    features: ["Super Retina XDR 6.1\"","A18 Chip","Camera Control Button","Apple Intelligence","48MP Camera"] },
  { id: 24, name: "iPhone 16 Pro",     storage: "",      price: 1450000, oldPrice: 1650000,tier: "premium", rating: 4.9, reviews: 3100, badge: "",    img: "images/iphone-16-pro-naturaltitanium-select-202409.jpg",
    features: ["ProMotion 6.3\" Titanium","A18 Pro Chip","Camera Control","4K 120fps Video","Apple Intelligence"] },
  { id: 25, name: "iPhone 16 Pro Max", storage: "",      price: 1800000, oldPrice: 2050000,tier: "premium", rating: 5.0, reviews: 2700, badge: "",    img: "images/iphone-16-pro-max-naturaltitanium-select-202409.jpg",
    features: ["ProMotion 6.9\" Titanium","A18 Pro Chip","5x Optical Zoom","Best Battery Ever","Apple Intelligence"] },
  { id: 26, name: "iPhone 17",         storage: "",      price: 2100000, oldPrice: null,   tier: "premium", rating: 5.0, reviews: 890,  badge: "new", img: "images/iphone 17.jpg",
    features: ["All-New Design","A19 Chip","Next-Gen Camera System","Apple Intelligence 2.0","Ultra-Thin Body"] },
  { id: 27, name: "iPhone 17 Pro",     storage: "",      price: 2300000, oldPrice: null,   tier: "premium", rating: 5.0, reviews: 740,  badge: "new", img: "images/iphone 17 pro max.jpg",
    features: ["ProMotion Titanium Display","A19 Pro Chip","Pro Camera Array","Apple Intelligence 2.0","Action Button"] },
  { id: 28, name: "iPhone 17 Pro Max", storage: "",      price: 2500000, oldPrice: null,   tier: "premium", rating: 5.0, reviews: 620,  badge: "new", img: "images/iphone 17 pro max.jpg",
    features: ["Largest ProMotion Titanium","A19 Pro Chip","Best Camera Ever","Apple Intelligence 2.0","Record Battery Life"] },
];

let cart = [];
let currentView = "grid";
let activeTier = "all";
let activeSort = "default";
let activeStorages = [];
let activeRating = 0;
let searchQuery = "";

function formatPrice(p) {
  return p.toLocaleString() + " RWF";
}

function stars(r) {
  const full = Math.floor(r), half = r % 1 >= 0.5;
  let s = "";
  for (let i = 0; i < full; i++) s += "★";
  if (half) s += "½";
  return s;
}

function getFiltered() {
  let list = [...products];
  if (activeTier !== "all") list = list.filter(p => p.tier === activeTier);
  if (activeStorages.length) list = list.filter(p => activeStorages.includes(p.storage));
  if (activeRating > 0) list = list.filter(p => p.rating >= activeRating);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.storage.toLowerCase().includes(q));
  }
  if (activeSort === "low") list.sort((a, b) => a.price - b.price);
  else if (activeSort === "high") list.sort((a, b) => b.price - a.price);
  else if (activeSort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

function renderProducts(list) {
  const grid = document.getElementById("productGrid");
  document.getElementById("resultCount").textContent = `Showing ${list.length} of ${products.length} products`;
  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:#888"><i class="fa-solid fa-magnifying-glass" style="font-size:2rem;margin-bottom:12px;display:block"></i>No products found. Try a different search.</div>`;
    return;
  }
  grid.innerHTML = list.map(p => `
    <div class="product-card" onclick="openModal(${p.id})">
      <div class="card-img-wrap">
        ${p.badge === "new" ? `<span class="card-badge new">New</span>` : p.oldPrice ? `<span class="card-badge">Sale</span>` : ""}
        <img src="${p.img}" alt="${p.name}" onerror="this.src='https://placehold.co/300x300?text=${encodeURIComponent(p.name)}'"/>
      </div>
      <div class="card-body">
        <h3>${p.name}${p.storage ? " " + p.storage : ""}</h3>
        <div class="card-rating">
          <span class="stars">${stars(p.rating)}</span>
          <span class="rating-count">${p.rating} (${p.reviews.toLocaleString()})</span>
        </div>
        <div class="card-price">
          <span class="price-main">${formatPrice(p.price)} <small>FCFA</small></span>
          ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)} FCFA</span>` : ""}
        </div>
        ${p.oldPrice ? `<div class="price-save">Save ${formatPrice(p.oldPrice - p.price)} FCFA</div>` : ""}
        <div class="card-delivery"><i class="fa-solid fa-truck-fast"></i> Free Delivery in Kigali</div>
        <div class="in-stock"><i class="fa-solid fa-circle" style="font-size:8px"></i> In Stock</div>
        <div class="card-actions" onclick="event.stopPropagation()">
          <button class="btn-add-cart" onclick="addToCart(${p.id})"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
          <button class="btn-buy-now" onclick="buyNow(${p.id})"><i class="fa-brands fa-whatsapp"></i> Buy Now</button>
          <button class="btn-details" onclick="openModal(${p.id})">See full details ›</button>
        </div>
      </div>
    </div>
  `).join("");
}

function filterSidebar(tier) {
  activeTier = tier;
  document.querySelectorAll("input[name=tier]").forEach(r => r.value === tier ? r.checked = true : null);
  renderProducts(getFiltered());
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

function sortProducts(val) {
  activeSort = val;
  renderProducts(getFiltered());
}

function filterStorage() {
  activeStorages = [...document.querySelectorAll("input[type=checkbox]:checked")].map(c => c.value);
  renderProducts(getFiltered());
}

function filterRating(val) {
  activeRating = val;
  renderProducts(getFiltered());
}

function liveSearch() {
  const cat = document.getElementById("searchCat").value;
  searchQuery = document.getElementById("searchInput").value.trim();
  if (cat !== "all") activeTier = cat;
  renderProducts(getFiltered());
  if (searchQuery || cat !== "all") document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

function setView(v) {
  currentView = v;
  const grid = document.getElementById("productGrid");
  grid.classList.toggle("list-view", v === "list");
  document.getElementById("gridViewBtn").classList.toggle("active", v === "grid");
  document.getElementById("listViewBtn").classList.toggle("active", v === "list");
}

/* CART */
function addToCart(id) {
  const p = products.find(x => x.id === id);
  const ex = cart.find(x => x.id === id);
  if (ex) ex.qty++;
  else cart.push({ ...p, qty: 1 });
  updateCart();
  showToast(`✓ ${p.name} added to cart`);
}

function buyNow(id) {
  const p = products.find(x => x.id === id);
  const msg = encodeURIComponent(`Hello KAYI ELECTRONICS!\n\nI want to buy:\n• ${p.name}${p.storage ? " " + p.storage : ""}\nPrice: ${formatPrice(p.price)} FCFA\n\nPlease confirm availability.`);
  window.open(`https://wa.me/250786696102?text=${msg}`, "_blank");
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else updateCart();
}

function clearCart() {
  cart = [];
  updateCart();
  showToast("Cart cleared");
}

function updateCart() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartCountSide").textContent = count;
  document.getElementById("cartTotal").textContent = formatPrice(total);

  const container = document.getElementById("cartItems");
  if (!cart.length) {
    container.innerHTML = `<p class="empty-cart"><i class="fa-solid fa-cart-shopping" style="font-size:2rem;display:block;margin-bottom:10px"></i>Your cart is empty</p>`;
    return;
  }
  container.innerHTML = cart.map(i => `
    <div class="cart-item">
      <img src="${i.img}" alt="${i.name}" onerror="this.src='https://placehold.co/64?text=📱'"/>
      <div class="cart-item-info">
        <h4>${i.name}${i.storage ? " " + i.storage : ""}</h4>
        <div class="item-price">${formatPrice(i.price)} FCFA</div>
        <div class="cart-item-qty">
          <button onclick="changeQty(${i.id},-1)">−</button>
          <span>${i.qty}</span>
          <button onclick="changeQty(${i.id},1)">+</button>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart(${i.id})"><i class="fa-solid fa-trash"></i></button>
    </div>
  `).join("");
}

function toggleCart() {
  document.getElementById("cartSidebar").classList.toggle("open");
  document.getElementById("cartOverlay").classList.toggle("open");
}

function checkout() {
  if (!cart.length) { showToast('Your cart is empty!'); return; }
  const name = prompt('Your full name:');
  if (!name) return;
  const phone = prompt('Your phone number:');
  if (!phone) return;
  const email = prompt('Your email (optional):') || '';
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ customerName: name, customerPhone: phone, customerEmail: email, items: cart, total })
  })
  .then(r => r.json())
  .then(data => {
    if (data.success) {
      const lines = cart.map(i => `• ${i.name}${i.storage ? ' ' + i.storage : ''} x${i.qty} = ${formatPrice(i.price * i.qty)}`).join('\n');
      const msg = encodeURIComponent(`Hello KAYI ELECTRONICS!\n\nName: ${name}\nPhone: ${phone}\n\nOrder:\n${lines}\n\nTotal: ${formatPrice(total)}`);
      window.open(`https://wa.me/250786696102?text=${msg}`, '_blank');
      clearCart(); toggleCart();
      showToast('✓ Order placed successfully!');
    }
  })
  .catch(() => {
    const lines = cart.map(i => `• ${i.name}${i.storage ? ' ' + i.storage : ''} x${i.qty} = ${formatPrice(i.price * i.qty)}`).join('\n');
    const msg = encodeURIComponent(`Hello KAYI ELECTRONICS!\n\nOrder:\n${lines}\n\nTotal: ${formatPrice(total)}`);
    window.open(`https://wa.me/250786696102?text=${msg}`, '_blank');
  });
}

/* MODAL */
function openModal(id) {
  const p = products.find(x => x.id === id);
  document.getElementById("modalBody").innerHTML = `
    <div class="modal-img">
      <img src="${p.img}" alt="${p.name}" onerror="this.src='https://placehold.co/300x400?text=${encodeURIComponent(p.name)}'"/>
    </div>
    <div class="modal-info">
      ${p.badge === "new" ? `<span class="card-badge new" style="margin-bottom:10px;display:inline-block">New Arrival</span>` : ""}
      <h2>${p.name}${p.storage ? " – " + p.storage : ""}</h2>
      <div class="modal-rating">
        <span class="stars" style="font-size:16px">${stars(p.rating)}</span>
        <span style="font-size:13px;color:#007185">${p.rating} · ${p.reviews.toLocaleString()} ratings</span>
      </div>
      <div class="modal-price">${formatPrice(p.price)} <small style="font-size:1rem">FCFA</small></div>
      ${p.oldPrice ? `<div class="modal-price-old">Was: ${formatPrice(p.oldPrice)} FCFA &nbsp;<span style="color:#b12704;font-weight:700">Save ${formatPrice(p.oldPrice - p.price)} FCFA</span></div>` : ""}
      <ul class="modal-features">
        ${p.features.map(f => `<li><i class="fa-solid fa-check"></i> ${f}</li>`).join("")}
      </ul>
      <div class="modal-delivery">
        <i class="fa-solid fa-truck-fast"></i> <strong>FREE Delivery</strong> anywhere in Kigali &nbsp;|&nbsp; <i class="fa-solid fa-shield-halved"></i> 12-Month Warranty
      </div>
      <div class="in-stock" style="margin-bottom:14px"><i class="fa-solid fa-circle" style="font-size:8px"></i> In Stock — Ready to Ship</div>
      <div class="modal-actions">
        <button class="btn-add-cart" onclick="addToCart(${p.id});closeModal()"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
        <button class="btn-buy-now" onclick="buyNow(${p.id})"><i class="fa-brands fa-whatsapp"></i> Buy Now via WhatsApp</button>
      </div>
    </div>
  `;
  document.getElementById("modalOverlay").classList.add("open");
  document.getElementById("productModal").classList.add("open");
}

function closeModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.getElementById("productModal").classList.remove("open");
}

function submitForm(e) {
  e.preventDefault();
  const form = e.target;
  const name = form[0].value;
  const phone = form[1].value;
  const email = form[2].value;
  const interest = form[3].value;
  const message = form[4].value;
  fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, phone, email, interest, message })
  })
  .then(r => r.json())
  .then(data => {
    if (data.success) { showToast('✓ Message sent! We will contact you soon.'); form.reset(); }
  })
  .catch(() => {
    const msg = encodeURIComponent(`Hello KAYI ELECTRONICS!\n\nName: ${name}\nPhone: ${phone}${email ? '\nEmail: ' + email : ''}${interest ? '\nInterested in: ' + interest : ''}\n\nMessage: ${message}`);
    window.open(`https://wa.me/250786696102?text=${msg}`, '_blank');
    form.reset();
  });
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 3000);
}

// Init
renderProducts(getFiltered());
