const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;
const MONGO_URI = "mongodb://127.0.0.1:27017/inventoryDB";

// Middleware to parse JSON request bodies
app.use(express.json());

// Mongoose Schema & Model for Product Inventory (Collection: products)
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Product category is required"],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Product price is required"],
      min: [0, "Price must be a non-negative number"],
    },
    quantity: {
      type: Number,
      required: [true, "Available quantity is required"],
      min: [0, "Quantity must be a non-negative number"],
    },
  },
  {
    collection: "products",
    versionKey: "__v",
  }
);

const Product = mongoose.model("Product", productSchema);

// Helper to validate numeric values strictly (rejects non-numeric strings, booleans, null, NaN)
const isValidNumber = (value) =>
  typeof value === "number" && Number.isFinite(value);

// 1. CREATE - Add a new product record
app.post("/products", async (req, res) => {
  try {
    const { name, category, price, quantity } = req.body || {};

    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({ error: "Valid product name is required" });
    }
    if (!category || typeof category !== "string" || !category.trim()) {
      return res
        .status(400)
        .json({ error: "Valid product category is required" });
    }
    if (!isValidNumber(price) || price < 0) {
      return res
        .status(400)
        .json({ error: "Price must be a non-negative numeric value" });
    }
    if (!isValidNumber(quantity) || quantity < 0) {
      return res
        .status(400)
        .json({ error: "Quantity must be a non-negative numeric value" });
    }

    const newProduct = new Product({
      name: name.trim(),
      category: category.trim(),
      price,
      quantity,
    });

    const savedProduct = await newProduct.save();
    return res.status(201).json(savedProduct);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ error: error.message });
    }
    return res.status(500).json({ error: "Internal server error" });
  }
});

// 2. READ - Retrieve all product records
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    return res.status(200).json(products);
  } catch (error) {
    return res.status(500).json({ error: "Failed to retrieve products" });
  }
});

// 3. UPDATE - Update a product record by MongoDB ID
app.put("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid product ID format" });
    }

    const updates = { ...(req.body || {}) };

    if (updates.price !== undefined && (!isValidNumber(updates.price) || updates.price < 0)) {
      return res
        .status(400)
        .json({ error: "Price must be a non-negative numeric value" });
    }
    if (
      updates.quantity !== undefined &&
      (!isValidNumber(updates.quantity) || updates.quantity < 0)
    ) {
      return res
        .status(400)
        .json({ error: "Quantity must be a non-negative numeric value" });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    return res.status(200).json(updatedProduct);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ error: error.message });
    }
    return res.status(500).json({ error: "Failed to update product" });
  }
});

// 4. DELETE - Delete a product record by MongoDB ID
app.delete("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid product ID format" });
    }

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    return res.status(200).json({
      message: "Product deleted successfully",
      deletedProduct,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ error: "Invalid product ID format" });
    }
    return res.status(500).json({ error: "Failed to delete product" });
  }
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Connect to MongoDB first, then start the Express server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB database: inventoryDB");
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to MongoDB:", error.message);
    process.exit(1);
  });
