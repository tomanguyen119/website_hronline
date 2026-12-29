-- Campaign tag on a lead (web site.campaigns, e.g. 'data-migration' from /chuyen-doi-du-lieu-mien-phi).
-- Additive and idempotent: one optional column plus an index for the admin filter; no existing column is changed.
IF COL_LENGTH('web.Lead', 'Campaign') IS NULL ALTER TABLE web.Lead ADD Campaign VARCHAR(40) NULL;
GO
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_Lead_Campaign_CreatedAt' AND object_id = OBJECT_ID('web.Lead'))
  CREATE INDEX IX_Lead_Campaign_CreatedAt ON web.Lead(Campaign, CreatedAt DESC);
GO
