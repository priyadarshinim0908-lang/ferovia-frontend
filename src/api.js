import axios from "axios";

const BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

const api = axios.create({ baseURL: BASE });

api.interceptors.request.use(config => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  res => res,
  async err => {
    if (err.response?.status === 401) {
      const refresh = localStorage.getItem("refresh_token");
      if (refresh) {
        try {
          const res = await axios.post(`${BASE}/token/refresh/`, { refresh });
          localStorage.setItem("access_token", res.data.access);
          err.config.headers["Authorization"] = `Bearer ${res.data.access}`;
          return api(err.config);
        } catch {
          // refresh failed, just reject
        }
      }
    }
    return Promise.reject(err);
  }
);

export const getProducts = () => api.get("/products/");
export const createProduct = (data) => api.post("/products/", data);
export const deleteProduct = (id) => api.delete(`/products/${id}/`);

export const getBatches = () => api.get("/batches/");
export const createBatch = (data) => api.post("/batches/", data);
export const deleteBatch = (id) => api.delete(`/batches/${id}/`);

export const getParameters = () => api.get("/parameters/");
export const createParameter = (data) => api.post("/parameters/", data);

export const getAlerts = () => api.get("/alerts/");
export const markAlertRead = (id) => api.patch(`/alerts/${id}/`, { is_read: true });

export const getDashboard = () => api.get("/dashboard/");

export default api;