-- Remove diet labels that the recipe's own ingredients do not support.
-- Labels are only ever removed here. Matches the change to src/data/.

-- Gluten-Free: soy sauce / teriyaki / seasoning mixes, BBQ sauce, granola,
-- flour, miso, doubanjiang, gochujang, bread.
update public.recipes set dietary_tags = array_remove(dietary_tags, 'Gluten-Free')
where id in ('7','8','10','14','15','33','103','111','117','121','122','126');

-- Vegan: honey, fish-based dashi, fish sauce.
update public.recipes set dietary_tags = array_remove(dietary_tags, 'Vegan')
where id in ('2','33','111','122');

-- Vegetarian: anchovy dressing, gelatin marshmallows, meat broth.
update public.recipes set dietary_tags = array_remove(dietary_tags, 'Vegetarian')
where id in ('16','26','28','100');

-- Check the result.
select id, title, dietary_tags from public.recipes
where id in ('2','7','8','10','14','15','16','26','28','33','100','103','111','117','121','122','126')
order by title;
