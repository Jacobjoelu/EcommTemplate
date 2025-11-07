import fs from "fs";
import path from "path";

const productsPath = path.join(process.cwd(), "data", "product.json");

// Utility: ensure file exists for adding products
function ensureProductFile() {
  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
  }

  if (!fs.existsSync(productsPath)) {
    fs.writeFileSync(productsPath, JSON.stringify([], null, 2));
  }
}

// ---------- ADD PRODUCT ----------
export const addProduct = (req, res) => {
  const { title, description, username } = req.body;
  const image = req.file; // Multer handles this

  if (!title || !description || !username || !image) {
    return res.send("All fields including image are required.");
  }

  ensureProductFile();

  const products = JSON.parse(fs.readFileSync(productsPath, "utf-8"));

  const newProduct = {
    id: products.length + 1,
    title,
    description,
    imagePath: `/uploads/${image.filename}`, // save the relative path
    username,
    createdAt: new Date().toISOString(),
  };

  products.push(newProduct);
  fs.writeFileSync(productsPath, JSON.stringify(products, null, 2));

  res.redirect("/products.html");
};

// ---------- GET ALL PRODUCTS ----------
export const getAllProducts = (req, res) => {
  if (!fs.existsSync(productsPath)) {
    return res.send("No product database found. Please add a product first.");
  }

  const products = JSON.parse(fs.readFileSync(productsPath, "utf-8"));

  if (!products.length) {
    return res.send("No products found.");
  }

  res.json(products);
};
