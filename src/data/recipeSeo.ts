// Search-result title and description overrides for individual recipes, keyed
// by recipe id. Used by the prerender script and the recipe page. Recipes not
// listed here use their own title and description.
export const recipeSeo: Record<string, { title: string; description: string }> = {
  "1": {
    title: "Mediterranean Pasta Bowl Recipe",
    description:
      "An easy Mediterranean pasta bowl with cherry tomatoes, garlic, fresh basil and parmesan. Serves 4, ready in 25 minutes, with ingredient amounts and steps.",
  },
};
