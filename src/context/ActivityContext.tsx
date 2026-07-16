import { createContext } from "react";
import type { ActivityContextProps } from "../types";

export const ActivityContext = createContext<ActivityContextProps>(null!);
