import { View, StyleSheet, ScrollView } from "react-native";
import Constants from "expo-constants";
import theme from "../theme";
import AppBarTab from "./AppBarTab";
import useSignOut from "../hooks/useSignOut";
import useCurrentUser from "../hooks/useCurrentUser";

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight * 1.5,
    paddingBottom: Constants.statusBarHeight * 0.5,
    backgroundColor: theme.colors.appBarBackground,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: 16,
    paddingHorizontal: 16,
  },
});

const AppBar = () => {
  const { currentUser } = useCurrentUser();
  const signOut = useSignOut();
  const isLoggedIn = !!currentUser;
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} horizontal>
        <AppBarTab linkTo="/">Repositories</AppBarTab>
        {isLoggedIn ? (
          <>
            <AppBarTab linkTo="/my-reviews">My reviews</AppBarTab>
            <AppBarTab linkTo="/review">Create a review</AppBarTab>
            <AppBarTab onPress={signOut}>Sign out</AppBarTab>
          </>
        ) : (
          <>
            <AppBarTab linkTo="/signin">Sign In</AppBarTab>
            <AppBarTab linkTo="/signup">Sign Up</AppBarTab>
          </>
        )}
      </ScrollView>
    </View>
  );
};

export default AppBar;
