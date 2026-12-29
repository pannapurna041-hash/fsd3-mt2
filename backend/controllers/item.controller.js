import mongoose from "mongoose";
import Item from "../models/Item.js";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const handleValidationOrServerError = (res, error) => {
  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors).map((err) => err.message);
    return res.status(400).json({ message: messages.join(", ") });
  }
  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid input data format" });
  }
  return res.status(500).json({ message: "Internal server error" });
};

export const createItem = async (req, res) => {
  try {
    const {
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
    } = req.body;

    const item = await Item.create({
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
      status: "Open",
    });

    return res.status(201).json(item);
  } catch (error) {
    return handleValidationOrServerError(res, error);
  }
};

export const getItems = async (req, res) => {
  try {
    const { search, reportType, category } = req.query;
    const filter = {};

    if (search && search.trim()) {
      filter.itemName = {
        $regex: escapeRegex(search.trim()),
        $options: "i",
      };
    }

    if (reportType && reportType.trim()) {
      filter.reportType = reportType.trim();
    }

    if (category && category.trim()) {
      filter.category = category.trim();
    }

    const items = await Item.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(items);
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getItemById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const item = await Item.findById(id);
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    return res.status(200).json(item);
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const updateItem = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const allowedFields = [
      "itemName",
      "description",
      "reportType",
      "category",
      "location",
      "reportDate",
      "studentName",
      "rollNumber",
      "contactEmail",
      "status",
    ];
    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const updatedItem = await Item.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    return res.status(200).json(updatedItem);
  } catch (error) {
    return handleValidationOrServerError(res, error);
  }
};

export const deleteItem = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    const deletedItem = await Item.findByIdAndDelete(id);
    if (!deletedItem) {
      return res.status(404).json({ message: "Item not found" });
    }

    return res.status(200).json({ message: "Item report deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
