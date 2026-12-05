import { StyleSheet } from "react-native";
import Text from "./Text";
import { Link } from "react-router-native";

const styles = StyleSheet.create({
  tab: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});

const AppBarTab = ({ children, onPress, linkTo }) => (
  <Link to={linkTo} style={styles.tab}>
    <Text fontWeight="bold" fontSize="subheading" color="white">
      {children}
    </Text>
  </Link>
);

export default AppBarTab;
