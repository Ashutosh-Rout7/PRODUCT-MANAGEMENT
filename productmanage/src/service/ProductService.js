import axios from "axios";

const API_URL = "http://localhost:8080";

class ProductService {
  // Save product
  saveProduct(product) {
    return axios.post(`${API_URL}/saveproduct`, product);
  }

  // Get all products
  getAllProducts() {
    return axios.get(`${API_URL}/`);
  }

  // Get product by id
  getProductById(id) {
    return axios.get(`${API_URL}/${id}`);
  }

  // Delete product by id
  deleteProduct(id) {
    return axios.get(`${API_URL}/deleteproduct/${id}`);
  }

  // Edit/Update product
  editProduct(product) {
    return axios.post(`${API_URL}/editproduct/${product.id}`, product);
  }
}

export default new ProductService();
