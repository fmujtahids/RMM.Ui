import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  CreateMenuItem,
  UpdateMenuItem,
  Image_Url,
} from "../Api Services/MenuItem";

function UpdateAdd() {
  const navigate = useNavigate();
  const location = useLocation();

  //If state contains mode == edit then we are editing
  const mode = location.state?.mode || "add";
  const selectedItem = location.state?.item || null;

  const isEdit = mode === "edit";

  //Form Fields
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  // UI State
  const [Loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Image preview
  const [imagePreview, setImagePreview] = useState(null);

  //Populate form when mode - edit
  useEffect(() => {
    if (isEdit && selectedItem) {
      setName(selectedItem.name || "");
      setCategory(selectedItem.category || "");
      setDescription(selectedItem.description || "");
      setPrice(selectedItem.price || "");

      if (selectedItem.image) {
        setImagePreview(`${Image_Url}${selectedItem.image}`);
      }
    }
  }, [isEdit, selectedItem]);

  // Handle image selection
  function handleImageChange(e) {
    const file = e.target.files[0];

    if (!file) {
      return;
    }

    const allowedType = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

    if (!allowedType.includes(file.type)) {
      setError("Only JPG, JPEG, PNG and WEB images are supported");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image cannot be larger than 5MB");
      return;
    }

    setError("");
    setImage(file);

    //Create Preview
    const previewUrl = URL.createObjectURL(file);
    setImagePreview(previewUrl);
  }

  // Submit Form
  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setSuccess("");

    //Validation
    if (!name.trim()) {
      setError("Item name is required");
      return;
    }

    if (!category) {
      setError("Please select a category");
      return;
    }

    if (!price || Number(price) <= 0) {
      setError("Item enter a valid price.");
      return;
    }

    //Image required only for new item
    if (!isEdit && !image) {
      setError("Please select a image");
      return;
    }

    try {
      setLoading(true);

      const menuItem = {
        name: name,
        category: category,
        description: description,
        price: price,
        image: image,
      };

      if (isEdit) {
        await UpdateMenuItem(selectedItem.id, menuItem);
        setSuccess("Menu item updated successfully");
      } else {
        await CreateMenuItem(menuItem);
        setSuccess("Menu Item was created successfully");
      }

      // Give user time to see the message
      setTimeout(() => {
        navigate("/MainPage");
      }, 1000);
    } catch (error) {
      console.error(error);

      setError(
        error.message || `Failed to ${isEdit ? "Update" : "Create"} menu Item.`,
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container py-4">
      {/* Header */}

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">
            {isEdit ? "Edit Menu Item" : "Add Menu Item"}
          </h2>

          <p className="text-muted mb-0">
            {isEdit
              ? "Update the menu item details below."
              : "Add a new item to your restaurant menu."}
          </p>
        </div>

        <button
          className="btn btn-outline-secondary"
          onClick={() => navigate("/MainPage")}
        >
          <i className="bi bi-arrow-left me-2"></i>
          Back to Menu
        </button>
      </div>

      {/* Success */}

      {success && (
        <div className="alert alert-success" role="alert">
          <i className="bi bi-check-circle me-2"></i>
          {success}
        </div>
      )}

      {/* Error */}

      {error && (
        <div className="alert alert-danger" role="alert">
          <i className="bi bi-exclamation-circle me-2"></i>
          {error}
        </div>
      )}

      {/* Form */}

      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white py-3">
          <h5 className="mb-0 fw-bold">Menu Item Information</h5>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="card-body">
            <div className="row g-4">
              {/* Item Name */}

              <div className="col-md-6">
                <label className="form-label fw-semibold">Item Name</label>

                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Chicken Biryani"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              {/* Category */}

              <div className="col-md-6">
                <label className="form-label fw-semibold">Category</label>

                <select
                  className="form-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">Select Category</option>

                  <option value="Appetizer">Appetizer</option>

                  <option value="Main Course">Main Course</option>

                  <option value="Dessert">Dessert</option>

                  <option value="Beverage">Beverage</option>

                  <option value="Side">Side</option>
                </select>
              </div>

              {/* Description */}

              <div className="col-12">
                <label className="form-label fw-semibold">Description</label>

                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Describe the menu item..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              {/* Price */}

              <div className="col-md-6">
                <label className="form-label fw-semibold">Price</label>

                <div className="input-group">
                  <span className="input-group-text">$</span>

                  <input
                    type="number"
                    className="form-control"
                    placeholder="0.00"
                    step="0.01"
                    min="0"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                  />
                </div>
              </div>

              {/* Image */}

              <div className="col-md-6">
                <label className="form-label fw-semibold">
                  {isEdit ? "Change Image" : "Menu Item Image"}
                </label>

                <input
                  type="file"
                  className="form-control"
                  accept=".jpg,.jpeg,.png,.webp"
                  onChange={handleImageChange}
                />

                <small className="text-muted">
                  JPG, JPEG, PNG or WEBP. Maximum 5MB.
                </small>
              </div>

              {/* Image Preview */}

              {imagePreview && (
                <div className="col-12">
                  <label className="form-label fw-semibold">
                    Image Preview
                  </label>

                  <div>
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="rounded border"
                      style={{
                        width: "220px",
                        height: "160px",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}

          <div className="card-footer bg-white d-flex justify-content-end gap-2 py-3">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => navigate("/MainPage")}
              disabled={Loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={Loading}
            >
              {Loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>

                  {isEdit ? "Updating..." : "Saving..."}
                </>
              ) : (
                <>
                  <i
                    className={`bi ${
                      isEdit ? "bi-pencil" : "bi-plus-circle"
                    } me-2`}
                  ></i>

                  {isEdit ? "Update Item" : "Save Item"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateAdd;
