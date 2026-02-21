# StoreRanker

A full-stack web application where users can submit ratings for registered stores. Three roles are supported: Admin, Normal User, and Store Owner. Each role has its own dashboard and set of features.

---

## Tech Stack

- **Frontend**: React (Vite), React Router, Axios
- **Backend**: Node.js, Express
- **Database**: MySQL 8.0
- **Auth**: JWT with bcryptjs

---

## Project Structure

```
StoreRanker/
  backend/       # Express API server
  frontend/      # React application
  database/      # SQL schema file
```

---

## Getting Started

### Prerequisites

- Node.js v18 or above
- MySQL 8.0
- npm

---

### Database Setup

1. Open MySQL and run the schema file to create the database and seed initial data:

   ```
   mysql -h 127.0.0.1 -u root -p < database/schema.sql
   ```

   This will create the `storeranker` database with tables and sample data.

---

### Backend Setup

1. Go into the backend folder:

   ```
   cd backend
   ```

2. Install dependencies:

   ```
   npm install
   ```

3. Create a `.env` file by copying the example:

   ```
   cp .env.example .env
   ```

4. Open `.env` and fill in your MySQL credentials:

   ```
   DB_HOST=127.0.0.1
   DB_USER=your_mysql_user
   DB_PASSWORD=your_mysql_password
   DB_NAME=storeranker
   DB_PORT=3306
   NODE_ENV=development
   PORT=5001
   JWT_SECRET=any_long_secret_string
   ```

5. Start the backend server:

   ```
   npm run dev
   ```

   The API will be available at `http://localhost:5001`

---

### Frontend Setup

1. Open a new terminal and go into the frontend folder:

   ```
   cd frontend
   ```

2. Install dependencies:

   ```
   npm install
   ```

3. Start the development server:

   ```
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

---

## How to Use the App

### Login Flow

When you open the app, you are taken to a login page. You must first select your role (Admin, Normal User, or Store Owner) before entering credentials. If your credentials do not match the selected role, access is denied.

---

### Role 1: System Administrator

**Login credentials (from seed data):**
- Email: `admin@storeranker.com`
- Password: `Admin@1234`

**What you can do:**

- View a dashboard with total counts: users, stores, and ratings.
- Switch between the Users tab and Stores tab.
- Filter both lists by Name, Email, Address, and Role using the filter inputs at the top.
- Sort any column by clicking its header (toggles ascending/descending).
- Add a new user by clicking "Add User". You can assign any role: Normal User, Admin, or Store Owner.
- Add a new store by clicking "Add Store". The store email is optional if you assign an owner — it will use the owner's email by default.
- Log out from the navbar.

---

### Role 2: Normal User

**Login credentials (from seed data):**
- Email: `soumaditya@test.com` / Password: `Test@1234`
- Email: `neha@test.com` / Password: `Test@1234`
- Email: `arjun@test.com` / Password: `Test@1234`

Or register a new account from the Register page.

**What you can do:**

- View all registered stores in a sortable table.
- Search stores by name or address using the search bar.
- Sort any column by clicking its header.
- Submit a rating (1 to 5 stars) for any store by clicking the stars.
- Click the same star rating again to remove your rating.
- Your previously submitted rating is shown in the "Your Rating" column.
- Change your password from the navbar.
- Log out from the navbar.

---

### Role 3: Store Owner

**Login credentials (from seed data):**
- Email: `rahul@stores.com` / Password: `Test@1234` (owns FreshMart Grocery and Green Cafe)
- Email: `priya@stores.com` / Password: `Test@1234` (owns BookWorm Library and Style Hub Fashion)
- Email: `amit@stores.com` / Password: `Test@1234` (owns TechZone Electronics)

**What you can do:**

- View your store name and average rating in the dashboard cards.
- See a sortable list of users who rated your store, including their name, email, rating, and the date they submitted it.
- Change your password from the navbar.
- Log out from the navbar.

---

## Registration (Normal Users Only)

Normal users can self-register at `/register`. Store owners and admins must be created by the admin.

---

## Form Validation Rules

| Field    | Rule                                                              |
|----------|-------------------------------------------------------------------|
| Name     | Minimum 20 characters, maximum 60 characters                     |
| Email    | Must be a valid email format                                      |
| Password | 8 to 16 characters, at least one uppercase letter, at least one special character |
| Address  | Maximum 400 characters                                            |

These rules are enforced on both the frontend and backend.

---

## Seed Data Summary

The database comes pre-loaded with:

- 1 admin account
- 3 store owner accounts
- 3 normal user accounts
- 5 stores (each linked to a store owner)
- 9 sample ratings

All non-admin accounts use the password `Test@1234`. The admin uses `Admin@1234`.

---


