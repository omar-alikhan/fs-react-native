import { render, screen, within } from "@testing-library/react-native";
import { RepositoryListContainer } from "../components/RepositoryList";

describe("RepositoryList", () => {
  describe("RepositoryListContainer", () => {
    it("renders repository information correctly", async () => {
      const repositories = {
        totalCount: 8,
        pageInfo: {
          hasNextPage: true,
          endCursor:
            "WyJhc3luYy1saWJyYXJ5LnJlYWN0LWFzeW5jIiwxNTg4NjU2NzUwMDc2XQ==",
          startCursor: "WyJqYXJlZHBhbG1lci5mb3JtaWsiLDE1ODg2NjAzNTAwNzZd",
        },
        edges: [
          {
            node: {
              id: "jaredpalmer.formik",
              fullName: "jaredpalmer/formik",
              description: "Build forms in React, without the tears",
              language: "TypeScript",
              forksCount: 1619,
              stargazersCount: 21856,
              ratingAverage: 88,
              reviewCount: 3,
              ownerAvatarUrl:
                "https://avatars2.githubusercontent.com/u/4060187?v=4",
            },
            cursor: "WyJqYXJlZHBhbG1lci5mb3JtaWsiLDE1ODg2NjAzNTAwNzZd",
          },
          {
            node: {
              id: "async-library.react-async",
              fullName: "async-library/react-async",
              description: "Flexible promise-based React data loader",
              language: "JavaScript",
              forksCount: 69,
              stargazersCount: 1760,
              ratingAverage: 72,
              reviewCount: 3,
              ownerAvatarUrl:
                "https://avatars1.githubusercontent.com/u/54310907?v=4",
            },
            cursor:
              "WyJhc3luYy1saWJyYXJ5LnJlYWN0LWFzeW5jIiwxNTg4NjU2NzUwMDc2XQ==",
          },
        ],
      };
      const onRepositoryPress = jest.fn();
      await render(
        <RepositoryListContainer
          repositories={repositories}
          onRepositoryPress={onRepositoryPress}
        />,
      );

      const repositoryItems = screen.getAllByTestId("repositoryItem");
      const [firstRepositoryItem, secondRepositoryItem] = repositoryItems;

      expect(repositoryItems).toHaveLength(2);

      const name = within(firstRepositoryItem).getByText("jaredpalmer/formik");
      const description = within(firstRepositoryItem).getByText(
        "Build forms in React, without the tears",
      );
      const language = within(firstRepositoryItem).getByText("TypeScript");
      const forksCount = within(firstRepositoryItem).getByText("1.6k");
      const stargazersCount = within(firstRepositoryItem).getByText("21.9k");
      const ratingAverage = within(firstRepositoryItem).getByText("88");
      const reviewCount = within(firstRepositoryItem).getByText("3");

      expect(name).toBeDefined();
      expect(description).toBeDefined();
      expect(language).toBeDefined();
      expect(forksCount).toBeDefined();
      expect(stargazersCount).toBeDefined();
      expect(ratingAverage).toBeDefined();
      expect(reviewCount).toBeDefined();

      const expectedItems = {
        fullName: "async-library/react-async",
        description: "Flexible promise-based React data loader",
        language: "JavaScript",
        forksCount: "69",
        stargazersCount: "1.8k",
        ratingAverage: "72",
        reviewCount: "3",
      };

      Object.values(expectedItems).forEach(value => {
        expect(within(secondRepositoryItem).getByText(value)).toBeDefined();
      });
    });
  });
});
