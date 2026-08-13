import { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setEror] = useState(null);

  useEffect (() => {
    let isMounted = true;

    const fetchData = async () => {
      setLoading(true);

      try{
        const response = await axiosInstance.get(url);

        if (isMounted) setData(response.data);
      } catch (err) {
        if(isMounted) setError(err.response?.data?.message || err.message);
      } finally {
        if (isMounted) setLoading(false)
      }
    };

    fetchData();

    return() => {
      isMounted = false;
    };
  }, [url]);

  return { data, loading, error };
}