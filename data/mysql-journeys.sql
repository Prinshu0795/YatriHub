ALTER TABLE trips MODIFY destination VARCHAR(40) NULL, ADD COLUMN journey JSON NULL,
  ADD CONSTRAINT trip_has_destination CHECK (destination IS NOT NULL OR journey IS NOT NULL);
