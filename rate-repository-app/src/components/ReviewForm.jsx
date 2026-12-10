import { useFormik } from "formik";
import { View, Text, TextInput, StyleSheet, Pressable } from "react-native";
import * as yup from "yup";
import theme from "../theme";
import { useNavigate } from "react-router-native";
import useCreateReview from "../hooks/useCreateReview";

const styles = StyleSheet.create({
  container: {
    rowGap: 10,
    padding: 20,
  },
  input: {
    fontSize: 16,
    borderColor: "black",
    borderWidth: 2,
    borderRadius: 5,
    padding: 10,
  },
  button: {
    backgroundColor: theme.colors.primary,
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
  inputError: {
    borderColor: "#d73a4a",
  },
  errorText: {
    color: "#d73a4a",
  },
});

const initialValues = {
  repositoryOwnerName: "",
  repositoryName: "",
  rating: "",
  review: "",
};

const validationSchema = yup.object().shape({
  repositoryOwnerName: yup
    .string()
    .required("Repository owner name is required"),
  repositoryName: yup.string().required("Repository name is required"),
  rating: yup
    .number()
    .typeError("Rating must be a number")
    .min(0)
    .max(100)
    .required("Rating is required"),
  review: yup.string().optional(),
});

const ReviewFormContainer = ({ onSubmit, loading, error }) => {
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit,
  });

  return (
    <View style={styles.container}>
      {error && <Text style={styles.errorText}>{error.message}</Text>}
      <TextInput
        style={[
          styles.input,
          theme.fonts.main,
          formik.touched.repositoryOwnerName &&
            formik.errors.repositoryOwnerName &&
            styles.inputError,
        ]}
        placeholder="Repository owner name"
        value={formik.values.repositoryOwnerName}
        onChangeText={formik.handleChange("repositoryOwnerName")}
        onBlur={formik.handleBlur("repositoryOwnerName")}
      />
      {formik.touched.repositoryOwnerName &&
        formik.errors.repositoryOwnerName && (
          <Text style={styles.errorText}>
            {formik.errors.repositoryOwnerName}
          </Text>
        )}
      <TextInput
        style={[
          styles.input,
          theme.fonts.main,
          formik.touched.repositoryName &&
            formik.errors.repositoryName &&
            styles.inputError,
        ]}
        placeholder="Repository name"
        value={formik.values.repositoryName}
        onChangeText={formik.handleChange("repositoryName")}
        onBlur={formik.handleBlur("repositoryName")}
      />
      {formik.touched.repositoryName && formik.errors.repositoryName && (
        <Text style={styles.errorText}>{formik.errors.repositoryName}</Text>
      )}
      <TextInput
        style={[
          styles.input,
          theme.fonts.main,
          formik.touched.rating && formik.errors.rating && styles.inputError,
        ]}
        placeholder="Rating between 0 and 100"
        value={formik.values.rating}
        onChangeText={formik.handleChange("rating")}
        onBlur={formik.handleBlur("rating")}
        keyboardType="numeric"
      />
      {formik.touched.rating && formik.errors.rating && (
        <Text style={styles.errorText}>{formik.errors.rating}</Text>
      )}
      <TextInput
        style={[styles.input, theme.fonts.main]}
        placeholder="Review"
        value={formik.values.review}
        onChangeText={formik.handleChange("review")}
        onBlur={formik.handleBlur("review")}
        multiline
      />
      <Pressable
        style={styles.button}
        onPress={formik.handleSubmit}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Submitting..." : "Create a review"}
        </Text>
      </Pressable>
    </View>
  );
};

const ReviewForm = () => {
  const [createReview, { loading, error }] = useCreateReview();
  const navigate = useNavigate();
  const onSubmit = async values => {
    const repositoryId = await createReview(values);
    navigate(`/repository/${repositoryId}`);
  };

  return (
    <ReviewFormContainer loading={loading} error={error} onSubmit={onSubmit} />
  );
};

export default ReviewForm;
