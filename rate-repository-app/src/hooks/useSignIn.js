import { useMutation, useApolloClient } from "@apollo/client/react";
import { LOGIN_USER } from "../graphql/mutations";
import useAuthStorage from "../hooks/useAuthStorage";

const useSignIn = () => {
  const authStorage = useAuthStorage();
  const apolloClient = useApolloClient();
  const [mutate, result] = useMutation(LOGIN_USER);

  const signIn = async ({ username, password }) => {
    const response = await mutate({
      variables: { username, password },
    });

    const accessToken = response.data.authenticate.accessToken;
    await authStorage.setAccessToken(accessToken);
    apolloClient.resetStore();

    return accessToken;
  };

  return [signIn, result];
};

export default useSignIn;
