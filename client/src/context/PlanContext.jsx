import { createContext, useContext, useEffect, useState } from "react";
import { addToPlan, getUserPlan } from "../lib/api";

const PlanContext = createContext(null);

export function PlanProvider({ children }) {
  const [plan, setPlan] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    getUserPlan()
      .then((data) => {
        if (isMounted) {
          setPlan(data.plan || []);
        }
      })
      .catch(() => {
        if (isMounted) {
          setPlan([]);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  async function handleAddToPlan(product) {
    const data = await addToPlan(product._id);
    setPlan(data.plan || []);
    return data;
  }

  return (
    <PlanContext.Provider
      value={{
        plan,
        planCount: plan.reduce((count, item) => count + item.quantity, 0),
        isLoading,
        addProductToPlan: handleAddToPlan
      }}
    >
      {children}
    </PlanContext.Provider>
  );
}

export function usePlan() {
  const context = useContext(PlanContext);

  if (!context) {
    throw new Error("usePlan must be used within PlanProvider");
  }

  return context;
}
