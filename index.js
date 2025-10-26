const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// middleware لتحليل البارامترات
app.use(express.urlencoded({ extended: true }));

// 🔄 هذا الكود يعمل مع جميع الزبائن بغض النظر عن munid
app.get('/commlocator.php', (req, res) => {
    try {
        // يأخذ جميع البارامترات تلقائياً من أي زبون
        const allParams = req.query;
        
        console.log('📨 طلب من زبون جديد:', allParams);
        
        // بناء الرابط الجديد مع جميع البارامترات
        let targetUrl = 'https://viewmy.com/commlocator.php';
        
        // إضافة جميع البارامترات تلقائياً
        const params = new URLSearchParams(allParams).toString();
        if (params) {
            targetUrl += '?' + params;
        }
        
        console.log('🔄 التوجيه إلى:', targetUrl);
        
        // إعادة التوجيه الدائمة
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.redirect(301, targetUrl);
        
    } catch (error) {
        console.error('❌ خطأ:', error);
        // في حالة الخطأ، توجيه آمن
        res.redirect(302, 'https://viewmy.com');
    }
});

// التعامل مع أي مسار آخر
app.get('*', (req, res) => {
    res.redirect(301, 'https://viewmy.com');
});

// بدء الخادم
app.listen(PORT, '0.0.0.0', () => {
    console.log('🚀 الخدمة شغالة وجاهزة لجميع الزبائن!');
    console.log('📍 البورت:', PORT);
    console.log('🎯 النطاق: shortpanal.shop → viewmy.com');
    console.log('👥 تعمل مع جميع munid المختلفة');
});
