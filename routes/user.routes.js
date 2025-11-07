import express from "express";
import users from "../controller/user.controller.js";import productRoutes from "./routes/product.routes.js";


const router = express.Router();

router.post("/signup", users.signup);
router.post("/login", users.login);

export default router;
