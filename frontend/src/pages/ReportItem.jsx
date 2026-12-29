import { useState } from "react";
import { Link } from "react-router-dom";
import ItemForm from "../components/ItemForm.jsx";
import { createItem } from "../services/item.service.js";

function ReportItem() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [createdItem, setCreatedItem] = useState(null);

  const handleCreateItem = async (payload) => {
    setIsSubmitting(true);
    setErrorMessage("");
    setCreatedItem(null);

    try {
      const item = await createItem(payload);
      setCreatedItem(item);
      return true;
    } catch (error) {
      setErrorMessage(error.message || "Failed to submit item report.");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="page">
      <div className="page-header">
        <h1>Report Lost or Found Item</h1>
        <p>Submit details of an item you lost or found on campus.</p>
      </div>

      {createdItem && (
        <div className="alert alert-success" role="status">
          <span>
            Report submitted successfully for{" "}
            <strong>{createdItem.itemName}</strong> (Status: {createdItem.status}).
          </span>{" "}
          <Link to={`/items/${createdItem._id}`}>View Details</Link> or{" "}
          <Link to="/items">Browse All Items</Link>
        </div>
      )}

      {errorMessage && (
        <div className="alert alert-error" role="alert">
          {errorMessage}
        </div>
      )}

      <ItemForm onSubmit={handleCreateItem} isSubmitting={isSubmitting} />
    </section>
  );
}

export default ReportItem;
