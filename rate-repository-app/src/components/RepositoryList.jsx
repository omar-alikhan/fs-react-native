import { FlatList, Pressable } from "react-native";
import { useNavigate } from "react-router-native";
import useRepositories from "../hooks/useRepositories";
import RepositoryItem from "./RepositoryItem";
import ItemSeparator from "./ItemSeparator";
import Text from "./Text";

export const RepositoryListContainer = ({
  repositories,
  loading,
  error,
  onRepositoryPress,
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
    />
  );
};

const RepositoryList = () => {
  const { repositories, loading, error } = useRepositories();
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
    />
  );
};

export default RepositoryList;
