import { useState } from "react";
import axiosInstance from "../api/axiosInstance";

export function usePost(url) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const postData = async (payload) => {
    setLoading(true);
    setError(null);

    try{
      const response = await axiosInstance.post(url, payload);

      return response.data;
    } catch(err) {
      setError(err.response?.data?.message || err.message);

      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {postData, loading, error}
}