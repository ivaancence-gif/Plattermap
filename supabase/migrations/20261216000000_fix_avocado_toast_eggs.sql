-- Avocado Toast (id 6): 4 slices of toast, one egg on each, so 4 eggs, not 2.
-- Matches the change to src/data/recipes.ts.
update public.recipes
set ingredients = array_replace(ingredients, '2 eggs', '4 eggs')
where id = '6';
