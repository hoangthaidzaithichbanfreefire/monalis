const products = [
  {
    id: 1,
    name: "Váy thời trang 5",
    price: "550.000đ",
    img: "./images/13-ccbad032-7c86-4434-9add-edd47aafa0be.webp",
  },
  {
    id: 2,
    name: "Váy thời trang 4",
    price: "650.000đ",
    img: "./images/18-2e8baee3-5639-448e-aa02-91df79a0fc83.webp",
  },
  {
    id: 3,
    name: "Váy thời trang 3",
    price: "650.000đ",
    img: "./images/11-74ba1a22-a7ee-4e4b-8ebf-5fdf898f0fef.webp",
  },
  {
    id: 4,
    name: "Váy thời trang 2",
    price: "650.000đ",
    img: "./images/6-5c57267e-6103-4947-a410-432421d66eb7.webp",
  },
];

const productGrid = document.querySelector(".product-grid");

function createProductHTML(item) {
  return `
    <div class="product-item">
      <div class="product-image">
        <a href="#">
          <img src="${item.img}" alt="${item.name}" />
        </a>
        <div class="action-buttons">
          <button class="btn btn-buy js-buy">MUA NGAY</button>
          <button class="btn btn-view js-btnview">XEM NGAY</button>
        </div>
      </div>
      <h3 class="product-title">
        <a href="#">${item.name}</a>
      </h3>
      <p class="product-price">${item.price}</p>
    </div>
  `;
}

if (productGrid) {
  productGrid.innerHTML = products.map(createProductHTML).join("");
}

const listProducts = [
  {
    name: "Váy thời trang 1",
    price: "550.000đ",
    oldPrice: "900.000đ",
    discount: "",
    img: "./images/13-ccbad032-7c86-4434-9add-edd47aafa0be.webp",
  },
  {
    name: "Váy thời trang 2",
    price: "650.000đ",
    oldPrice: "",
    discount: "",
    img: "./images/18-2e8baee3-5639-448e-aa02-91df79a0fc83.webp",
  },
  {
    name: "Váy thời trang 3",
    price: "650.000đ",
    oldPrice: "",
    discount: "",
    img: "./images/11-74ba1a22-a7ee-4e4b-8ebf-5fdf898f0fef.webp",
  },
  {
    name: "Váy thời trang 4",
    price: "650.000đ",
    oldPrice: "",
    discount: "",
    img: "./images/6-5c57267e-6103-4947-a410-432421d66eb7.webp",
  },
  {
    name: "Váy thời trang 1",
    price: "550.000đ",
    oldPrice: "",
    discount: "-20%",
    img: "./images/13-ccbad032-7c86-4434-9add-edd47aafa0be.webp",
  },
  {
    name: "Váy thời trang 2",
    price: "650.000đ",
    oldPrice: "",
    discount: "",
    img: "./images/18-2e8baee3-5639-448e-aa02-91df79a0fc83.webp",
  },
  {
    name: "Váy thời trang 3",
    price: "650.000đ",
    oldPrice: "",
    discount: "",
    img: "./images/11-74ba1a22-a7ee-4e4b-8ebf-5fdf898f0fef.webp",
  },
  {
    name: "Váy thời trang 4",
    price: "650.000đ",
    oldPrice: "",
    discount: "",
    img: "./images/6-5c57267e-6103-4947-a410-432421d66eb7.webp",
  },
  {
    name: "Váy thời trang 1",
    price: "550.000đ",
    oldPrice: "",
    discount: "",
    img: "./images/13-ccbad032-7c86-4434-9add-edd47aafa0be.webp",
  },
  {
    name: "Váy thời trang 2",
    price: "650.000đ",
    oldPrice: "",
    discount: "",
    img: "./images/18-2e8baee3-5639-448e-aa02-91df79a0fc83.webp",
  },
  {
    name: "Váy thời trang 3",
    price: "650.000đ",
    oldPrice: "",
    discount: "",
    img: "./images/11-74ba1a22-a7ee-4e4b-8ebf-5fdf898f0fef.webp",
  },
  {
    name: "Váy thời trang 4",
    price: "650.000đ",
    oldPrice: "",
    discount: "",
    img: "./images/6-5c57267e-6103-4947-a410-432421d66eb7.webp",
  },
  {
    name: "Váy thời trang 1",
    price: "550.000đ",
    oldPrice: "",
    discount: "",
    img: "./images/13-ccbad032-7c86-4434-9add-edd47aafa0be.webp",
  },
  {
    name: "Váy thời trang 2",
    price: "650.000đ",
    oldPrice: "",
    discount: "",
    img: "./images/18-2e8baee3-5639-448e-aa02-91df79a0fc83.webp",
  },
  {
    name: "Váy thời trang 3",
    price: "650.000đ",
    oldPrice: "",
    discount: "",
    img: "./images/11-74ba1a22-a7ee-4e4b-8ebf-5fdf898f0fef.webp",
  },
];

const moreListProducts = [
  {
    name: "Váy thời trang 1",
    price: "550.000đ",
    oldPrice: "900.000đ",
    discount: "",
    img: "./images/13-ccbad032-7c86-4434-9add-edd47aafa0be.webp",
  },
  {
    name: "Váy thời trang 2",
    price: "650.000đ",
    oldPrice: "",
    discount: "-20%",
    img: "./images/18-2e8baee3-5639-448e-aa02-91df79a0fc83.webp",
  },
  {
    name: "Váy thời trang 3",
    price: "650.000đ",
    oldPrice: "",
    discount: "",
    img: "./images/11-74ba1a22-a7ee-4e4b-8ebf-5fdf898f0fef.webp",
  },
  {
    name: "Váy thời trang 4",
    price: "650.000đ",
    oldPrice: "",
    discount: "",
    img: "./images/6-5c57267e-6103-4947-a410-432421d66eb7.webp",
  },
  {
    name: "Váy thời trang 1",
    price: "550.000đ",
    oldPrice: "",
    discount: "",
    img: "./images/13-ccbad032-7c86-4434-9add-edd47aafa0be.webp",
  },
];

function createGridTwoHTML(item) {
  return `
    <div class="product-item">
      <div class="product-image">
        <a href="#">
          <img src="${item.img}" alt="${item.name}" />
        </a>
        ${item.discount ? `<div class="sell"><span>${item.discount}</span></div>` : ""}
        <div class="action-buttons">
          <button class="btn btn-buy js-buy">MUA NGAY</button>
          <button class="btn btn-view js-btnview">XEM NGAY</button>
        </div>
      </div>
      <h3 class="product-title">
        <a href="#">${item.name}</a>
      </h3>
      ${
        item.oldPrice
          ? `<div class="sale">
               <del class="old-price">${item.oldPrice}</del>
               <span class="old-price">/</span>
               <span class="product-price">${item.price}</span>
             </div>`
          : `<p class="product-price">${item.price}</p>`
      }
    </div>
  `;
}

const productGridTwo = document.querySelector(".product-grid-two");
const loadMoreBtn = document.querySelector(".btn-load-more");

if (productGridTwo) {
  productGridTwo.innerHTML = listProducts.map(createGridTwoHTML).join("");
}
if (loadMoreBtn && productGridTwo) {
  loadMoreBtn.addEventListener("click", function (event) {
    event.preventDefault();
    const moreHTML = moreListProducts.map(createGridTwoHTML).join("");
    productGridTwo.insertAdjacentHTML("beforeend", moreHTML);
  });
}

const modal = document.querySelector(".cart-modal-overlay");
const closeModal = document.querySelector(".btn-close-modal");
const modalContainer = document.querySelector(".cart-modal-box");
const modalImg = modal.querySelector(".modal-product img");
const modalName = modal.querySelector(".product-name");
const modalPrice = modal.querySelector(".product-price");

const quickView = document.querySelector(".quickview-modal-overlay");
const qvContainer = quickView.querySelector(".quickview-modal-box");
const closequickView = document.querySelector(".btn-close-quickview");
const qvImg = quickView.querySelector(".qv-main-img img");
const qvPrice = quickView.querySelector(".qv-price");
const qvName = quickView.querySelector(".qv-title");
const qvBuyBtn = quickView.querySelector(".qv-btn-buy");
const qvQty = quickView.querySelector(".qv-qty");
const qvMinus = quickView.querySelector(".qv-minus");
const qvPlus = quickView.querySelector(".qv-plus");

const arrowUp = document.querySelector(".arrow-icon");
const arrowDown = document.querySelector(".cart-header > svg");
const miniCart = document.querySelector(".cart-box");
const fullCart = document.querySelector(".cart-dropdown-box");
const payUp = document.querySelector(".pay");
const cartList = document.querySelector(".cart-list");

document.addEventListener("click", function (event) {
  if (
    event.target.closest(".product-item .js-buy") ||
    event.target.closest(".product-item .product-image img")
  ) {
    showBuy(event);
    return;
  }

  if (
    event.target.closest(".product-item .js-btnview") ||
    event.target.closest(".product-item .product-title")
  ) {
    quickVieww(event);
    return;
  }
});

// Bắt sự kiện Xóa và +/- trực tiếp trên khung .cart-list
if (cartList) {
  cartList.addEventListener("click", function (event) {
    const removeBtn = event.target.closest(".cart-item-remove");
    if (removeBtn) {
      removeBtn.closest(".cart-item").remove();
      updateCartState();
      return;
    }

    const plusBtn = event.target.closest(".btn-plus");
    if (plusBtn) {
      const cartItem = plusBtn.closest(".cart-item");
      const qtyNum = cartItem.querySelector(".qty-num");
      const badgeNum = cartItem.querySelector(".cart-item-badge");
      const nextQty = Number(qtyNum.innerText) + 1;
      qtyNum.innerText = nextQty;
      badgeNum.innerText = nextQty;
      return;
    }

    const minusBtn = event.target.closest(".btn-minus");
    if (minusBtn) {
      const cartItem = minusBtn.closest(".cart-item");
      const qtyNum = cartItem.querySelector(".qty-num");
      const badgeNum = cartItem.querySelector(".cart-item-badge");
      const currentQty = Number(qtyNum.innerText);
      if (currentQty > 1) {
        const prevQty = currentQty - 1;
        qtyNum.innerText = prevQty;
        badgeNum.innerText = prevQty;
      }
      return;
    }
  });
}

function showBuy(event) {
  event.preventDefault();
  const productItem = event.target.closest(".product-item");

  const img = productItem.querySelector("img").src;
  const name = productItem.querySelector(".product-title").textContent.trim();
  const price = productItem.querySelector(".product-price").textContent.trim();

  modal.classList.add("open");
  modalImg.src = img;
  modalName.textContent = name;
  modalPrice.textContent = price;

  addcart(price, img, name);
}

function addcart(productPrice, productImg, productName) {
  const existingItems = cartList.querySelectorAll(".cart-item");

  for (let i = 0; i < existingItems.length; i++) {
    const itemName = existingItems[i]
      .querySelector(".cart-item-name")
      .textContent.trim();
    if (itemName === productName) {
      const qtyNum = existingItems[i].querySelector(".qty-num");
      const badgeNum = existingItems[i].querySelector(".cart-item-badge");
      const nextQty = Number(qtyNum.innerText) + 1;
      qtyNum.innerText = nextQty;
      badgeNum.innerText = nextQty;

      updateCartState();
      fullCart.classList.add("appear");
      miniCart.classList.add("hide");
      return;
    }
  }

  const addDiv = document.createElement("div");
  addDiv.classList.add("cart-item");
  addDiv.innerHTML = `
    <div class="cart-item-thumb">
      <img src="${productImg}" alt="${productName}" />
      <span class="cart-item-badge">1</span>
    </div>
    <div class="cart-item-info">
      <div class="cart-item-name">${productName}</div>
      <div class="cart-item-price">${productPrice}</div>
      <div class="cart-item-qty">
        <button type="button" class="qty-btn btn-minus">-</button>
        <span class="qty-num">1</span>
        <button type="button" class="qty-btn btn-plus">+</button>
      </div>
    </div>
    <button type="button" class="cart-item-remove" title="Xóa">
      <i class="fa-regular fa-trash-can"></i>
    </button>
  `;
  cartList.append(addDiv);

  updateCartState();
  fullCart.classList.add("appear");
  miniCart.classList.add("hide");
}

function updateCartState() {
  const cartItems = document.querySelectorAll(".cart-list .cart-item");
  const emptyBox = document.querySelector(".cart-body");
  const orderBox = document.querySelector(".cart-action-bottom");

  if (cartItems.length > 0) {
    if (emptyBox) emptyBox.style.display = "none";
    if (orderBox) orderBox.style.display = "block";
  } else {
    if (emptyBox) emptyBox.style.display = "block";
    if (orderBox) orderBox.style.display = "none";

    fullCart.classList.remove("appear");
    miniCart.classList.remove("hide");
  }
}
function updateCartBadge() {
  const cartBadge = document.querySelector(".cart-badge");
  const modalCount = document.querySelector(".cart-count-line span");
  const qtyElements = document.querySelectorAll(".cart-list .qty-num");

  let totalQty = 0;
  for (let i = 0; i < qtyElements.length; i++) {
    totalQty += Number(qtyElements[i].innerText);
  }

  if (cartBadge) cartBadge.innerText = totalQty;
  if (modalCount) modalCount.innerText = totalQty;
  updateCartBadge();
}

function closeBuy() {
  modal.classList.remove("open");
}

closeModal.addEventListener("click", closeBuy);
modal.addEventListener("click", closeBuy);
modalContainer.addEventListener("click", (e) => e.stopPropagation());

function quickVieww(event) {
  event.preventDefault();
  const productquickView = event.target.closest(".product-item");

  const img = productquickView.querySelector("img").src;
  const price = productquickView
    .querySelector(".product-price")
    .textContent.trim();
  const name = productquickView
    .querySelector(".product-title")
    .textContent.trim();

  quickView.classList.add("quickopen");
  qvImg.src = img;
  qvPrice.textContent = price;
  qvName.textContent = name;

  addcart(price, img, name);
  syncQtyFromCartToQuickView(name);
}

function syncQtyFromCartToQuickView(productName) {
  const cartItems = document.querySelectorAll(".cart-list .cart-item");
  for (let i = 0; i < cartItems.length; i++) {
    const nameInCart = cartItems[i]
      .querySelector(".cart-item-name")
      .textContent.trim();
    if (nameInCart === productName && qvQty) {
      qvQty.innerText = cartItems[i].querySelector(".qty-num").innerText;
      return;
    }
  }
}

function closequickVieww() {
  quickView.classList.remove("quickopen");
}

closequickView.addEventListener("click", closequickVieww);
quickView.addEventListener("click", closequickVieww);
if (qvContainer) {
  qvContainer.addEventListener("click", (e) => e.stopPropagation());
}

if (qvBuyBtn) {
  qvBuyBtn.addEventListener("click", function (event) {
    event.preventDefault();
    const price = qvPrice.textContent.trim();
    const img = qvImg.src;
    const name = qvName.textContent.trim();

    closequickVieww();
    addcart(price, img, name);

    modal.classList.add("open");
    modalImg.src = img;
    modalName.textContent = name;
    modalPrice.textContent = price;
  });
}

function updateCartQtyFromQuickView(productName, newQty) {
  const cartItems = document.querySelectorAll(".cart-list .cart-item");
  for (let i = 0; i < cartItems.length; i++) {
    const nameInCart = cartItems[i]
      .querySelector(".cart-item-name")
      .textContent.trim();
    if (nameInCart === productName) {
      cartItems[i].querySelector(".qty-num").innerText = newQty;
      cartItems[i].querySelector(".cart-item-badge").innerText = newQty;
      break;
    }
  }
  updateCartBadge();
}

if (qvPlus && qvQty) {
  qvPlus.addEventListener("click", function (event) {
    event.stopPropagation();
    const nextQty = Number(qvQty.innerText) + 1;
    qvQty.innerText = nextQty;
    updateCartQtyFromQuickView(qvName.textContent.trim(), nextQty);
  });
}

if (qvMinus && qvQty) {
  qvMinus.addEventListener("click", function (event) {
    event.stopPropagation();
    const currentQty = Number(qvQty.innerText);
    if (currentQty > 1) {
      const prevQty = currentQty - 1;
      qvQty.innerText = prevQty;
      updateCartQtyFromQuickView(qvName.textContent.trim(), prevQty);
    }
  });
}

arrowUp.addEventListener("click", () => {
  fullCart.classList.add("appear");
  miniCart.classList.add("hide");
});

payUp.addEventListener("click", () => {
  fullCart.classList.add("appear");
  miniCart.classList.add("hide");
});

arrowDown.addEventListener("click", () => {
  fullCart.classList.remove("appear");
  miniCart.classList.remove("hide");
  updateCartBadge();
});

// TRANG THANH TOÁN

const checkoutPage = document.getElementById("checkoutPage");
const btnCheckoutModal = document.querySelector(".btn-checkout");
const btnOrderCart = document.querySelector(".btn-order-submit");
const backToCartBtn = document.getElementById("backToCartBtn");
const placeOrderBtn = document.getElementById("placeOrderBtn");

function openCheckoutPage(event) {
  if (event) event.preventDefault();

  const cartItems = document.querySelectorAll(".cart-list .cart-item");
  const checkoutItemList = document.getElementById("checkoutItemList");
  const checkoutTotalQty = document.getElementById("checkoutTotalQty");
  const checkoutSubTotal = document.getElementById("checkoutSubTotal");
  const checkoutFinalTotal = document.getElementById("checkoutFinalTotal");

  let totalQty = 0;
  let totalMoney = 0;
  let html = "";

  cartItems.forEach((item) => {
    const img = item.querySelector("img").src;
    const name = item.querySelector(".cart-item-name").textContent.trim();
    const priceText = item.querySelector(".cart-item-price").textContent.trim();
    const qty = Number(item.querySelector(".qty-num").innerText);

    // Chuyển "550.000đ" thành số 550000 để nhân với số lượng
    const unitPrice = Number(priceText.replace(/[^\d]/g, ""));
    const lineTotal = unitPrice * qty;

    totalQty += qty;
    totalMoney += lineTotal;

    html += `
      <div class="checkout-item">
        <div class="checkout-item-img">
          <img src="${img}" alt="${name}" />
          <span class="checkout-item-qty">${qty}</span>
        </div>
        <div class="checkout-item-name">${name}</div>
        <div class="checkout-item-price">${lineTotal.toLocaleString("vi-VN")}đ</div>
      </div>
    `;
  });

  checkoutItemList.innerHTML = html;
  checkoutTotalQty.innerText = totalQty;
  checkoutSubTotal.innerText = totalMoney.toLocaleString("vi-VN") + "đ";
  checkoutFinalTotal.innerText = totalMoney.toLocaleString("vi-VN") + "đ";

  modal.classList.remove("open");
  fullCart.classList.remove("appear");
  miniCart.classList.remove("hide");
  checkoutPage.classList.add("open");
  document.title = "Monalis - Thanh toán đơn hàng";
  history.pushState({ page: "checkout" }, "", "#checkout");
}
window.addEventListener("popstate", function () {
  if (checkoutPage.classList.contains("open")) {
    checkoutPage.classList.remove("open");
    document.title = "MONALIS Cửa hàng thời trang";
    fullCart.classList.add("appear");
    miniCart.classList.add("hide");
    modal.classList.add("open");
  }
});

if (btnCheckoutModal) {
  btnCheckoutModal.addEventListener("click", openCheckoutPage);
}

if (btnOrderCart) {
  btnOrderCart.addEventListener("click", openCheckoutPage);
}

if (backToCartBtn) {
  backToCartBtn.addEventListener("click", function (event) {
    event.preventDefault();
    history.back();
    checkoutPage.classList.remove("open");
    fullCart.classList.add("appear");
    miniCart.classList.add("hide");
    document.title = "MONALIS Cửa hàng thời trang";
  });
}

if (placeOrderBtn) {
  placeOrderBtn.addEventListener("click", function () {
    const form = document.getElementById("checkoutForm");
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    alert("Đặt hàng thành công! Cảm ơn bạn đã mua sắm tại MONALIS.");
    cartList.innerHTML = "";
    updateCartState();
    checkoutPage.classList.remove("open");
    form.reset();
    document.title = "MONALIS Cửa hàng thời trang";
  });
}

// DỮ LIỆU 63 TỈNH THÀNH -> QUẬN HUYỆN -> PHƯỜNG XÃ
const provinceSelect = document.getElementById("provinceSelect");
const districtSelect = document.getElementById("districtSelect");
const wardSelect = document.getElementById("wardSelect");
const shipNotice = document.querySelector(".ship-notice");

let vietnamLocations = [];

// 1. Tải toàn bộ danh sách 63 tỉnh thành kèm quận/huyện, phường/xã
async function loadVietnamProvinces() {
  if (!provinceSelect) return;
  try {
    const res = await fetch("https://provinces.open-api.vn/api/?depth=3");
    vietnamLocations = await res.json();

    provinceSelect.innerHTML = `<option value="">Tỉnh thành ---</option>`;
    vietnamLocations.forEach((province) => {
      const option = document.createElement("option");
      option.value = province.code;
      option.textContent = province.name;
      provinceSelect.appendChild(option);
    });
  } catch (error) {
    console.error("Không tải được danh sách tỉnh thành:", error);
  }
}

loadVietnamProvinces();

// 2. Khi chọn Tỉnh/Thành -> Nạp toàn bộ Quận/Huyện tương ứng
if (provinceSelect && districtSelect && wardSelect) {
  provinceSelect.addEventListener("change", function () {
    const selectedProvinceCode = Number(this.value);

    // Reset Quận/Huyện và Phường/Xã
    districtSelect.innerHTML = `<option value="">Quận huyện (tùy chọn)</option>`;
    wardSelect.innerHTML = `<option value="">Phường xã (tùy chọn)</option>`;
    wardSelect.disabled = true;

    if (!selectedProvinceCode) {
      districtSelect.disabled = true;
      if (shipNotice) {
        shipNotice.innerHTML = "Vui lòng nhập thông tin giao hàng";
        shipNotice.style.backgroundColor = "#d1ecf1";
        shipNotice.style.color = "#0c5460";
      }
      updateShippingFee(0);
      return;
    }

    const foundProvince = vietnamLocations.find(
      (p) => p.code === selectedProvinceCode,
    );

    if (foundProvince && foundProvince.districts) {
      districtSelect.disabled = false;
      foundProvince.districts.forEach((district) => {
        const option = document.createElement("option");
        option.value = district.code;
        option.textContent = district.name;
        districtSelect.appendChild(option);
      });
    }

    // Hiện lựa chọn phí vận chuyển khi đã chọn tỉnh
    if (shipNotice) {
      shipNotice.style.backgroundColor = "#ffffff";
      shipNotice.style.color = "#333333";
      shipNotice.style.border = "1px solid #d9d9d9";
      shipNotice.innerHTML = `
        <label style="display:flex; justify-content:space-between; align-items:center; cursor:pointer; margin:0;">
          <span><input type="radio" checked style="margin-right:8px;" />Giao hàng tận nơi</span>
          <strong>30.000đ</strong>
        </label>
      `;
    }
    updateShippingFee(30000);
  });

  // 3. Khi chọn Quận/Huyện -> Nạp toàn bộ Phường/Xã tương ứng
  districtSelect.addEventListener("change", function () {
    const selectedProvinceCode = Number(provinceSelect.value);
    const selectedDistrictCode = Number(this.value);

    wardSelect.innerHTML = `<option value="">Phường xã (tùy chọn)</option>`;

    if (!selectedDistrictCode) {
      wardSelect.disabled = true;
      return;
    }

    const foundProvince = vietnamLocations.find(
      (p) => p.code === selectedProvinceCode,
    );
    const foundDistrict = foundProvince?.districts.find(
      (d) => d.code === selectedDistrictCode,
    );

    if (foundDistrict && foundDistrict.wards) {
      wardSelect.disabled = false;
      foundDistrict.wards.forEach((ward) => {
        const option = document.createElement("option");
        option.value = ward.code;
        option.textContent = ward.name;
        wardSelect.appendChild(option);
      });
    }
  });
}

// 4. Hàm cộng phí vận chuyển vào Tổng cộng bên cột đơn hàng
function updateShippingFee(shipFee) {
  const subTotalEl = document.getElementById("checkoutSubTotal");
  const finalTotalEl = document.getElementById("checkoutFinalTotal");
  const priceRows = document.querySelectorAll(".price-summary .price-row");

  if (priceRows[1]) {
    priceRows[1].lastElementChild.innerText =
      shipFee > 0 ? shipFee.toLocaleString("vi-VN") + "đ" : "-";
  }

  if (subTotalEl && finalTotalEl) {
    const subTotal = Number(subTotalEl.innerText.replace(/[^\d]/g, ""));
    const finalTotal = subTotal + shipFee;
    finalTotalEl.innerText = finalTotal.toLocaleString("vi-VN") + "đ";
  }
}
