-- xFlow CRM sync: every website lead is saved locally first and queued here, in the same transaction, then pushed to the
-- CRM integration API by CrmOutboxWorker (signed requests, retry/backoff, one Idempotency-Key per item for all retries).
-- Additive and idempotent: creates web.CrmOutbox and its indexes only when missing; no existing table is changed.
IF OBJECT_ID('web.CrmOutbox', 'U') IS NULL
CREATE TABLE web.CrmOutbox (
  Id             BIGINT IDENTITY(1,1) CONSTRAINT PK_CrmOutbox PRIMARY KEY,
  SourceKind     VARCHAR(20)      NOT NULL CONSTRAINT CK_CrmOutbox_SourceKind CHECK (SourceKind IN ('LEAD','PARTNER','CERTIFY')),
  SourceId       VARCHAR(64)      NOT NULL,
  LeadId         BIGINT           NULL CONSTRAINT FK_CrmOutbox_Lead REFERENCES web.Lead(Id),
  Endpoint       VARCHAR(40)      NOT NULL CONSTRAINT CK_CrmOutbox_Endpoint CHECK (Endpoint IN ('leads','demo-requests','pricing-requests','contact-requests','trial-requests','support-requests')),
  ExternalRef    VARCHAR(200)     NOT NULL,
  PayloadJson    NVARCHAR(MAX)    NOT NULL CONSTRAINT CK_CrmOutbox_Json CHECK (ISJSON(PayloadJson) = 1),
  IdempotencyKey UNIQUEIDENTIFIER NOT NULL CONSTRAINT UQ_CrmOutbox_IdempotencyKey UNIQUE,
  Status         VARCHAR(10)      NOT NULL CONSTRAINT DF_CrmOutbox_Status DEFAULT 'PENDING'
                   CONSTRAINT CK_CrmOutbox_Status CHECK (Status IN ('PENDING','SENT','FAILED','SKIPPED')),
  Attempts       INT              NOT NULL CONSTRAINT DF_CrmOutbox_Attempts DEFAULT 0,
  NextAttemptAt  DATETIME2(0)     NOT NULL CONSTRAINT DF_CrmOutbox_Next DEFAULT SYSUTCDATETIME(),
  LastHttpStatus INT              NULL,
  LastError      NVARCHAR(1000)   NULL,
  CrmRequestId   BIGINT           NULL,
  CrmLeadCode    NVARCHAR(50)     NULL,
  CreatedAt      DATETIME2(0)     NOT NULL CONSTRAINT DF_CrmOutbox_CreatedAt DEFAULT SYSUTCDATETIME(),
  UpdatedAt      DATETIME2(0)     NOT NULL CONSTRAINT DF_CrmOutbox_UpdatedAt DEFAULT SYSUTCDATETIME(),
  SentAt         DATETIME2(0)     NULL,
  CONSTRAINT UQ_CrmOutbox_Source UNIQUE (SourceKind, SourceId)
);
GO
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_CrmOutbox_Due' AND object_id = OBJECT_ID('web.CrmOutbox'))
  CREATE INDEX IX_CrmOutbox_Due ON web.CrmOutbox (Status, NextAttemptAt);
IF NOT EXISTS (SELECT 1 FROM sys.indexes WHERE name = 'IX_CrmOutbox_Lead' AND object_id = OBJECT_ID('web.CrmOutbox'))
  CREATE INDEX IX_CrmOutbox_Lead ON web.CrmOutbox (LeadId);
GO
