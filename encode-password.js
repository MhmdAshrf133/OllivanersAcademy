/**
 * 🔐 أداة لتحويل كلمة المرور إلى URL-safe format
 * استخدمها إذا كان في كلمة المرور رموز خاصة
 */

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🔐 أداة تحويل كلمة المرور لصيغة MongoDB');
console.log('=' .repeat(50));
console.log('');

rl.question('أدخل كلمة المرور: ', (password) => {
  if (!password) {
    console.log('❌ كلمة المرور فارغة!');
    rl.close();
    return;
  }
  
  const encoded = encodeURIComponent(password);
  
  console.log('');
  console.log('📝 النتيجة:');
  console.log('=' .repeat(50));
  console.log('كلمة المرور الأصلية:', password);
  console.log('كلمة المرور المحولة:', encoded);
  console.log('=' .repeat(50));
  console.log('');
  
  if (password !== encoded) {
    console.log('⚠️  كلمة المرور تحتوي على رموز خاصة!');
    console.log('✅ استخدم الكلمة المحولة في ملف .env');
    console.log('');
    console.log('مثال:');
    console.log(`MONGO_URI=mongodb+srv://username:${encoded}@cluster.mongodb.net/database`);
  } else {
    console.log('✅ كلمة المرور لا تحتاج تحويل، يمكنك استخدامها كما هي');
  }
  
  console.log('');
  rl.close();
});

rl.on('close', () => {
  process.exit(0);
});
