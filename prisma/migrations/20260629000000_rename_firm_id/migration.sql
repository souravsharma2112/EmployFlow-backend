PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;

CREATE TABLE "new_Firm" (
    "firm_id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "firmName" TEXT NOT NULL,
    "ownerName" TEXT NOT NULL,
    "employeeCount" INTEGER NOT NULL,
    "email" TEXT,
    "address" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Firm_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

INSERT INTO "new_Firm" (
    "firm_id",
    "userId",
    "firmName",
    "ownerName",
    "employeeCount",
    "email",
    "address",
    "createdAt",
    "updatedAt"
)
SELECT
    "id",
    "userId",
    "firmName",
    "ownerName",
    "employeeCount",
    "email",
    "address",
    "createdAt",
    "updatedAt"
FROM "Firm";

DROP TABLE "Firm";
ALTER TABLE "new_Firm" RENAME TO "Firm";
CREATE UNIQUE INDEX "Firm_userId_key" ON "Firm"("userId");

CREATE TABLE "new_Employee" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "firmId" TEXT NOT NULL,
    "firstName" TEXT NOT NULL,
    "lastName" TEXT,
    "email" TEXT,
    "gender" TEXT,
    "designation" TEXT,
    "salary" REAL,
    "joiningDate" DATETIME,
    "address" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Employee_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Employee_firmId_fkey" FOREIGN KEY ("firmId") REFERENCES "Firm" ("firm_id") ON DELETE CASCADE ON UPDATE CASCADE
);

INSERT INTO "new_Employee" (
    "id",
    "userId",
    "firmId",
    "firstName",
    "lastName",
    "email",
    "gender",
    "designation",
    "salary",
    "joiningDate",
    "address",
    "createdAt",
    "updatedAt"
)
SELECT
    "id",
    "userId",
    "firmId",
    "firstName",
    "lastName",
    "email",
    "gender",
    "designation",
    "salary",
    "joiningDate",
    "address",
    "createdAt",
    "updatedAt"
FROM "Employee";

DROP TABLE "Employee";
ALTER TABLE "new_Employee" RENAME TO "Employee";
CREATE UNIQUE INDEX "Employee_userId_key" ON "Employee"("userId");

PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
