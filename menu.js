// ===== الإعدادات: عدّل من هنا =====

// رقم واتساب المطعم بالصيغة الدولية بدون + وبدون أصفار، مثال: 9665XXXXXXXX
const WHATSAPP = "966507492023";

// الأصناف: غيّر الاسم أو السعر، أو انسخ سطر كامل عشان تضيف صنف جديد
// إذا السعر null يطلع للزبون زر "اسأل عن السعر"
// type: برقر أو ساندويتش أو جانبية
const PRODUCTS = [
  { id: "smash", name: "برقر سماش", price: 20, type: "برقر", image: "images/smash.jpg", featured: true },
  { id: "philly", name: "فيلي ستيك", price: 24, type: "ساندويتش", image: "images/philly.svg" },
  { id: "crispy", name: "برقر كرسبي", price: 18, type: "برقر", image: "images/crispy.svg" },
  { id: "grilled", name: "برقر دجاج مشوي", price: null, type: "برقر", image: "images/grilled.jpg" },
  { id: "chicken-cheese", name: "برقر دجاج بالجبن", price: null, type: "برقر", image: "images/chicken-cheese.jpg" },
  { id: "bites", name: "دجاج بالصوص والسمسم", price: null, type: "جانبية", image: "images/bites.jpg" },
  { id: "cheese-balls", name: "كور الجبن", price: null, type: "جانبية", image: "images/cheese-balls.jpg" },
];
