import { useContext } from "react";
import { ThemeContext } from "./ThemeContextConstant";

export function useTheme() {
  return useContext(ThemeContext);
}