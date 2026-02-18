// ═══════════════════════════════════════════════════════════
//  GAMEHUB ZM — Main Script
//  Structure: DATA → APP (init, router, ui, products, cart, utils)
// ═══════════════════════════════════════════════════════════


// ─── DATA: CONSOLES ─────────────────────────────────────────
const consolesData = [
  { id: 'c1',  name: 'PlayStation 5 Standard', price: 12500, brand: 'PlayStation', image: 'assets/images/PlayStation-5-Standard.jpg',  stock: 'In Stock'      },
  { id: 'c2',  name: 'PlayStation 5 Digital',  price: 10800, brand: 'PlayStation', image: 'assets/images/PlayStation-5-Digital.jpg',   stock: 'In Stock'      },
  { id: 'c3',  name: 'PlayStation 4 Pro',      price: 6200,  brand: 'PlayStation', image: 'assets/images/PlayStation-4-Pro.jpg',       stock: 'Limited Stock' },
  { id: 'c4',  name: 'PlayStation 4 Slim',     price: 4500,  brand: 'PlayStation', image: 'assets/images/PlayStation-4-Slim.jpg',      stock: 'In Stock'      },
  { id: 'c5',  name: 'Xbox Series X',          price: 11900, brand: 'Xbox',        image: 'assets/images/Xbox-Series-X.jpg',           stock: 'In Stock'      },
  { id: 'c6',  name: 'Xbox Series S',          price: 7800,  brand: 'Xbox',        image: 'assets/images/Xbox-Series-S.jpg',           stock: 'In Stock'      },
  { id: 'c7',  name: 'Xbox One X',             price: 5400,  brand: 'Xbox',        image: 'assets/images/Xbox-One-X.jpg',              stock: 'Out of Stock'  },
  { id: 'c8',  name: 'Xbox One S',             price: 3900,  brand: 'Xbox',        image: 'assets/images/Xbox-One-S.jpg',              stock: 'In Stock'      },
  { id: 'c9',  name: 'Nintendo Switch OLED',   price: 8500,  brand: 'Nintendo',    image: 'assets/images/Nintendo-Switch-OLED.jpg',    stock: 'In Stock'      },
  { id: 'c10', name: 'Nintendo Switch V2',     price: 7200,  brand: 'Nintendo',    image: 'assets/images/Nintendo-Switch-V2.jpg',      stock: 'In Stock'      },
  { id: 'c11', name: 'Nintendo Switch Lite',   price: 5600,  brand: 'Nintendo',    image: 'assets/images/Nintendo-Switch-Lite.jpg',    stock: 'In Stock'      },
  { id: 'c12', name: 'Steam Deck 256GB',       price: 13500, brand: 'Steam',       image: 'assets/images/Steam-Deck-256GB.jpg',        stock: 'Limited Stock' },
];


// ─── DATA: GAMES ─────────────────────────────────────────────
const gamesData = [
  { id: 'g1',  name: 'FC 25',                  price: 1200, platform: 'PS5',         genre: 'Sports',    image: 'assets/images/FC-25.jpg'                  },
  { id: 'g2',  name: 'Call of Duty: MW3',      price: 1300, platform: 'PS5',         genre: 'Action',    image: 'assets/images/Call-of-Duty-MW3.jpg'        },
  { id: 'g3',  name: 'GTA V Premium',          price: 450,  platform: 'PS4',         genre: 'Action',    image: 'assets/images/GTA-V-Premium.jpg'           },
  { id: 'g4',  name: 'Zelda: Tears of Kingdom',price: 1100, platform: 'Switch',      genre: 'Adventure', image: 'assets/images/Zelda-Tears-of-Kingdom.jpg'  },
  { id: 'g5',  name: 'Mario Kart 8',           price: 950,  platform: 'Switch',      genre: 'Racing',    image: 'assets/images/Mario-Kart-8.jpg'            },
  { id: 'g6',  name: 'Spider-Man 2',           price: 1250, platform: 'PS5',         genre: 'Action',    image: 'assets/images/Spider-Man-2.jpg'            },
  { id: 'g7',  name: 'Forza Horizon 5',        price: 1000, platform: 'Xbox Series', genre: 'Racing',    image: 'assets/images/Forza-Horizon-5.jpg'         },
  { id: 'g8',  name: 'Elden Ring',             price: 1100, platform: 'PS5',         genre: 'RPG',       image: 'assets/images/Elden-Ring.jpg'              },
  { id: 'g9',  name: 'God of War Ragnarok',    price: 1200, platform: 'PS5',         genre: 'Action',    image: 'assets/images/God-of-War-Ragnarok.jpg'     },
  { id: 'g10', name: 'Red Dead Redemption 2',  price: 550,  platform: 'PS4',         genre: 'Adventure', image: 'assets/images/Red-Dead-Redemption-2.jpg'   },
  { id: 'g11', name: 'NBA 2K25',               price: 1200, platform: 'PS5',         genre: 'Sports',    image: 'assets/images/NBA-2K25.jpg'                },
  { id: 'g12', name: 'Halo Infinite',          price: 900,  platform: 'Xbox Series', genre: 'Action',    image: 'assets/images/Halo-Infinite.jpg'           },
  { id: 'g13', name: 'Minecraft',              price: 450,  platform: 'Switch',      genre: 'Adventure', image: 'assets/images/Minecraft.jpg'               },
  { id: 'g14', name: 'Gran Turismo 7',         price: 1100, platform: 'PS5',         genre: 'Racing',    image: 'assets/images/Gran-Turismo-7.jpg'          },
  { id: 'g15', name: 'Cyberpunk 2077',         price: 600,  platform: 'PS4',         genre: 'RPG',       image: 'assets/images/Cyberpunk-2077.jpg'          },
  { id: 'g16', name: 'Starfield',              price: 1150, platform: 'Xbox Series', genre: 'RPG',       image: 'assets/images/Starfield.jpg'               },
  { id: 'g17', name: 'Pokemon Violet',         price: 1000, platform: 'Switch',      genre: 'RPG',       image: 'assets/images/Pokemon-Violet.jpg'          },
  { id: 'g18', name: 'Mortal Kombat 1',        price: 1200, platform: 'PS5',         genre: 'Action',    image: 'assets/images/Mortal-Kombat-1.jpg'         },
  { id: 'g19', name: 'F1 24',                  price: 1200, platform: 'PS5',         genre: 'Racing',    image: 'assets/images/F1-24.jpg'                   },
  { id: 'g20', name: 'The Witcher 3',          price: 400,  platform: 'Switch',      genre: 'RPG',       image: 'assets/images/The-Witcher-3.jpg'           },
];


// ═══════════════════════════════════════════════════════════
//  APP OBJECT — all functionality namespaced here
// ═══════════════════════════════════════════════════════════
const app = {

  // ─── STATE ──────────────────────────────────────────────
  // Persisted cart from localStorage; menuOpen tracks mobile nav state
  state: {
    cart: (() => {
      try { return JSON.parse(localStorage.getItem('gh_cart')) || []; }
      catch { return []; }
    })(),
    page: 'home',
    menuOpen: false,
  },


  // ─── INIT ───────────────────────────────────────────────
  // Called on DOMContentLoaded — renders initial data and wires up events
  init() {
    app.products.renderConsoles(consolesData);
    app.products.renderGames(gamesData);
    app.cart.updateBadge();
    app.ui.initScroll();
    app.ui.initCloseOnBackdrop();
  },


  // ─── ROUTER ─────────────────────────────────────────────
  // SPA page navigation: hides all sections, shows the target one
  router: {
    navigate(id) {
      // Hide all pages
      document.querySelectorAll('.page').forEach(s => s.classList.add('hidden'));

      // Show the target page
      const target = document.getElementById(id);
      if (target) {
        target.classList.remove('hidden');
        void target.offsetWidth; // trigger reflow for CSS animation
      }

      app.state.page = id;
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Update active nav link highlight
      document.querySelectorAll('.nav-list a').forEach(a => a.classList.remove('nav-active'));
      const activeLink = document.querySelector(`.nav-list a[data-page="${id}"]`);
      if (activeLink) activeLink.classList.add('nav-active');

      // Close mobile menu if open
      if (app.state.menuOpen) app.ui.closeMenu();
    }
  },


  // ─── UI ─────────────────────────────────────────────────
  // Handles mobile menu, scroll effects, modal backdrop, toast notifications
  ui: {
    toggleMenu() {
      app.state.menuOpen ? app.ui.closeMenu() : app.ui.openMenu();
    },
    openMenu() {
      document.getElementById('nav-list').classList.add('open');
      document.getElementById('hamburger').innerHTML = '<i class="fa-solid fa-xmark"></i>';
      app.state.menuOpen = true;
    },
    closeMenu() {
      document.getElementById('nav-list').classList.remove('open');
      document.getElementById('hamburger').innerHTML = '<i class="fa-solid fa-bars"></i>';
      app.state.menuOpen = false;
    },

    // Add 'scrolled' class to nav when page is scrolled
    initScroll() {
      const nav = document.getElementById('nav');
      window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 10);
      }, { passive: true });
    },

    // Close modals when clicking the backdrop or pressing Escape
    initCloseOnBackdrop() {
      document.querySelectorAll('.modal-overlay').forEach(el => {
        el.addEventListener('click', e => {
          if (e.target === el) el.classList.add('hidden');
        });
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
          document.querySelectorAll('.modal-overlay').forEach(m => m.classList.add('hidden'));
        }
      });
    },

    // Format a number as a Kwacha price string
    formatPrice: n => 'K' + n.toLocaleString(),

    // Show a brief toast notification at the bottom of the screen
    toast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.add('show');
      clearTimeout(t._tid);
      t._tid = setTimeout(() => t.classList.remove('show'), 2600);
    },
  },


  // ─── PRODUCTS ───────────────────────────────────────────
  // Renders console/game grids, handles filtering, opens product modals
  products: {

    // Render all console cards into the consoles grid
    renderConsoles(data) {
      const grid = document.getElementById('consoles-grid');
      if (!data.length) {
        grid.innerHTML = '<p style="color:var(--text-2);padding:24px 0">No consoles found.</p>';
        return;
      }
      grid.innerHTML = data.map(p => {
        const sc = p.stock === 'Out of Stock' ? 'out' : p.stock === 'Limited Stock' ? 'low' : '';
        return `<div class="product-card" onclick="app.products.openModal('c','${p.id}')">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          <div class="product-card-body">
            <h3>${p.name}</h3>
            <div class="product-meta">
              <span class="price">${app.ui.formatPrice(p.price)}</span>
              <span class="stock-tag ${sc}">${p.stock}</span>
            </div>
            <button class="card-btn"><i class="fa-solid fa-eye"></i> View Details</button>
          </div>
        </div>`;
      }).join('');
    },

    // Render all game cards into the games grid
    renderGames(data) {
      const grid = document.getElementById('games-grid');
      if (!data.length) {
        grid.innerHTML = '<p style="color:var(--text-2);padding:24px 0">No games match your filters.</p>';
        return;
      }
      grid.innerHTML = data.map(p => `
        <div class="product-card" onclick="app.products.openModal('g','${p.id}')">
          <img src="${p.image}" alt="${p.name}" loading="lazy">
          <div class="product-card-body">
            <h3>${p.name}</h3>
            <div class="product-meta">
              <span class="price">${app.ui.formatPrice(p.price)}</span>
              <span class="platform-tag">${p.platform}</span>
            </div>
            <button class="card-btn"><i class="fa-solid fa-eye"></i> View Details</button>
          </div>
        </div>`).join('');
    },

    // Filter consoles by brand and update active pill
    filterConsoles(brand, e) {
      document.querySelectorAll('#console-pills .pill').forEach(b => b.classList.remove('active'));
      if (e && e.target) e.target.classList.add('active');
      app.products.renderConsoles(
        brand === 'all' ? consolesData : consolesData.filter(c => c.brand === brand)
      );
    },

    // Filter games by platform, genre, and price range
    filterGames() {
      const platform = document.getElementById('game-platform-filter').value;
      const genre    = document.getElementById('game-genre-filter').value;
      const priceMax = +document.getElementById('game-price-filter').value;

      app.products.renderGames(gamesData.filter(g => {
        const okP  = platform === 'all' || g.platform.includes(platform);
        const okG  = genre === 'all' || g.genre === genre;
        let   okPr = true;
        if      (priceMax === 500)  okPr = g.price < 500;
        else if (priceMax === 1000) okPr = g.price >= 500 && g.price <= 1000;
        else if (priceMax === 1001) okPr = g.price > 1000;
        return okP && okG && okPr;
      }));
    },

    // Open the product detail modal for a console or game
    openModal(type, id) {
      const data = type === 'c' ? consolesData : gamesData;
      const p = data.find(x => x.id === id);
      if (!p) return;

      const tags = type === 'c'
        ? `<span class="pm-tag">${p.brand}</span><span class="pm-tag">${p.stock}</span>`
        : `<span class="pm-tag">${p.platform}</span><span class="pm-tag">${p.genre}</span>`;

      const desc = type === 'c'
        ? 'Includes console, controller, and all cables. 1 Year Warranty.'
        : 'Physical disc/cartridge in original case.';

      document.getElementById('product-modal-body').innerHTML = `
        <img src="${p.image}" class="pm-img" alt="${p.name}" loading="lazy">
        <div class="pm-tags">${tags}</div>
        <h2>${p.name}</h2>
        <div class="pm-price">${app.ui.formatPrice(p.price)}</div>
        <p class="pm-desc">${desc}</p>
        <div class="pm-actions">
          <button class="btn-primary" onclick="app.cart.add('${id}','${type}')">
            <i class="fa-solid fa-cart-plus"></i> Add to Cart
          </button>
          <button class="btn-outline" onclick="app.utils.whatsappDirect('${p.name}')">
            <i class="fa-brands fa-whatsapp"></i> Buy Now
          </button>
        </div>`;

      document.getElementById('product-modal').classList.remove('hidden');
    },

    // Close the product detail modal
    closeModal() {
      document.getElementById('product-modal').classList.add('hidden');
    }
  },


  // ─── CART ────────────────────────────────────────────────
  // Add/remove items, quantity controls, render cart modal, checkout via WhatsApp
  cart: {

    // Add a product to cart (or increment qty if already present)
    add(id, type) {
      const data = type === 'c' ? consolesData : gamesData;
      const p = data.find(x => x.id === id);
      if (!p) return;

      const existing = app.state.cart.find(i => i.id === id);
      existing ? existing.qty++ : app.state.cart.push({ ...p, qty: 1 });

      app.cart.save();
      app.cart.updateBadge();
      app.products.closeModal();
      app.ui.toast(`${p.name} added to cart`);
    },

    // Remove an item from cart entirely
    remove(id) {
      app.state.cart = app.state.cart.filter(i => i.id !== id);
      app.cart.save();
      app.cart.render();
      app.cart.updateBadge();
    },

    // Increase or decrease item quantity; remove if qty reaches 0
    changeQty(id, delta) {
      const item = app.state.cart.find(i => i.id === id);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) app.cart.remove(id);
      else { app.cart.save(); app.cart.render(); }
    },

    // Persist cart to localStorage
    save() {
      try { localStorage.setItem('gh_cart', JSON.stringify(app.state.cart)); } catch {}
    },

    // Update the cart badge count in the nav
    updateBadge() {
      document.getElementById('cart-count').textContent =
        app.state.cart.reduce((sum, i) => sum + i.qty, 0);
    },

    // Toggle the cart modal open/closed
    toggleCart() {
      const m = document.getElementById('cart-modal');
      if (m.classList.contains('hidden')) {
        app.cart.render();
        m.classList.remove('hidden');
      } else {
        m.classList.add('hidden');
      }
    },

    // Render cart items and total into the cart modal
    render() {
      const el = document.getElementById('cart-items');
      let total = 0;

      if (!app.state.cart.length) {
        el.innerHTML = '<div class="cart-empty"><i class="fa-solid fa-bag-shopping"></i><p>Your cart is empty</p></div>';
        document.getElementById('cart-total-amount').textContent = 'K0';
        return;
      }

      el.innerHTML = app.state.cart.map(i => {
        total += i.price * i.qty;
        return `<div class="cart-item">
          <div class="cart-item-info">
            <h4>${i.name}</h4>
            <small>${app.ui.formatPrice(i.price)} &times; ${i.qty}</small>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="app.cart.changeQty('${i.id}',-1)"><i class="fa-solid fa-minus"></i></button>
            <span class="qty-num">${i.qty}</span>
            <button class="qty-btn" onclick="app.cart.changeQty('${i.id}',1)"><i class="fa-solid fa-plus"></i></button>
          </div>
        </div>`;
      }).join('');

      document.getElementById('cart-total-amount').textContent = app.ui.formatPrice(total);
    },

    // Build a WhatsApp message with the cart contents and open it
    checkout() {
      if (!app.state.cart.length) return;
      let msg = 'Hello GameHub Zambia! I want to order:%0A';
      let total = 0;
      app.state.cart.forEach(i => {
        const subtotal = i.price * i.qty;
        total += subtotal;
        msg += `- ${i.name} (${i.qty}x): K${subtotal}%0A`;
      });
      msg += `%0ATotal: K${total}%0A%0APlease confirm availability.`;
      window.open(`https://wa.me/260970000000?text=${msg}`, '_blank');
    }
  },


  // ─── UTILS ──────────────────────────────────────────────
  // WhatsApp direct enquiry and form submission handlers
  utils: {

    // Open WhatsApp with a pre-filled enquiry for a specific product
    whatsappDirect(name) {
      window.open(
        `https://wa.me/260970000000?text=${encodeURIComponent(`Hi GameHub, I'm interested in: ${name}. Is it available?`)}`,
        '_blank'
      );
    },

    // Handle the contact form — send via WhatsApp and reset
    handleContactSubmit(e) {
      e.preventDefault();
      const [name, email, msg] = [...e.target.querySelectorAll('input, textarea')].map(x => x.value);
      window.open(
        `https://wa.me/260970000000?text=${encodeURIComponent(`Contact Form\nName: ${name}\nEmail: ${email}\nMessage: ${msg}`)}`,
        '_blank'
      );
      e.target.reset();
      app.ui.toast('Message sent!');
    },

    // Handle the chipping/service booking form — send via WhatsApp and reset
    handleServiceSubmit(e) {
      e.preventDefault();
      const [name, phone, service] = [...e.target.querySelectorAll('input, select')].map(x => x.value);
      window.open(
        `https://wa.me/260970000000?text=${encodeURIComponent(`Service Booking\nName: ${name}\nPhone: ${phone}\nService: ${service}`)}`,
        '_blank'
      );
      e.target.reset();
      app.ui.toast('Booking request sent!');
    }
  }
};


// ─── BOOT ────────────────────────────────────────────────────
// Initialise the app once the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => app.init());
