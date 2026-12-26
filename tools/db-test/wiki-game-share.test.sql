-- Khoa Game Wiki: WIKI cần gameSlug và không được có score (news dùng GAME + score).
DO $$
DECLARE
    a uuid := gen_random_uuid();
    ok boolean;
    i int;
BEGIN
    INSERT INTO "Player" ("id", "secretHash") VALUES (a, repeat('a', 64));
    INSERT INTO "ShareLink" ("code", "kind", "creatorPlayerId", "channel", "gameSlug")
    VALUES ('wikiTest001', 'WIKI', a, 'copy', 'g9k-rice-field');

    FOR i IN 1..2 LOOP
        ok := false;
        BEGIN
            CASE i
            WHEN 1 THEN INSERT INTO "ShareLink" ("code", "kind", "creatorPlayerId", "channel")
                        VALUES ('wikiTest002', 'WIKI', a, 'copy');
            WHEN 2 THEN INSERT INTO "ShareLink" ("code", "kind", "creatorPlayerId", "channel", "gameSlug", "score")
                        VALUES ('wikiTest003', 'WIKI', a, 'copy', 'g9k-rice-field', 4);
            END CASE;
        EXCEPTION WHEN check_violation THEN ok := true;
        END;
        IF NOT ok THEN RAISE EXCEPTION 'wiki share: invalid row % was accepted', i; END IF;
    END LOOP;

    -- Các loại link cũ vẫn được giữ nguyên.
    INSERT INTO "ShareLink" ("code", "kind", "creatorPlayerId", "channel")
    VALUES ('wikiTest004', 'GAME', a, 'copy');
END $$;
