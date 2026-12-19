-- Link portal jobs and applications to Ventrix Hire.
ALTER TABLE `Job`
  ADD COLUMN `externalSource` VARCHAR(20) NULL,
  ADD COLUMN `externalId` VARCHAR(64) NULL;

CREATE UNIQUE INDEX `Job_externalSource_externalId_key` ON `Job`(`externalSource`, `externalId`);

ALTER TABLE `Application`
  ADD COLUMN `externalId` VARCHAR(64) NULL;

CREATE INDEX `Application_externalId_idx` ON `Application`(`externalId`);
