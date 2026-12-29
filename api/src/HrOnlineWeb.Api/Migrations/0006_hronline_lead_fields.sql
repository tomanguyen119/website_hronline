-- HROnline lead form: SaaS / On-Premise packages, branches and deployment model; wider Modules for 23 HR modules (additive only).
IF EXISTS (SELECT 1 FROM sys.check_constraints WHERE name = 'CK_Lead_Package' AND parent_object_id = OBJECT_ID('web.Lead') AND definition NOT LIKE '%ONPREM_CUSTOM%')
  ALTER TABLE web.Lead DROP CONSTRAINT CK_Lead_Package;
GO
IF EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('web.Lead') AND name = 'Package' AND max_length < 30)
  ALTER TABLE web.Lead ALTER COLUMN Package VARCHAR(30) NULL;
IF EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('web.Lead') AND name = 'Modules' AND max_length < 400)
  ALTER TABLE web.Lead ALTER COLUMN Modules VARCHAR(400) NULL;
IF COL_LENGTH('web.Lead', 'Branches') IS NULL ALTER TABLE web.Lead ADD Branches VARCHAR(10) NULL;
IF COL_LENGTH('web.Lead', 'Deployment') IS NULL ALTER TABLE web.Lead ADD Deployment VARCHAR(10) NULL;
GO
IF NOT EXISTS (SELECT 1 FROM sys.check_constraints WHERE name = 'CK_Lead_Package')
  ALTER TABLE web.Lead ADD CONSTRAINT CK_Lead_Package CHECK (Package IS NULL OR Package IN
    ('STARTER','BUSINESS','PROFESSIONAL','ENTERPRISE','ONPREM_STANDARD','ONPREM_PROFESSIONAL','ONPREM_ENTERPRISE','ONPREM_CUSTOM','UNSURE'));
IF NOT EXISTS (SELECT 1 FROM sys.check_constraints WHERE name = 'CK_Lead_Deployment')
  ALTER TABLE web.Lead ADD CONSTRAINT CK_Lead_Deployment CHECK (Deployment IS NULL OR Deployment IN ('SAAS','ONPREM','UNSURE'));
GO
