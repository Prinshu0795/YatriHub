ALTER TABLE yatrihub.trips ALTER COLUMN destination DROP NOT NULL,
  ADD COLUMN journey jsonb,
  ADD CONSTRAINT trip_has_destination CHECK (destination IS NOT NULL OR journey IS NOT NULL);
