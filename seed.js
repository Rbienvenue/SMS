const User = require('./models/user');

async function seedDatabase() {
  try {
    console.log('🌱 Seeding database...');
    
    // Check if admin user exists
    const existingAdmin = await User.findByUsername('admin');
    
    if (existingAdmin) {
      console.log('ℹ️  Admin user already exists, updating password...');
      await User.updatePassword(existingAdmin.id, 'admin123');
      console.log(`✅ Admin password updated`);
    } else {
      const adminId = await User.create('admin', 'admin123', 'admin');
      console.log(`✅ Admin user created with ID: ${adminId}`);
    }
    
    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding database:', err.message);
    process.exit(1);
  }
}

seedDatabase();
