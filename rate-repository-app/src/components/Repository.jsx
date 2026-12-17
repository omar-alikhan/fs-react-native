import { View, FlatList } from "react-native";
import { useParams } from "react-router-native";
import RepositoryItem from "./RepositoryItem";
import ReviewItem from "./ReviewItem";
import ItemSeparator from "./ItemSeparator";
import Text from "./Text";
import useRepository from "../hooks/useRepository";

const Repository = () => {
  const { id } = useParams();
  const { repository, error, fetchMore } = useRepository({
    id,
    first: 4,
  });

  if (error) return <Text>{error.message}</Text>;

  return (
    <FlatList
      data={repository?.reviews.edges.map(edge => edge.node)}
      renderItem={({ item }) => <ReviewItem review={item} />}
      keyExtractor={({ id }) => id}
      ItemSeparatorComponent={<ItemSeparator />}
      contentContainerStyle={{ paddingVertical: 20 }}
      ListHeaderComponent={
        <View>
          <RepositoryItem {...repository} />
          <ItemSeparator />
        </View>
      }
      onEndReached={fetchMore}
      onEndReachedThreshold={0.5}
    />
  );
};

export default Repository;
