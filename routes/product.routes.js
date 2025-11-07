import express from "express";
import multer from "multer";
import {
  addProduct,
  getAllProducts,
} from "../controllers/product.controller.js";

const router = express.Router();

// Configure Multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "public/uploads/"); // store in public/uploads
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  },
});

const upload = multer({ storage });

// Routes
router.post("/add", upload.single("image"), addProduct);
router.get("/all", getAllProducts);

export default router;
