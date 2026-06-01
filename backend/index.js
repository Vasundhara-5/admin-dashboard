const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = [
  { id: 1, name: "Amit", email: "amit@gmail.com" },
  { id: 2, name: "Sara", email: "sara@gmail.com" }
];

let products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 20000 }
];

// GET USERS
app.get("/users", (req, res) => {
  res.json(users);
});

// ADD USER
app.post("/users", (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email,
  };

  users.push(newUser);
  res.json(newUser);
});

// DELETE USER
app.delete("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  users = users.filter((user) => user.id !== id);

  res.json({ message: "User deleted successfully" });
});

// UPDATE USER
app.put("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);

  users = users.map((user) =>
    user.id === id
      ? { ...user, name: req.body.name, email: req.body.email }
      : user
  );

  res.json({ message: "User updated successfully" });
});

// PRODUCTS
app.get("/products", (req, res) => {
  res.json(products);
});

// ✅ FIXED PORT
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});