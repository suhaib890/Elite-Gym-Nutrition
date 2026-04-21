import { useEffect, useState } from "react";
import { getProducts } from "../lib/api";

export function useProducts(goal) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    setIsLoading(true);
    setError("");

    getProducts(goal)
      .then((data) => {
        if (active) {
          setProducts(data.products || []);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [goal]);

  return { products, isLoading, error };
}
