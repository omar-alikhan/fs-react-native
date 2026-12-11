import { View, StyleSheet, ScrollView } from "react-native";
import Constants from "expo-constants";
import theme from "../theme";
import AppBarTab from "./AppBarTab";
import { useQuery } from "@apollo/client/react";
import { GET_ME } from "../graphql/queries";
import useSignOut from "../hooks/useSignOut";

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
  const { data } = useQuery(GET_ME);
  const signOut = useSignOut();
  const isLoggedIn = !!data?.me;
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} horizontal>
        <AppBarTab linkTo="/">Repositories</AppBarTab>
        {isLoggedIn ? (
          <>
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
