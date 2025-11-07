import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import users from "./routes/user.routes.js";
import bodyParser from "body-parser";
import mock from "./controller/main.controller.js";
import productRoutes from "./routes/product.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT || 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static("public"));
app.use("/api/users", users);
app.get("/api/mock", mock.getMockProducts);
app.use("/api/products", productRoutes);

app.get("/", function (req, res) {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});
app.listen(port);
console.log("Server started at http: //localhost:" + port);
