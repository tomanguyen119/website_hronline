-- Certification exams (Certify module): attempts graded on the server and the certificates they issue.
-- Additive and idempotent. Widens CK_Lead_LeadSource (CERTIFY) and CK_EmailOutbox_Kind (CERTIFICATE) by appending to
-- whatever definition exists at that point, so values added by other migrations are kept.
IF OBJECT_ID('web.CertifyAttempt', 'U') IS NULL
CREATE TABLE web.CertifyAttempt (
  Id           UNIQUEIDENTIFIER NOT NULL CONSTRAINT PK_CertifyAttempt PRIMARY KEY,
  ExamKey      VARCHAR(30)    NOT NULL,
  BankVersion  VARCHAR(40)    NOT NULL,
  Locale       CHAR(2)        NOT NULL CONSTRAINT CK_CertifyAttempt_Locale CHECK (Locale IN ('vi','en')),
  TokenHash    CHAR(64)       NOT NULL,
  QuestionsJson NVARCHAR(MAX) NOT NULL CONSTRAINT CK_CertifyAttempt_Json CHECK (ISJSON(QuestionsJson) = 1),
  IpHash       CHAR(64)       NULL,
  EmailHash    CHAR(64)       NULL,
  StartedAt    DATETIME2(0)   NOT NULL CONSTRAINT DF_CertifyAttempt_StartedAt DEFAULT SYSUTCDATETIME(),
  ExpiresAt    DATETIME2(0)   NOT NULL,
  SubmittedAt  DATETIME2(0)   NULL,
  Score        INT            NULL,
  Total        INT            NULL,
  [Percent]    INT            NULL,
  Passed       BIT            NULL,
  Band         VARCHAR(20)    NULL
);
GO
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_CertifyAttempt_Ip' AND object_id = OBJECT_ID('web.CertifyAttempt'))
  CREATE INDEX IX_CertifyAttempt_Ip ON web.CertifyAttempt (ExamKey, IpHash, StartedAt);
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_CertifyAttempt_Email' AND object_id = OBJECT_ID('web.CertifyAttempt'))
  CREATE INDEX IX_CertifyAttempt_Email ON web.CertifyAttempt (ExamKey, EmailHash, SubmittedAt);
GO
IF OBJECT_ID('web.Certificate', 'U') IS NULL
CREATE TABLE web.Certificate (
  Id            BIGINT IDENTITY(1,1) CONSTRAINT PK_Certificate PRIMARY KEY,
  Code          VARCHAR(20)    NOT NULL CONSTRAINT UQ_Certificate_Code UNIQUE,
  AttemptId     UNIQUEIDENTIFIER NOT NULL CONSTRAINT UQ_Certificate_Attempt UNIQUE CONSTRAINT FK_Certificate_Attempt REFERENCES web.CertifyAttempt(Id),
  ExamKey       VARCHAR(30)    NOT NULL,
  BankVersion   VARCHAR(40)    NOT NULL,
  FullName      NVARCHAR(120)  NOT NULL,
  Locale        CHAR(2)        NOT NULL,
  Score         INT            NOT NULL,
  Total         INT            NOT NULL,
  [Percent]     INT            NOT NULL,
  Band          VARCHAR(20)    NOT NULL CONSTRAINT CK_Certificate_Band CHECK (Band IN ('xuat-sac','vung-vang')),
  EmailHash     CHAR(64)       NOT NULL,
  LeadId        BIGINT         NULL CONSTRAINT FK_Certificate_Lead REFERENCES web.Lead(Id),
  Status        VARCHAR(10)    NOT NULL CONSTRAINT DF_Certificate_Status DEFAULT 'VALID' CONSTRAINT CK_Certificate_Status CHECK (Status IN ('VALID','REVOKED')),
  IssuedAt      DATETIME2(0)   NOT NULL CONSTRAINT DF_Certificate_IssuedAt DEFAULT SYSUTCDATETIME(),
  RevokedAt     DATETIME2(0)   NULL,
  RevokedReason NVARCHAR(300)  NULL,
  RevokedById   INT            NULL CONSTRAINT FK_Certificate_RevokedBy REFERENCES web.AdminUser(Id)
);
GO
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_Certificate_IssuedAt' AND object_id = OBJECT_ID('web.Certificate'))
  CREATE INDEX IX_Certificate_IssuedAt ON web.Certificate (IssuedAt DESC);
GO
DECLARE @src NVARCHAR(MAX) = (SELECT definition FROM sys.check_constraints WHERE name = 'CK_Lead_LeadSource' AND parent_object_id = OBJECT_ID('web.Lead'));
IF @src IS NOT NULL AND @src NOT LIKE '%CERTIFY%'
BEGIN
  EXEC(N'ALTER TABLE web.Lead DROP CONSTRAINT CK_Lead_LeadSource');
  EXEC(N'ALTER TABLE web.Lead ADD CONSTRAINT CK_Lead_LeadSource CHECK (' + @src + N' OR [LeadSource] = ''CERTIFY'')');
END
GO
DECLARE @kind NVARCHAR(MAX) = (SELECT definition FROM sys.check_constraints WHERE name = 'CK_EmailOutbox_Kind' AND parent_object_id = OBJECT_ID('web.EmailOutbox'));
IF @kind IS NOT NULL AND @kind NOT LIKE '%CERTIFICATE%'
BEGIN
  EXEC(N'ALTER TABLE web.EmailOutbox DROP CONSTRAINT CK_EmailOutbox_Kind');
  EXEC(N'ALTER TABLE web.EmailOutbox ADD CONSTRAINT CK_EmailOutbox_Kind CHECK (' + @kind + N' OR [Kind] = ''CERTIFICATE'')');
END
GO
