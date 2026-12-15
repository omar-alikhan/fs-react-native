import { FlatList } from "react-native";
import ItemSeparator from "./ItemSeparator";
import ReviewItem from "./ReviewItem";
import useCurrentUser from "../hooks/useCurrentUser";

const ReviewList = () => {
  const { currentUser } = useCurrentUser({
    includeReviews: true,
  });

  return <ReviewListContainer currentUser={currentUser}></ReviewListContainer>;
};

const ReviewListContainer = ({ currentUser }) => {
  return (
    <FlatList
      data={currentUser?.reviews?.edges.map(edge => edge.node) ?? []}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({ item }) => (
        <ReviewItem
          review={{ ...item, user: currentUser }}
          showRepositoryName
        ></ReviewItem>
      )}
      keyExtractor={item => item.id}
    />
  );
};

export default ReviewList;
