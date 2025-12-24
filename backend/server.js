const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());

// بيانات المدونات الثابتة
const blogPosts = [
  { id: 1, title: "كيف تتعلم Angular", description: "Angular إطار عمل قوي لبناء تطبيقات الويب الحديثة." },
  { id: 2, title: "أفضل طرق لإدارة الوقت", description: "نصائح عملية لتحسين إنتاجيتك وتنظيم وقتك." },
  { id: 3, title: "مقدمة في Node.js", description: "Node.js بيئة تشغيل JavaScript على السيرفر لبناء تطبيقات سريعة." }
];

// API endpoint لإرسال بيانات المدونات
app.get('/api/posts', (req, res) => {
  res.json(blogPosts);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
