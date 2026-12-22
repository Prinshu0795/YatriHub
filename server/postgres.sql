-- Run once as the database owner. Supply the login password separately.
CREATE SCHEMA IF NOT EXISTS yatrihub;
REVOKE ALL ON SCHEMA yatrihub FROM PUBLIC;

CREATE TABLE IF NOT EXISTS yatrihub.users (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name varchar(80) NOT NULL,
  email varchar(254) NOT NULL UNIQUE,
  password_hash varchar(255) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS yatrihub.destinations (
  slug varchar(40) PRIMARY KEY,
  position smallint NOT NULL,
  guide jsonb NOT NULL
);

CREATE TABLE IF NOT EXISTS yatrihub.favourites (
  user_id bigint NOT NULL REFERENCES yatrihub.users ON DELETE CASCADE,
  destination varchar(40) NOT NULL REFERENCES yatrihub.destinations,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, destination)
);

CREATE TABLE IF NOT EXISTS yatrihub.trips (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id bigint NOT NULL REFERENCES yatrihub.users ON DELETE CASCADE,
  destination varchar(40) REFERENCES yatrihub.destinations,
  journey jsonb,
  CONSTRAINT trip_has_destination CHECK (destination IS NOT NULL OR journey IS NOT NULL),
  start_date date NOT NULL,
  travellers smallint NOT NULL CHECK (travellers BETWEEN 1 AND 20),
  daily_budget integer NOT NULL CHECK (daily_budget BETWEEN 1 AND 1000000),
  itinerary jsonb NOT NULL,
  notes text NOT NULL,
  revision integer NOT NULL DEFAULT 1,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS trips_owner_date ON yatrihub.trips(user_id, start_date);
CREATE INDEX IF NOT EXISTS trips_destination ON yatrihub.trips(destination);
CREATE INDEX IF NOT EXISTS favourites_destination ON yatrihub.favourites(destination);

CREATE TABLE IF NOT EXISTS yatrihub.auth_attempts (
  bucket char(64) PRIMARY KEY,
  hits integer NOT NULL,
  expires_at timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS attempts_expiry ON yatrihub.auth_attempts(expires_at);

CREATE ROLE yatri_app LOGIN NOINHERIT NOSUPERUSER NOCREATEDB NOCREATEROLE;
GRANT USAGE ON SCHEMA yatrihub TO yatri_app;
GRANT SELECT ON yatrihub.destinations TO yatri_app;
GRANT SELECT, INSERT, DELETE ON yatrihub.users, yatrihub.favourites TO yatri_app;
GRANT UPDATE (name) ON yatrihub.users TO yatri_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON yatrihub.trips, yatrihub.auth_attempts TO yatri_app;
GRANT USAGE ON ALL SEQUENCES IN SCHEMA yatrihub TO yatri_app;

-- Only the server login can access this private schema. PHP enforces ownership per session.
DO $$
DECLARE relation_name text;
BEGIN
  FOREACH relation_name IN ARRAY ARRAY['users','destinations','trips','favourites','auth_attempts'] LOOP
    EXECUTE format('ALTER TABLE yatrihub.%I ENABLE ROW LEVEL SECURITY', relation_name);
    EXECUTE format('CREATE POLICY api_only ON yatrihub.%I TO yatri_app USING (current_user = ''yatri_app'') WITH CHECK (current_user = ''yatri_app'')', relation_name);
  END LOOP;
END $$;
