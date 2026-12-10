import { StyleSheet, View, Image, Pressable } from "react-native";
import * as Linking from "expo-linking";
import Text from "./Text";
import theme from "../theme";

const styles = StyleSheet.create({
  container: {
    height: 180,
    flexDirection: "column",
    justifyContent: "space-around",
    paddingHorizontal: 10,
  },
  avatar: {
    width: 50,
    height: 50,
    alignSelf: "center",
    marginTop: -15,
  },
  fullName: {
    fontWeight: "bold",
    fontSize: theme.fontSizes.subheading,
    marginBottom: 5,
  },
  description: {
    fontSize: theme.fontSizes.body,
    color: theme.colors.textSecondary,
    marginBottom: 5,
  },
  language: {
    backgroundColor: theme.colors.primary,
    fontSize: theme.fontSizes.body,
    color: "white",
    padding: 5,
    borderRadius: 4,
    alignSelf: "flex-start",
  },
  statValue: {
    alignSelf: "center",
    fontWeight: theme.fontWeights.bold,
  },
  statText: {
    alignSelf: "center",
    color: theme.colors.textSecondary,
  },
  button: {
    backgroundColor: theme.colors.primary,
    borderRadius: 5,
    padding: 15,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    marginHorizontal: 20,
  },
  buttonText: {
    fontSize: 16,
    color: "white",
    fontWeight: "bold",
  },
});

const RepositoryItem = ({
  id,
  fullName,
  description,
  language,
  forksCount,
  stargazersCount,
  ratingAverage,
  reviewCount,
  ownerAvatarUrl,
  url,
}) => {
  const formatValue = value => {
    return value >= 1000 ? `${(value / 1000).toFixed(1)}k` : value;
  };

  return (
    <View testID="repositoryItem" style={styles.container}>
      <View
        style={{
          flexDirection: "row",
          flex: 2,
        }}
      >
        <View
          style={{
            flex: 1,

            justifyContent: "center",
          }}
        >
          <Image
            style={styles.avatar}
            source={{
              uri: ownerAvatarUrl,
            }}
          />
        </View>
        <View
          style={{
            flex: 4,
            justifyContent: "center",
          }}
        >
          <Text style={styles.fullName}>{fullName}</Text>
          <Text style={styles.description}>{description}</Text>
          <Text style={styles.language}>{language}</Text>
        </View>
      </View>
      <View
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-evenly",
          flex: 1,
        }}
      >
        <View>
          <Text style={styles.statValue}>{formatValue(stargazersCount)}</Text>
          <Text style={styles.statText}>Stars</Text>
        </View>
        <View>
          <Text style={styles.statValue}>{formatValue(forksCount)}</Text>
          <Text style={styles.statText}>Forks</Text>
        </View>
        <View>
          <Text style={styles.statValue}>{formatValue(reviewCount)}</Text>
          <Text style={styles.statText}>Reviews</Text>
        </View>
        <View>
          <Text style={styles.statValue}>{formatValue(ratingAverage)}</Text>
          <Text style={styles.statText}>Rating</Text>
        </View>
      </View>
      {url && (
        <Pressable style={styles.button} onPress={() => Linking.openURL(url)}>
          <Text style={styles.buttonText}>Open In GitHub</Text>
        </Pressable>
      )}
    </View>
  );
};

export default RepositoryItem;
