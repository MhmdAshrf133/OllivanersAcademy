const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env'), override: true });
const mongoose = require('mongoose');

console.log('🔍 اختبار اتصال MongoDB...\n');

// Test Academy DB
console.log('📝 معلومات الاتصال:');
console.log('MONGO_URI:', process.env.MONGO_URI ? process.env.MONGO_URI.replace(/:[^:@]+@/, ':***@') : '❌ غير موجود');
console.log('WAND_URI:', process.env.WAND_URI ? process.env.WAND_URI.replace(/:[^:@]+@/, ':***@') : '❌ غير موجود');
console.log('');

const dbOptions = {
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 45000,
  family: 4,
};

async function testConnection() {
  console.log('🔄 جاري الاتصال بـ Academy DB...');
  
  try {
    await mongoose.connect(process.env.MONGO_URI, dbOptions);
    console.log('✅ نجح الاتصال بـ Academy DB!');
    
    // Test a simple query
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log(`📊 عدد الـ Collections: ${collections.length}`);
    console.log(`📋 الـ Collections: ${collections.map(c => c.name).join(', ') || 'لا يوجد'}`);
    
    await mongoose.connection.close();
    console.log('✅ تم إغلاق اتصال Academy DB\n');
    
  } catch (error) {
    console.error('❌ فشل الاتصال بـ Academy DB:');
    console.error(`   النوع: ${error.name}`);
    console.error(`   الكود: ${error.code || error.codeName || 'N/A'}`);
    console.error(`   الرسالة: ${error.message}`);
    
    if (error.code === 8000 || error.codeName === 'AtlasError') {
      console.log('\n💡 الحل المقترح:');
      console.log('   1. تأكد من صحة اسم المستخدم وكلمة المرور');
      console.log('   2. أعد إنشاء Database User في MongoDB Atlas');
      console.log('   3. تأكد من أن المستخدم لديه صلاحيات "Read and Write"');
    } else if (error.code === 'ENOTFOUND' || error.message.includes('ECONNREFUSED')) {
      console.log('\n💡 الحل المقترح:');
      console.log('   1. تأكد من اتصالك بالإنترنت');
      console.log('   2. أضف IP الخاص بك إلى MongoDB Atlas Whitelist');
      console.log('   3. تحقق من إعدادات Firewall أو VPN');
    }
    
    console.log('');
  }
  
  // Test Wand DB
  if (process.env.USE_SEPARATE_WAND_DB === 'true' && process.env.WAND_URI) {
    console.log('🔄 جاري الاتصال بـ Wand DB...');
    
    try {
      const wandConnection = await mongoose.createConnection(process.env.WAND_URI, dbOptions).asPromise();
      console.log('✅ نجح الاتصال بـ Wand DB!');
      
      const collections = await wandConnection.db.listCollections().toArray();
      console.log(`📊 عدد الـ Collections: ${collections.length}`);
      console.log(`📋 الـ Collections: ${collections.map(c => c.name).join(', ') || 'لا يوجد'}`);
      
      await wandConnection.close();
      console.log('✅ تم إغلاق اتصال Wand DB\n');
      
    } catch (error) {
      console.error('❌ فشل الاتصال بـ Wand DB:');
      console.error(`   النوع: ${error.name}`);
      console.error(`   الكود: ${error.code || error.codeName || 'N/A'}`);
      console.error(`   الرسالة: ${error.message}`);
      console.log('');
    }
  }
  
  console.log('🏁 انتهى الاختبار');
  process.exit(0);
}

testConnection().catch(err => {
  console.error('❌ خطأ غير متوقع:', err);
  process.exit(1);
});
