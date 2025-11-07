# 🛒 Marketplace App — Fullstack Documentation

## 📘 Overview

This project is a **small-scale full-stack e-commerce / listing app**, similar to Craigslist.  
It’s built entirely with:

- **Frontend:** HTML + Tailwind CSS  
- **Backend:** Node.js + Express  
- **Data Storage:** JSON files (no database)  

All logic (user signup, login, product listing) is handled **server-side** via controllers — no frontend JavaScript or client fetch calls.

---

## 📂 Project Structure

```
project/
│
├── data/
│   ├── user.json          # Stores registered users
│   ├── product.json       # Stores product listings
│   └── mock.json          # Mock data for homepage
│
├── public/
│   ├── index.html         # Homepage (mock products)
│   ├── login.html         # Login page
│   ├── signup.html        # Signup page
│   ├── products.html      # Add & view products
│   ├── uploads/           # Stores uploaded product images
│   └── images/            # Other static assets
│
├── controllers/
│   ├── user.controller.js     # Handles login & signup
│   ├── product.controller.js  # Handles product creation & fetching
│   └── main.controller.js     # Handles mock product display
│
├── routes/
│   ├── user.routes.js         # User API routes
│   └── product.routes.js      # Product API routes
│
├── server.js                  # Express app entry point
│
└── package.json
```

---

## ⚙️ Installation & Setup

### 1. Install dependencies
```bash
npm install express body-parser bcryptjs multer path
```

### 2. Start the server
```bash
node server.js
```

### 3. Visit the app
Open your browser at  
👉 `http://localhost:3000`

---

## 🖥️ Server (server.js)

Initializes Express, sets up middleware, and routes all API traffic to controllers.

**Responsibilities:**
- Serves static files from `/public`
- Parses form data via `body-parser`
- Routes users, products, and mock data APIs
- Serves homepage at `/`

```js
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";
import users from "./routes/user.routes.js";
import productRoutes from "./routes/product.routes.js";
import { getMockProducts } from "./controllers/main.controller.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static("public"));

app.use("/api/users", users);
app.use("/api/mock", getMockProducts);
app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(port, () => console.log(`Server started at http://localhost:${port}`));
```

---

## 👤 User System

### controllers/user.controller.js

Handles **signup** and **login**, reading/writing from `data/user.json`.  
Automatically creates `user.json` if it doesn’t exist.

```js
import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";

const usersPath = path.join(process.cwd(), "data", "user.json");

function ensureUserFile() {
  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
  if (!fs.existsSync(usersPath)) fs.writeFileSync(usersPath, JSON.stringify([], null, 2));
}

export const signup = (req, res) => {
  const { username, email, password, confirmPassword } = req.body;
  if (!username || !email || !password || !confirmPassword) return res.send("All fields are required.");
  if (password !== confirmPassword) return res.send("Passwords do not match.");

  ensureUserFile();
  const users = JSON.parse(fs.readFileSync(usersPath, "utf-8"));
  if (users.find(u => u.email === email)) return res.send("Email already exists.");

  const hashedPassword = bcrypt.hashSync(password, 10);
  users.push({ username, email, password: hashedPassword });
  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

  res.redirect("/");
};

export const login = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.send("Email and password are required.");
  if (!fs.existsSync(usersPath)) return res.send("No user database found. Please sign up first.");

  const users = JSON.parse(fs.readFileSync(usersPath, "utf-8"));
  const user = users.find(u => u.email === email);
  if (!user || !bcrypt.compareSync(password, user.password)) return res.send("Invalid email or password.");

  res.redirect("/");
};
```

---

## 🛍️ Product System

Handles adding and retrieving products.  
Automatically creates `product.json` on add, but not on read.

```js
import fs from "fs";
import path from "path";

const productsPath = path.join(process.cwd(), "data", "product.json");

function ensureProductFile() {
  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);
  if (!fs.existsSync(productsPath)) fs.writeFileSync(productsPath, JSON.stringify([], null, 2));
}

export const addProduct = (req, res) => {
  const { title, description, username } = req.body;
  const image = req.file;

  if (!title || !description || !username || !image)
    return res.send("All fields including image are required.");

  ensureProductFile();

  const products = JSON.parse(fs.readFileSync(productsPath, "utf-8"));
  const newProduct = {
    id: products.length + 1,
    title,
    description,
    imagePath: `/uploads/${image.filename}`,
    username,
    createdAt: new Date().toISOString(),
  };

  products.push(newProduct);
  fs.writeFileSync(productsPath, JSON.stringify(products, null, 2));
  res.redirect("/products.html");
};

export const getAllProducts = (req, res) => {
  if (!fs.existsSync(productsPath))
    return res.send("No product database found. Please add a product first.");

  const products = JSON.parse(fs.readFileSync(productsPath, "utf-8"));
  if (!products.length) return res.send("No products found.");

  res.json(products);
};
```

---

## 📦 Dependencies

| Package | Purpose |
|----------|----------|
| express | Web server |
| body-parser | Parse form and JSON data |
| bcryptjs | Secure password hashing |
| multer | Handle file uploads |
| path | Resolve file paths |
| fs | Read/write JSON files |

---

## 🔁 User Flow

1. **Sign Up:** Creates `user.json` and saves user data.  
2. **Login:** Verifies credentials.  
3. **Add Product:** Uploads image, saves data to `product.json`.  
4. **View Products:** Returns JSON list of all products.

---

## ✅ Security Notes

- Passwords hashed with bcryptjs.  
- All fields validated.  
- File uploads limited to images only.  
- No frontend JavaScript — backend handles everything.

---

## 🧠 Future Enhancements

- Show uploaded products dynamically on products.html  
- Add sessions for logged-in users  
- Include categories/prices  
- Add pagination for listings  

---

© 2025 Marketplace Project
