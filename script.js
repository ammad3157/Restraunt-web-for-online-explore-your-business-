// Enter the restaurant WhatsApp number with country code, digits only (example: 923001234567).
const WHATSAPP_NUMBER = "92";

const menuItems = [
    { id: "chicken-biryani", name: "Chicken Biryani", category: "Biryani", emoji: "🍛", description: "Fragrant basmati rice, tender chicken & our signature masala.", popular: true, portions: [{ name: "Single", price: 450 }, { name: "Family", price: 1650 }] },
    { id: "beef-biryani", name: "Beef Biryani", category: "Biryani", emoji: "🍲", description: "Slow-cooked beef layered with aromatic, masala-kissed rice.", portions: [{ name: "Single", price: 550 }, { name: "Family", price: 1950 }] },
    { id: "chicken-karahi", name: "Chicken Karahi", category: "Desi", emoji: "🍗", description: "A classic tomato karahi finished with ginger & green chilli.", popular: true, portions: [{ name: "Half", price: 950 }, { name: "Full", price: 1750 }] },
    { id: "chicken-handi", name: "Creamy Chicken Handi", category: "Desi", emoji: "🥘", description: "Rich, creamy handi with freshly ground spices.", portions: [{ name: "Half", price: 1050 }, { name: "Full", price: 1950 }] },
    { id: "seekh-kebab", name: "Seekh Kebab", category: "BBQ", emoji: "🍢", description: "Smoky, juicy beef kebabs straight off the grill.", portions: [{ name: "2 pieces", price: 350 }, { name: "4 pieces", price: 650 }] },
    { id: "chicken-tikka", name: "Chicken Tikka", category: "BBQ", emoji: "🍗", description: "Chargrilled chicken marinated in our house spices.", portions: [{ name: "Half", price: 550 }, { name: "Full", price: 1050 }] },
    { id: "malai-boti", name: "Malai Boti", category: "BBQ", emoji: "🍡", description: "Tender chicken bites in a creamy, mild marinade.", portions: [{ name: "Half", price: 650 }, { name: "Full", price: 1200 }] },
    { id: "zinger-burger", name: "Zinger Burger", category: "Burgers", emoji: "🍔", description: "Crispy chicken, crunchy lettuce & our signature sauce.", popular: true, portions: [{ name: "Single", price: 650 }, { name: "With fries", price: 850 }] },
    { id: "beef-burger", name: "Smoky Beef Burger", category: "Burgers", emoji: "🍔", description: "Juicy beef patty, melted cheese & smoky house sauce.", portions: [{ name: "Single", price: 750 }, { name: "With fries", price: 950 }] },
    { id: "chicken-pizza", name: "Chicken Tikka Pizza", category: "Pizza", emoji: "🍕", description: "Tikka chicken, peppers & plenty of melty cheese.", portions: [{ name: "Small", price: 850 }, { name: "Medium", price: 1450 }, { name: "Large", price: 2050 }] },
    { id: "fajita-pizza", name: "Fajita Pizza", category: "Pizza", emoji: "🍕", description: "Zesty fajita chicken, capsicum, onion & cheese.", portions: [{ name: "Small", price: 850 }, { name: "Medium", price: 1450 }, { name: "Large", price: 2050 }] },
    { id: "chicken-roll", name: "Chicken Paratha Roll", category: "Snacks", emoji: "🌯", description: "Spiced chicken wrapped in a flaky, golden paratha.", portions: [{ name: "Single", price: 350 }] },
    { id: "fries", name: "Masala Fries", category: "Sides", emoji: "🍟", description: "Crispy golden fries tossed in our chatpata masala.", portions: [{ name: "Regular", price: 250 }, { name: "Large", price: 400 }] },
    { id: "naan", name: "Garlic Naan", category: "Sides", emoji: "🫓", description: "Freshly baked naan brushed with garlic butter.", portions: [{ name: "Each", price: 100 }, { name: "Basket of 4", price: 350 }] },
    { id: "raita", name: "Mint Raita", category: "Sides", emoji: "🥣", description: "Cool, creamy yoghurt with fresh mint & a hint of spice.", portions: [{ name: "Regular", price: 100 }] },
    { id: "gulab-jamun", name: "Gulab Jamun", category: "Desserts", emoji: "🍮", description: "Soft, syrup-soaked bites of a much-loved classic.", portions: [{ name: "2 pieces", price: 180 }, { name: "4 pieces", price: 330 }] },
    { id: "kheer", name: "Kheer", category: "Desserts", emoji: "🍨", description: "Slow-cooked rice pudding with cardamom & pistachio.", portions: [{ name: "Regular", price: 220 }] },
    { id: "lassi", name: "Sweet Lassi", category: "Drinks", emoji: "🥛", description: "A chilled, creamy yoghurt drink—sweet and refreshing.", portions: [{ name: "Regular", price: 180 }, { name: "Large", price: 280 }] },
    { id: "soft-drink", name: "Soft Drink", category: "Drinks", emoji: "🥤", description: "Ice-cold and fizzy. The perfect sidekick to any meal.", portions: [{ name: "Can", price: 120 }, { name: "1.5L bottle", price: 250 }] },
    { id: "family-feast", name: "Family Feast", category: "Deals", emoji: "🍗🍚🥤", dealLabel: "THE FAMILY FAVOURITE", description: "Chicken biryani for 4, 4 seekh kebabs & 1.5L drink.", portions: [{ name: "Serves 4", price: 2499 }] },
    { id: "solo-treat", name: "Solo Treat", category: "Deals", emoji: "🍔🍟", dealLabel: "LUNCH, SORTED", description: "Zinger burger, fries & a chilled drink.", portions: [{ name: "Single deal", price: 899 }] }
];

const foodPhotos = {
    "chicken-biryani": "photo-1589302168068-964664d93dc0",
    "beef-biryani": "photo-1563379091339-03246963d51a",
    "chicken-karahi": "photo-1603894584373-5ac82b2ae398",
    "chicken-handi": "photo-1585937421612-70a008356fbe",
    "seekh-kebab": "photo-1555939594-58d7cb561ad1",
    "chicken-tikka": "photo-1599487488170-d11ec9c172f0",
    "malai-boti": "photo-1544025162-d76694265947",
    "zinger-burger": "photo-1568901346375-23c9450c58cd",
    "beef-burger": "photo-1550547660-d9450f859349",
    "chicken-pizza": "photo-1513104890138-7c749659a591",
    "fajita-pizza": "photo-1579751626657-72bc17010498",
    "chicken-roll": "photo-1626700051175-6818013e1d4f",
    "fries": "photo-1573080496219-bb080dd4f877",
    "naan": "photo-1601050690597-df0568f70950",
    "raita": "photo-1488477181946-6428a0291777",
    "gulab-jamun": "photo-1578985545062-69928b1d9587",
    "kheer": "photo-1488477181946-6428a0291777",
    "lassi": "photo-1553530666-ba11a7da3888",
    "soft-drink": "photo-1544145945-f90425340c7e",
    "family-feast": "photo-1547592180-85f173990554",
    "solo-treat": "photo-1568901346375-23c9450c58cd"
};
const fallbackFoodPhoto = "photo-1546069901-ba9599a7e63c";

const categories = ["All", ...new Set(menuItems.map((item) => item.category))];
const cart = new Map();
let activeCategory = "All";

const categoryList = document.querySelector("#category-list");
const menuGrid = document.querySelector("#menu-grid");
const dealsList = document.querySelector("#deals-list");
const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartTotal = document.querySelector("#cart-total");
const checkoutButton = document.querySelector("#checkout-button");
const orderDialog = document.querySelector("#order-dialog");
const whatsappOrderButton = document.querySelector("#whatsapp-order");
const whatsappConfigNote = document.querySelector("#whatsapp-config-note");
const whatsappMenuNote = document.querySelector("#whatsapp-menu-note");

function formatPrice(price) {
    return `Rs ${price.toLocaleString("en-PK")}`;
}

function photoUrl(itemId) {
    const photoId = foodPhotos[itemId] || fallbackFoodPhoto;
    return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=800&q=80`;
}

function getWhatsAppNumber() {
    const number = WHATSAPP_NUMBER.replace(/\D/g, "");
    return number.length >= 8 && number.length <= 15 ? number : "";
}

function openWhatsAppOrder(item, portionIndex) {
    const phoneNumber = getWhatsAppNumber();
    if (!phoneNumber) return;

    const portion = item.portions[portionIndex];
    const message = `Assalamu alaikum! I would like to order:\n1 x ${item.name} (${portion.name}) - ${formatPrice(portion.price)}`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
}

function whatsappIcon() {
    return '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 .8A15 15 0 0 0 3.1 23.5L1 31l7.7-2A15.1 15.1 0 1 0 16 .8Zm0 27.5a12.4 12.4 0 0 1-6.3-1.7l-.5-.3-4.6 1.2 1.2-4.5-.3-.5A12.4 12.4 0 1 1 16 28.3Zm6.8-9.3c-.4-.2-2.2-1.1-2.6-1.2-.3-.1-.6-.2-.8.2s-.9 1.2-1.1 1.4c-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7.4-.7c.1-.2 0-.5 0-.7s-.8-2-.9-2.7c-.3-.7-.5-.7-.8-.7h-.7c-.2 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.5 1.5 3.7c.2.3 2.6 4 6.2 5.5.9.4 1.6.6 2.1.7.9.3 1.7.2 2.3.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.1-.4-.3-.8-.5Z"/></svg>';
}

function renderCategories() {
    categoryList.innerHTML = categories.map((category) => `
        <button class="category-button${category === activeCategory ? " active" : ""}" type="button" aria-pressed="${category === activeCategory}" data-category="${category}">${category}</button>
    `).join("");
}

function renderMenu() {
    const visibleItems = activeCategory === "All"
        ? menuItems
        : menuItems.filter((item) => item.category === activeCategory);

    menuGrid.innerHTML = visibleItems.length ? visibleItems.map((item) => {
        const portion = item.portions[0];
        const portionOptions = item.portions.map((option, index) =>
            `<option value="${index}">${option.name}</option>`
        ).join("");

        return `
            <article class="menu-card" data-menu-item="${item.id}">
                <div class="menu-card-top" style="--card-tint: ${item.category === "Deals" ? "#f5e8d8" : "#f6eee1"}">
                    ${item.popular ? '<span class="popular-tag">HOUSE FAVOURITE</span>' : ""}
                    <img class="food-photo" src="${photoUrl(item.id)}" alt="${item.name}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='https://images.unsplash.com/${fallbackFoodPhoto}?auto=format&fit=crop&w=800&q=80'">
                </div>
                <div class="menu-card-body">
                    <h3>${item.name}</h3>
                    <p class="menu-card-description">${item.description}</p>
                    <div class="menu-card-bottom">
                        <span class="price-box"><small>Rs</small><strong data-price>${portion.price.toLocaleString("en-PK")}</strong></span>
                        ${item.portions.length > 1 ? `<select class="portion-select" aria-label="${item.name} portion">${portionOptions}</select>` : `<span class="portion-select">${portion.name}</span>`}
                        <button class="add-button" type="button" aria-label="Add ${item.name} to order" data-add="${item.id}" data-portion="0">+</button>
                    </div>
                    <button class="item-whatsapp" type="button" data-whatsapp-item="${item.id}" data-portion="0"${getWhatsAppNumber() ? "" : " disabled"}>${whatsappIcon()} Order this item on WhatsApp</button>
                </div>
            </article>
        `;
    }).join("") : '<p class="no-items">There are no items in this category just yet.</p>';
}

function renderDeals() {
    const deals = menuItems.filter((item) => item.category === "Deals");
    dealsList.innerHTML = deals.map((deal, index) => `
        <article class="deal-card${index % 2 === 1 ? " deal-card-small" : ""}">
            <span class="deal-tag">${deal.dealLabel || "TODAY'S DEAL"}</span>
            <img class="deal-photo" src="${photoUrl(deal.id)}" alt="${deal.name}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='https://images.unsplash.com/${fallbackFoodPhoto}?auto=format&fit=crop&w=800&q=80'">
            <h3>${deal.name}</h3>
            <p>${deal.description}</p>
            <div class="deal-bottom"><strong>${formatPrice(deal.portions[0].price)}</strong><button class="deal-order" type="button" data-deal="${deal.id}">ADD TO ORDER +</button></div>
            <button class="item-whatsapp deal-whatsapp" type="button" data-whatsapp-item="${deal.id}" data-portion="0"${getWhatsAppNumber() ? "" : " disabled"}>${whatsappIcon()} Order this deal on WhatsApp</button>
        </article>
    `).join("");
}

function addToCart(item, portionIndex) {
    const portion = item.portions[portionIndex];
    const key = `${item.id}-${portionIndex}`;
    const existing = cart.get(key);

    cart.set(key, {
        id: item.id,
        name: item.name,
        portion: portion.name,
        price: portion.price,
        quantity: existing ? existing.quantity + 1 : 1
    });
    renderCart();
}

function renderCart() {
    const entries = [...cart.entries()];
    const totalQuantity = entries.reduce((sum, [, item]) => sum + item.quantity, 0);
    const totalPrice = entries.reduce((sum, [, item]) => sum + item.price * item.quantity, 0);

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = formatPrice(totalPrice);
    checkoutButton.disabled = entries.length === 0;

    if (entries.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart"><span aria-hidden="true">🍽️</span><p>Your table is waiting.</p><small>Add something delicious to get started.</small></div>';
        return;
    }

    cartItems.innerHTML = entries.map(([key, item]) => `
        <div class="cart-row">
            <div><div class="cart-row-name">${item.name}</div><div class="cart-row-meta">${item.portion}</div></div>
            <div class="cart-row-price">${formatPrice(item.price * item.quantity)}</div>
            <div class="quantity-control" aria-label="${item.name} quantity">
                <button type="button" aria-label="Remove one ${item.name}" data-quantity="-1" data-key="${key}">−</button>
                <span>${item.quantity}</span>
                <button type="button" aria-label="Add one ${item.name}" data-quantity="1" data-key="${key}">+</button>
            </div>
        </div>
    `).join("");
}

function renderOrderSummary() {
    const entries = [...cart.values()];
    const totalPrice = entries.reduce((sum, item) => sum + item.price * item.quantity, 0);
    document.querySelector("#dialog-order").innerHTML = entries.map((item) => `
        <div class="dialog-line">
            <span>${item.quantity} × ${item.name} <small>(${item.portion})</small></span>
            <span>${formatPrice(item.price * item.quantity)}</span>
        </div>
    `).join("");
    document.querySelector("#dialog-total").textContent = formatPrice(totalPrice);
    const hasFullNumber = Boolean(getWhatsAppNumber());
    whatsappOrderButton.disabled = !hasFullNumber;
    whatsappConfigNote.hidden = hasFullNumber;
    orderDialog.showModal();
}

categoryList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    renderCategories();
    renderMenu();
});

menuGrid.addEventListener("change", (event) => {
    if (!event.target.matches(".portion-select")) return;
    const card = event.target.closest("[data-menu-item]");
    const item = menuItems.find((menuItem) => menuItem.id === card.dataset.menuItem);
    const portionIndex = Number(event.target.value);
    card.querySelector("[data-price]").textContent = item.portions[portionIndex].price.toLocaleString("en-PK");
    card.querySelector("[data-add]").dataset.portion = portionIndex;
    card.querySelector("[data-whatsapp-item]").dataset.portion = portionIndex;
});

menuGrid.addEventListener("click", (event) => {
    const whatsappButton = event.target.closest("[data-whatsapp-item]");
    if (whatsappButton) {
        const item = menuItems.find((menuItem) => menuItem.id === whatsappButton.dataset.whatsappItem);
        openWhatsAppOrder(item, Number(whatsappButton.dataset.portion));
        return;
    }

    const button = event.target.closest("[data-add]");
    if (!button) return;
    const item = menuItems.find((menuItem) => menuItem.id === button.dataset.add);
    addToCart(item, Number(button.dataset.portion));
});

document.querySelector("#deals").addEventListener("click", (event) => {
    const whatsappButton = event.target.closest("[data-whatsapp-item]");
    if (whatsappButton) {
        const item = menuItems.find((menuItem) => menuItem.id === whatsappButton.dataset.whatsappItem);
        openWhatsAppOrder(item, Number(whatsappButton.dataset.portion));
        return;
    }

    const button = event.target.closest("[data-deal]");
    if (!button) return;
    const deal = menuItems.find((item) => item.id === button.dataset.deal);
    addToCart(deal, 0);
    document.querySelector("#order").scrollIntoView({ behavior: "smooth", block: "nearest" });
});

cartItems.addEventListener("click", (event) => {
    const button = event.target.closest("[data-quantity]");
    if (!button) return;
    const item = cart.get(button.dataset.key);
    item.quantity += Number(button.dataset.quantity);
    if (item.quantity <= 0) cart.delete(button.dataset.key);
    renderCart();
});

checkoutButton.addEventListener("click", renderOrderSummary);
whatsappOrderButton.addEventListener("click", () => {
    const phoneNumber = getWhatsAppNumber();
    if (!phoneNumber) return;

    const lines = [...cart.values()].map((item) =>
        `${item.quantity} x ${item.name} (${item.portion}) - ${formatPrice(item.price * item.quantity)}`
    );
    const total = [...cart.values()].reduce((sum, item) => sum + item.price * item.quantity, 0);
    const message = `Assalamu alaikum! I would like to place this order:\n${lines.join("\n")}\nTotal: ${formatPrice(total)}`;
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
});
renderCategories();
renderMenu();
renderDeals();
renderCart();
whatsappMenuNote.hidden = Boolean(getWhatsAppNumber());