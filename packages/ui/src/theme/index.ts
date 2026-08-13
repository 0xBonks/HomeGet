import type { ThemeConfig } from "antd";

export const theme: ThemeConfig = {
  token: {
    colorPrimary: "#1668dc",
    borderRadius: 6,
    fontFamily: "var(--font-sans)",
  },
  components: {
    Button: {
      controlHeight: 40,
    },
  },
};