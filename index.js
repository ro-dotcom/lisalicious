// Preloader Hiding Transition
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('loaded');
    }, 1000); // Elegant delay to showcase the wave filling animation
  }
});

document.addEventListener('DOMContentLoaded', () => {
  // Smart Sticky Header Behavior (Scroll Up to Reveal)
  let lastScrollY = window.scrollY;
  const header = document.querySelector('.header');
  
  if (header) {
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 120) {
        if (currentScrollY > lastScrollY) {
          // Scrolling down -> hide header
          header.classList.add('scroll-down');
          header.classList.remove('scroll-up');
        } else {
          // Scrolling up -> show header
          header.classList.add('scroll-up');
          header.classList.remove('scroll-down');
        }
      } else {
        // At the top of the page, reset to default state
        header.classList.remove('scroll-down', 'scroll-up');
      }
      
      lastScrollY = currentScrollY;
    }, { passive: true });
  }

  // Handle smooth scroll to hash on load if present
  if (window.location.hash && window.location.hash !== '#') {
    try {
      const targetEl = document.querySelector(window.location.hash);
      if (targetEl) {
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }, 350);
      }
    } catch (e) {
      console.warn("Invalid hash selector on load:", window.location.hash);
    }
  }



  // Shared Product Database matching details
  // Shared Product Database matching details
  const productsDb = {
    // === CAKES ===
    "VANILA FLAVOUR CAKE": {
      price: "₹450",
      numericPrice: 450,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-vanilla-cake.png",
      desc: "Delicate and classic eggless sponge cake infused with rich vanilla bean flavor.",
      ingredients: "Organic wheat flour, condensed milk, sugar, vanilla extract.",
      allergens: "Contains gluten, dairy."
    },
    "PINEAPPLE FRUIT FILLING CAKE": {
      price: "₹550",
      numericPrice: 550,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-vanilla-cake.png",
      desc: "Layered sponge cake packed with delicious, sweet pineapple fruit fillings.",
      ingredients: "Wheat flour, sugar, fresh pineapple fruit pulp, whipped cream.",
      allergens: "Contains gluten, dairy."
    },
    "BUTTERSCOTCH FLAVOUR CAKE": {
      price: "₹550",
      numericPrice: 550,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-cakes.png",
      desc: "Rich butterscotch cake layered with butterscotch chips and caramel frosting.",
      ingredients: "Wheat flour, brown sugar, butterscotch chunks, caramel cream.",
      allergens: "Contains gluten, dairy."
    },
    "BLACK FOREST FLAVOUR CAKE": {
      price: "₹550",
      numericPrice: 550,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-fudge-cake.png",
      desc: "Decadent chocolate sponge layers with cherry filling, frosted with whipped cream and chocolate shavings.",
      ingredients: "Cocoa powder, flour, sugar, cherries, whipped cream.",
      allergens: "Contains gluten, dairy."
    },
    "CHOCO VANILA FLAVOUR CAKE": {
      price: "₹550",
      numericPrice: 550,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-velvet-cake.png",
      desc: "The perfect swirl of rich chocolate and smooth vanilla layers.",
      ingredients: "Flour, cocoa, sugar, vanilla extract, butter.",
      allergens: "Contains gluten, dairy."
    },
    "CHOCOLATE TRUFFLE CAKE": {
      price: "₹650",
      numericPrice: 650,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-fudge-cake.png",
      desc: "Intensely chocolatey layers smothered in premium dark chocolate ganache truffle glaze.",
      ingredients: "Dark chocolate, cocoa butter, wheat flour, cream.",
      allergens: "Contains gluten, dairy."
    },
    "RASMALAI FLAVOUR CAKE WITH RASMALAI FILLING": {
      price: "₹750",
      numericPrice: 750,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-cakes.png",
      desc: "A fusion masterpiece featuring rasmalai soaked sponge, cardamom cream, and real rasmalai chunks.",
      ingredients: "Wheat flour, milk solids (khoya), saffron, cardamom, pistachios.",
      allergens: "Contains gluten, dairy, nuts."
    },
    "STRAWBERRY FLAVOUR CAKE": {
      price: "₹550",
      numericPrice: 550,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-velvet-cake.png",
      desc: "Light and fruity cake loaded with real strawberry compote layers and vanilla cream.",
      ingredients: "Wheat flour, fresh strawberries, sugar, dairy cream.",
      allergens: "Contains gluten, dairy."
    },
    "BLUEBERRY FRUITS FILLING FLAVOUR CAKE WITH CREAM CHEESE": {
      price: "₹750",
      numericPrice: 750,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-pastry.png",
      desc: "Luscious blueberry filling meets a velvety rich cream cheese frosting layered cake.",
      ingredients: "Blueberry compote, cream cheese, sugar, wheat flour.",
      allergens: "Contains gluten, dairy."
    },
    "MIXFRUITS FLAVOUR CAKE WITH FRESH FRUITS FILLING": {
      price: "₹750",
      numericPrice: 750,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-pastry.png",
      desc: "Healthy fresh fruits layer cake with apples, grapes, pineapples, and vanilla custard cream.",
      ingredients: "Assorted fresh seasonal fruits, flour, whipped cream, custard.",
      allergens: "Contains gluten, dairy."
    },
    "RED VELVET FLAVOUR CREAM CHEESE CAKE": {
      price: "₹750",
      numericPrice: 750,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-velvet-cake.png",
      desc: "Vibrant red cocoa sponge layered with a smooth, premium cream cheese frosting.",
      ingredients: "Cocoa, buttermilk, red coloring (natural beet source), cream cheese.",
      allergens: "Contains gluten, dairy."
    },
    "MANGO FLAVOUR FRESH FRUIT FILLING CAKE": {
      price: "₹750",
      numericPrice: 750,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-vanilla-cake.png",
      desc: "Fruity seasonal special with fresh mango fruit slices and mango whipped cream.",
      ingredients: "Seasonal mango pulp, flour, sugar, dairy cream.",
      allergens: "Contains gluten, dairy."
    },
    "COFFEE WALNUT FLAVOUR CAKE": {
      price: "₹750",
      numericPrice: 750,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-coffee-cake.png",
      desc: "Espresso infused sponge layered with chopped walnuts and dark mocha frosting.",
      ingredients: "Roasted coffee beans extract, walnuts, sugar, wheat flour.",
      allergens: "Contains gluten, dairy, nuts."
    },
    "BAKED NEW YORK CHEESE CAKE": {
      price: "₹1000",
      numericPrice: 1000,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-danish.png",
      desc: "Authentic, rich and dense baked cream cheese cake on a graham cracker crust.",
      ingredients: "Cream cheese, cracker crumbs, butter, organic raw sugar.",
      allergens: "Contains gluten, dairy."
    },
    "SEASON FIRST NATUN GURER CAKE (PLEASE PREBOOK)": {
      price: "₹400",
      numericPrice: 400,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-cakes.png",
      desc: "Unique seasonal treat sweet with aromatic Bengali date palm jaggery (Nolen Gur).",
      ingredients: "Date palm jaggery, whole wheat flour, cardamom, cream.",
      allergens: "Contains gluten, dairy."
    },
    "OMBRE MARBLE CAKE VANILLA STRAWBERRY AND CHOCOLATE FLAVOUR": {
      price: "₹350",
      numericPrice: 350,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-velvet-cake.png",
      desc: "Stunning tri-color swirled pound cake displaying vanilla, strawberry, and chocolate layers.",
      ingredients: "Cake flour, cocoa powder, strawberry flavor, creamery butter.",
      allergens: "Contains gluten, dairy."
    },
    "PINEAPPLE UPSIDE DOWN CAKE": {
      price: "₹550",
      numericPrice: 550,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-vanilla-cake.png",
      desc: "Classic caramelized upside down cake with pineapple slices and cherries on top.",
      ingredients: "Brown sugar, sliced pineapples, cherries, butter, flour.",
      allergens: "Contains gluten, dairy."
    },
    "EGGLESS VANILLA BUTTER CHOCOCHIPS CAKE": {
      price: "₹300",
      numericPrice: 300,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-cakes.png",
      desc: "Buttery vanilla loaf loaded with premium semi-sweet chocolate chips.",
      ingredients: "Butter, sugar, vanilla, chocolate chips, wheat flour.",
      allergens: "Contains gluten, dairy."
    },
    "WHOLE WHEAT OATS JAGGERY POWDER MIXED SEEDS AND LESS OIL (HEALTY CAKE)": {
      price: "₹320",
      numericPrice: 320,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-multigrain-bread.png",
      desc: "Nutrient-packed guilt-free cake baked with oats, jaggery, mixed seeds, and minimal oil.",
      ingredients: "Whole wheat flour, oats, jaggery powder, flaxseeds, pumpkin seeds, melon seeds.",
      allergens: "Contains gluten, seeds."
    },
    "CHOCOLATE CHOCHIPS CAKE": {
      price: "₹320",
      numericPrice: 320,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-coffee-cake.png",
      desc: "A rich cocoa loaf topped with a generous portion of dark chocolate chips.",
      ingredients: "Premium cocoa powder, dark chocochips, cane sugar, butter.",
      allergens: "Contains gluten, dairy."
    },
    "EGGLESS ORANGE FLAVOUR TUTTI FRUTI CAKE": {
      price: "₹260",
      numericPrice: 260,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-vanilla-cake.png",
      desc: "Zesty orange sponge cake filled with colorful sweet candied tutti fruti fruit peels.",
      ingredients: "Orange zest extract, flour, candied papaya peels (tutti fruti), sugar.",
      allergens: "Contains gluten."
    },
    "CARROT CAKE": {
      price: "₹550",
      numericPrice: 550,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-danish.png",
      desc: "Moist, spiced carrot cake base loaded with grated carrots and walnuts.",
      ingredients: "Grated carrots, spices (cinnamon, nutmeg), walnuts, sugar, flour.",
      allergens: "Contains gluten, nuts."
    },
    "ROSE FLAVOUR CAKE": {
      price: "₹300",
      numericPrice: 300,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-velvet-cake.png",
      desc: "Fragrant and sweet cake infused with real rose water extract and pink petals frosting.",
      ingredients: "Rose syrup, wheat flour, sugar, butter, pink sprinkles.",
      allergens: "Contains gluten, dairy."
    },
    "APPLE CINNAMON CAKE": {
      price: "₹500",
      numericPrice: 500,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-cinnamon.png",
      desc: "A warm, cozy cake baked with spiced apples and cinnamon brown sugar crumble.",
      ingredients: "Chopped apples, cinnamon powder, butter, brown sugar, flour.",
      allergens: "Contains gluten, dairy."
    },
    "RASMALAI TEA TIME CAKE": {
      price: "₹600",
      numericPrice: 600,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-cakes.png",
      desc: "Light tea time sponge infused with cardamoms, saffron, and pistachios.",
      ingredients: "Saffron, cardamoms, milk solid extracts, pistachios, wheat flour.",
      allergens: "Contains gluten, dairy, nuts."
    },
    "HONEY WALNUT CAKE": {
      price: "₹600",
      numericPrice: 600,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-danish.png",
      desc: "Sweet and nutty cake sweetened with natural honey and loaded with toasted walnut halves.",
      ingredients: "Organic honey, walnuts, grass-fed butter, wheat flour.",
      allergens: "Contains gluten, dairy, nuts."
    },
    "VANILLA, ORANGE , BUTTER SCOTCH, PINEAPPLE STRAWBERRY FLAVOUR LOAF": {
      price: "₹200",
      numericPrice: 200,
      weight: "500 gms",
      category: "cakes",
      image: "assets/menu-vanilla-cake.png",
      desc: "An assorted flavor multi-pack loaf slice featuring our signature bakes.",
      ingredients: "Assorted flavor extracts, flour, sugar, butter.",
      allergens: "Contains gluten, dairy."
    },
    "BENTO CARROT CREAM CHEESS AND WALNUT": {
      price: "₹300",
      numericPrice: 300,
      weight: "250 gms",
      category: "cakes",
      image: "assets/menu-danish.png",
      desc: "Cute mini bento-sized carrot cake topped with creamy white cream cheese icing and walnut.",
      ingredients: "Carrot pulp, cream cheese frosting, walnut, wheat flour.",
      allergens: "Contains gluten, dairy, nuts."
    },

    // === COOKIES ===
    "RAGGI CHOCOLATE MIXED SEEDS COOKIES (WITH DESI GHEE AND JAGGERY)": {
      price: "₹250",
      numericPrice: 250,
      weight: "250 gms",
      category: "cookies",
      image: "assets/menu-croissant.png",
      desc: "Healthy finger-millet (ragi) cookies sweetened with jaggery and baked in Desi ghee, loaded with pumpkin, melon, and flaxseeds.",
      ingredients: "Ragi flour, cocoa powder, Desi ghee, jaggery, flaxseeds, pumpkin seeds.",
      allergens: "Contains dairy, seeds."
    },
    "JOWAR JEERA AJWAIN COOKIES (WITH MIXED SEEDS,DESI GHEE AND JAGGERY POWDER.SWEET AND SALTY TASTE)": {
      price: "₹250",
      numericPrice: 250,
      weight: "250 gms",
      category: "cookies",
      image: "assets/menu-bread.png",
      desc: "Sorgrum (jowar) digestive cookies baked in Desi ghee, flavored with cumin (jeera) and carom (ajwain) for a delightful sweet and salty crunch.",
      ingredients: "Jowar flour, Desi ghee, jaggery powder, cumin seeds, carom seeds, sea salt.",
      allergens: "Contains dairy."
    },

    // === BROWNIES ===
    "CHOCOLATE BROWNIE": {
      price: "₹60",
      numericPrice: 60,
      weight: "1 piece",
      category: "brownies",
      image: "assets/menu-cinnamon.png",
      desc: "Fudgy, rich and chewy dark chocolate brownies topped with cocoa dust.",
      ingredients: "Premium cocoa powder, dark chocolate ganache, butter, sugar, flour.",
      allergens: "Contains gluten, dairy."
    },
    "RED VELVET BROWNIE": {
      price: "₹75",
      numericPrice: 75,
      weight: "1 piece",
      category: "brownies",
      image: "assets/menu-cinnamon.png",
      desc: "Chewy red velvet brownies layered with sweet cream cheese swirls.",
      ingredients: "Red cocoa base, buttermilk, sugar, cream cheese frosting.",
      allergens: "Contains gluten, dairy."
    },

    // === PATTIES ===
    "MUTTON PATTIES": {
      price: "₹110",
      numericPrice: 110,
      weight: "1 piece",
      category: "patties",
      image: "assets/menu-rustic-loaf.png",
      desc: "Golden-brown flaky puff pastry stuffed with spiced mutton mince filling.",
      ingredients: "Spiced mutton mince, puff pastry sheets, onions, butter.",
      allergens: "Contains gluten, dairy."
    },
    "CHICKEN PATTIES": {
      price: "₹90",
      numericPrice: 90,
      weight: "1 piece",
      category: "patties",
      image: "assets/menu-rustic-loaf.png",
      desc: "Warm flaky pastry filled with savory shredded chicken and black pepper cream sauce.",
      ingredients: "Shredded chicken, black pepper, white sauce, puff pastry.",
      allergens: "Contains gluten, dairy."
    },
    "CHICKEN QUICHE": {
      price: "₹90",
      numericPrice: 90,
      weight: "1 piece",
      category: "patties",
      image: "assets/menu-milk-loaf.png",
      desc: "Savory open-faced pastry crust filled with custard, cheese, and seasoned chicken cubes.",
      ingredients: "Shortcrust pastry shell, milk cream, cheese, chicken cubes.",
      allergens: "Contains gluten, dairy."
    },
    "CHICKEN PUFF": {
      price: "₹110",
      numericPrice: 110,
      weight: "1 piece",
      category: "patties",
      image: "assets/menu-rustic-loaf.png",
      desc: "A crispy, multilayered puff pastry pocket with a seasoned chicken core.",
      ingredients: "Puff pastry, shredded chicken, masala mix, butter.",
      allergens: "Contains gluten, dairy."
    },
    "PATTIES PATTIES": {
      price: "₹65",
      numericPrice: 65,
      weight: "1 piece",
      category: "patties",
      image: "assets/menu-milk-loaf.png",
      desc: "Crispy vegetable puff pastry loaded with spiced potatoes, green peas, and carrots.",
      ingredients: "Seasoned potato mash, green peas, carrots, puff pastry.",
      allergens: "Contains gluten, dairy."
    },
    "PANEER QUICHE": {
      price: "₹95",
      numericPrice: 95,
      weight: "1 piece",
      category: "patties",
      image: "assets/menu-milk-loaf.png",
      desc: "Savory shortcrust pie filled with spiced paneer cubes (cottage cheese), cream, and herbs.",
      ingredients: "Shortcrust shell, paneer cubes, milk cream, parsley, cheese.",
      allergens: "Contains gluten, dairy."
    },
    "BAKED GUJIYA": {
      price: "₹50",
      numericPrice: 50,
      weight: "1 piece",
      category: "patties",
      image: "assets/menu-milk-loaf.png",
      desc: "Healthy baked version of the traditional sweet crescent pastry, stuffed with sweetened milk khoya and dry fruits. (Available on order)",
      ingredients: "Flour, sweetened khoya, nuts, cardamoms, clarified butter.",
      allergens: "Contains gluten, dairy, nuts."
    },

    // === TARTS ===
    "CHOCOLATE TRUFFLE TART": {
      price: "₹50",
      numericPrice: 50,
      weight: "1 piece",
      category: "tarts",
      image: "assets/menu-tart.png",
      desc: "Mini sweet tart filled with rich, glossy dark chocolate truffle ganache.",
      ingredients: "Shortcrust shell, dark chocolate, cream.",
      allergens: "Contains gluten, dairy."
    }
  };

  // --- List Management Helpers ---
  window.getList = function() {
    try {
      const stored = localStorage.getItem('lisalicious_list');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error("Failed to parse order list", e);
      return [];
    }
  };

  window.saveList = function(list) {
    try {
      localStorage.setItem('lisalicious_list', JSON.stringify(list));
    } catch (e) {
      console.error("Failed to save order list", e);
    }
    window.updateListBadgeCount();
  };

  window.addToList = function(productName, qty) {
    const list = window.getList();
    const productKey = productName.toUpperCase();
    const productInfo = productsDb[productKey];
    if (!productInfo) return;

    const existingIndex = list.findIndex(item => item.name.toUpperCase() === productKey);
    if (existingIndex !== -1) {
      list[existingIndex].qty += qty;
    } else {
      list.push({
        name: productName,
        price: productInfo.price,
        numericPrice: productInfo.numericPrice,
        qty: qty
      });
    }

    window.saveList(list);
    
    if (typeof window.showToast === 'function') {
      window.showToast(`Added ${qty}x ${productName} to your list!`);
    }
  };

  window.updateListQty = function(productName, newQty) {
    let list = window.getList();
    const productKey = productName.toUpperCase();
    const existingIndex = list.findIndex(item => item.name.toUpperCase() === productKey);
    
    if (existingIndex !== -1) {
      if (newQty <= 0) {
        list.splice(existingIndex, 1);
      } else {
        list[existingIndex].qty = newQty;
      }
      window.saveList(list);
      
      // Re-render the list items if on the order list page
      if (document.getElementById('list-items-container')) {
        renderList();
      }
    }
  };

  window.clearList = function() {
    localStorage.removeItem('lisalicious_list');
    window.updateListBadgeCount();
    if (document.getElementById('list-items-container')) {
      renderList();
    }
  };

  window.updateListBadgeCount = function() {
    const list = window.getList();
    const totalCount = list.reduce((sum, item) => sum + item.qty, 0);

    const listCountEl = document.getElementById('list-count');
    const listCountBadgeEl = document.getElementById('list-count-badge');

    if (listCountEl) {
      listCountEl.textContent = totalCount;
    }
    if (listCountBadgeEl) {
      listCountBadgeEl.textContent = totalCount;
    }
  };

  // --- Order List Page Renderer ---
  function renderList() {
    const listItemsContainer = document.getElementById('list-items-container');
    if (!listItemsContainer) return;

    const list = window.getList();
    
    if (list.length === 0) {
      listItemsContainer.innerHTML = `
        <div class="info-card" style="justify-content: center; padding: 3rem; text-align: center; flex-direction: column; gap: 1rem; width: 100%;">
          <span style="font-size: 3rem;">🧁</span>
          <h3>Your order list is empty</h3>
          <p>Explore our menu and add some fresh, premium delicacies to start your order list!</p>
          <a href="menu.html" class="btn btn-primary" style="margin-top: 1rem; width: max-content; align-self: center;">BROWSE MENU</a>
        </div>
      `;
      updateSummary(0);
      return;
    }

    let html = '';
    let subtotal = 0;

    list.forEach(item => {
      const itemTotal = item.numericPrice * item.qty;
      subtotal += itemTotal;

      const productInfo = productsDb[item.name.toUpperCase()];
      const imgUrl = (productInfo && productInfo.image) ? productInfo.image : 'assets/menu-fudge-cake.png';

      html += `
        <div class="info-card list-item-row" data-item-name="${item.name}">
          <img src="${imgUrl}" alt="${item.name}" class="list-item-thumb">
          <div class="list-item-info">
            <span class="list-item-title">${item.name}</span>
            <div class="list-item-price-row">
              <span>Unit: ₹${item.numericPrice}</span>
              <span>•</span>
              <span class="list-item-total">Total: ₹${itemTotal}</span>
            </div>
          </div>
          <div class="quantity-selector" style="border-color: rgba(242,166,200,0.3); background-color: rgba(255,255,255,0.05); height: 38px;">
            <button class="qty-btn" style="color: var(--text-white); width: 32px;" onclick="window.updateListQty('${item.name}', ${item.qty - 1})">−</button>
            <input type="number" value="${item.qty}" style="color: var(--text-white); width: 30px; font-size: 0.95rem; border: none; background: transparent; text-align: center;" readonly>
            <button class="qty-btn" style="color: var(--text-white); width: 32px;" onclick="window.updateListQty('${item.name}', ${item.qty + 1})">+</button>
          </div>
          <button class="remove-item-btn" aria-label="Remove item" onclick="window.updateListQty('${item.name}', 0)">&times;</button>
        </div>
      `;
    });

    listItemsContainer.innerHTML = html;
    updateSummary(subtotal);
  }

  function updateSummary(subtotal) {
    const summarySubtotalEl = document.getElementById('summary-subtotal');
    const summaryTotalEl = document.getElementById('summary-total');
    const checkoutBtn = document.getElementById('proceed-checkout-btn');

    if (summarySubtotalEl) {
      summarySubtotalEl.textContent = `₹${subtotal}`;
    }
    if (summaryTotalEl) {
      summaryTotalEl.textContent = `₹${subtotal}`;
    }

    if (checkoutBtn) {
      if (subtotal > 0) {
        checkoutBtn.style.pointerEvents = 'auto';
        checkoutBtn.style.opacity = '1';
      } else {
        checkoutBtn.style.pointerEvents = 'none';
        checkoutBtn.style.opacity = '0.5';
      }
    }
  }

  // Inject styles for the order list page dynamic rows
  const listItemsContainer = document.getElementById('list-items-container');
  if (listItemsContainer) {
    const style = document.createElement('style');
    style.textContent = `
      .list-item-row {
        display: flex;
        align-items: center;
        gap: 1.5rem;
        width: 100%;
      }
      .list-item-thumb {
        width: 70px;
        height: 70px;
        object-fit: cover;
        border-radius: 12px;
        border: 1.5px solid rgba(242, 166, 200, 0.2);
      }
      .list-item-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
      }
      .list-item-title {
        font-family: var(--font-heading);
        font-size: 1.1rem;
        font-weight: 700;
        color: var(--text-white);
      }
      .list-item-price-row {
        display: flex;
        gap: 1rem;
        font-size: 0.9rem;
        color: var(--text-cream);
      }
      .list-item-total {
        color: var(--primary-pink);
        font-weight: 700;
      }
      .remove-item-btn {
        color: rgba(242, 166, 200, 0.6);
        font-size: 1.8rem;
        border: none;
        background: none;
        cursor: pointer;
        line-height: 1;
        transition: var(--transition-smooth);
        padding: 0 0.5rem;
      }
      .remove-item-btn:hover {
        color: #ff5f7e;
        transform: scale(1.15);
      }
      @media (max-width: 600px) {
        .list-item-row {
          flex-direction: column;
          align-items: flex-start;
          gap: 1rem;
          position: relative;
          padding-bottom: 1.5rem;
          border-bottom: 1px dashed rgba(242, 166, 200, 0.1);
        }
        .list-item-row:last-child {
          border-bottom: none;
        }
        .remove-item-btn {
          position: absolute;
          top: 0;
          right: 0;
        }
      }
    `;
    document.head.appendChild(style);
    
    // Initial Render of order list page
    renderList();
  }

  // Initialize Badge Count on Page Load
  window.updateListBadgeCount();


  // --- Carousel / Slider System ---
  const slides = document.querySelectorAll('.slide');
  if (slides.length > 0) {
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    let currentSlideIndex = 0;
    let slideInterval;
    const slideDuration = 6000; // 6 seconds auto-rotate

    function showSlide(index, direction = 'next') {
      // Stop autoplay momentarily to let the user slide
      resetAutoplay();

      // Remove active class from currently active slide
      const currentSlide = slides[currentSlideIndex];
      if (currentSlide) {
        currentSlide.classList.remove('active');
      }

      // Calculate next slide index
      if (index >= slides.length) {
        currentSlideIndex = 0;
      } else if (index < 0) {
        currentSlideIndex = slides.length - 1;
      } else {
        currentSlideIndex = index;
      }

      const nextSlide = slides[currentSlideIndex];
      if (nextSlide) {
        nextSlide.classList.add('active');
      }
    }

    function nextSlide() {
      showSlide(currentSlideIndex + 1, 'next');
    }

    function prevSlide() {
      showSlide(currentSlideIndex - 1, 'prev');
    }

    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Keyboard navigation support
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    });

    // Swipe support for touch devices
    let touchStartX = 0;
    let touchEndX = 0;
    const sliderArea = document.querySelector('.hero-slider');
    
    if (sliderArea) {
      sliderArea.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });

      sliderArea.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
      }, { passive: true });
    }

    function handleSwipe() {
      const swipeThreshold = 50;
      if (touchEndX < touchStartX - swipeThreshold) {
        nextSlide(); // Swiped left, show next
      }
      if (touchEndX > touchStartX + swipeThreshold) {
        prevSlide(); // Swiped right, show prev
      }
    }

    // Autoplay Logic
    function startAutoplay() {
      slideInterval = setInterval(nextSlide, slideDuration);
    }

    function resetAutoplay() {
      clearInterval(slideInterval);
      startAutoplay();
    }

    // Start Autoplay on load
    startAutoplay();
  }


  // --- Mobile Menu Toggle ---
  const mobileToggleBtn = document.getElementById('mobile-toggle-btn');
  const mainNav = document.getElementById('main-nav');

  if (mobileToggleBtn && mainNav) {
    mobileToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mainNav.classList.toggle('open');
      mobileToggleBtn.classList.toggle('active', isOpen);
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!mainNav.contains(e.target) && !mobileToggleBtn.contains(e.target)) {
        if (mainNav.classList.contains('open')) {
          mobileToggleBtn.classList.remove('active');
          mainNav.classList.remove('open');
          document.body.style.overflow = '';
        }
      }
    });

    // Close mobile menu when clicking nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        // Only close menu on non-dropdown links for mobile viewports
        if (window.innerWidth <= 900 && link.parentElement.classList.contains('dropdown')) {
          return;
        }
        mobileToggleBtn.classList.remove('active');
        mainNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // Mobile Dropdown click support (for touch devices)
  const dropdownToggle = document.querySelector('.nav-item.dropdown');
  if (dropdownToggle) {
    dropdownToggle.addEventListener('click', (e) => {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        e.stopPropagation();
        dropdownToggle.classList.toggle('open');
      }
    });
  }


  // --- Custom Toast Notification ---
  window.showToast = function(message) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.style.position = 'fixed';
      container.style.top = '30px';
      container.style.right = '30px';
      container.style.zIndex = '9999';
      container.style.display = 'flex';
      container.style.flexDirection = 'column';
      container.style.gap = '10px';
      container.style.pointerEvents = 'none';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'custom-toast';
    toast.style.background = 'linear-gradient(135deg, var(--bg-darker) 0%, var(--bg-color) 100%)';
    toast.style.border = '1px solid var(--primary-pink)';
    toast.style.borderRadius = '12px';
    toast.style.padding = '1rem 1.5rem';
    toast.style.color = 'var(--text-white)';
    toast.style.fontFamily = 'var(--font-body)';
    toast.style.fontSize = '0.9rem';
    toast.style.fontWeight = '600';
    toast.style.boxShadow = 'var(--shadow-premium)';
    toast.style.display = 'flex';
    toast.style.alignItems = 'center';
    toast.style.gap = '10px';
    toast.style.transform = 'translateX(120%)';
    toast.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s';
    toast.style.opacity = '0';
    toast.style.pointerEvents = 'auto';

    toast.innerHTML = `
      <span style="font-size: 1.2rem;">🍰</span>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.transform = 'translateX(0)';
      toast.style.opacity = '1';
    }, 50);

    setTimeout(() => {
      toast.style.transform = 'translateX(120%)';
      toast.style.opacity = '0';
      setTimeout(() => {
        toast.remove();
        if (container.children.length === 0) {
          container.remove();
        }
      }, 400);
    }, 3500);
  };



  // --- Hash Link Navigation & Smooth Scroll ---
  const hashLinks = document.querySelectorAll('a[href^="#"], a[href*="#"]');
  hashLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      const hashIndex = href.indexOf('#');
      
      if (hashIndex !== -1) {
        const hash = href.substring(hashIndex);
        
        let targetEl = null;
        try {
          if (hash && hash !== '#') {
            targetEl = document.querySelector(hash);
          }
        } catch (err) {
          console.warn("Invalid hash selector:", hash);
        }
        
        const pageName = window.location.pathname.split('/').pop() || 'index.html';
        const linkPageName = href.substring(0, hashIndex).split('/').pop() || 'index.html';
        
        const isSamePage = href.startsWith('#') || 
                           (pageName === linkPageName) || 
                           (pageName === 'index.html' && linkPageName === '') ||
                           (pageName === '' && linkPageName === 'index.html');
                           
        if (targetEl && isSamePage) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
          history.pushState(null, null, hash);
          
          if (mobileToggleBtn && mainNav) {
            mobileToggleBtn.classList.remove('active');
            mainNav.classList.remove('open');
          }
        }
      }
    });
  });

  // --- Showcase Video Custom Controls ---
  const showcaseVideo = document.getElementById('showcase-video');
  const playPauseBtn = document.getElementById('video-play-btn');
  const muteUnmuteBtn = document.getElementById('video-mute-btn');

  if (showcaseVideo && playPauseBtn && muteUnmuteBtn) {
    const iconPause = playPauseBtn.querySelector('.icon-pause');
    const iconPlay = playPauseBtn.querySelector('.icon-play');
    const iconMute = muteUnmuteBtn.querySelector('.icon-volume-mute');
    const iconUnmute = muteUnmuteBtn.querySelector('.icon-volume-up');

    // Play / Pause Logic
    playPauseBtn.addEventListener('click', () => {
      if (showcaseVideo.paused) {
        showcaseVideo.play();
        iconPause.style.display = 'block';
        iconPlay.style.display = 'none';
        playPauseBtn.setAttribute('aria-label', 'Pause Video');
      } else {
        showcaseVideo.pause();
        iconPause.style.display = 'none';
        iconPlay.style.display = 'block';
        playPauseBtn.setAttribute('aria-label', 'Play Video');
      }
    });

    // Mute / Unmute Logic
    muteUnmuteBtn.addEventListener('click', () => {
      if (showcaseVideo.muted) {
        showcaseVideo.muted = false;
        iconMute.style.display = 'none';
        iconUnmute.style.display = 'block';
        muteUnmuteBtn.setAttribute('aria-label', 'Mute Video');
      } else {
        showcaseVideo.muted = true;
        iconMute.style.display = 'block';
        iconUnmute.style.display = 'none';
        muteUnmuteBtn.setAttribute('aria-label', 'Unmute Video');
      }
    });
  }





  // --- Menu Page Switcher & Modal Logic ---
  const menuProductsSection = document.querySelector('.menu-products-section');
  if (menuProductsSection) {
    
    // Render products dynamically into category grids
    const categoriesList = ['cakes', 'cookies', 'brownies', 'patties', 'tarts'];
    categoriesList.forEach(cat => {
      const grid = document.getElementById(`${cat}-grid`);
      if (!grid) return;

      let gridHtml = '';
      Object.keys(productsDb).forEach(key => {
        const prod = productsDb[key];
        if (prod.category === cat) {
          gridHtml += `
            <div class="product-card" data-product="${key}">
              <div class="product-image-wrapper">
                <img src="${prod.image}" alt="${key}" class="product-image">
              </div>
              <div class="product-card-meta" style="display: flex; justify-content: space-between; padding: 0.5rem 1rem 0; font-size: 0.85rem; color: var(--text-cream); pointer-events: none;">
                <span>${prod.weight || ''}</span>
                <strong style="color: var(--primary-pink); font-family: var(--font-heading); font-size: 0.95rem;">${prod.price}</strong>
              </div>
              <button class="product-card-btn">${key}</button>
            </div>
          `;
        }
      });
      grid.innerHTML = gridHtml;
    });

    // 1. Dynamic category switcher tabs
    const categoryTabs = document.querySelectorAll('.category-tab');
    const categoryBlocks = document.querySelectorAll('.category-block');

    function filterCategory(categoryName) {
      // Toggle active state on tabs
      categoryTabs.forEach(tab => {
        if (tab.getAttribute('data-category') === categoryName) {
          tab.classList.add('active');
          tab.setAttribute('aria-selected', 'true');
        } else {
          tab.classList.remove('active');
          tab.setAttribute('aria-selected', 'false');
        }
      });

      // Show/Hide category blocks with smooth scroll or display
      categoryBlocks.forEach(block => {
        const blockCategory = block.getAttribute('data-category-block');
        if (categoryName === 'all' || blockCategory === categoryName) {
          block.style.display = 'block';
          setTimeout(() => { block.style.opacity = '1'; }, 50);
        } else {
          block.style.opacity = '0';
          block.style.display = 'none';
        }
      });
    }

    categoryTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const category = tab.getAttribute('data-category');
        filterCategory(category);
        
        // Update URL query parameter silently so refresh preserves view
        const newUrl = window.location.protocol + "//" + window.location.host + window.location.pathname + '?category=' + category;
        window.history.pushState({ path: newUrl }, '', newUrl);
      });
    });

    // 2. Read category query parameter on page load
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get('category');
    if (categoryParam) {
      filterCategory(categoryParam);
    } else {
      filterCategory('all');
    }

    // 3. Product Quick View Modal Populating and Control
    const modal = document.getElementById('product-modal');
    const modalClose = document.getElementById('modal-close');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const modalDesc = document.getElementById('modal-desc');
    const modalIngredients = document.getElementById('modal-ingredients');
    const modalAllergens = document.getElementById('modal-allergens');
    const modalWeight = document.getElementById('modal-weight');
    const qtyInput = document.getElementById('qty-input');
    const qtyMinus = document.getElementById('qty-minus');
    const qtyPlus = document.getElementById('qty-plus');
    const modalAddToListBtn = document.getElementById('modal-add-to-list-btn');

    // Open Modal when clicking on any product card
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
      const openModalHandler = (e) => {
        e.preventDefault();
        const productName = card.getAttribute('data-product');
        const productInfo = productsDb[productName];
        const cardImgSrc = card.querySelector('img').getAttribute('src');

        if (productInfo) {
          modalImg.setAttribute('src', cardImgSrc);
          modalImg.setAttribute('alt', productName);
          modalTitle.textContent = productName;
          modalPrice.textContent = productInfo.price;
          modalDesc.textContent = productInfo.desc;
          modalIngredients.textContent = productInfo.ingredients;
          modalAllergens.textContent = productInfo.allergens;
          if (modalWeight) {
            modalWeight.textContent = productInfo.weight || '1 piece';
          }

          qtyInput.value = 1;

          modal.classList.add('open');
          modal.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden';
        }
      };

      const cardBtn = card.querySelector('.product-card-btn');
      if (cardBtn) {
        cardBtn.addEventListener('click', openModalHandler);
      }
      const cardImg = card.querySelector('.product-image-wrapper');
      if (cardImg) {
        cardImg.addEventListener('click', openModalHandler);
      }
    });

    // Close Modal Logic
    function closeModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (modalClose) {
      modalClose.addEventListener('click', closeModal);
    }

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closeModal();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });

    // Quantity Selector logic
    if (qtyMinus && qtyPlus && qtyInput) {
      qtyMinus.addEventListener('click', () => {
        let val = parseInt(qtyInput.value) || 1;
        if (val > 1) {
          qtyInput.value = val - 1;
        }
      });

      qtyPlus.addEventListener('click', () => {
        let val = parseInt(qtyInput.value) || 1;
        if (val < 99) {
          qtyInput.value = val + 1;
        }
      });
    }

    if (modalAddToListBtn) {
      modalAddToListBtn.addEventListener('click', () => {
        const productName = modalTitle.textContent;
        const qty = parseInt(qtyInput.value) || 1;
        window.addToList(productName, qty);
        closeModal();
      });
    }
  }

  // --- Adventure Parallax Scrolling & Word Scroller ---
  const adventureSection = document.getElementById('adventure-parallax');
  const wordScroller = document.getElementById('adventure-word-scroller');
  const watermark = document.getElementById('adventure-watermark');

  if (adventureSection && wordScroller) {
    const imgLeft1 = adventureSection.querySelector('.img-left-1');
    const imgLeft2 = adventureSection.querySelector('.img-left-2');
    const imgLeft3 = adventureSection.querySelector('.img-left-3');
    const imgRight1 = adventureSection.querySelector('.img-right-1');
    const imgRight2 = adventureSection.querySelector('.img-right-2');
    const imgRight3 = adventureSection.querySelector('.img-right-3');
    const words = wordScroller.querySelectorAll('.word');
    const wordCount = words.length;

    // Translation config (translateY in vh) for the side images
    const left1Start = 30, left1End = -30, left1RotStart = -3, left1RotEnd = 3;
    const left2Start = 55, left2End = -55, left2RotStart = 4, left2RotEnd = -4;
    const left3Start = 70, left3End = -70, left3RotStart = -2, left3RotEnd = 2;
    const right1Start = 20, right1End = -20, right1RotStart = -4, right1RotEnd = 4;
    const right2Start = 45, right2End = -45, right2RotStart = 2, right2RotEnd = -2;
    const right3Start = 70, right3End = -70, right3RotStart = -5, right3RotEnd = 5;

    // Linear Interpolation (Lerp) variables for high-end scroll smoothing
    let targetProgress = 0;
    let currentProgress = 0;
    let isAnimating = false;

    function renderUpdate(progress) {
      // 1. Move & Tilt the side images
      const curLeft1 = left1Start + progress * (left1End - left1Start);
      const rotLeft1 = left1RotStart + progress * (left1RotEnd - left1RotStart);
      if (imgLeft1) imgLeft1.style.transform = `translateY(${curLeft1}vh) rotate(${rotLeft1}deg)`;

      const curLeft2 = left2Start + progress * (left2End - left2Start);
      const rotLeft2 = left2RotStart + progress * (left2RotEnd - left2RotStart);
      if (imgLeft2) imgLeft2.style.transform = `translateY(${curLeft2}vh) rotate(${rotLeft2}deg)`;

      const curLeft3 = left3Start + progress * (left3End - left3Start);
      const rotLeft3 = left3RotStart + progress * (left3RotEnd - left3RotStart);
      if (imgLeft3) imgLeft3.style.transform = `translateY(${curLeft3}vh) rotate(${rotLeft3}deg)`;

      const curRight1 = right1Start + progress * (right1End - right1Start);
      const rotRight1 = right1RotStart + progress * (right1RotEnd - right1RotStart);
      if (imgRight1) imgRight1.style.transform = `translateY(${curRight1}vh) rotate(${rotRight1}deg)`;

      const curRight2 = right2Start + progress * (right2End - right2Start);
      const rotRight2 = right2RotStart + progress * (right2RotEnd - right2RotStart);
      if (imgRight2) imgRight2.style.transform = `translateY(${curRight2}vh) rotate(${rotRight2}deg)`;

      const curRight3 = right3Start + progress * (right3End - right3Start);
      const rotRight3 = right3RotStart + progress * (right3RotEnd - right3RotStart);
      if (imgRight3) imgRight3.style.transform = `translateY(${curRight3}vh) rotate(${rotRight3}deg)`;

      // 2. Rotate the starburst background watermark
      if (watermark) {
        const rotation = progress * 120; // rotate 120 degrees across scroll
        watermark.style.transform = `rotate(${rotation}deg)`;
      }

      // 3. Smoothly fade, slide, and motion-blur the changing words
      const range = 1 / (wordCount - 1);
      
      words.forEach((word, idx) => {
        const targetP = idx * range;
        const diff = progress - targetP;
        const ratio = Math.abs(diff) / range;
        
        let opacity = 0;
        if (ratio < 0.45) {
          // Plateau zone: Keep text 100% solid & readable in focus center
          opacity = 1;
        } else {
          // Fade zone: Gently dissolve
          const normalizedRatio = Math.min((ratio - 0.45) / 0.55, 1);
          opacity = Math.cos(normalizedRatio * Math.PI / 2);
        }

        // Slight slide translateY (-50px to +50px max)
        const translateY = diff * -50;

        // Scroll-linked motion blur (camera focus simulation)
        // Peaks at 5px blur while moving between states
        const blurAmount = Math.min(Math.abs(diff) * 20, 5);

        word.style.opacity = opacity;
        word.style.transform = `translateY(${translateY}px)`;
        word.style.filter = `blur(${blurAmount}px)`;
        word.style.visibility = opacity === 0 ? 'hidden' : 'visible';
      });
    }

    // High performance continuous render loop
    function animate() {
      const diff = targetProgress - currentProgress;

      if (Math.abs(diff) < 0.0001) {
        currentProgress = targetProgress;
        renderUpdate(currentProgress);
        isAnimating = false;
      } else {
        // Butter-smooth interpolation (8% step per frame)
        currentProgress += diff * 0.08;
        renderUpdate(currentProgress);
        requestAnimationFrame(animate);
      }
    }

    function calculateScrollProgress(instant = false) {
      const rect = adventureSection.getBoundingClientRect();
      const sectionHeight = adventureSection.offsetHeight;
      const viewHeight = window.innerHeight;
      const totalScrollRange = sectionHeight - viewHeight;
      
      if (totalScrollRange <= 0) return;

      let progress = 0;
      if (rect.top > 0) {
        progress = 0;
      } else if (rect.bottom < viewHeight) {
        progress = 1;
      } else {
        progress = -rect.top / totalScrollRange;
      }

      targetProgress = Math.min(Math.max(progress, 0), 1);

      const isInstant = instant === true;
      if (isInstant) {
        currentProgress = targetProgress;
        renderUpdate(currentProgress);
        isAnimating = false;
      } else {
        // Trigger the smoothing loop if it isn't already active
        if (!isAnimating) {
          isAnimating = true;
          requestAnimationFrame(animate);
        }
      }
    }

    // Set initial layout position immediately
    calculateScrollProgress(true);

    // Smooth update on scroll
    window.addEventListener('scroll', () => calculateScrollProgress(false), { passive: true });
    // Instant update on resize (resize should snap immediately to avoid lag)
    window.addEventListener('resize', () => calculateScrollProgress(true), { passive: true });

    // Handle layout shifts from dynamic content & image loading
    // 1. Listen to load events on all images on the page
    document.querySelectorAll('img').forEach(img => {
      if (img.complete) {
        calculateScrollProgress(true);
      } else {
        img.addEventListener('load', () => calculateScrollProgress(true), { passive: true });
      }
    });

    // 2. Observe changes in body height (layout shifts) using ResizeObserver
    if (window.ResizeObserver) {
      const resizeObserver = new ResizeObserver(() => {
        calculateScrollProgress(true);
      });
      resizeObserver.observe(document.body);
    }

    // 3. Fallback staggered timeouts to ensure layout is settled
    window.addEventListener('load', () => calculateScrollProgress(true), { passive: true });
    setTimeout(() => calculateScrollProgress(true), 100);
    setTimeout(() => calculateScrollProgress(true), 300);
    setTimeout(() => calculateScrollProgress(true), 600);
    setTimeout(() => calculateScrollProgress(true), 1200);
  }

  // --- Signature Collection Carousel Logic ---
  const signatureItems = [
    {
      name: "Classic Chocolate Fudge Cake",
      image: "assets/menu-fudge-cake.png",
      ingredient: "Rich Cocoa Fudge",
      size: "8-Inch Round",
      color: "Velvety Chocolate",
      flavor: "Chocolate Ganache"
    },
    {
      name: "Swirled Marble Cake",
      image: "assets/menu-velvet-cake.png",
      ingredient: "Pink & Dark Cocoa",
      size: "Loaf Slice",
      color: "Pink & Swirl",
      flavor: "Vanilla Chocolate"
    },
    {
      name: "Custom Message Brownies",
      image: "assets/menu-cinnamon.png",
      ingredient: "Fudgy Cocoa Base",
      size: "12-Piece Box",
      color: "Gourmet Iced",
      flavor: "Hand-Piped Love"
    },
    {
      name: "Chocolate Tarts",
      image: "assets/menu-tart.png",
      ingredient: "Glossy Dark Ganache",
      size: "Mini Pastry",
      color: "Sprinkled Cocoa",
      flavor: "Chocolate Crisp"
    }
  ];

  let currentSigIndex = 0;
  
  const sigPrevBtn = document.getElementById('sig-prev-btn');
  const sigNextBtn = document.getElementById('sig-next-btn');
  const sigDisplayImg = document.getElementById('sig-display-img');
  const sigIndicator = document.getElementById('sig-indicator');
  const sigProductTitle = document.getElementById('sig-product-title');
  
  const specIngredient = document.getElementById('spec-ingredient');
  const specSize = document.getElementById('spec-size');
  const specColor = document.getElementById('spec-color');
  const specFlavor = document.getElementById('spec-flavor');
  
  const specsLeft = document.getElementById('signature-specs-left');
  const specsRight = document.getElementById('signature-specs-right');

  function updateSignatureCarousel(index) {
    if (index >= signatureItems.length) {
      currentSigIndex = 0;
    } else if (index < 0) {
      currentSigIndex = signatureItems.length - 1;
    } else {
      currentSigIndex = index;
    }

    const item = signatureItems[currentSigIndex];

    // 1. Staggered fade out of text blocks
    if (specsLeft) specsLeft.classList.add('specs-fade-out');
    if (specsRight) specsRight.classList.add('specs-fade-out');
    if (sigProductTitle) sigProductTitle.classList.add('title-fade-out');

    // 2. Scale down the image temporarily to simulate page-depth transition
    if (sigDisplayImg) {
      sigDisplayImg.style.transform = 'scale(0.92)';
      sigDisplayImg.style.opacity = '0.5';
    }

    setTimeout(() => {
      // 3. Update Text content
      if (specIngredient) specIngredient.textContent = item.ingredient;
      if (specSize) specSize.textContent = item.size;
      if (specColor) specColor.textContent = item.color;
      if (specFlavor) specFlavor.textContent = item.flavor;
      if (sigProductTitle) sigProductTitle.textContent = item.name;
      if (sigIndicator) sigIndicator.textContent = `${currentSigIndex + 1}/${signatureItems.length}`;
      if (sigDisplayImg) {
        sigDisplayImg.src = item.image;
        sigDisplayImg.alt = item.name;
      }

      // 4. Staggered fade in of text blocks
      if (specsLeft) specsLeft.classList.remove('specs-fade-out');
      if (specsRight) specsRight.classList.remove('specs-fade-out');
      if (sigProductTitle) sigProductTitle.classList.remove('title-fade-out');

      // 5. Restore image scale and opacity
      if (sigDisplayImg) {
        sigDisplayImg.style.transform = '';
        sigDisplayImg.style.opacity = '';
      }
    }, 300); // matches transition time
  }

  // Bind Navigation Events
  if (sigPrevBtn) {
    sigPrevBtn.addEventListener('click', () => {
      updateSignatureCarousel(currentSigIndex - 1);
    });
  }

  if (sigNextBtn) {
    sigNextBtn.addEventListener('click', () => {
      updateSignatureCarousel(currentSigIndex + 1);
    });
  }

  // --- Testimonial Marquee System ---
  const testimonialTrack = document.getElementById('testimonial-track');
  if (testimonialTrack) {
    const cards = Array.from(testimonialTrack.children);
    cards.forEach(card => {
      const clone = card.cloneNode(true);
      testimonialTrack.appendChild(clone);
    });
  }

  // --- FAQ Accordion System ---
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      const answer = question.nextElementSibling;
      const isAlreadyActive = item.classList.contains('active');

      // Collapse all other open FAQ items for a clean single-open layout
      const activeItems = document.querySelectorAll('.faq-item.active');
      activeItems.forEach(activeItem => {
        if (activeItem !== item) {
          activeItem.classList.remove('active');
          const activeAnswer = activeItem.querySelector('.faq-answer');
          if (activeAnswer) {
            activeAnswer.style.maxHeight = '0px';
          }
          const activeQuest = activeItem.querySelector('.faq-question');
          if (activeQuest) {
            activeQuest.setAttribute('aria-expanded', 'false');
          }
        }
      });

      // Toggle current item
      if (isAlreadyActive) {
        item.classList.remove('active');
        question.setAttribute('aria-expanded', 'false');
        if (answer) {
          answer.style.maxHeight = '0px';
        }
      } else {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
        if (answer) {
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      }
    });
  });

  // --- Cravings Section 3D Tilt Effect ---
  const cravingCards = document.querySelectorAll('.craving-card');

  cravingCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within element
      const y = e.clientY - rect.top;  // y position within element
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Calculate rotation angles (max 12 degrees)
      const rotateX = ((centerY - y) / centerY) * 12;
      const rotateY = ((x - centerX) / centerX) * 12;
      
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // --- Cravings Section Aroma Particle Generator ---
  const aromaContainer = document.getElementById('aroma-container');
  
  function createAromaParticle() {
    if (!aromaContainer) return;
    
    const particle = document.createElement('div');
    particle.classList.add('aroma-particle');
    
    // Random horizontal spawn position
    const randomX = Math.random() * 100;
    particle.style.left = `${randomX}%`;
    
    // Random size (30px to 90px)
    const size = Math.random() * 60 + 30;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    // Random animation duration (6s to 12s)
    const duration = Math.random() * 6 + 6;
    particle.style.animationDuration = `${duration}s`;
    
    // Random drift direction (-80px to 80px)
    const drift = Math.random() * 160 - 80;
    particle.style.setProperty('--drift', `${drift}px`);
    
    aromaContainer.appendChild(particle);
    
    // Remove particle after animation completes to avoid memory leak
    setTimeout(() => {
      particle.remove();
    }, duration * 1000);
  }

  // Spawn a particle every 800ms
  if (aromaContainer) {
    setInterval(createAromaParticle, 800);
    
    // Spawn initial batch
    for (let i = 0; i < 8; i++) {
      setTimeout(createAromaParticle, Math.random() * 5000);
    }
  }

  // --- Newsletter Form Submission ---
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');
  const newsletterBtn = document.getElementById('newsletter-submit-btn');

  // Check if user is already subscribed on load
  const isSubscribed = localStorage.getItem('lisalicious_subscribed') === 'true';
  if (isSubscribed && newsletterEmail && newsletterBtn) {
    newsletterEmail.value = 'Already subscribed!';
    newsletterEmail.disabled = true;
    newsletterBtn.disabled = true;
    const btnSpan = newsletterBtn.querySelector('span');
    if (btnSpan) btnSpan.textContent = 'SUBSCRIBED';
  }

  if (newsletterForm && newsletterEmail && newsletterBtn) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const emailValue = newsletterEmail.value.trim();
      if (!emailValue) return;

      const btnSpan = newsletterBtn.querySelector('span');
      const iconSpinner = newsletterBtn.querySelector('.icon-spinner');
      const iconCheckmark = newsletterBtn.querySelector('.icon-checkmark');

      // 1. Enter Loading State
      if (btnSpan) btnSpan.style.display = 'none';
      if (iconSpinner) iconSpinner.style.display = 'block';
      newsletterBtn.style.pointerEvents = 'none';

      setTimeout(() => {
        // 2. Transition to Success State
        if (iconSpinner) iconSpinner.style.display = 'none';
        if (iconCheckmark) iconCheckmark.style.display = 'block';
        newsletterBtn.style.backgroundColor = '#a8ba68'; // Green highlight color
        newsletterBtn.style.borderColor = '#a8ba68';

        localStorage.setItem('lisalicious_subscribed', 'true');

        setTimeout(() => {
          if (typeof window.showToast === 'function') {
            window.showToast(`Subscribed! Registered ${emailValue} for sweet updates.`);
          }
          
          // Disable form
          newsletterEmail.value = 'Already subscribed!';
          newsletterEmail.disabled = true;
          newsletterBtn.disabled = true;
          newsletterBtn.style.pointerEvents = 'auto';
          if (iconCheckmark) iconCheckmark.style.display = 'none';
          if (btnSpan) {
            btnSpan.textContent = 'SUBSCRIBED';
            btnSpan.style.display = 'block';
          }
          newsletterBtn.style.backgroundColor = ''; // Restore brand styling
          newsletterBtn.style.borderColor = '';
        }, 600);

      }, 1500); // 1.5 seconds artificial loading for satisfying transition
    });
  }

  // --- Floating Back-to-Top Button System ---
  const backToTopBtn = document.getElementById('back-to-top-btn');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('active');
      } else {
        backToTopBtn.classList.remove('active');
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- Contact & Order Page System ---
  const contactFormSection = document.getElementById('contact-form-section');
  if (contactFormSection) {
    // 1. Tab Switcher
    const tabButtons = document.querySelectorAll('.form-tab-btn');
    const inquiryForm = document.getElementById('inquiry-form');
    const orderForm = document.getElementById('order-form');

    // Pre-populate order items field from list if available
    const orderItemsTextarea = document.getElementById('order-items');
    if (orderItemsTextarea) {
      const list = window.getList();
      if (list.length > 0) {
        const formattedList = list.map(item => `- ${item.qty}x ${item.name}`).join('\n');
        orderItemsTextarea.value = formattedList;
      }
    }

    function switchTab(tabId) {
      tabButtons.forEach(btn => {
        const isActive = btn.getAttribute('data-tab') === tabId;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      // Clear any validation error styling when switching tabs
      document.querySelectorAll('.form-field.invalid').forEach(field => {
        field.classList.remove('invalid');
      });

      if (tabId === 'inquiry') {
        inquiryForm.style.display = 'flex';
        orderForm.style.display = 'none';
      } else {
        inquiryForm.style.display = 'none';
        orderForm.style.display = 'flex';
      }

      // Update URL query parameter silently using a robust URL-safe relative path
      const url = new URL(window.location.href);
      url.searchParams.set('type', tabId);
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
    }

    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const tabId = btn.getAttribute('data-tab');
        switchTab(tabId);
      });
    });

    // Read URL parameters on page load to set default tab
    const urlParams = new URLSearchParams(window.location.search);
    const typeParam = urlParams.get('type');
    if (typeParam === 'order') {
      switchTab('order');
    } else {
      switchTab('inquiry');
    }

    // 2. Delivery Method Selector
    const methodPickup = document.getElementById('method-pickup');
    const methodDelivery = document.getElementById('method-delivery');
    const deliveryAddressWrapper = document.getElementById('delivery-address-wrapper');
    const orderAddressInput = document.getElementById('order-address');

    function updateDeliveryFields() {
      if (methodDelivery && methodDelivery.checked) {
        deliveryAddressWrapper.style.display = 'flex';
        orderAddressInput.setAttribute('required', 'true');
      } else {
        deliveryAddressWrapper.style.display = 'none';
        orderAddressInput.removeAttribute('required');
        orderAddressInput.value = '';
        if (orderAddressInput.parentElement) {
          orderAddressInput.parentElement.classList.remove('invalid');
        }
      }
    }

    if (methodPickup && methodDelivery) {
      methodPickup.addEventListener('change', updateDeliveryFields);
      methodDelivery.addEventListener('change', updateDeliveryFields);
    }

    // Set minimum preferred date to today
    const orderDateInput = document.getElementById('order-date');
    if (orderDateInput) {
      const today = new Date();
      const yyyy = today.getFullYear();
      let mm = today.getMonth() + 1;
      let dd = today.getDate();
      if (mm < 10) mm = '0' + mm;
      if (dd < 10) dd = '0' + dd;
      orderDateInput.setAttribute('min', `${yyyy}-${mm}-${dd}`);
    }



    // 5. Success Modal Close & Backdrop Dismissal
    const successModal = document.getElementById('form-success-modal');
    const successModalCloseBtn = document.getElementById('success-modal-close-btn');

    if (successModalCloseBtn && successModal) {
      successModalCloseBtn.addEventListener('click', () => {
        successModal.classList.remove('open');
        successModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      });
    }

    if (successModal) {
      successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
          successModal.classList.remove('open');
          successModal.setAttribute('aria-hidden', 'true');
          document.body.style.overflow = '';
        }
      });
    }

    // Dismiss with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && successModal && successModal.classList.contains('open')) {
        successModal.classList.remove('open');
        successModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
    });

    // Automatically clear validation styling when user edits a field
    const clearValidationErrorOnInput = (form) => {
      if (!form) return;
      const inputs = form.querySelectorAll('input, select, textarea');
      inputs.forEach(input => {
        const handler = () => {
          const parent = input.closest('.form-field');
          if (parent && parent.classList.contains('invalid')) {
            parent.classList.remove('invalid');
          }
        };
        input.addEventListener('input', handler);
        input.addEventListener('change', handler);
      });
    };
    clearValidationErrorOnInput(inquiryForm);
    clearValidationErrorOnInput(orderForm);

    // 6. Inquiry Form Submission Validation & Animation
    inquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;
      const fields = [
        document.getElementById('inquiry-name'),
        document.getElementById('inquiry-email'),
        document.getElementById('inquiry-subject'),
        document.getElementById('inquiry-message')
      ];

      fields.forEach(field => {
        if (!field) return;
        const val = field.value.trim();
        const parent = field.closest('.form-field');
        
        if (field.id === 'inquiry-email') {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!val || !emailRegex.test(val)) {
            if (parent) parent.classList.add('invalid');
            isValid = false;
          } else {
            if (parent) parent.classList.remove('invalid');
          }
        } else {
          if (!val) {
            if (parent) parent.classList.add('invalid');
            isValid = false;
          } else {
            if (parent) parent.classList.remove('invalid');
          }
        }
      });

      if (!isValid) return;

      // Submit Animation
      const submitBtn = inquiryForm.querySelector('.submit-form-btn');
      const btnText = submitBtn.querySelector('.btn-text') || submitBtn;
      const btnSpan = submitBtn.querySelector('.btn-chevrons');
      const spinner = submitBtn.querySelector('.form-spinner');
      
      const originalText = btnText.textContent;
      btnText.textContent = "SENDING...";
      if (btnSpan) btnSpan.style.display = 'none';
      if (spinner) spinner.style.display = 'block';
      submitBtn.style.pointerEvents = 'none';

      setTimeout(() => {
        // Reset button
        btnText.textContent = originalText;
        if (btnSpan) btnSpan.style.display = 'inline-flex';
        if (spinner) spinner.style.display = 'none';
        submitBtn.style.pointerEvents = 'auto';

        // Show Success Modal
        document.getElementById('success-title').textContent = "MESSAGE SENT!";
        document.getElementById('success-message').textContent = `Thank you, ${fields[0].value.trim()}! We have received your inquiry regarding our "${fields[2].options[fields[2].selectedIndex].text}". Our baking team will get in touch with you shortly.`;
        successModal.classList.add('open');
        successModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        // Reset Form
        inquiryForm.reset();
      }, 1500);
    });

    // 7. Order Form Submission Validation & Animation
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;
      const fields = [
        document.getElementById('order-name'),
        document.getElementById('order-email'),
        document.getElementById('order-phone'),
        document.getElementById('order-time'),
        document.getElementById('order-items')
      ];

      // If delivery is selected, validate address
      if (methodDelivery && methodDelivery.checked) {
        fields.push(orderAddressInput);
      }

      fields.forEach(field => {
        if (!field) return;
        const val = field.value.trim();
        const parent = field.closest('.form-field');
        
        if (field.id === 'order-email') {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!val || !emailRegex.test(val)) {
            if (parent) parent.classList.add('invalid');
            isValid = false;
          } else {
            if (parent) parent.classList.remove('invalid');
          }
        } else {
          if (!val) {
            if (parent) parent.classList.add('invalid');
            isValid = false;
          } else {
            if (parent) parent.classList.remove('invalid');
          }
        }
      });

      // Special Date & Past-Validation
      const dateField = document.getElementById('order-date');
      if (dateField) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const selectedDate = new Date(dateField.value);
        selectedDate.setHours(0, 0, 0, 0);
        
        const parent = dateField.closest('.form-field');
        const errorMsg = parent ? parent.querySelector('.field-error-msg') : null;
        
        if (!dateField.value) {
          if (parent) parent.classList.add('invalid');
          if (errorMsg) errorMsg.textContent = "Please choose a date";
          isValid = false;
        } else if (selectedDate < today) {
          if (parent) parent.classList.add('invalid');
          if (errorMsg) errorMsg.textContent = "Date cannot be in the past";
          isValid = false;
        } else {
          if (parent) parent.classList.remove('invalid');
        }
      }

      if (!isValid) return;

      // Submit Animation
      const submitBtn = orderForm.querySelector('.submit-form-btn');
      const btnText = submitBtn.querySelector('.btn-text') || submitBtn;
      const btnSpan = submitBtn.querySelector('.btn-chevrons');
      const spinner = submitBtn.querySelector('.form-spinner');
      
      const originalText = btnText.textContent;
      btnText.textContent = "PLACING ORDER...";
      if (btnSpan) btnSpan.style.display = 'none';
      if (spinner) spinner.style.display = 'block';
      submitBtn.style.pointerEvents = 'none';

      setTimeout(() => {
        // Reset button
        btnText.textContent = originalText;
        if (btnSpan) btnSpan.style.display = 'inline-flex';
        if (spinner) spinner.style.display = 'none';
        submitBtn.style.pointerEvents = 'auto';

        // Format Date beautifully
        let formattedDate = dateField.value;
        if (dateField.value) {
          const dateParts = dateField.value.split('-');
          if (dateParts.length === 3) {
            const dateObj = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
            if (!isNaN(dateObj.getTime())) {
              formattedDate = dateObj.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              });
            }
          }
        }

        // Show Success Modal
        document.getElementById('success-title').textContent = "ORDER PLACED!";
        document.getElementById('success-message').textContent = `Thank you, ${fields[0].value.trim()}! Your order is scheduled for ${formattedDate} during the ${fields[3].options[fields[3].selectedIndex].text} slot. We will email details to ${fields[1].value.trim()}.`;
        successModal.classList.add('open');
        successModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        
        // Reset Form
        orderForm.reset();
        updateDeliveryFields();
        window.clearList();
      }, 1800);
    });
  }

  // --- Immersive Blog Articles Database & Logic ---
  const blogArticlesDb = {
    "sourdough-recipe": {
      title: "The Secret to Our Sourdough",
      category: "RECIPES & SECRETS",
      date: "June 01, 2026",
      readTime: "5 Mins Read",
      image: "assets/menu-sourdough-bread.png",
      content: `
        <p>Sourdough is more than just bread – it is a living craft. At Lisalicious, we treat sourdough with deep reverence. Every single loaf begins with a mature starter culture named "Aurelia," which has been nurtured daily for years to achieve a complex, wild aromatic acidity.</p>
        
        <h3>The Ingredients of Life</h3>
        <p>True sourdough requires only three simple elements: flour, water, and sea salt. The magic happens during fermentation. We use a blend of stone-ground whole wheat and unbleached artisan white flour, mixed at a high hydration level of 78%.</p>
        
        <h3>The Fermentation Timeline</h3>
        <p>After mixing, the dough undergoes a slow bulk fermentation. Over 4 hours, we perform "stretch and folds" every 30 minutes to develop the gluten matrix gently. This keeps the crumb structure airy and prevents the dough from flattening out. The dough is then shaped and placed in cane banneton baskets to ferment overnight for 16 hours in a cold retarder at 4°C. This long, cold sleep is what locks in the signature blistered crust and rich lactic acidity.</p>
        
        <h3>Interactive Sourdough Hydration Calculator</h3>
        <p>Want to bake Sourdough at home? Master your dough hydration using the calculator in the sidebar. Adjust the water and flour sliders to find your target hydration percentage, and salt weight will automatically calculate to match!</p>
      `,
      widgetType: "hydration-calculator"
    },
    "chocolate-science": {
      title: "The Chemistry of Chocolate Fudge",
      category: "BAKING SCIENCE",
      date: "May 28, 2026",
      readTime: "6 Mins Read",
      image: "assets/menu-fudge-cake.png",
      content: `
        <p>What makes a chocolate fudge cake melt-in-your-mouth versus crumbly or dry? The answer lies in structural chemistry. In this article, we look at the physics of cocoa fats, emulsifiers, and moisture control.</p>
        
        <h3>The Crystallization of Cocoa Butter</h3>
        <p>Cocoa butter can crystallize into six different polymorphic forms (Form I to Form VI). Only Form V crystals (beta crystals) provide that shiny finish, firm snap, and smooth melt at body temperature (34°C). When making our signature chocolate fudge cake, we temper our dark Belgian chocolate precisely to maximize Form V crystal formation before folding it into the cake batter.</p>
        
        <h3>Fat Emulsification</h3>
        <p>Fudge is essentially a fat-in-water emulsion. To keep it glossy and smooth, fat droplets must remain suspended. We utilize high-quality organic eggless condensed milk containing natural proteins that act as emulsifiers, binding cocoa butter fats with the water from fresh cream. If the emulsion breaks, the oils separate, causing dry or oily fudge. We mix the batter at exactly 45°C to achieve a perfect, stable emulsion.</p>
        
        <h3>Checklist: Fudge Cake Ingredients</h3>
        <p>Check the ingredients we use in the kitchen in the sidebar. You can bookmark or check them off as you read!</p>
      `,
      widgetType: "fudge-checklist"
    },
    "bakery-culture": {
      title: "A Day in the Life of a Pastry Chef",
      category: "BAKERY LIFE",
      date: "May 15, 2026",
      readTime: "4 Mins Read",
      image: "assets/menu-pastry.png",
      content: `
        <p>Have you ever wondered what happens behind the closed doors of our bakery before the sun rises? The life of a pastry chef is governed by temperature, timing, and passion.</p>
        
        <h3>The 4:00 AM Pre-Heat</h3>
        <p>The day starts in pitch blackness. At 4:00 AM, the kitchen lights flick on, and our large deck ovens are pre-heated. First in line are our sourdough loaves, which have spent 16 hours fermenting in cold storage. They need a blazing oven at 245°C with heavy steam injection to achieve their thick, crispy crust.</p>
        
        <h3>The Lamination Dance</h3>
        <p>By 5:30 AM, the temperature-controlled pastry room is cooled to a crisp 16°C. This is crucial for laminating croissant dough. Butter blocks are rolled out and folded between layers of yeast dough. If the room is too warm, the butter melts into the dough, ruining the flaky layers. We fold, chill, and roll in a precise sequence to create exactly 27 layers of flaky goodness.</p>
        
        <h3>The Final Touch</h3>
        <p>By 8:00 AM, the sweet aroma of freshly baked croissants, cinnamon danishes, and tarts fills the air. The doors open, and our chefs apply the final touches: a dust of powdered sugar, a glaze of apricot syrup, or fresh raspberries on our chocolate tarts. The kitchen never sleeps, but the first bite makes every early morning worth it.</p>
      `,
      widgetType: "none"
    },
    "cardamom-magic": {
      title: "The Magic of Organic Cardamom",
      category: "RECIPES & SECRETS",
      date: "May 10, 2026",
      readTime: "4 Mins Read",
      image: "assets/menu-milk-loaf.png",
      content: `
        <p>Cardamom, often called the "Queen of Spices," plays a foundational role in Lisalicious. We use organic green cardamom pods imported from the Western Ghats of India to infuse warmth and herbal complexity into our signature sweet and savory bakes.</p>
        
        <h3>Aromatic Chemistry</h3>
        <p>Cardamom contains high amounts of cineole and limonene. Cineole is responsible for the refreshing, cooling, and camphor-like herbal notes, while limonene adds a bright citrus hint. Together, they create a flavor profile that cuts through the rich fat of butter and cream, adding depth to otherwise heavy desserts.</p>
        
        <h3>The Crushing Ritual</h3>
        <p>To preserve these delicate oils, we never purchase pre-ground cardamom powder. Exposure to air causes the aromatic cineole to evaporate within days. Instead, our chefs manually crush organic green pods using a traditional brass mortar and pestle just minutes before infusing them into fresh cream or folding them into the dough of our hot patties.</p>
      `,
      widgetType: "none"
    }
  };

  // Preloader and modal binding for blog page
  const blogFilters = document.querySelectorAll('.blog-filter-btn');
  const blogCards = document.querySelectorAll('.blog-card');
  const storyModal = document.getElementById('story-immersive-modal');
  const storyCloseBtn = document.getElementById('story-modal-close');
  const storyProgressBar = document.getElementById('story-progress-bar');
  const storyScrollArea = document.querySelector('.story-modal-scroll-area');
  const storyTrackerTitle = document.getElementById('story-tracker-title');

  // Blog Category Filtering logic
  if (blogFilters && blogFilters.length > 0) {
    blogFilters.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        
        // Active button toggle
        blogFilters.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Card animation show/hide
        blogCards.forEach(card => {
          const cat = card.getAttribute('data-category');
          if (filter === 'all' || cat === filter) {
            card.style.display = 'flex';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        });

        // Silently update address bar query param
        const newUrl = window.location.protocol + "//" + window.location.host + window.location.pathname + '?filter=' + filter;
        window.history.pushState({ path: newUrl }, '', newUrl);
      });
    });

    // Check filter URL query parameter on load
    const urlParams = new URLSearchParams(window.location.search);
    const filterParam = urlParams.get('filter');
    if (filterParam) {
      const targetFilterBtn = document.querySelector(`.blog-filter-btn[data-filter="${filterParam}"]`);
      if (targetFilterBtn) {
        targetFilterBtn.click();
      }
    }
  }

  // Open Immersive Story modal logic
  if (blogCards && blogCards.length > 0 && storyModal) {
    blogCards.forEach(card => {
      const openBtn = card.querySelector('.blog-read-btn');
      const openHandler = () => {
        const postId = card.getAttribute('data-post-id');
        const article = blogArticlesDb[postId];
        if (!article) return;

        // Populate elements
        document.getElementById('story-modal-bg-blur').style.backgroundImage = `url('${article.image}')`;
        document.getElementById('story-hero-img').src = article.image;
        document.getElementById('story-hero-img').alt = article.title;
        document.getElementById('story-detail-category').textContent = article.category;
        document.getElementById('story-detail-title').textContent = article.title;
        document.getElementById('story-detail-date').textContent = article.date;
        document.getElementById('story-detail-readtime').textContent = article.readTime;
        document.getElementById('story-body-text').innerHTML = article.content;
        storyTrackerTitle.textContent = article.title;

        // Reset progress bar & scroll positions
        storyProgressBar.style.width = '0%';
        if (storyScrollArea) storyScrollArea.scrollTop = 0;

        // Render Widget Sidebar Box
        const widgetBox = document.getElementById('story-sidebar-widget');
        if (widgetBox) {
          if (article.widgetType === 'hydration-calculator') {
            widgetBox.style.display = 'block';
            widgetBox.innerHTML = `
              <h3>BAKERY HYDRATION CALC</h3>
              <div class="hydration-calculator-widget">
                <div class="calc-group">
                  <label>Flour Weight: <span id="calc-flour-val">500g</span></label>
                  <input type="range" class="calc-slider" id="calc-flour" min="200" max="2000" step="50" value="500">
                </div>
                <div class="calc-group">
                  <label>Water Weight: <span id="calc-water-val">390g</span></label>
                  <input type="range" class="calc-slider" id="calc-water" min="100" max="1800" step="10" value="390">
                </div>
                <div class="calc-result-box">
                  <div class="calc-result-title">DOUGH HYDRATION</div>
                  <div class="calc-result-value" id="calc-hydration-pct">78%</div>
                  <div class="calc-result-note">Salt weight (2%): <strong id="calc-salt-val">10g</strong></div>
                </div>
              </div>
            `;
            bindHydrationCalc();
          } else if (article.widgetType === 'fudge-checklist') {
            widgetBox.style.display = 'block';
            widgetBox.innerHTML = `
              <h3>FUDGE INGREDIENTS</h3>
              <ul class="ingredient-checklist">
                <li class="ingredient-check-item">
                  <input type="checkbox" id="chk-chocolate">
                  <span>Belgian Dark Chocolate (70%)</span>
                </li>
                <li class="ingredient-check-item">
                  <input type="checkbox" id="chk-milk">
                  <span>Organic Condensed Milk</span>
                </li>
                <li class="ingredient-check-item">
                  <input type="checkbox" id="chk-cream">
                  <span>Fresh Double Cream</span>
                </li>
                <li class="ingredient-check-item">
                  <input type="checkbox" id="chk-vanilla">
                  <span>Madagascar Vanilla Bean</span>
                </li>
              </ul>
              <button class="btn btn-secondary" id="add-recipe-ingredients-btn" style="width: 100%; font-size: 0.8rem; justify-content: center; padding: 0.6rem 0;">
                ADD INGREDIENTS TO LIST
              </button>
            `;
            bindIngredientsChecklist();
          } else {
            widgetBox.style.display = 'none';
          }
        }

        // Show Modal
        storyModal.classList.add('open');
        storyModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      };

      if (openBtn) openBtn.addEventListener('click', openHandler);
      const imgWrapper = card.querySelector('.blog-card-image-wrapper');
      if (imgWrapper) imgWrapper.addEventListener('click', openHandler);
    });
  }

  // Close Immersive Story Modal logic
  function closeStoryModal() {
    if (storyModal) {
      storyModal.classList.remove('open');
      storyModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  if (storyCloseBtn) {
    storyCloseBtn.addEventListener('click', closeStoryModal);
  }

  // Track Reading Progress Scroll percentage
  if (storyScrollArea && storyProgressBar) {
    storyScrollArea.addEventListener('scroll', () => {
      const scrollHeight = storyScrollArea.scrollHeight - storyScrollArea.clientHeight - 64; // subtract offset height
      if (scrollHeight > 0) {
        const scrolled = (storyScrollArea.scrollTop / scrollHeight) * 100;
        storyProgressBar.style.width = Math.min(Math.max(scrolled, 0), 100) + '%';
      }
    }, { passive: true });
  }

  // Hydration Calculator Logic binding
  function bindHydrationCalc() {
    const flourInput = document.getElementById('calc-flour');
    const waterInput = document.getElementById('calc-water');
    const flourVal = document.getElementById('calc-flour-val');
    const waterVal = document.getElementById('calc-water-val');
    const hydrationPct = document.getElementById('calc-hydration-pct');
    const saltVal = document.getElementById('calc-salt-val');

    function calculate() {
      const flour = parseFloat(flourInput.value);
      const water = parseFloat(waterInput.value);
      
      flourVal.textContent = flour + 'g';
      waterVal.textContent = water + 'g';
      
      const hydration = Math.round((water / flour) * 100);
      hydrationPct.textContent = hydration + '%';
      
      const salt = Math.round(flour * 0.02);
      saltVal.textContent = salt + 'g';
    }

    if (flourInput && waterInput) {
      flourInput.addEventListener('input', calculate);
      waterInput.addEventListener('input', calculate);
    }
  }

  // Ingredients Checklist checklist interaction
  function bindIngredientsChecklist() {
    const items = document.querySelectorAll('.ingredient-check-item');
    items.forEach(item => {
      const chk = item.querySelector('input[type="checkbox"]');
      if (chk) {
        chk.addEventListener('change', () => {
          if (chk.checked) {
            item.classList.add('checked');
          } else {
            item.classList.remove('checked');
          }
        });
      }
    });

    const addIngredientsBtn = document.getElementById('add-recipe-ingredients-btn');
    if (addIngredientsBtn) {
      addIngredientsBtn.addEventListener('click', () => {
        // Add Belgian chocolate, condensed milk, and fresh double cream to list
        window.addToList("Belgian Dark Chocolate (70%)", 1);
        window.addToList("Organic Condensed Milk", 1);
        window.addToList("Fresh Double Cream", 1);
        
        if (typeof window.showToast === 'function') {
          window.showToast("Recipe ingredients added to your order list!");
        }
      });
    }
  }

  // Story Share Action
  const shareBtn = document.getElementById('story-action-share');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      const tempInput = document.createElement('input');
      tempInput.value = window.location.href;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);

      if (typeof window.showToast === 'function') {
        window.showToast("Copied article link to clipboard!");
      } else {
        alert("Link copied to clipboard!");
      }
    });
  }

  // Story Print Action
  const printBtn = document.getElementById('story-action-print');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

});



