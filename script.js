// ===== الوصول لعناصر الصفحة =====
const welcomeBtn = document.getElementById("welcomeBtn");
const themeBtn = document.getElementById("themeBtn");
const refBtn = document.getElementById("refBtn");
const welcomeMessage = document.getElementById("welcomeMessage");
const references = document.getElementById("references");

// ===== 1) زر رسالة الترحيب =====
welcomeBtn.addEventListener("click", function () {
    const hour = new Date().getHours(); // الساعة الحالية
    let greeting = "مساء الخير";

    if (hour < 12) {
        greeting = "صباح الخير";
    }

    welcomeMessage.textContent = greeting + "! أهلاً بك في صفحتي البحثية، أتمنى لك قراءة ممتعة 🌸";
    welcomeMessage.hidden = false; // إظهار الرسالة
});

// ===== 2) زر الوضع الليلي =====
themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark"); // إضافة أو إزالة الكلاس

    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️ الوضع النهاري";
    } else {
        themeBtn.textContent = "🌙 الوضع الليلي";
    }
});

// ===== 3) زر إظهار / إخفاء المراجع =====
refBtn.addEventListener("click", function () {
    references.hidden = !references.hidden; // عكس الحالة الحالية

    if (references.hidden) {
        refBtn.textContent = "📚 إظهار المراجع";
    } else {
        refBtn.textContent = "📚 إخفاء المراجع";
    }
});
