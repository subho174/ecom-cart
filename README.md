# 🛒 Mock E-Commerce Cart (Vibe Commerce)

A full-stack shopping cart app built for the **Vibe Commerce** screening.  
Implements a simple e-commerce flow with product listing, add/remove from cart, and mock checkout.

---

## 🚀 Tech Stack

### Frontend
- **Next.js (App Router)**  
- **TypeScript**
- **ShadCN UI + Tailwind CSS**
- **React Query** (data fetching & caching)
- **Axios** (API calls)
- **React Hook Form** (form handling)
- **Sonner** (toast notifications)

### Backend
- **Express.js (TypeScript)**
- **MongoDB + Mongoose**

---

## 📁 Folder Structure

📦 repo-root
┣ 📂 backend → Express + MongoDB API
┣ 📂 frontend → Next.js + ShadCN UI app
┣ 📜 README.md

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/subho174/ecom-cart.git
cd ecom-cart

2️⃣ Run the Backend
cd backend
npm install
npm run dev

Add a .env file in /backend:

4️⃣ MongoDB Setup

Create a free MongoDB Atlas cluster or use a local MongoDB instance.

MONGODB_URI=<your_mongodb_connection_string>
PORT=4000
CLIENT_URL="http://localhost:3000"

The backend will run at http://localhost:4000

3️⃣ Run the Frontend
cd ../frontend
npm install
npm run dev

Add a .env file in /frontend:

NEXT_PUBLIC_SERVER_URL="http://localhost:4000"

The frontend will run at http://localhost:3000



🧩 Features Implemented

✅ Products Grid

Displays mock products with name, price, and image.

Add-to-cart button with loading state and toast feedback.

✅ Cart Page

View all cart items with quantities and total price.

Remove items from cart.

Dynamic total updates.

✅ Checkout Page

Form with name and email fields.

Submits cart and displays a receipt modal with total and timestamp.

✅ API Integration

GET /api/products – Fetch all products.

POST /api/cart – Add product to cart.

DELETE /api/cart/:id – Remove product.

GET /api/cart – Retrieve cart + total.

POST /api/checkout – Generate mock receipt.

✅ Responsive UI

Fully mobile-friendly with a clean minimal layout.

✅ Error Handling

Toast notifications for add/remove/checkout success or failure.

✅ Bonus

Data persistence via MongoDB.

🧠 How It Works

The frontend fetches products via GET /api/products.

Adding a product triggers POST /api/cart, which saves it in MongoDB.

The cart page aggregates all items and shows totals.

On checkout, a mock receipt is generated and displayed in a modal.



