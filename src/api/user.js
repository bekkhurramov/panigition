    import axios from "axios";
    const token = localStorage.getItem("token");

    const axious  = axios.create({
        baseURL: import.meta.env.VITE_BASE_URL,
    })
    axious.interceptors.request.use(config => {
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    })
    export default axious