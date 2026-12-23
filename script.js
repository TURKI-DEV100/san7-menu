const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const cartBox = $(".cart");
const form = $(".order");
const cart = {}; // مثال: { smash: 2 }
let mode = "delivery";
let filter = "الكل";

// ===== رسالة صغيرة تطلع وتختفي =====
let toastTimer;
function showToast(text) {
  const toast = $(".toast");
  // السلة تغطي الصفحة، فنحط الرسالة داخلها إذا كانت مفتوحة
  (cartBox.open ? cartBox : document.body).append(toast);
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

// ===== واتساب =====
function openWhatsApp(message) {
  if (!WHATSAPP) {
    showToast("رقم واتساب المطعم ما انضاف للحين");
    return;
  }
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

// ===== المنيو =====
function drawMenu() {
  const types = ["الكل", ...new Set(PRODUCTS.map((p) => p.type))];
  $(".filters").innerHTML = types
    .map((t) => `<button type="button" data-filter="${t}" aria-pressed="${t === filter}">${t}</button>`)
    .join("");

  $(".grid").innerHTML = PRODUCTS.filter((p) => filter === "الكل" || p.type === filter)
    .map((p) => `
      <article class="card ${p.featured ? "featured" : ""}">
        <img src="${p.image}" alt="${p.name}" width="400" height="400">
        ${p.price === null ? "" : `<p class="price"><b>${p.price}</b> ريال</p>`}
        <h3>${p.name}</h3>
        ${p.price === null
          ? `<button type="button" class="ask" data-ask="${p.id}">اسأل عن السعر</button>`
          : `<button type="button" class="add" data-add="${p.id}">أضف للسلة</button>`}
      </article>`)
    .join("");
}

// ===== السلة =====
function drawCart() {
  const items = PRODUCTS.filter((p) => cart[p.id]);
  const count = items.reduce((sum, p) => sum + cart[p.id], 0);
  const total = items.reduce((sum, p) => sum + cart[p.id] * p.price, 0);

  $("[data-count]").textContent = count;
  $("[data-total]").textContent = total;
  $(".empty").hidden = count > 0;
  form.hidden = count === 0;
  $(".lines").innerHTML = items
    .map((p) => `
      <li>
        <img src="${p.image}" alt="" width="64" height="64">
        <span>${p.name}<small>${p.price * cart[p.id]} ريال</small></span>
        <div class="qty">
          <button type="button" data-plus="${p.id}" aria-label="زيادة ${p.name}">+</button>
          <b>${cart[p.id]}</b>
          <button type="button" data-minus="${p.id}" aria-label="تقليل ${p.name}">−</button>
        </div>
      </li>`)
    .join("");
}

function setMode(newMode) {
  mode = newMode;
  $$("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === mode));
  const delivery = mode === "delivery";
  $(".address").hidden = !delivery;
  $(".fee").hidden = !delivery;
  form.elements.address.required = delivery;
}

// ===== الأزرار =====
document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (event.target === cartBox) cartBox.close(); // ضغط برا السلة
  if (!button) return;
  const d = button.dataset;

  if (d.add) {
    cart[d.add] = (cart[d.add] || 0) + 1;
    drawCart();
    showToast("انضاف للسلة");
  } else if (d.plus) {
    cart[d.plus] += 1;
    drawCart();
  } else if (d.minus) {
    cart[d.minus] -= 1;
    drawCart();
  } else if (d.mode) {
    setMode(d.mode);
  } else if (d.filter) {
    filter = d.filter;
    drawMenu();
    $(`[data-filter="${filter}"]`).focus();
  } else if (d.ask) {
    openWhatsApp(`السلام عليكم، كم سعر ${PRODUCTS.find((p) => p.id === d.ask).name}؟`);
  } else if ("support" in d) {
    openWhatsApp("السلام عليكم، أحتاج مساعدة");
  } else if ("openCart" in d) {
    cartBox.showModal();
  } else if ("closeCart" in d) {
    cartBox.close();
  }
});

// ===== إرسال الطلب =====
function orderMessage() {
  const { customer, address, notes } = form.elements;
  const items = PRODUCTS.filter((p) => cart[p.id]);
  const total = items.reduce((sum, p) => sum + cart[p.id] * p.price, 0);
  return [
    "طلب جديد من الموقع",
    `الطريقة: ${mode === "delivery" ? "توصيل" : "استلام من المحل"}`,
    `الاسم: ${customer.value.trim()}`,
    mode === "delivery" && `العنوان: ${address.value.trim()}`,
    "",
    ...items.map((p) => `${cart[p.id]} × ${p.name} = ${cart[p.id] * p.price} ريال`),
    "",
    `المجموع: ${total} ريال${mode === "delivery" ? " (بدون رسوم التوصيل)" : ""}`,
    notes.value.trim() && `ملاحظات: ${notes.value.trim()}`,
  ].filter((line) => line !== false && line !== null).join("\n").trim();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  openWhatsApp(orderMessage());
});

drawMenu();
drawCart();
setMode(mode);
