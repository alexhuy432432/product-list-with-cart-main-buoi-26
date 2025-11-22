const products = [
  {
    image: {
      thumbnail: "./assets/images/image-waffle-thumbnail.jpg",
      mobile: "./assets/images/image-waffle-mobile.jpg",
      tablet: "./assets/images/image-waffle-tablet.jpg",
      desktop: "./assets/images/image-waffle-desktop.jpg",
    },
    id: 1,
    name: "Waffle with Berries",
    category: "Waffle",
    price: 6.5,
  },
  {
    image: {
      thumbnail: "./assets/images/image-creme-brulee-thumbnail.jpg",
      mobile: "./assets/images/image-creme-brulee-mobile.jpg",
      tablet: "./assets/images/image-creme-brulee-tablet.jpg",
      desktop: "./assets/images/image-creme-brulee-desktop.jpg",
    },
    id: 2,
    name: "Vanilla Bean Crème Brûlée",
    category: "Crème Brûlée",
    price: 7.0,
  },
  {
    image: {
      thumbnail: "./assets/images/image-macaron-thumbnail.jpg",
      mobile: "./assets/images/image-macaron-mobile.jpg",
      tablet: "./assets/images/image-macaron-tablet.jpg",
      desktop: "./assets/images/image-macaron-desktop.jpg",
    },
    id: 3,
    name: "Macaron Mix of Five",
    category: "Macaron",
    price: 8.0,
  },
  {
    image: {
      thumbnail: "./assets/images/image-tiramisu-thumbnail.jpg",
      mobile: "./assets/images/image-tiramisu-mobile.jpg",
      tablet: "./assets/images/image-tiramisu-tablet.jpg",
      desktop: "./assets/images/image-tiramisu-desktop.jpg",
    },
    id: 4,
    name: "Classic Tiramisu",
    category: "Tiramisu",
    price: 5.5,
  },
  {
    image: {
      thumbnail: "./assets/images/image-baklava-thumbnail.jpg",
      mobile: "./assets/images/image-baklava-mobile.jpg",
      tablet: "./assets/images/image-baklava-tablet.jpg",
      desktop: "./assets/images/image-baklava-desktop.jpg",
    },
    id: 5,
    name: "Pistachio Baklava",
    category: "Baklava",
    price: 4.0,
  },
  {
    image: {
      thumbnail: "./assets/images/image-meringue-thumbnail.jpg",
      mobile: "./assets/images/image-meringue-mobile.jpg",
      tablet: "./assets/images/image-meringue-tablet.jpg",
      desktop: "./assets/images/image-meringue-desktop.jpg",
    },
    id: 6,
    name: "Lemon Meringue Pie",
    category: "Pie",
    price: 5.0,
  },
  {
    image: {
      thumbnail: "./assets/images/image-cake-thumbnail.jpg",
      mobile: "./assets/images/image-cake-mobile.jpg",
      tablet: "./assets/images/image-cake-tablet.jpg",
      desktop: "./assets/images/image-cake-desktop.jpg",
    },
    id: 7,
    name: "Red Velvet Cake",
    category: "Cake",
    price: 4.5,
  },
  {
    image: {
      thumbnail: "./assets/images/image-brownie-thumbnail.jpg",
      mobile: "./assets/images/image-brownie-mobile.jpg",
      tablet: "./assets/images/image-brownie-tablet.jpg",
      desktop: "./assets/images/image-brownie-desktop.jpg",
    },
    id: 8,
    name: "Salted Caramel Brownie",
    category: "Brownie",
    price: 4.5,
  },
  {
    image: {
      thumbnail: "./assets/images/image-panna-cotta-thumbnail.jpg",
      mobile: "./assets/images/image-panna-cotta-mobile.jpg",
      tablet: "./assets/images/image-panna-cotta-tablet.jpg",
      desktop: "./assets/images/image-panna-cotta-desktop.jpg",
    },
    id: 9,
    name: "Vanilla Panna Cotta",
    category: "Panna Cotta",
    price: 6.5,
  },
];

const cart = [];

function renderProducts() {
  const list = document.getElementById("product-list");
  list.innerHTML = products
    .map(
      (p) => `
<div class="col-md-6 col-xl-4">
  <div class="product-card position-relative">

    <div class="img-wrapper position-relative">
      <img src="${p.image.desktop}" class="product-img rounded-4 mb-3" />
      <button class="add-to-cart-btn" onclick="addToCart(${p.id})">
        <img src="/assets/images/icon-add-to-cart.svg" />
        Add to Cart
      </button>
    </div>

    <div class="mt-2 d-flex flex-column gap-1">
      <span class="product-category">${p.category}</span>
      <h6 class="fw-bold m-0">${p.name}</h6>
      <p class="fw-semibold product-price">$${p.price.toFixed(2)}</p>
    </div>

  </div>
</div>`
    )
    .join("");
}
renderProducts(products);
function addToCart(id) {
  if (!cart[id]) {
    cart[id] = 1;
  } else {
    cart[id]++;
  }
  updateCart();
}
function removeItem(id) {
  delete cart[id];
  updateCart();
}
function updateCart() {
  const container = document.getElementById("cart-items"); // hiển thị danh sách sản phẳm trong giỏ hàng
  const cartCount = document.getElementById("cart-count"); // số lượng sản phẩm tổng
  const totalField = document.getElementById("order-total"); // tổng tiền
  const emptyCart = document.getElementById("emptyCart"); // lấy thể div empty cart để ẳn đi
  const totalAndConfirm = document.getElementById("totalAndConfirm");
  const confirmOrderButton = document.getElementById("confirm-order");
  const toastMetion = document.getElementById("toast-metion");
  let total = 0;
  let html = "";
  let count = 0;

  for (const id in cart) {
    const p = products.find((x) => x.id == id);
    const qty = cart[id];
    const t = qty * p.price;
    total += t;
    count += qty;

    html += `<div class="d-flex justify-content-between align-items-center mb-3">
      <div>
        <strong>${p.name}</strong><br />
        <small>${qty}x • $${p.price.toFixed(2)}</small>
      </div>
      <span class="fw-semibold">$${t.toFixed(2)}</span>
      <button class="btn btn-sm btn-danger rounded-circle d-flex justify-content-center align-items-center" 
      style="width:20px;height:20px" 
      onclick="removeItem(${id})">×</button>
    </div>`;
  }
  container.innerHTML = html;
  cartCount.textContent = count;
  totalField.textContent = `$${total.toFixed(2)}`;

  if (count > 0) {
    emptyCart.classList.add("d-none");
    totalAndConfirm.classList.remove("d-none");
    confirmOrderButton.classList.remove("d-none");
    toastMetion.classList.add("d-block");
    toastMetion.classList.add("mp-3");
    toastMetion.classList.add("tex-center");
    toastMetion.classList.add("p-3");
    toastMetion.classList.add("rounded-3");
    toastMetion.style.backgroundColor = "hsl(13, 31%, 94%)";
    toastMetion.innerHTML = `
    <div class="d-flex justify-content-center align-content-center gap-2">
    <img src="/assets/images/icon-carbon-neutral.svg" style="width:20px"/> 
    <span class="m-o" style="font-size:14px"> This is a carbon-neutral</b> delivery</span>
    </div>
    `;
  } else {
    emptyCart.classList.remove("d-none");
    totalAndConfirm.classList.add("d-none");
    confirmOrderButton.classList.add("d-none");
    toastMetion.classList.add("d-none");
  }
}

document.getElementById("confirm-order").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Giỏ hàng đang trống!");
    return;
  }
  showOrderModal();
});

// hàm show modal order
function showOrderModal() {
  const modal = document.getElementById("order-modal");
  const modalItems = document.getElementById("modal-cart-items");
  const modalTotal = document.getElementById("modal-order-total");
  let total = 0;
  let html = "";

  for (const id in cart) {
    const p = products.find((x) => x.id == id);
    const qty = cart[id];
    const t = qty * p.price; //tổng của 1 sản phẩm
    total += t; // tổng của toàn bộ sản phẩm

    html += `
    <div class="d-flex justify-content-between align-items-center mb-3 border-botton pb-3">
    <div class=" d-flex gap-3 align-items-center"
    <img src="${p.image.thumbnail}" class="modal-item-thumbnail">
    <div style="flex: 1; min-width:0"> 
    <span class="fw-bold text-truncate">${p.name} </span>
    </div>
<span class="fw-bold" style="color:hsl(14, 86%, 42%)">${qty}x</span>
<span class="text-muted ms-2" style="color: hsl(7, 20%, 60%)"> $${p.price.toFixed(
      2
    )}x </span> 
     </div>
  </div>
</div>
<span class="fw-bold">$${t.toFixed(2)}</span>
      </div>
      `;
  }
  modalItems.innerHTML = html;
  modalTotal.textContent = `$${total.toFixed(2)}`;
  modal.classList.remove("d-none");
}
document.getElementById("start-new-order").addEventListener("click", () => {
  cart.length = 0;
  for (const key in cart) {
    delete cart[key];
  }
  updateCart();
  // ẩn modal đi
  document.getElementById("order-modal").classList.add("d-none");
});
