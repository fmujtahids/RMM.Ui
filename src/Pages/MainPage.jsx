import { useEffect, useState } from "react";
import MenuItemModal from "../Components/MenuItemModal";
import { useNavigate, Link } from "react-router-dom";
import {
  getMenuItems,
  Image_Url,
  DeleteMenuItem,
} from "../Api Services/MenuItem";

function MainPage() {
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchedTerm, setSearchedTerm] = useState("");
  const navigate = useNavigate();
  //Api Values for table
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    LoadMenuItems();
  }, []);

  async function LoadMenuItems() {
    try {
      const data = await getMenuItems();
      setMenuItems(data);
    } catch (error) {
      console.error(error);
    }
  }

  // search functionality client side
  const filteredMenuItems = menuItems.filter((item) => {
    const search = searchedTerm.toLowerCase();

    return (
      item.name?.toLowerCase().includes(search) ||
      item.category?.toLowerCase().includes(search) ||
      item.description?.toLowerCase().includes(search)
    );
  });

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

      alert("Menu item deleted successfully.");
    } catch (error) {
      console.error(error);
      alert(error.message || "Failed to delete menu item.");
    }
  }

  return (
    <div className="container py-4">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Menu Management</h2>
          <p className="text-muted mb-0">Manage restaurant menu items.</p>
        </div>

        <Link
          to="/UpdateAdd"
          state={{ mode: "add" }}
          className="btn btn-primary"
        >
          <i className="bi bi-plus-circle me-2"></i>
          Add Menu Item
        </Link>
      </div>

      {/* Search */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <div className="input-group">
            <span className="input-group-text">
              <i className="bi bi-search"></i>
            </span>

            <input
              type="text"
              className="form-control"
              placeholder="Search menu items..."
              value={searchedTerm}
              onChange={(e) => setSearchedTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card shadow border-0">
        <div className="card-body p-0">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredMenuItems.length > 0 ? (
                filteredMenuItems.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>

                    <td>
                      <img
                        src={`${Image_Url}${item.image}`}
                        width="70"
                        className="rounded"
                      />
                    </td>

                    <td>{item.name}</td>
                    <td>{item.category}</td>
                    <td>{item.price}</td>
                    <td>
                      <span className="badge bg-success">Available</span>
                    </td>

                    <td className="text-center">
                      <button
                        className="btn btn-sm btn-outline-primary me-2"
                        onClick={() => navigate(`/ViewDetails/${item.id}`)}
                      >
                        <i className="bi bi-eye"></i>
                      </button>

                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() =>
                          navigate("/UpdateAdd", {
                            state: {
                              mode: "edit",
                              item: item,
                            },
                          })
                        }
                      >
                        <i className="bi bi-pencil"></i>
                      </button>

                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handledelete(item.id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">
                    No menu items found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}

      <nav className="mt-4 d-flex justify-content-end">
        <ul className="pagination">
          <li className="page-item disabled">
            <button className="page-link">Previous</button>
          </li>

          <li className="page-item active">
            <button className="page-link">1</button>
          </li>

          <li className="page-item">
            <button className="page-link">2</button>
          </li>

          <li className="page-item">
            <button className="page-link">3</button>
          </li>

          <li className="page-item">
            <button className="page-link">Next</button>
          </li>
        </ul>
      </nav>

      <MenuItemModal
        show={showModal}
        onClose={() => setShowModal(false)}
        mode={modalMode}
        selectedItem={selectedItem}
      />
    </div>
  );
}

export default MainPage;
