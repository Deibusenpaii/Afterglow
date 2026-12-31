import { heroui } from "@heroui/react";

export default heroui({
  themes: {
    light: {
      colors: {
        //@ts-expect-error this is a custom color name
        "secondary-background": "#F4F4F5",
      },
    },
    dark: {
      colors: {
        background: "#0B1020",
        foreground: "#F2F4FA",
        primary: { DEFAULT: "#F2B84B", foreground: "#0B1020" },
        //@ts-expect-error this is a custom color name
        "secondary-background": "#151C31",
      },
    },
  },
});
