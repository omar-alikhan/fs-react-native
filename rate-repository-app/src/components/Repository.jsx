import { View, FlatList } from "react-native";
import { useParams } from "react-router-native";
import { useQuery } from "@apollo/client/react";
import { GET_REPOSITORY } from "../graphql/queries";
import RepositoryItem from "./RepositoryItem";
import ReviewItem from "./ReviewItem";
import ItemSeparator from "./ItemSeparator";
import Text from "./Text";

const Repository = () => {
  const { id } = useParams();
  const { data, loading, error } = useQuery(GET_REPOSITORY, {
    variables: { id },
    fetchPolicy: "cache-and-network",
  });

  if (loading) return <Text>Loading...</Text>;
  if (error) return <Text>{error.message}</Text>;

  return (
    <FlatList
      data={data.repository.reviews.edges.map(edge => edge.node)}
      renderItem={({ item }) => <ReviewItem review={item} />}
      keyExtractor={({ id }) => id}
      ItemSeparatorComponent={<ItemSeparator />}
      contentContainerStyle={{ paddingVertical: 20 }}
      ListHeaderComponent={
        <View>
          <RepositoryItem {...data.repository} />
          <ItemSeparator />
        </View>
      }
    />
  );
};

export default Repository;
