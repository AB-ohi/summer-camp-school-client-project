import { useEffect } from 'react';
import axios from 'axios';

const axiosSecure = axios.create({
  baseURL: 'https://summer-camp-school-server-project-ab-ohi.vercel.app', 
});
const useAxiosSecure = () => {
  useEffect(() => {
    const requestInterceptor = axiosSecure.interceptors.request.use((config) => {
      const token = localStorage.getItem('access-token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    return () => axiosSecure.interceptors.request.eject(requestInterceptor);
  }, []);

  return [axiosSecure];
};

export default useAxiosSecure;
