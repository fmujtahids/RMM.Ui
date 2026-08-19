import { useEffect, useState } from "react";
import { FaSave, FaTimes } from "react-icons/fa";

function MenuItemModal({ show, onClose, mode, selectedItem }) {
  const initialState = {
    name: "",
    Category: "",
    Price: "",
    Description: "",
    Image: "",
  };

  const [menuItem, setMenuItem] = useState(initialState);

  //When editing load existing date
  useEffect(() => {
    if (mode === "edit" && selectedItem) {
      setMenuItem(selectedItem);
    } else {
      setMenuItem(initialState);
    }
  }, [mode, selectedItem]);

  const handleChange = (e) => {
    setMenuItem({
      ...menuItem,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === "add") {
      console.log("Adding Item", menuItem);
    } else {
      console.log("Updating Item", menuItem);
    }
    onClose();
  };

  if (!show) return null;

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog modal-lg">
        <div className="modal-content shadow">
          {/* Header */}
          <div className="modal-header">
            <h5 className="modal-title fw-bold">
              {mode === "add" ? "Add Menu item" : "Edit Menu Item"}
            </h5>

            <button className="btn-close" onClick={onClose} />
          </div>

          {/* Body */}
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label">Item Name</label>

                  <input
                    className="form-control"
                    name="name"
                    value={menuItem.name}
                    onChange={handleChange}
                    placeholder="Enter item name"
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label">Category</label>

                  <input
                    className="form-control"
                    name="Category"
                    value={menuItem.Category}
                    onChange={handleChange}
                    placeholder="Burger, Pizza..."
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Price</label>

                  <input
                    type="number"
                    className="form-control"
                    name="Price"
                    value={menuItem.Price}
                    onChange={handleChange}
                    placeholder="0.00"
                  />
                </div>

                <div className="col-md-6 mb-3">
                  <label className="form-label">Image URL</label>

                  <input
                    className="form-control"
                    name="image"
                    value={menuItem.Image}
                    onChange={handleChange}
                    placeholder="Image URL"
                  />
                </div>

                <div className="col-12 mb-3">
                  <label className="form-label">Description</label>

                  <textarea
                    className="form-control"
                    rows="3"
                    name="description"
                    value={menuItem.Description}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Footer */}

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                <FaTimes className="me-2" />
                Cancel
              </button>

              <button type="submit" className="btn btn-primary">
                <FaSave className="me-2" />

                {mode === "add" ? "Save Item" : "Update Item"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default MenuItemModal;
