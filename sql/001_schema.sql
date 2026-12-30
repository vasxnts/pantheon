-- PostgreSQL 16 Reference Schema: Canonical Work / Localized Edition Catalog
-- Extensions required for UUID generation, accent folding, and trigram search.

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS unaccent;
CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE TYPE user_role AS ENUM ('user', 'moderator');
CREATE TYPE cover_state AS ENUM ('pending', 'verified', 'missing');
CREATE TYPE report_target AS ENUM ('review', 'edition');
CREATE TYPE report_status AS ENUM ('open', 'resolved', 'dismissed');

CREATE TABLE users (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email           VARCHAR(255) NOT NULL UNIQUE,
    username        VARCHAR(40)  NOT NULL UNIQUE,
    password_hash   TEXT         NOT NULL,
    role            user_role    NOT NULL DEFAULT 'user',
    preferred_lang  CHAR(2)      NOT NULL DEFAULT 'en',
    is_banned       BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE sessions (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash      CHAR(64)     NOT NULL UNIQUE,
    expires_at      TIMESTAMPTZ  NOT NULL,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_expires_at ON sessions(expires_at);

CREATE TABLE authors (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    wikidata_qid    VARCHAR(16)  UNIQUE,
    canonical_name  VARCHAR(200) NOT NULL,
    birth_year      SMALLINT,
    death_year      SMALLINT,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE author_aliases (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    author_id       UUID         NOT NULL REFERENCES authors(id) ON DELETE CASCADE,
    lang            CHAR(2)      NOT NULL,
    localized_name  VARCHAR(200) NOT NULL,
    CONSTRAINT uq_author_alias UNIQUE (author_id, lang, localized_name)
);

CREATE INDEX idx_author_aliases_trgm ON author_aliases USING GIN (localized_name gin_trgm_ops);

CREATE TABLE works (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug            VARCHAR(220) NOT NULL UNIQUE,
    wikidata_qid    VARCHAR(16)  UNIQUE,
    original_title  VARCHAR(300) NOT NULL,
    original_lang   CHAR(2)      NOT NULL,
    first_pub_year  SMALLINT,
    rating_avg      NUMERIC(3,2) NOT NULL DEFAULT 0.00,
    rating_count    INTEGER      NOT NULL DEFAULT 0,
    review_count    INTEGER      NOT NULL DEFAULT 0,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_works_orig_title_trgm ON works USING GIN (original_title gin_trgm_ops);
CREATE INDEX idx_works_rating_sort ON works (rating_avg DESC, rating_count DESC);

CREATE TABLE work_authors (
    work_id         UUID         NOT NULL REFERENCES works(id) ON DELETE CASCADE,
    author_id       UUID         NOT NULL REFERENCES authors(id) ON DELETE RESTRICT,
    author_order    SMALLINT     NOT NULL DEFAULT 1,
    PRIMARY KEY (work_id, author_id)
);

CREATE INDEX idx_work_authors_author ON work_authors(author_id);

CREATE TABLE editions (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    work_id             UUID         NOT NULL REFERENCES works(id) ON DELETE CASCADE,
    lang                CHAR(2)      NOT NULL,
    localized_title     VARCHAR(300) NOT NULL,
    subtitle            VARCHAR(300),
    translator          VARCHAR(200),
    publisher           VARCHAR(200),
    pub_year            SMALLINT,
    page_count          SMALLINT     CHECK (page_count IS NULL OR page_count > 0),
    isbn_13             CHAR(13),
    isbn_10             CHAR(10),
    openlibrary_id      VARCHAR(32),
    cover_url           TEXT,
    cover_status        cover_state  NOT NULL DEFAULT 'pending',
    is_primary_for_lang BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX uq_editions_isbn13 ON editions(isbn_13) WHERE isbn_13 IS NOT NULL;
CREATE UNIQUE INDEX uq_editions_isbn10 ON editions(isbn_10) WHERE isbn_10 IS NOT NULL;
CREATE UNIQUE INDEX uq_editions_olid ON editions(openlibrary_id) WHERE openlibrary_id IS NOT NULL;
CREATE UNIQUE INDEX uq_editions_primary_lang ON editions(work_id, lang) WHERE is_primary_for_lang = TRUE;
CREATE INDEX idx_editions_work_lang ON editions(work_id, lang, pub_year DESC NULLS LAST);
CREATE INDEX idx_editions_title_trgm ON editions USING GIN (localized_title gin_trgm_ops);
CREATE INDEX idx_editions_title_fts ON editions USING GIN (to_tsvector('simple', localized_title));

CREATE TABLE work_aliases (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    work_id         UUID         NOT NULL REFERENCES works(id) ON DELETE CASCADE,
    lang            CHAR(2)      NOT NULL,
    alias_title     VARCHAR(300) NOT NULL,
    CONSTRAINT uq_work_alias UNIQUE (work_id, lang, alias_title)
);

CREATE INDEX idx_work_aliases_trgm ON work_aliases USING GIN (alias_title gin_trgm_ops);

CREATE TABLE reviews (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    work_id           UUID         NOT NULL REFERENCES works(id) ON DELETE CASCADE,
    user_id           UUID         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    edition_id        UUID         REFERENCES editions(id) ON DELETE SET NULL,
    rating            SMALLINT     NOT NULL CHECK (rating BETWEEN 1 AND 10),
    body              TEXT,
    contains_spoilers BOOLEAN      NOT NULL DEFAULT FALSE,
    is_hidden         BOOLEAN      NOT NULL DEFAULT FALSE,
    created_at        TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    updated_at        TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_reviews_user_work UNIQUE (user_id, work_id)
);

CREATE INDEX idx_reviews_work_visible ON reviews(work_id, created_at DESC) WHERE is_hidden = FALSE;

CREATE TABLE lists (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id         UUID         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title           VARCHAR(140) NOT NULL,
    description     TEXT,
    is_public       BOOLEAN      NOT NULL DEFAULT TRUE,
    created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE TABLE list_items (
    list_id         UUID         NOT NULL REFERENCES lists(id) ON DELETE CASCADE,
    work_id         UUID         NOT NULL REFERENCES works(id) ON DELETE CASCADE,
    position        INTEGER      NOT NULL,
    note            VARCHAR(280),
    added_at        TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    PRIMARY KEY (list_id, work_id)
);

CREATE TABLE moderation_reports (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reporter_id     UUID          NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    target_type     report_target NOT NULL,
    target_id       UUID          NOT NULL,
    reason          VARCHAR(500)  NOT NULL,
    status          report_status NOT NULL DEFAULT 'open',
    resolved_by     UUID          REFERENCES users(id) ON DELETE SET NULL,
    resolved_at     TIMESTAMPTZ,
    created_at      TIMESTAMPTZ   NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_reports_open ON moderation_reports(status, created_at ASC) WHERE status = 'open';

-- Transactional aggregate rating maintenance on canonical Work
CREATE OR REPLACE FUNCTION recompute_work_ratings() RETURNS TRIGGER AS $$
DECLARE
    target_work UUID;
BEGIN
    target_work := COALESCE(NEW.work_id, OLD.work_id);

    UPDATE works
    SET
        rating_avg   = COALESCE((SELECT ROUND(AVG(rating)::numeric, 2) FROM reviews WHERE work_id = target_work AND is_hidden = FALSE), 0.00),
        rating_count = (SELECT COUNT(*) FROM reviews WHERE work_id = target_work AND is_hidden = FALSE),
        review_count = (SELECT COUNT(*) FROM reviews WHERE work_id = target_work AND is_hidden = FALSE AND body IS NOT NULL AND length(btrim(body)) > 0)
    WHERE id = target_work;

    RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_recompute_work_ratings
AFTER INSERT OR UPDATE OF rating, body, is_hidden, work_id OR DELETE ON reviews
FOR EACH ROW EXECUTE FUNCTION recompute_work_ratings();
