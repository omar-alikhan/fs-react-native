import { View, StyleSheet, Pressable, Alert } from "react-native";
import Text from "./Text";
import theme from "../theme";

const styles = StyleSheet.create({
  container: {
    flexDirection: "col",
  },
  reviewContainer: {
    padding: 10,
    flexDirection: "row",
  },
  ratingContainer: {
    alignItems: "center",
    justifyContent: "top",
    flex: 1,
  },
  textContainer: {
    flex: 4,
  },
  reviewRating: {
    borderColor: "#0366d6",
    color: "#0366d6",
    borderWidth: 2,
    borderRadius: 20,
    height: 35,
    width: 35,
    textAlign: "center",
    alignContent: "center",
    verticalAlign: "middle",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    borderTopWidth: 1,
    borderTopColor: "lightgray",
    padding: 10,
  },
  viewButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 5,
    padding: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  deleteButton: {
    backgroundColor: "#d73a4a",
    borderRadius: 5,
    padding: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 16,
    color: "white",
    fontWeight: "bold",
  },
});

const formatDateForDisplay = dateString => {
  const displayOptions = {
    day: "2-digit",
    month: "short",
    year: "numeric",
  };
  const dateFormatter = new Intl.DateTimeFormat("en-GB", displayOptions);

  return dateFormatter.format(new Date(dateString));
};

const confirmDeleteReview = onConfirm => {
  Alert.alert("Delete review", "Are you sure you want to delete this review?", [
    { text: "Cancel", style: "cancel" },
    { text: "Delete", style: "destructive", onPress: onConfirm },
  ]);
};

const ReviewItem = ({
  review,
  showRepositoryName = false,
  showButtons = false,
  onViewPress,
  onDeletePress,
}) => {
  const handleDeleteReview = () => onDeletePress(review.id);
  return (
    <View style={styles.container}>
      <View style={styles.reviewContainer}>
        <View style={styles.ratingContainer}>
          <Text style={styles.reviewRating} fontWeight="bold">
            {review.rating}
          </Text>
        </View>
        <View style={styles.textContainer}>
          <Text fontWeight="bold" style={{ marginBottom: 2 }}>
            {showRepositoryName
              ? review.repository.fullName
              : review.user.username}
          </Text>
          <Text style={{ marginBottom: 5 }}>
            {formatDateForDisplay(review.createdAt)}
          </Text>
          <Text>{review.text}</Text>
        </View>
      </View>
      {showButtons && (
        <View style={styles.buttonContainer}>
          <Pressable
            style={styles.viewButton}
            onPress={() => onViewPress(review.repository.id)}
          >
            <Text style={styles.buttonText}>View repository</Text>
          </Pressable>
          <Pressable
            style={styles.deleteButton}
            onPress={() => confirmDeleteReview(handleDeleteReview)}
          >
            <Text style={styles.buttonText}>Delete review</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

export default ReviewItem;
