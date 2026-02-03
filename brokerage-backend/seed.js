const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');
const config = require('./src/config/environment');
const User = require('./src/models/User');
const Customer = require('./src/models/Customer');

async function seedDatabase() {
  try {
    await mongoose.connect(config.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✓ Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Customer.deleteMany({});
    console.log('✓ Cleared existing data');

    // Create admin user
    const adminUser = new User({
      email: 'admin@brokerage.com',
      mobile: '9999999999',
      password: 'admin123',
      name: 'Administrator',
      role: 'Admin',
    });
    await adminUser.save();
    console.log('✓ Admin user created: 9999999999 / admin123');

    // Create vendor users
    const vendors = [];
    const vendorData = [
      { email: 'vendor1@brokerage.com', mobile: '9876543210', name: 'Vendor One' },
      { email: 'vendor2@brokerage.com', mobile: '9765432109', name: 'Vendor Two' },
      { email: 'vendor3@brokerage.com', mobile: '9654321098', name: 'Vendor Three' },
    ];

    for (const data of vendorData) {
      const vendor = new User({
        ...data,
        password: 'vendor123',
        role: 'Vendor',
        vendorId: data.mobile,
      });
      await vendor.save();
      vendors.push(vendor);
      console.log(`✓ Vendor created: ${data.mobile} / vendor123`);
    }

    // Create sample customers
    const areas = ['Manhattan', 'Brooklyn', 'Queens', 'Bronx', 'Staten Island'];
    const types = ['furniture', 'room'];
    const statuses = ['New', 'In Progress', 'Booked', 'Completed', 'Cancelled'];

    let customerCount = 0;
    for (let i = 0; i < 15; i++) {
      const vendor = vendors[i % vendors.length];
      const customer = new Customer({
        name: `Customer ${i + 1}`,
        mobile: `${9000000000 + i}`,
        area: areas[i % areas.length],
        type: types[i % types.length],
        status: statuses[i % statuses.length],
        vendorId: vendor.vendorId,
        vendorName: vendor.name,
        vendorMobile: vendor.mobile,
        vendorRef: vendor._id,
        description: `Sample customer request ${i + 1}`,
      });
      await customer.save();
      customerCount++;
    }
    console.log(`✓ ${customerCount} sample customers created`);

    console.log('\n✓ Database seeding completed successfully!\n');
    console.log('Demo Credentials:');
    console.log('  Admin: 9999999999 / admin123');
    console.log('  Vendor 1: 9876543210 / vendor123');
    console.log('  Vendor 2: 9765432109 / vendor123');
    console.log('  Vendor 3: 9654321098 / vendor123\n');

    process.exit(0);
  } catch (error) {
    console.error('✗ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
