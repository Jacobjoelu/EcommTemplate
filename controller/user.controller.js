import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";

const usersPath = path.join(process.cwd(), "data", "user.json");

/**
 * Utility function: Ensure the data directory and user.json exist.
 * If not, create them.
 */
function ensureUserFile() {
  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir);
  }

  if (!fs.existsSync(usersPath)) {
    fs.writeFileSync(usersPath, JSON.stringify([], null, 2));
  }
}

// ---------- SIGNUP ----------
const signup = (req, res) => {
  const { username, email, password, confirmPassword } = req.body;

  // Validate fields
  if (!username || !email || !password || !confirmPassword) {
    return res.send("All fields are required.");
  }

  if (password !== confirmPassword) {
    return res.send("Passwords do not match.");
  }

  // Ensure file and directory exist
  ensureUserFile();

  // Read users
  let users = JSON.parse(fs.readFileSync(usersPath, "utf-8"));

  // Check if email exists
  const existing = users.find((u) => u.email === email);
  if (existing) {
    return res.send("Email already exists.");
  }

  // Hash password and save
  const hashedPassword = bcrypt.hashSync(password, 10);
  const newUser = { username, email, password: hashedPassword };
  users.push(newUser);

  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

  // Redirect to homepage after successful signup
  res.redirect("/");
};

// ---------- LOGIN ----------
const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.send("Email and password are required.");
  }

  // If user.json doesn’t exist yet, login should fail
  if (!fs.existsSync(usersPath)) {
    return res.send("No user database found. Please sign up first.");
  }

  const users = JSON.parse(fs.readFileSync(usersPath, "utf-8"));
  const user = users.find((u) => u.email === email);

  if (!user) {
    return res.send("Invalid email or password.");
  }

  const isMatch = bcrypt.compareSync(password, user.password);
  if (!isMatch) {
    return res.send("Invalid email or password.");
  }

  // Successful login -> redirect home
  res.redirect("/");
};
export default { signup, login };
