import type { Dispatch, ReactNode } from "react";

export type Category = {
  id: number;
  name: string;
};

export type Activity = {
  id: string;
  category: number;
  name: string;
  calories: number;
};

export type ActivityActions =
  | { type: "save-activity"; payload: { newActivity: Activity } }
  | { type: "set-activeId"; payload: { id: Activity["id"] } }
  | { type: "delete-activity"; payload: { id: Activity["id"] } }
  | { type: "restart-app" };

export type ActivityState = {
  activities: Activity[];
  activeId: Activity["id"];
};

export type ActivityProviderProps = {
  children: ReactNode;
};

export type ActivityContextProps = {
  state: ActivityState;
  dispatch: Dispatch<ActivityActions>;
  caloriesConsumed: number;
  caloriesBurned: number;
  netCalories: number;
  categoryName: (category: Activity["category"]) => string;
  isEmptyActivities: boolean;
};

export type CalorieDisplayProps = {
  calories: number;
  text: string;
};

