import { useState, useEffect } from "react";
import { Platform } from "react-native";

const useRepositories = () => {
  const [repositories, setRepositories] = useState();
  const [loading, setLoading] = useState(false);

  const fetchRepositories = async () => {
    setLoading(true);

    const url = Platform.select({
      android: "http://192.168.1.104:5000/api/repositories",
      web: "http://localhost:5000/api/repositories",
    });

    const response = await fetch(url);
    const json = await response.json();

    setLoading(false);
    setRepositories(json);
  };

  useEffect(() => {
    fetchRepositories();
  }, []);

  return { repositories, loading, refetch: fetchRepositories };
};

export default useRepositories;
