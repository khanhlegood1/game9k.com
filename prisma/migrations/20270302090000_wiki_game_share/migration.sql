-- Chia sẻ một trang game trong Khoa Game Wiki.
-- WIKI dùng gameSlug; score vẫn dành cho bài News (GAME + score).
DO $$
DECLARE
    v_def text;
    v_kinds text[];
BEGIN
    SELECT pg_get_constraintdef(c.oid) INTO v_def
      FROM pg_constraint c
     WHERE c.conname = 'ShareLink_kind_check' AND c.conrelid = 'public."ShareLink"'::regclass;
    SELECT array_agg(DISTINCT m[1]) INTO v_kinds FROM regexp_matches(COALESCE(v_def, ''), '''([A-Z_]+)''', 'g') AS m;
    IF v_kinds IS NULL THEN
        RAISE EXCEPTION 'ShareLink_kind_check not found';
    END IF;
    IF NOT ('WIKI' = ANY (v_kinds)) THEN
        v_kinds := v_kinds || 'WIKI'::text;
    END IF;
    EXECUTE 'ALTER TABLE public."ShareLink" DROP CONSTRAINT "ShareLink_kind_check"';
    EXECUTE format('ALTER TABLE public."ShareLink" ADD CONSTRAINT "ShareLink_kind_check" CHECK ("kind" IN (%s))',
                   (SELECT string_agg(quote_literal(k), ',' ORDER BY k) FROM unnest(v_kinds) AS k));
END $$;
ALTER TABLE "ShareLink" ADD CONSTRAINT "ShareLink_wiki_check" CHECK ("kind" <> 'WIKI' OR ("gameSlug" IS NOT NULL AND "score" IS NULL));
