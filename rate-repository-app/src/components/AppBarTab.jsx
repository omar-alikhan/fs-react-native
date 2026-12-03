import { Pressable, StyleSheet } from "react-native";
import Text from "./Text";

const styles = StyleSheet.create({
  tab: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});

const AppBarTab = ({ children, onPress }) => (
  <Pressable onPress={onPress} style={styles.tab}>
    <Text fontWeight="bold" fontSize="subheading" color="white">
      {children}
    </Text>
  </Pressable>
);

export default AppBarTab;
