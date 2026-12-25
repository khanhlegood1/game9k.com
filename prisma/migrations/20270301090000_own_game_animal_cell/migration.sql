-- Chip Cắt Lát Tế Bào (g9k-animal-cell, public/g/animal-cell/index.html), game Game9K tự làm.
INSERT INTO "GameCuration" ("gameSlug", "shelf", "ageRating", "primarySkill", "secondarySkill", "scoreOrder", "hasResultSdk")
VALUES ('g9k-animal-cell', 'SHELF', 'ALL', 'MEMORY', 'LOGIC', 'DESC', true)
ON CONFLICT ("gameSlug") DO NOTHING;
