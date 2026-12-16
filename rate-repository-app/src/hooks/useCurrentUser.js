import { useQuery } from "@apollo/client/react";
import { GET_CURRENT_USER } from "../graphql/queries";

const useCurrentUser = ({ includeReviews = false } = {}) => {
  const { data, error, loading, refetch } = useQuery(GET_CURRENT_USER, {
    variables: { includeReviews },
  });

  const currentUser = data?.me;

  return { currentUser, loading, error, refetch };
};

export default useCurrentUser;
