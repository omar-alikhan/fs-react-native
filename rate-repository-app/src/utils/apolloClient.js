import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

import { Platform } from "react-native";

const httpLink = new HttpLink({
  uri: Platform.select({
    android: "http://192.168.1.104:4000/graphql",
    web: "http://localhost:4000/graphql",
  }),
});

const createApolloClient = () => {
  return new ApolloClient({
    link: httpLink,
    cache: new InMemoryCache(),
  });
};

export default createApolloClient;
