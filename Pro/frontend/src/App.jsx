
import { useEffect, useState } from "react";
import API from "./api";
import "./App.css";

const initialForm = {
  name: "",
  price: "",
  category: "",
  stock: "",
  availability: "Available"
};

function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fetchProducts = async () => {
    try {
      const response = await API.get("/products");
      setProducts(response.data);
    } catch (error) {
      setMessage("Could not load products. Check the backend.");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (!image) {
      setPreview("");
      return;
    }

    const url = URL.createObjectURL(image);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [image]);

  const resetForm = () => {
    setForm(initialForm);
    setImage(null);
    setEditId(null);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessage("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be below 5 MB.");
      e.target.value = "";
      return;
    }

    setImage(file);
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!editId && !image) {
      setMessage("Please select a product image.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      if (editId) {
        await API.put(`/products/${editId}`, {
          ...form,
          price: Number(form.price),
          stock: Number(form.stock)
        });

        if (image) {
          const imageData = new FormData();
          imageData.append("file", image);
          await API.post(`/products/${editId}/upload`, imageData);
        }

        setMessage("Product updated successfully.");
      } else {
        const productData = new FormData();

        Object.entries(form).forEach(([key, value]) => {
          productData.append(key, value);
        });

        productData.append("file", image);

        await API.post("/products", productData);
        setMessage("Product added successfully.");
      }

      resetForm();
      await fetchProducts();
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setEditId(product._id);
    setForm({
      name: product.name,
      price: product.price,
      category: product.category || "",
      stock: product.stock,
      availability: product.availability
    });
    setImage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await API.delete(`/products/${id}`);
      setMessage("Product deleted successfully.");
      await fetchProducts();
    } catch (error) {
      setMessage(error.response?.data?.message || "Delete failed.");
    }
  };

  const handleCardImageChange = async (id, file) => {
    if (!file) return;

    if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
      setMessage("Choose an image smaller than 5 MB.");
      return;
    }

    const data = new FormData();
    data.append("file", file);

    try {
      setMessage("Updating image...");
      await API.post(`/products/${id}/upload`, data);
      setMessage("Image updated successfully.");
      await fetchProducts();
    } catch (error) {
      setMessage(error.response?.data?.message || "Image upload failed.");
    }
  };

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">ProductHub</div>
        <span>Inventory Management</span>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <p className="eyebrow">INVENTORY</p>
            <h1>Product Dashboard</h1>
            <p>Manage your products, stock and images.</p>
          </div>

          <div className="total-box">
            <span>Total Products</span>
            <strong>{products.length}</strong>
          </div>
        </section>

        {message && (
          <div className="message">
            {message}
            <button onClick={() => setMessage("")}>×</button>
          </div>
        )}

        <section className="form-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">PRODUCT DETAILS</p>
              <h2>{editId ? "Edit Product" : "Add Product"}</h2>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="product-form">
            <div className="form-field">
              <label>Product Name</label>
              <input
                name="name"
                placeholder="Enter product name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Price (₹)</label>
              <input
                name="price"
                type="number"
                min="0"
                placeholder="Enter price"
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Category</label>
              <input
                name="category"
                placeholder="Enter category"
                value={form.category}
                onChange={handleChange}
              />
            </div>

            <div className="form-field">
              <label>Stock</label>
              <input
                name="stock"
                type="number"
                min="0"
                placeholder="Enter stock"
                value={form.stock}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Availability</label>
              <select
                name="availability"
                value={form.availability}
                onChange={handleChange}
              >
                <option value="Available">Available</option>
                <option value="Out of Stock">Out of Stock</option>
              </select>
            </div>

            <div className="form-field">
              <label>Product Image {!editId && "*"}</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                required={!editId}
              />
            </div>

            {preview && (
              <div className="image-preview">
                <img src={preview} alt="Product preview" />
                <span>Image preview</span>
              </div>
            )}

            {editId && !image && (
              <p className="edit-note">
                Leave image empty to keep the current product image.
              </p>
            )}

            <div className="form-actions">
              <button
                className="primary-btn"
                type="submit"
                disabled={loading}
              >
                {loading
                  ? "Saving..."
                  : editId
                    ? "Update Product"
                    : "Add Product"}
              </button>

              {editId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="products-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR INVENTORY</p>
              <h2>All Products</h2>
            </div>
            <span className="product-count">
              {products.length} products
            </span>
          </div>

          {products.length === 0 ? (
            <div className="empty-state">
              <h3>No products yet</h3>
              <p>Add your first product above.</p>
            </div>
          ) : (
            <div className="product-grid">
              {products.map((product) => (
                <article className="product-card" key={product._id}>
                  <div className="product-image">
                    {product.imageUrl ? (
                      <img src={product.imageUrl} alt={product.name} />
                    ) : (
                      <div className="image-placeholder">
                        No image
                      </div>
                    )}

                    <label className="change-image">
                      Change image
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          handleCardImageChange(
                            product._id,
                            e.target.files[0]
                          );
                          e.target.value = "";
                        }}
                      />
                    </label>
                  </div>

                  <div className="product-info">
                    <div className="product-topline">
                      <span className="category-tag">
                        {product.category || "Uncategorized"}
                      </span>

                      <span
                        className={`status ${
                          product.availability === "Available"
                            ? "available"
                            : "out"
                        }`}
                      >
                        {product.availability}
                      </span>
                    </div>

                    <h3>{product.name}</h3>

                    <div className="product-details">
                      <div>
                        <span>Price</span>
                        <strong>
                          ₹{Number(product.price).toLocaleString("en-IN")}
                        </strong>
                      </div>

                      <div>
                        <span>Stock</span>
                        <strong>{product.stock} units</strong>
                      </div>
                    </div>

                    <div className="card-actions">
                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(product)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(product._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="footer">
        ProductHub · Inventory Management
      </footer>
    </div>
  );
}

export default App;
