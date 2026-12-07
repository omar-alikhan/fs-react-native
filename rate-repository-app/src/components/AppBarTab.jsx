import { StyleSheet } from "react-native";
import Text from "./Text";
import { Link } from "react-router-native";

const styles = StyleSheet.create({
  tab: {
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
    paddingVertical: 12,
  },
});

const AppBarTab = ({ children, onPress, linkTo }) => (
  <Link to={linkTo} style={styles.tab} onPress={onPress}>
    <Text fontWeight="bold" fontSize="subheading" color="white">
      {children}
    </Text>
  </Link>
);

export default AppBarTab;
