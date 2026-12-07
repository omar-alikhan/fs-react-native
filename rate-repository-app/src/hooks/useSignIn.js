import { useMutation } from "@apollo/client/react";
import { LOGIN_USER } from "../graphql/mutations";

const useSignIn = () => {
  const [mutate, result] = useMutation(LOGIN_USER);

  const signIn = async ({ username, password }) => {
    const response = await mutate({
      variables: { username, password },
    });

    return response.data.authenticate.accessToken;
  };

  return [signIn, result];
};

export default useSignIn;
