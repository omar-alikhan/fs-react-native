import { FlatList, Pressable } from "react-native";
import { useNavigate } from "react-router-native";
import { useState } from "react";
import useRepositories from "../hooks/useRepositories";
import RepositoryItem from "./RepositoryItem";
import ItemSeparator from "./ItemSeparator";
import Text from "./Text";
import RepositorySortMenu from "./RepositorySortMenu";

const orderOptions = {
  latest: {
    orderBy: "CREATED_AT",
    orderDirection: "DESC",
  },
  highest: {
    orderBy: "RATING_AVERAGE",
    orderDirection: "DESC",
  },
  lowest: {
    orderBy: "RATING_AVERAGE",
    orderDirection: "ASC",
  },
};

export const RepositoryListContainer = ({
  repositories,
  loading,
  error,
  onRepositoryPress,
  orderValue,
  onOrderValueChange,
}) => {
  if (loading) return <Text>Loading...</Text>;
  if (error) return <Text>{error.message}</Text>;

  const repositoryNodes = repositories
    ? repositories.edges.map(edge => edge.node)
    : [];

  return (
    <FlatList
      data={repositoryNodes}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({ item }) => (
        <Pressable onPress={() => onRepositoryPress(item.id)}>
          <RepositoryItem {...item}></RepositoryItem>
        </Pressable>
      )}
      keyExtractor={item => item.id}
      ListHeaderComponent={
        <RepositorySortMenu
          selectedValue={orderValue}
          onValueChange={onOrderValueChange}
        />
      }
      ListHeaderComponentStyle={{ padding: 10, backgroundColor: "lightgray" }}
    />
  );
};

const RepositoryList = () => {
  const [selectedOrder, setSelectedOrder] = useState("latest");
  const { repositories, loading, error } = useRepositories(
    orderOptions[selectedOrder],
  );

  const navigate = useNavigate();
  const onRepositoryPress = itemId => {
    navigate(`/repository/${itemId}`);
  };

  return (
    <RepositoryListContainer
      repositories={repositories}
      loading={loading}
      error={error}
      onRepositoryPress={onRepositoryPress}
      orderValue={selectedOrder}
      onOrderValueChange={setSelectedOrder}
    />
  );
};

export default RepositoryList;
