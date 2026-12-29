-- Partner programme (/doi-tac): applications plus a linked web.Lead with LeadSource = 'PARTNER'.
-- Additive and idempotent: new sequence and table; the lead-source check is only widened (every earlier value kept).
IF EXISTS (SELECT 1 FROM sys.check_constraints WHERE name = 'CK_Lead_LeadSource' AND parent_object_id = OBJECT_ID('web.Lead') AND definition NOT LIKE '%PARTNER%')
  ALTER TABLE web.Lead DROP CONSTRAINT CK_Lead_LeadSource;
GO
IF NOT EXISTS (SELECT 1 FROM sys.check_constraints WHERE name = 'CK_Lead_LeadSource' AND parent_object_id = OBJECT_ID('web.Lead'))
  ALTER TABLE web.Lead ADD CONSTRAINT CK_Lead_LeadSource CHECK (LeadSource IS NULL OR LeadSource IN ('WEBSITE','PRICING_PAGE','PARTNER'));
GO
IF OBJECT_ID('web.PartnerCodeSeq', 'SO') IS NULL CREATE SEQUENCE web.PartnerCodeSeq AS INT START WITH 1 INCREMENT BY 1;
GO
IF OBJECT_ID('web.PartnerApplication', 'U') IS NULL
CREATE TABLE web.PartnerApplication (
  Id                BIGINT IDENTITY(1,1) CONSTRAINT PK_PartnerApplication PRIMARY KEY,
  Code              VARCHAR(20)    NOT NULL CONSTRAINT UQ_PartnerApplication_Code UNIQUE,
  Type              VARCHAR(20)    NOT NULL CONSTRAINT CK_PartnerApplication_Type CHECK (Type IN ('REFERRAL','COLLABORATOR','RESELLER')),
  Status            VARCHAR(20)    NOT NULL CONSTRAINT DF_PartnerApplication_Status DEFAULT 'NEW'
                    CONSTRAINT CK_PartnerApplication_Status CHECK (Status IN ('NEW','CONTACTED','APPROVED','REJECTED')),
  FullName          NVARCHAR(120)  NOT NULL,
  Phone             VARCHAR(30)    NOT NULL,
  Email             NVARCHAR(200)  NOT NULL,
  Province          NVARCHAR(100)  NOT NULL,
  CompanyName       NVARCHAR(200)  NULL,
  TaxCode           VARCHAR(14)    NULL,
  Occupation        VARCHAR(20)    NOT NULL,
  Experience        VARCHAR(10)    NULL,
  ExpectedCustomers VARCHAR(10)    NULL,
  Targets           NVARCHAR(300)  NULL,
  Source            VARCHAR(20)    NULL,
  Note              NVARCHAR(2000) NULL,
  StatusNote        NVARCHAR(2000) NULL,
  LeadId            BIGINT         NULL CONSTRAINT FK_PartnerApplication_Lead REFERENCES web.Lead(Id),
  Locale            VARCHAR(5)     NOT NULL,
  SourcePage        NVARCHAR(300)  NULL,
  LandingPage       NVARCHAR(300)  NULL,
  Referrer          NVARCHAR(500)  NULL,
  UtmSource         NVARCHAR(100)  NULL,
  UtmMedium         NVARCHAR(100)  NULL,
  UtmCampaign       NVARCHAR(150)  NULL,
  ConsentVersion    VARCHAR(30)    NOT NULL,
  ConsentAt         DATETIME2(0)   NOT NULL,
  IpHash            CHAR(64)       NULL,
  UserAgent         NVARCHAR(300)  NULL,
  StatusChangedById INT            NULL CONSTRAINT FK_PartnerApplication_Actor REFERENCES web.AdminUser(Id),
  StatusChangedAt   DATETIME2(0)   NULL,
  CreatedAt         DATETIME2(0)   NOT NULL CONSTRAINT DF_PartnerApplication_CreatedAt DEFAULT SYSUTCDATETIME(),
  UpdatedAt         DATETIME2(0)   NOT NULL CONSTRAINT DF_PartnerApplication_UpdatedAt DEFAULT SYSUTCDATETIME()
);
GO
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_PartnerApplication_Status_CreatedAt' AND object_id = OBJECT_ID('web.PartnerApplication'))
  CREATE INDEX IX_PartnerApplication_Status_CreatedAt ON web.PartnerApplication(Status, CreatedAt DESC);
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_PartnerApplication_Type_CreatedAt' AND object_id = OBJECT_ID('web.PartnerApplication'))
  CREATE INDEX IX_PartnerApplication_Type_CreatedAt ON web.PartnerApplication(Type, CreatedAt DESC);
GO
