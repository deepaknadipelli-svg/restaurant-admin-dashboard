🍽️ Restaurant Admin Dashboard

A full-stack Restaurant Admin Dashboard application that allows restaurant owners to manage menu items, track customer orders, and update order statuses efficiently.
This project was developed as part of the Eatoes Intern – Technical Assessment and demonstrates practical full-stack development using modern web technologies.

📌 Project Overview

The Restaurant Admin Dashboard provides a centralized system to:

Manage restaurant menu items

Handle customer orders

Monitor and update order statuses

Present operational data through a clean and responsive user interface

The application follows RESTful API design, efficient MongoDB data modeling, and React best practices.

✨ Features
🔹 Menu Management

View all menu items

Add new menu items

Delete menu items

Toggle menu item availability

Search menu items

Filter menu items by category

🔹 Orders Management

View all customer orders

View order details with menu items

Update order status (Pending, Preparing, Ready, Delivered)

Visual status badges for better clarity

🔹 UI Enhancements

Loading indicators during API calls

Empty state handling

Disabled actions during async operations

Confirmation prompts for delete actions

🛠️ Technology Stack
Frontend

React 18

JavaScript (ES6+)

HTML5 & CSS3

Backend

Node.js

Express.js

Database

MongoDB (MongoDB Atlas)

📁 Project Structure
restaurant-admin-dashboard/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── config/
│   │   └── app.js
│   ├── server.js
│   ├── seed-new-items.js
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── index.js
│   └── public/
│
└── README.md

🧪 Sample Data & Seeding

To demonstrate application functionality, the project includes a single seed script that populates the database with realistic sample data.

Seeded Data Includes:

15+ menu items across all categories
(Appetizer, Main Course, Dessert, Beverage)

Multiple sample orders with different statuses
(Pending, Preparing, Delivered)

Run Seed Script:
node seed-new-items.js

🔗 REST API Endpoints
Menu APIs
Method	Endpoint	Description
GET	/api/menu	Fetch all menu items
POST	/api/menu	Create a new menu item
DELETE	/api/menu/:id	Delete a menu item
PATCH	/api/menu/:id/availability	Toggle menu item availability
Order APIs
Method	Endpoint	Description
GET	/api/orders	Fetch all orders
POST	/api/orders	Create a new order
PATCH	/api/orders/:id/status	Update order status
⚙️ Environment Configuration

Create a .env file inside the backend directory and add:

MONGODB_URI=your_mongodb_atlas_connection_string
PORT=5000

▶️ Running the Application Locally
1️⃣ Backend Setup
cd backend
npm install
npm run dev


Backend runs on:

http://localhost:5000

2️⃣ Frontend Setup
cd frontend
npm install
npm start


Frontend runs on:

http://localhost:3000

🧠 Challenges Faced & Solutions

Controller & Route Binding Issues
Fixed undefined callback errors by correcting module exports and imports.

MongoDB Unique Index Conflict
Resolved duplicate key errors on orderNumber by generating unique order numbers during seeding.

MongoDB Atlas Network Timeouts
Improved reliability by splitting operations and safely handling seed execution.

🎯 Assessment Coverage

RESTful API design and implementation

MongoDB schema design and relationships

React component architecture and state management

Error handling and debugging

Sample data creation using seed scripts

All core assessment requirements have been fully implemented.


👤 Author

N. Sai Kiran Deepak Rao

🏁 Conclusion

This project represents a complete, real-world full-stack application that adheres to industry best practices. It is internship-ready and suitable for technical assessment submission.