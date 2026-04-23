const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const ItemSchema = new mongoose.Schema({
  name: String,
  price: Number
});

const Item = mongoose.model("Item", ItemSchema);

// Add item
app.post("/add", async (req, res) => {
  const item = new Item({ name: req.body.name, price: req.body.price });
  await item.save();
  res.send(item);
});

// Get items
app.get("/items", async (req, res) => {
  const items = await Item.find();
  res.send(items);
});

// Delete item
app.delete("/delete/:id", async (req, res) => {
  await Item.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port " + PORT));