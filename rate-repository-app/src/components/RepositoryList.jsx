import { FlatList, Pressable } from "react-native";
import { Searchbar } from "react-native-paper";
import { useNavigate } from "react-router-native";

import { useDebounce } from "use-debounce";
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
  onEndReached,
  onRepositoryPress,
  orderValue,
  onOrderValueChange,
  searchQueryValue,
  onSearchQueryValueChange,
}) => {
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
        <>
          <Searchbar
            placeholder="Search"
            onChangeText={onSearchQueryValueChange}
            value={searchQueryValue}
            style={{ marginBottom: 10 }}
          />
          <RepositorySortMenu
            selectedValue={orderValue}
            onValueChange={onOrderValueChange}
          />
        </>
      }
      ListHeaderComponentStyle={{ padding: 10, backgroundColor: "lightgray" }}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
    />
  );
};

const RepositoryList = () => {
  const [selectedOrder, setSelectedOrder] = useState("latest");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchValue] = useDebounce(searchQuery, 500);
  const { repositories, loading, error, fetchMore } = useRepositories({
    first: 4,
    ...orderOptions[selectedOrder],
    searchQuery: searchValue,
  });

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
      searchQueryValue={searchQuery}
      onSearchQueryValueChange={setSearchQuery}
      onEndReached={fetchMore}
    />
  );
};

export default RepositoryList;
