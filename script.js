/* =========================================
   شرط (إنشاء موقع تفاعلي باستخدام جافا سكريبت)
   ========================================= */

// جلب الزر وشريط العرض من الـ HTML
const btn = document.getElementById('actionBtn');
const offerBanner = document.getElementById('offerText');

// إضافة تفاعل عند الضغط على الزر
btn.addEventListener('click', function() {
    // تغيير النص داخل شريط العرض
    offerBanner.innerText = "كود الخصم الخاص بك هو: COFFEE2026 🎉";
    
    // تغيير لون الشريط للفت الانتباه
    offerBanner.style.backgroundColor = "#27ae60";
    
    // إخفاء الزر بعد الضغط عليه
    btn.style.display = "none";
    
    // إظهار رسالة منبثقة تفاعلية للمستخدم
    alert("تم تفعيل كود الخصم بنجاح! استمتع بقهوتك.");
});