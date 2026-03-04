// src/lib/axiosInstance.ts
import axios from "axios";

const api = axios.create({
	baseURL: 'http://localhost:3000/api', // otomatis gabung ke /api/users
	headers: { "Content-Type": "application/json" },
	withCredentials: true, // penting supaya cookie dikirim otomatis
});

// Interceptor REQUEST
api.interceptors.request.use(
	(config) => {
		// Tidak perlu lagi set Authorization dari localStorage
		return config;
	},
	(error) => Promise.reject(error)
);

// Interceptor RESPONSE
api.interceptors.response.use(
	(response) => response,
	(error) => {
		const msg =
			error.response?.data?.error ||
			error.response?.data?.message ||
			error.message ||
			"Terjadi kesalahan jaringan";

		return Promise.reject(new Error(msg));
	}
);

export default api;
