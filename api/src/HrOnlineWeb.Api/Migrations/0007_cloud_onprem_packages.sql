-- Pricing v3: On Cloud plans (CLOUD_*) next to On Premise (ONPREM_*). Additive and idempotent: the package check is only
-- widened. Every value accepted before (0003 and 0006, including the pre-split STARTER / BUSINESS / PROFESSIONAL / ENTERPRISE)
-- stays valid, so no stored lead can violate the new constraint.
IF EXISTS (SELECT 1 FROM sys.check_constraints WHERE name = 'CK_Lead_Package' AND parent_object_id = OBJECT_ID('web.Lead') AND definition NOT LIKE '%CLOUD_ENTERPRISE%')
  ALTER TABLE web.Lead DROP CONSTRAINT CK_Lead_Package;
GO
IF NOT EXISTS (SELECT 1 FROM sys.check_constraints WHERE name = 'CK_Lead_Package' AND parent_object_id = OBJECT_ID('web.Lead'))
  ALTER TABLE web.Lead ADD CONSTRAINT CK_Lead_Package CHECK (Package IS NULL OR Package IN
    ('CLOUD_STARTER','CLOUD_STANDARD','CLOUD_PROFESSIONAL','CLOUD_ENTERPRISE',
     'ONPREM_STANDARD','ONPREM_PROFESSIONAL','ONPREM_ENTERPRISE','ONPREM_CUSTOM','UNSURE',
     'STARTER','BUSINESS','PROFESSIONAL','ENTERPRISE','STANDARD','CORPORATE'));
GO
