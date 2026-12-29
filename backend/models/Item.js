import mongoose from "mongoose";

export const REPORT_TYPES = ["Lost", "Found"];
export const ITEM_CATEGORIES = [
  "Electronics",
  "ID Card",
  "Books",
  "Bags",
  "Accessories",
  "Other",
];
export const ITEM_STATUSES = ["Open", "Claimed", "Returned"];

const itemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, "Item name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    reportType: {
      type: String,
      required: [true, "Report type is required"],
      enum: {
        values: REPORT_TYPES,
        message: "Report type must be Lost or Found",
      },
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: {
        values: ITEM_CATEGORIES,
        message:
          "Category must be Electronics, ID Card, Books, Bags, Accessories, or Other",
      },
      trim: true,
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
    },
    reportDate: {
      type: Date,
      required: [true, "Report date is required"],
    },
    studentName: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
    },
    rollNumber: {
      type: String,
      required: [true, "Roll number is required"],
      trim: true,
    },
    contactEmail: {
      type: String,
      required: [true, "Contact email is required"],
      trim: true,
      lowercase: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please provide a valid contact email",
      ],
    },
    status: {
      type: String,
      required: [true, "Status is required"],
      enum: {
        values: ITEM_STATUSES,
        message: "Status must be Open, Claimed, or Returned",
      },
      default: "Open",
      trim: true,
    },
  },
  {
    timestamps: true,
    collection: "items",
  }
);

const Item = mongoose.model("Item", itemSchema);

export default Item;
