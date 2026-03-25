const Inventory = require("../models/inventoryModel");

// GET ALL (join product)
exports.getAll = async (req, res) => {
  try {
    const data = await Inventory.find().populate("product");

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET BY ID
exports.getById = async (req, res) => {
  try {
    const data = await Inventory.findById(req.params.id).populate("product");

    if (!data) return res.status(404).json({ message: "Not found" });

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addStock = async (req, res) => {
  const { product, quantity } = req.body;

  try {
    const inv = await Inventory.findOneAndUpdate(
      { product },
      { $inc: { stock: quantity } },
      { new: true },
    );

    res.json(inv);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.removeStock = async (req, res) => {
    const { product, quantity } = req.body;

    try {
        const inv = await Inventory.findOne({ product });

        if (!inv || inv.stock < quantity) {
            return res.status(400).json({ message: 'Not enough stock' });
        }

        inv.stock -= quantity;
        await inv.save();

        res.json(inv);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.reserve = async (req, res) => {
    const { product, quantity } = req.body;

    try {
        const inv = await Inventory.findOne({ product });

        if (!inv || inv.stock < quantity) {
            return res.status(400).json({ message: 'Not enough stock to reserve' });
        }

        inv.stock -= quantity;
        inv.reserved += quantity;

        await inv.save();

        res.json(inv);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.sold = async (req, res) => {
    const { product, quantity } = req.body;

    try {
        const inv = await Inventory.findOne({ product });

        if (!inv || inv.reserved < quantity) {
            return res.status(400).json({ message: 'Not enough reserved' });
        }

        inv.reserved -= quantity;
        inv.soldCount += quantity;

        await inv.save();

        res.json(inv);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};