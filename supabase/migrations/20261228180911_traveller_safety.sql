CREATE TABLE IF NOT EXISTS yatrihub.safety_reports (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id bigint NOT NULL,
  lat DECIMAL(7,4) NOT NULL,
  lon DECIMAL(7,4) NOT NULL,
  category VARCHAR(24) NOT NULL,
  detail VARCHAR(360) NOT NULL,
  posted BIGINT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES yatrihub.users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS yatrihub.safety_votes (
  report_id bigint NOT NULL,
  user_id bigint NOT NULL,
  vote SMALLINT NOT NULL CHECK (vote IN (-1,1)),
  PRIMARY KEY (report_id, user_id),
  FOREIGN KEY (report_id) REFERENCES yatrihub.safety_reports(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES yatrihub.users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS yatrihub.paid_prices (
  user_id bigint NOT NULL,
  area VARCHAR(32) NOT NULL,
  item VARCHAR(24) NOT NULL,
  amount DECIMAL(10,2) NOT NULL CHECK (amount > 0),
  posted BIGINT NOT NULL,
  PRIMARY KEY (area, item, user_id),
  FOREIGN KEY (user_id) REFERENCES yatrihub.users(id) ON DELETE CASCADE
);

CREATE INDEX safety_nearby ON yatrihub.safety_reports(lat, lon, posted);
CREATE INDEX safety_author ON yatrihub.safety_reports(user_id, posted);
CREATE INDEX paid_author ON yatrihub.paid_prices(user_id, posted);
GRANT SELECT, INSERT, DELETE ON yatrihub.safety_reports TO yatri_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON yatrihub.safety_votes, yatrihub.paid_prices TO yatri_app;
GRANT USAGE ON SEQUENCE yatrihub.safety_reports_id_seq TO yatri_app;
DO $$
DECLARE relation_name text;
BEGIN
  FOREACH relation_name IN ARRAY ARRAY['safety_reports','safety_votes','paid_prices'] LOOP
    EXECUTE format('ALTER TABLE yatrihub.%I ENABLE ROW LEVEL SECURITY', relation_name);
    EXECUTE format('CREATE POLICY api_only ON yatrihub.%I TO yatri_app USING (current_user = ''yatri_app'') WITH CHECK (current_user = ''yatri_app'')', relation_name);
  END LOOP;
END $$;
