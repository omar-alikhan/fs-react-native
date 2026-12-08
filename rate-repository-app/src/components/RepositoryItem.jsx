import { StyleSheet, View, Image } from "react-native";
import Text from "./Text";
import theme from "../theme";

const styles = StyleSheet.create({
  container: {
    height: 160,
    flexDirection: "column",
    justifyContent: "space-around",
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
});

const RepositoryItem = ({
  fullName,
  description,
  language,
  forksCount,
  stargazersCount,
  ratingAverage,
  reviewCount,
  ownerAvatarUrl,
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
    </View>
  );
};

export default RepositoryItem;
