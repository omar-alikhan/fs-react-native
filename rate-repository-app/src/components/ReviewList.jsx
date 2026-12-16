import { FlatList } from "react-native";
import ItemSeparator from "./ItemSeparator";
import ReviewItem from "./ReviewItem";
import useCurrentUser from "../hooks/useCurrentUser";
import { useNavigate } from "react-router-native";
import useDeleteReview from "../hooks/useDeleteReview";

const ReviewList = () => {
  const navigate = useNavigate();
  const { currentUser, refetch } = useCurrentUser({
    includeReviews: true,
  });
  const { deleteReview } = useDeleteReview();

  const onViewPress = repositoryId => {
    navigate(`/repository/${repositoryId}`);
  };

  const onDeletePress = async deleteReviewId => {
    await deleteReview(deleteReviewId);
    await refetch();
  };

  return (
    <ReviewListContainer
      currentUser={currentUser}
      onViewPress={onViewPress}
      onDeletePress={onDeletePress}
    ></ReviewListContainer>
  );
};

const ReviewListContainer = ({ currentUser, onViewPress, onDeletePress }) => {
  return (
    <FlatList
      data={currentUser?.reviews?.edges.map(edge => edge.node) ?? []}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({ item }) => (
        <ReviewItem
          review={{ ...item, user: currentUser }}
          onViewPress={onViewPress}
          onDeletePress={onDeletePress}
          showRepositoryName
          showButtons
        ></ReviewItem>
      )}
      keyExtractor={item => item.id}
      contentContainerStyle={{ paddingBottom: 40 }}
    />
  );
};

export default ReviewList;
