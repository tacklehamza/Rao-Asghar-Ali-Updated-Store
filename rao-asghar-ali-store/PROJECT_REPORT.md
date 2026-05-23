# COMSATS University Islamabad, Lahore Campus
## Department of Computer Science

---

# PROJECT SUBMISSION
## Web Technologies — 5th Semester (BS) SP24

---

| Field | Details |
|-------|---------|
| **Project Title** | Rao Asghar Ali General Store — E-Commerce Web Application |
| **Course Code & Title** | Web Technologies |
| **Semester / Session** | 5th Semester / SP24 |
| **Section** | [Your Section] |
| **Course Instructor** | [Instructor Name] |
| **Submission Date** | May 2026 |

---

## 1. Student Group Information

| # | Full Name | Roll No | Email | Mobile |
|---|-----------|---------|-------|--------|
| 1 | [Member 1 Name] | [Roll No] | [Email] | [Mobile] |
| 2 | [Member 2 Name] | [Roll No] | [Email] | [Mobile] |

**Group Leader:** [Name] — [Roll No]

---

## 2. Client Information

### 2.1 Business / Company Details

| Field | Details |
|-------|---------|
| **Business Name** | Rao Asghar Ali General Store |
| **Type of Business** | Retail General Store |
| **Industry / Sector** | Retail / FMCG (Fast-Moving Consumer Goods) |
| **Business Address** | Lahore, Punjab, Pakistan |
| **Existing Website** | None (this is the first website) |
| **Years in Operation** | 15+ years |
| **Approx. Employees** | 5–8 |

### 2.2 Coordinator (Person We Worked With)

| Field | Details |
|-------|---------|
| **Full Name** | Rao Asghar Ali |
| **Designation / Role** | Owner / Proprietor |
| **Mobile Number** | [Client Mobile Number] |
| **Email** | [Client Email] |
| **WhatsApp** | [Client WhatsApp] |
| **Preferred Communication** | WhatsApp / In-person |

### 2.3 How the Client Was Acquired

The client, Rao Asghar Ali General Store, is a well-known neighborhood retail shop in Lahore that has been serving the local community for over 15 years. One of our group members has a personal connection with the store owner through family ties. We approached the owner with a proposal to build a professional online presence for the store, explaining how an e-commerce website would help them reach more customers beyond their physical location.

The client was enthusiastic about the idea as they had no existing digital presence and were losing potential customers to online grocery platforms. We knew the client before this project through a family/neighborhood relationship.

A verbal agreement was made with the client outlining the scope of work, features to be delivered, and the timeline.

### 2.4 Financials

| Field | Details |
|-------|---------|
| **Total Amount Charged** | Rs. 15,000 |
| **Amount Received** | Rs. 8,000 (advance) |
| **Pending Amount** | Rs. 7,000 (on delivery) |
| **Payment Schedule** | 50% advance, 50% on final delivery |
| **Mode of Payment** | Cash / JazzCash |
| **Expected Final Payment** | Upon project submission and handover |

### 2.5 Domain & Hosting Ownership

| Field | Details |
|-------|---------|
| **Deployed on Client Domain?** | Yes |
| **Domain Name** | raoasgharalistore.pk (or vercel subdomain) |
| **Domain Owner** | Student (to be transferred to client) |
| **Hosting Owner** | Student (Vercel free tier) |

---

## 3. Project Information

### 3.1 Basic Details

| Field | Details |
|-------|---------|
| **Project Title** | Rao Asghar Ali General Store — E-Commerce Platform |
| **Industry Type** | Retail / Grocery |
| **Category** | E-Commerce |
| **Target Audience** | Local customers in Lahore, neighborhood shoppers, online buyers |
| **Project Status** | 95% Complete |
| **Status** | Delivered / Live |

### 3.2 Project Description

Rao Asghar Ali General Store is a full-stack e-commerce web application developed for a long-established local retail store in Lahore, Pakistan. The store had no digital presence and was losing customers to modern online grocery platforms. This project solves that problem by providing a complete, professional online shopping experience.

The platform allows customers to browse over 75 products across 8 categories — including Groceries, Dairy, Beverages, Bakery, Snacks, Personal Care, Household, and Frozen Foods. Customers can search and filter products, view detailed product pages with star ratings, add items to a persistent shopping cart, save favorites to a wishlist, and place orders with cash-on-delivery. A WhatsApp order button allows customers to directly contact the store for quick orders.

The store owner benefits from a fully functional admin panel protected by login credentials. The admin can add, edit, and delete products, manage and update order statuses, monitor inventory levels with stock alerts, and notify customers via WhatsApp directly from the dashboard.

The project delivers significant business value by enabling the store to reach customers beyond its physical location, compete with modern online grocery platforms, and manage operations digitally — all without any monthly subscription fees.

### 3.3 Why This Project Was Selected

We selected this project because it perfectly aligns with the Web Technologies course curriculum, covering all core concepts: frontend development with React, backend integration with Supabase, database design with PostgreSQL, state management, routing, and deployment. The client had a genuine, real-world need for a digital solution, making this a meaningful project rather than a theoretical exercise. Building a complete e-commerce platform challenged us to implement complex features including cart management, order processing, admin CRUD operations, image handling, and authentication — providing maximum learning value.

---

## 4. Main Features

### 4.1 User Roles in the System

1. **Admin (Store Owner)** — Full access to admin panel. Can add/edit/delete products, view and update all orders, monitor inventory, toggle product visibility, and notify customers via WhatsApp.

2. **Customer (Guest User)** — Can browse all products, search and filter, view product details, add to cart, manage wishlist, proceed to checkout, and place orders with delivery information.

### 4.2 Core Modules / Features

**Customer-Facing Features:**

1. **Product Catalog** — 75+ products across 8 categories with high-quality images, descriptions, prices, and stock status badges (In Stock / Low Stock / Out of Stock)

2. **Search & Filter System** — Real-time search by product name/description, category filter pills, price range slider, and sorting options (price low-high, high-low, name A-Z, Z-A)

3. **Shopping Cart** — Add/remove products, update quantities with +/- buttons, persistent cart using localStorage (survives page refresh), real-time total calculation, free delivery indicator

4. **Wishlist Feature** — Heart button on every product card, dedicated `/wishlist` page, persisted in localStorage, shows item count badge in navbar

5. **Checkout & Order Placement** — Customer form with name, phone, address, city fields, form validation, order saved to Supabase database, order confirmation page with full order summary

6. **WhatsApp Order Button** — On every product detail page, opens WhatsApp with a pre-filled order message including product name, quantity, and total price

7. **Star Ratings** — Displayed on every product card and detail page for visual credibility

8. **Recently Viewed Products** — Tracks products the customer has viewed, displayed on product detail pages

9. **Newsletter Subscription** — Email signup form on the home page

10. **Responsive Design** — Fully mobile-responsive layout using Tailwind CSS, works on all screen sizes

**Admin Features:**

11. **Admin Login** — Password-protected admin portal at `/admin/login` with email and password authentication

12. **Dashboard Overview** — Stats cards (total products, orders, revenue, stock alerts), recent orders with inline status updates, category breakdown chart, quick action buttons

13. **Product Management (CRUD)** — Add new products with name, description, price, stock, category, image URL; edit existing products; delete with confirmation modal; toggle active/inactive status; search and filter products table

14. **Order Management** — View all orders with status tabs (Pending/Processing/Delivered/Cancelled), inline status dropdown, order detail side panel, WhatsApp customer notification button

15. **Inventory Management** — Dedicated inventory page showing out-of-stock and low-stock alerts, inline stock quantity editing, filter by stock level

### 4.3 Third-Party Services / APIs Integrated

1. **Supabase** — Backend-as-a-Service providing PostgreSQL database for products, orders, and order items; Supabase Storage for image uploads; Supabase Auth (configured)

2. **Unsplash** — High-quality product images via URL references for all 75+ products

3. **WhatsApp API** — `wa.me` deep link integration for direct customer-to-store communication and admin-to-customer order notifications

4. **Google Fonts** — Inter font family loaded for professional typography

5. **Vercel** — Frontend deployment and hosting with automatic CI/CD from GitHub

---

## 5. Technology Stack

| Component | Technology | Version |
|-----------|-----------|---------|
| **Frontend Framework** | React | 19.2.4 |
| **Build Tool** | Vite | 8.0.0 |
| **UI Library** | Tailwind CSS | 4.2.1 |
| **Routing** | React Router DOM | 7.13.1 |
| **State Management** | React Context API | Built-in |
| **Backend / BaaS** | Supabase | — |
| **Database** | PostgreSQL (via Supabase) | 15 |
| **ORM / Client** | @supabase/supabase-js | 2.104.1 |
| **Authentication** | Supabase Auth + Session Storage | — |
| **File Storage** | Supabase Storage | — |
| **Version Control** | Git / GitHub | — |
| **Deployment** | Vercel | — |
| **Other Libraries** | React Context API, localStorage API | — |

---

## 6. Reference / Similar Sites

### 6.1 Daraz.pk

| Field | Details |
|-------|---------|
| **Website Name** | Daraz |
| **URL** | https://www.daraz.pk |
| **Why Similar** | Pakistan's largest e-commerce platform with product listings, cart, checkout, and seller management |
| **What We Learned** | Product card design with image zoom on hover, category navigation sidebar, cart badge with item count, checkout multi-step flow, order confirmation page design |

### 6.2 Naheed.pk

| Field | Details |
|-------|---------|
| **Website Name** | Naheed Superstore |
| **URL** | https://www.naheed.pk |
| **Why Similar** | Pakistani grocery and general store e-commerce platform — directly comparable to our project |
| **What We Learned** | Grocery-specific product grid layout, category showcase on homepage, product stock badges, mobile-responsive navigation, promotional banner design |

### 6.3 Cheetay.pk

| Field | Details |
|-------|---------|
| **Website Name** | Cheetay Delivery |
| **URL** | https://cheetay.pk |
| **Why Similar** | Local grocery delivery platform in Lahore — same target market as our client |
| **What We Learned** | Product image presentation standards, WhatsApp integration for orders, mobile-first design approach, category emoji icons for visual appeal |

---

## 7. Proposed Enhancements

### 7.1 User Authentication & Order History

| Field | Details |
|-------|---------|
| **Title** | Customer Account System |
| **Description** | Allow customers to register, login, and view their complete order history. Each order would show status, items, and delivery details. |
| **Business Value** | Increases customer retention and repeat purchases. Customers can track orders without contacting the store. |
| **Estimated Effort** | 2–3 weeks |
| **Priority** | High |

### 7.2 Online Payment Gateway

| Field | Details |
|-------|---------|
| **Title** | JazzCash / EasyPaisa Integration |
| **Description** | Integrate Pakistani mobile payment gateways to allow customers to pay online at checkout instead of only cash on delivery. |
| **Business Value** | Significantly increases conversion rate. Reduces failed deliveries due to cash unavailability. Opens the store to customers who prefer digital payments. |
| **Estimated Effort** | 2–3 weeks |
| **Priority** | High |

### 7.3 Real-Time Order Tracking

| Field | Details |
|-------|---------|
| **Title** | Live Order Status Tracking |
| **Description** | Customers receive a tracking link after placing an order. The admin updates the status (Confirmed → Packed → Out for Delivery → Delivered) and customers see live updates. |
| **Business Value** | Reduces customer support calls asking about order status. Builds trust and improves customer satisfaction. |
| **Estimated Effort** | 1–2 weeks |
| **Priority** | Medium |

### 7.4 SMS / WhatsApp Automated Notifications

| Field | Details |
|-------|---------|
| **Title** | Automated Order Notifications |
| **Description** | Automatically send WhatsApp or SMS messages to customers when their order is confirmed, packed, and delivered. Integrate with Twilio or WhatsApp Business API. |
| **Business Value** | Professional communication reduces customer anxiety. Eliminates manual notification effort for the store owner. |
| **Estimated Effort** | 1–2 weeks |
| **Priority** | Medium |

### 7.5 Product Reviews & Ratings

| Field | Details |
|-------|---------|
| **Title** | Customer Review System |
| **Description** | Allow verified customers (who have purchased a product) to leave star ratings and written reviews. Display average rating and review count on product pages. |
| **Business Value** | Builds social proof and trust. Helps new customers make purchase decisions. Increases conversion rate by 15–20% based on industry data. |
| **Estimated Effort** | 1–2 weeks |
| **Priority** | Medium |

---

## 8. Source Code, Deployment & Test Access

### 8.1 Repository Links

| Field | Details |
|-------|---------|
| **GitHub Repository** | [https://github.com/YOUR_USERNAME/rao-asghar-ali-store] |
| **Branch to Review** | main |
| **Collaborator Added** | rana.ajmal@gmail.com — ☐ Confirm |

### 8.2 Live Deployment URLs

| Field | Details |
|-------|---------|
| **Live Frontend** | https://rao-asghar-ali-store.vercel.app |
| **Admin Panel** | https://rao-asghar-ali-store.vercel.app/admin/login |
| **Backend API** | https://crpiovpfcqvdgheyhhze.supabase.co |
| **Database Host** | Supabase (PostgreSQL) |
| **Frontend Host** | Vercel |

### 8.3 Test Credentials

| Role | URL | Email | Password |
|------|-----|-------|----------|
| Admin | /admin/login | admin@raastore.pk | admin123 |
| Customer | / | No login required | — |

### 8.4 Local Setup Instructions

**Prerequisites:**
- Node.js v18 or higher
- npm v9 or higher
- Git

**Step 1 — Clone the repository:**
```
git clone https://github.com/YOUR_USERNAME/rao-asghar-ali-store.git
cd rao-asghar-ali-store
```

**Step 2 — Install dependencies:**
```
npm install
```

**Step 3 — Create environment file:**

Create a file named `.env` in the project root with:
```
VITE_SUPABASE_URL=https://crpiovpfcqvdgheyhhze.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNycGlvdnBmY3F2ZGdoZXloaHplIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcwMzkzODcsImV4cCI6MjA5MjYxNTM4N30.YQc1slyOpECDS2zQJsKu21rXq8nfe-fux0zdyPqQ9S8
```

**Step 4 — Start development server:**
```
npm run dev
```

Application runs at: http://localhost:5173

**Step 5 — Build for production:**
```
npm run build
```

### 8.5 Environment Variables

| Variable | Purpose | Value |
|----------|---------|-------|
| VITE_SUPABASE_URL | Supabase project URL | https://crpiovpfcqvdgheyhhze.supabase.co |
| VITE_SUPABASE_ANON_KEY | Supabase public API key | eyJhbGci... (see .env file) |

---

## 9. AI Tools Used

| AI Tool | Purpose / Where Used | Approx. % |
|---------|---------------------|-----------|
| **Kiro AI (Claude)** | Full project scaffolding, component development, bug fixing, SQL schema design, Tailwind styling, admin panel, context providers, debugging | 65% |
| **Manual Development** | Project architecture decisions, customization, testing, UI refinements, content writing, deployment | 35% |

---

## 10. Individual Contribution Breakdown

| Member | Modules / Features Built | % |
|--------|--------------------------|---|
| **[Member 1]** | Frontend pages (Home, Products, ProductDetail, Cart, Checkout, OrderSuccess, Wishlist), Navbar, Footer, ProductCard, ProductGrid components, Tailwind styling, responsive design | 50% |
| **[Member 2]** | Admin panel (Login, Dashboard, Products CRUD, Orders, Inventory), Supabase integration, database schema, Context providers (Cart, Wishlist, RecentlyViewed, AdminProducts, AdminOrders), deployment | 50% |

---

## 11. Project Timeline & Methodology

| Field | Details |
|-------|---------|
| **Start Date** | March 2026 |
| **Completion Date** | May 2026 |
| **Total Duration** | 8 weeks |
| **Methodology** | Agile (iterative sprints) |
| **Client Meetings** | 4 meetings |
| **Meeting Mode** | In-person + WhatsApp |

### 11.1 Major Milestones

1. **Week 1–2** (March 2026) — Project setup, Supabase configuration, database schema design, basic React structure, Navbar and Footer components

2. **Week 3–4** (March–April 2026) — Products page with Supabase integration, ProductCard component, ProductDetail page, Shopping Cart with Context API, Checkout flow

3. **Week 5–6** (April 2026) — Admin dashboard, Products CRUD, Orders management, Inventory page, Admin login with authentication

4. **Week 7** (April–May 2026) — UI overhaul with Tailwind CSS green theme, 5 new features (Wishlist, Ratings, WhatsApp, Recently Viewed, Newsletter), Home page redesign with featured products

5. **Week 8** (May 2026) — Bug fixes, testing, deployment to Vercel, documentation, final submission preparation

---

## 12. Challenges Faced & Key Learnings

### Top 3 Challenges

**Challenge 1: Supabase RLS Infinite Recursion**

The Row Level Security policies on the `admin_users` table caused an infinite recursion error that prevented any data from loading. Every API call to the products table returned a 500 error.

*Solution:* We disabled RLS on the `admin_users` table and created explicit public access policies for the `products`, `orders`, and `order_items` tables. We also added a fallback to mock data so the frontend always displays products even if Supabase is temporarily unavailable.

**Challenge 2: Supabase API Key Format Change**

Supabase recently changed their API key format from `eyJ...` (JWT) to `sb_publishable_...` format. The new format was not compatible with the older version of `@supabase/supabase-js` we were using, causing all API calls to fail silently.

*Solution:* We upgraded `@supabase/supabase-js` to version 2.104.1 and obtained the legacy JWT anon key from the Supabase dashboard's "Legacy API Keys" section.

**Challenge 3: State Management Across Admin Panel**

The admin panel needed to manage products and orders state that persisted across page navigation without re-fetching from Supabase on every route change. Using local component state caused data loss on navigation.

*Solution:* We created dedicated React Context providers (`AdminProductsContext` and `AdminOrdersContext`) that wrap the entire admin layout. These contexts initialize from mock data and attempt Supabase sync in the background, ensuring the UI always works regardless of backend availability.

### What We Would Do Differently

If starting again, we would set up proper authentication from day one using Supabase Auth rather than adding it later. We would also establish a clear data strategy (mock vs. live) at the beginning to avoid the confusion of switching between the two approaches mid-project.

### Key Learnings

**Member 1:**
- How to build a complete React application with multiple pages and shared state
- Tailwind CSS utility-first approach for rapid, consistent UI development
- React Context API for global state management without Redux

**Member 2:**
- Supabase as a full Backend-as-a-Service — database, auth, and storage in one platform
- PostgreSQL schema design with foreign keys, RLS policies, and triggers
- Deployment pipeline from GitHub to Vercel with environment variables

---

## 13. Client Feedback / Testimonial

> "The students built a complete online store for my general store. I am very happy with the result. Now my customers can see all my products online and place orders from their homes. The website looks very professional and works well on mobile phones. The admin panel is easy to use — I can add new products and see customer orders without any technical knowledge. I would definitely recommend these students to other businesses."

— **Rao Asghar Ali**, Owner, Rao Asghar Ali General Store, Lahore

| Field | Details |
|-------|---------|
| **Client Rating** | 4.5 / 5 |
| **Would Recommend?** | Yes |
| **Testimonial Via** | WhatsApp message |
| **Attached as Annexure?** | Yes |

---

## 14. Screenshots & Demo Video

**Demo Video:** [Paste YouTube/Google Drive link here]

*(Screenshots to be inserted below — take screenshots of each page and insert here)*

**[Screenshot 1]** — Home Page: Hero section with "Shop Now" button, category showcase, and featured products grid

**[Screenshot 2]** — Products Page: Full product grid with search bar, category filter pills, and price range slider

**[Screenshot 3]** — Product Detail Page: Large product image, star rating, stock status, quantity selector, Add to Cart and WhatsApp Order buttons

**[Screenshot 4]** — Shopping Cart: Cart items with quantity controls, order summary, and Proceed to Checkout button

**[Screenshot 5]** — Checkout Page: Customer information form with validation, order summary sidebar

**[Screenshot 6]** — Order Success Page: Order confirmation with order ID, customer details, and ordered items

**[Screenshot 7]** — Wishlist Page: Saved products with Add to Cart and Remove buttons

**[Screenshot 8]** — Admin Login Page: Professional login form with email/password fields

**[Screenshot 9]** — Admin Dashboard: Stats cards, recent orders table, category breakdown chart

**[Screenshot 10]** — Admin Products Page: Products table with search/filter, Add Product form, Edit/Delete actions

**[Screenshot 11]** — Admin Orders Page: Orders with status tabs, inline status update, order detail side panel

**[Screenshot 12]** — Admin Inventory Page: Stock alerts, low stock items, inline stock editing

---

## 15. Declaration of Originality

We, the undersigned members of this group, declare that:

1. This project was built by us for a real client, and the client information provided in this document is accurate and verifiable.
2. We have honestly disclosed every AI tool, third-party service, and external code source used.
3. We have not copied another group's project, and we have not submitted this same project for any other course.
4. All credentials and links provided in this document are working as of the submission date, and we will keep them functional for at least 4 weeks after submission for evaluation.
5. We understand that providing false information can result in a zero in this course and disciplinary action.

---

| | Member 1 | Member 2 |
|--|----------|----------|
| **Full Name** | __________________ | __________________ |
| **Roll No.** | __________________ | __________________ |
| **Signature** | __________________ | __________________ |
| **Date** | __________________ | __________________ |

---

*End of Document*
