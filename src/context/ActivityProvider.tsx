import { useMemo, useReducer } from "react";
import { activityReducer, initialState } from "../reducers/activityReducer";
import type { Activity, ActivityProviderProps } from "../types";
import { ActivityContext } from "./ActivityContext";
import { categories } from "../data/categories";

export const ActivityProvider = ({ children }: ActivityProviderProps) => {
  const [state, dispatch] = useReducer(activityReducer, initialState);

  // Contadores
  const caloriesConsumed = useMemo(
    () =>
      state.activities.reduce(
        (total, activity) =>
          activity.category === 1 ? total + activity.calories : total,
        0,
      ),
    [state.activities],
  );

  const caloriesBurned = useMemo(
    () =>
      state.activities.reduce(
        (total, activity) =>
          activity.category === 2 ? total + activity.calories : total,
        0,
      ),
    [state.activities],
  );

  const netCalories = useMemo(
    () => caloriesConsumed - caloriesBurned,
    [caloriesConsumed, caloriesBurned],
  );

  const categoryName = (category: Activity["category"]) =>
    categories.find((cat) => cat.id === category)?.name ?? "";

  const isEmptyActivities = useMemo(
    () => state.activities.length === 0,
    [state.activities],
  );

  return (
    <ActivityContext.Provider
      value={{
        state,
        dispatch,
        caloriesConsumed,
        caloriesBurned,
        netCalories,
        categoryName,
        isEmptyActivities,
      }}
    >
      {children}
    </ActivityContext.Provider>
  );
};
