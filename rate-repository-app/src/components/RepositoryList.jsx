import { FlatList, View, StyleSheet, StatusBar, Pressable } from "react-native";
import { useNavigate } from "react-router-native";
import RepositoryItem from "./RepositoryItem";
import theme from "../theme";
import useRepositories from "../hooks/useRepositories";
import Text from "./Text";

const styles = StyleSheet.create({
  separator: {
    height: 10,
    backgroundColor: theme.colors.textSecondary,
  },
  container: {
    flex: 1,
    marginTop: StatusBar.currentHeight || 0,
  },
});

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

const ItemSeparator = () => <View style={styles.separator} />;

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
