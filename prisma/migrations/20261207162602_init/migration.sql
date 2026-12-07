-- CreateTable
CREATE TABLE "SolarSystem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "panelWatts" REAL NOT NULL,
    "peakSunHours" REAL NOT NULL,
    "systemEfficiency" REAL NOT NULL,
    "batteryVoltage" REAL NOT NULL,
    "batteryCapacityAh" REAL NOT NULL,
    "batteryChemistry" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Appliance" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "systemId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "watts" REAL NOT NULL,
    "dayHours" REAL NOT NULL,
    "nightHours" REAL NOT NULL,
    "isEssential" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    CONSTRAINT "Appliance_systemId_fkey" FOREIGN KEY ("systemId") REFERENCES "SolarSystem" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
