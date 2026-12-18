-- AlterTable
ALTER TABLE `Profile` ADD COLUMN `githubUrl` VARCHAR(191) NULL,
    ADD COLUMN `jobType` VARCHAR(191) NULL,
    ADD COLUMN `preferredLocation` VARCHAR(191) NULL,
    ADD COLUMN `preferredRole` VARCHAR(191) NULL;
