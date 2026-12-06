import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

import { Platform } from "react-native";

const httpLink = new HttpLink({
  uri: Platform.select({
    android: process.env.EXPO_PUBLIC_APOLLO_ANDROID_URI,
    web: process.env.EXPO_PUBLIC_APOLLO_WEB_URI,
  }),
});

const createApolloClient = () => {
  return new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache(),
  });
};

export default createApolloClient;
