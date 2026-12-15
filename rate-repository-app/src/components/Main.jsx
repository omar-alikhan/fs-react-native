import { Route, Routes, Navigate } from "react-router-native";
import { StyleSheet, View } from "react-native";
import AppBar from "./AppBar";
import SignIn from "./SignIn";
import SignUp from "./SignUp";
import RepositoryList from "./RepositoryList";
import Repository from "./Repository";
import ReviewForm from "./ReviewForm";
import ReviewList from "./ReviewList";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

const Main = () => {
  return (
    <View style={styles.container}>
      <AppBar></AppBar>
      <Routes>
        <Route path="/" element={<RepositoryList />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/my-reviews" element={<ReviewList />} />
        <Route path="/review" element={<ReviewForm />} />
        <Route path="/repository/:id" element={<Repository />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </View>
  );
};

export default Main;
