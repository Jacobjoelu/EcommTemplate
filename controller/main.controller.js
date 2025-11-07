import fs from "fs";
import path from "path";

const mockPath = path.join(process.cwd(), "data", "mock.json");

const getMockProducts = (req, res) => {
  try {
    const data = fs.readFileSync(mockPath, "utf-8");
    const products = JSON.parse(data);
    res.status(200).json(products);
  } catch (err) {
    console.error("Error reading mock.json:", err);
    res.status(500).json({ message: "Failed to load mock products." });
  }
};

export default {
  getMockProducts,
};
