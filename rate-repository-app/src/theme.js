import { Platform } from "react-native";

const theme = {
  colors: {
    textPrimary: "#24292e",
    textSecondary: "#586069",
    primary: "#0366d6",
    appBarBackground: "#24292e",
    appBarText: "white",
  },
  fontSizes: {
    body: 14,
    subheading: 16,
  },
  fonts: {
    main: Platform.select({
      android: { fontFamily: "Roboto" },
      ios: { fontFamily: "Arial" },
      default: { fontFamily: "System" },
    }),
  },
  fontWeights: {
    normal: "400",
    bold: "700",
  },
};

export default theme;
