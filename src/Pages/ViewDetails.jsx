import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  getMenuItembyID,
  Image_Url,
  DeleteMenuItem,
} from "../Api Services/MenuItem";
import AdditionalInfo from "../Components/AdditionalInfo";

function ViewDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [menuItem, setMenuItems] = useState(null);
  const [Loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load Menu Item from Api
  useEffect(() => {
    async function LoadMenuItem() {
      try {
        setLoading(true);
        setError("");
        const data = await getMenuItembyID(id);

        setMenuItems(data);
      } catch (error) {
        console.error(error);
        setError("Failed to load menu item");
      } finally {
        setLoading(false);
      }
    }
    LoadMenuItem();
  }, [id]);

  //Handle delete call
  async function handledelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this menu Item ?",
    );

    if (!confirmed) {
      return;
    }

    try {
      await DeleteMenuItem(id);

      // Remove deleted item from current table
      setMenuItems((prevItems) => prevItems.filter((item) => item.id !== id));

      navigate("/MainPage");

      alert("Menu item deleted successfully.");
    } catch (error) {
      console.error(error);
      alert(error.message || "Failed to delete menu item.");
    }
  }

  // Loading
  if (Loading) {
    return (
      <div className="container py-5">
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>

          <p className="text-muted mt-3">Loading menu item...</p>
        </div>
      </div>
    );
  }

  // Error / item not found
  if (error || !menuItem) {
    return (
      <div className="container py-5">
        <div className="text-center py-5">
          <i className="bi bi-exclamation-circle display-3 text-muted"></i>

          <h2 className="mt-3">Menu Item Not Found</h2>

          <p className="text-muted">
            {error || "The menu item you're looking for does not exist."}
          </p>

          <button
            className="btn btn-primary"
            onClick={() => navigate("/MainPage")}
          >
            <i className="bi bi-arrow-left me-2"></i>
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <button
              className="btn btn-link p-0 text-decoration-none"
              onClick={() => navigate("/MainPage")}
            >
              Menu Management
            </button>
          </li>

          <li className="breadcrumb-item">{menuItem.Category}</li>

          <li className="breadcrumb-item active" aria-current="page">
            {menuItem.name}
          </li>
        </ol>
      </nav>

      {/* Back Button */}
      <button
        className="btn btn-outline-secondary mb-4"
        onClick={() => navigate("/MainPage")}
      >
        <i className="bi bi-arrow-left me-2"></i>
        Back to Menu
      </button>

      {/* Product Card */}
      <div className="card border-0 shadow-sm overflow-hidden">
        <div className="row g-0">
          {/* Product Image */}
          <div className="col-lg-6 bg-light d-flex align-items-center justify-content-center p-4">
            <div className="w-100 text-center">
              <img
                src={`${Image_Url}${menuItem.image}`}
                alt={menuItem.name}
                className="img-fluid rounded"
                style={{
                  maxHeight: "500px",
                  width: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          </div>

          {/* Product Information */}
          <div className="col-lg-6">
            <div className="p-4 p-lg-5">
              {/* Category */}
              <div className="mb-3">
                <span className="badge bg-primary-subtle text-primary px-3 py-2">
                  {menuItem.category}
                </span>
              </div>

              {/* Product Name */}
              <h1 className="display-6 fw-bold mb-3">{menuItem.name}</h1>

              {/* Rating */}
              <div className="d-flex align-items-center mb-4">
                <div className="text-warning me-2">
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-fill"></i>
                  <i className="bi bi-star-half"></i>
                </div>

                <span className="text-muted">4.5 (120 reviews)</span>
              </div>

              {/* Price */}
              <div className="mb-4">
                <span className="display-6 fw-bold text-primary">
                  ${menuItem.price.toFixed(2)}
                </span>
              </div>

              <hr />

              {/* Availability */}
              <div className="d-flex align-items-center mb-4 mt-4">
                <span className="badge bg-success rounded-pill px-3 py-2 me-2">
                  <i className="bi bi-check-circle me-1"></i>
                  Available
                </span>

                <span className="text-muted">In stock</span>
              </div>

              {/* Description */}
              <div className="mb-4">
                <h5 className="fw-bold mb-2">Description</h5>

                <p className="text-muted lh-lg">{menuItem.description}</p>
              </div>

              {/* Product Information */}
              <div className="bg-light rounded p-3 mb-4">
                <div className="row">
                  <div className="col-6 mb-3">
                    <small className="text-muted d-block">Item ID</small>

                    <span className="fw-semibold">#{menuItem.id}</span>
                  </div>

                  <div className="col-6 mb-3">
                    <small className="text-muted d-block">Category</small>

                    <span className="fw-semibold">{menuItem.category}</span>
                  </div>

                  <div className="col-6">
                    <small className="text-muted d-block">Availability</small>

                    <span className="fw-semibold text-success">Available</span>
                  </div>

                  <div className="col-6">
                    <small className="text-muted d-block">Price</small>

                    <span className="fw-semibold">
                      ${menuItem.price.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="d-flex gap-2">
                <button
                  className="btn btn-primary btn-lg flex-grow-1"
                  onClick={() => {
                    // Later: implement edit functionality
                    navigate("/UpdateAdd", {
                      state: {
                        mode: "edit",
                        item: menuItem,
                      },
                    });
                  }}
                >
                  <i className="bi bi-pencil me-2"></i>
                  Edit Item
                </button>

                <button
                  className="btn btn-outline-danger btn-lg"
                  title="Delete Item"
                  onClick={() => handledelete(menuItem.id)}
                >
                  <i className="bi bi-trash"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <AdditionalInfo></AdditionalInfo>
    </div>
  );
}

export default ViewDetails;
