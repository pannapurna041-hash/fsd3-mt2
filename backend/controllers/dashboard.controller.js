import Item from "../models/Item.js";

export const getDashboardStats = async (_req, res) => {
  try {
    const [totalReports, lostItems, foundItems, openReports, returnedItems] =
      await Promise.all([
        Item.countDocuments(),
        Item.countDocuments({ reportType: "Lost" }),
        Item.countDocuments({ reportType: "Found" }),
        Item.countDocuments({ status: "Open" }),
        Item.countDocuments({ status: "Returned" }),
      ]);

    return res.status(200).json({
      totalReports,
      lostItems,
      foundItems,
      openReports,
      returnedItems,
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
