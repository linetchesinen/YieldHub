import axios from "axios"
const apiClient = axios.create({
  baseURL:"https://ph4mscjv-3000.euw.devtunnels.ms",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials:true
});

export default apiClient
