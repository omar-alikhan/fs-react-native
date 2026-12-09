import { StyleSheet, View, Text } from "react-native";
import { useParams } from "react-router-native";
import { GET_REPOSITORY } from "../graphql/queries";
import { useQuery } from "@apollo/client/react";
import RepositoryItem from "./RepositoryItem";

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
});

const Repository = () => {
  const { id } = useParams();
  console.log(id);
  const { data, loading, error } = useQuery(GET_REPOSITORY, {
    variables: { id },
  });

  if (loading) return <Text>Loading...</Text>;
  if (error) return <Text>{error.message}</Text>;

  return (
    <View style={styles.container}>
      <RepositoryItem {...data.repository} />
    </View>
  );
};

export default Repository;
