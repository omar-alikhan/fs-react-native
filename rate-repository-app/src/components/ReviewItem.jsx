import { View, StyleSheet } from "react-native";
import Text from "./Text";

const styles = StyleSheet.create({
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

const ReviewItem = ({ review, showRepositoryName = false }) => {
  return (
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
  );
};

export default ReviewItem;
