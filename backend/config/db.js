const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/webkids';
    await mongoose.connect(uri);
    console.log('✅ متصل بقاعدة بيانات MongoDB');
  } catch (err) {
    console.error('❌ فشل الاتصال بقاعدة البيانات:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
