import { useMutation } from "@apollo/client/react";
import { CREATE_REVIEW } from "../graphql/mutations";

const useCreateReview = () => {
  const [mutate, result] = useMutation(CREATE_REVIEW);

  const createReview = async ({
    repositoryOwnerName,
    repositoryName,
    rating,
    review,
  }) => {
    const { data } = await mutate({
      variables: {
        ownerName: repositoryOwnerName,
        repositoryName: repositoryName,
        rating: Number(rating),
        text: review,
      },
    });

    return data.createReview.repository.id;
  };

  return [createReview, result];
};

export default useCreateReview;
