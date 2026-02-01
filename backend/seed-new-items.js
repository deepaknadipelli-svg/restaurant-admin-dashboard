require('dotenv').config()
const mongoose = require('mongoose')

const MenuItem = require('./src/models/MenuItem')
const Order = require('./src/models/Order')

const seedNewData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('MongoDB connected')

    // ---------- NEW MENU ITEMS (NO DUPLICATES) ----------
    const newMenuItems = await MenuItem.insertMany([
      // Appetizers
      {
        name: 'Hara Bhara Kebab',
        category: 'Appetizer',
        price: 180,
        ingredients: ['Spinach', 'Peas'],
      },
      {
        name: 'Crispy Corn',
        category: 'Appetizer',
        price: 160,
        ingredients: ['Corn', 'Spices'],
      },
      {
        name: 'Chilli Paneer',
        category: 'Appetizer',
        price: 210,
        ingredients: ['Paneer', 'Sauce'],
      },

      // Main Course
      {
        name: 'Dal Tadka',
        category: 'Main Course',
        price: 170,
        ingredients: ['Lentils', 'Ghee'],
      },
      {
        name: 'Rajma Chawal',
        category: 'Main Course',
        price: 180,
        ingredients: ['Rajma', 'Rice'],
      },
      {
        name: 'Egg Curry',
        category: 'Main Course',
        price: 190,
        ingredients: ['Eggs', 'Spices'],
      },
      {
        name: 'Fish Fry',
        category: 'Main Course',
        price: 280,
        ingredients: ['Fish', 'Spices'],
      },

      // Desserts
      {
        name: 'Rasmalai',
        category: 'Dessert',
        price: 120,
        ingredients: ['Milk', 'Saffron'],
      },
      {
        name: 'Carrot Halwa',
        category: 'Dessert',
        price: 130,
        ingredients: ['Carrot', 'Milk'],
      },

      // Beverages
      {
        name: 'Buttermilk',
        category: 'Beverage',
        price: 50,
        ingredients: ['Curd'],
      },
      {
        name: 'Watermelon Juice',
        category: 'Beverage',
        price: 90,
        ingredients: ['Watermelon'],
      },
      {
        name: 'Masala Tea',
        category: 'Beverage',
        price: 40,
        ingredients: ['Tea', 'Spices'],
      },
    ])

    // ---------- NEW ORDERS (WITH UNIQUE ORDER NUMBERS) ----------
    await Order.insertMany([
      {
        orderNumber: 'ORD-101',
        items: [
          { menuItem: newMenuItems[0]._id, quantity: 2, price: 180 },
          { menuItem: newMenuItems[9]._id, quantity: 1, price: 50 },
        ],
        totalAmount: 410,
        status: 'Pending',
        customerName: 'Arjun',
        tableNumber: 11,
      },
      {
        orderNumber: 'ORD-102',
        items: [
          { menuItem: newMenuItems[3]._id, quantity: 1, price: 170 },
          { menuItem: newMenuItems[7]._id, quantity: 2, price: 120 },
        ],
        totalAmount: 410,
        status: 'Preparing',
        customerName: 'Manoj',
        tableNumber: 12,
      },
      {
        orderNumber: 'ORD-103',
        items: [
          { menuItem: newMenuItems[6]._id, quantity: 1, price: 280 },
        ],
        totalAmount: 280,
        status: 'Delivered',
        customerName: 'Karthik',
        tableNumber: 13,
      },
    ])

    console.log('✅ New menu items & orders seeded successfully')
    process.exit()
  } catch (error) {
    console.error('❌ Seeding error:', error)
    process.exit(1)
  }
}

seedNewData()
