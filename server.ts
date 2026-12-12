import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/verify-cv-sync", (req, res) => {
    const syncFilePath = path.join(process.cwd(), "src", "data", "syncStatus.json");
    let syncData = {
      lastSyncDate: "2026-06-10",
      hasNewInfo: false,
      files: {} as Record<string, { mtime: number; size: number }>
    };

    if (fs.existsSync(syncFilePath)) {
      try {
        syncData = JSON.parse(fs.readFileSync(syncFilePath, "utf8"));
      } catch (err) {
        console.error("Error reading syncStatus.json, resetting...", err);
      }
    }

    const filesToTrack = [
      "/src/components/Internships.tsx",
      "/src/components/ProjectUniverse.tsx",
      "/src/components/Certifications.tsx",
      "/src/components/LeadershipSection.tsx",
      "/src/components/AwardsAccoladesSection.tsx",
      "/src/components/VolunteerSection.tsx",
      "/src/components/CVPrintView.tsx"
    ];

    let detectedChanges = false;
    const changedFiles: string[] = [];

    filesToTrack.forEach((relPath) => {
      const fullPath = path.join(process.cwd(), relPath);
      if (fs.existsSync(fullPath)) {
        const stats = fs.statSync(fullPath);
        const currentMtime = Math.round(stats.mtimeMs);
        const currentSize = stats.size;

        const previousRef = syncData.files[relPath] || { mtime: 0, size: 0 };

        if (previousRef.mtime !== currentMtime || previousRef.size !== currentSize) {
          detectedChanges = true;
          changedFiles.push(relPath);
          syncData.files[relPath] = { mtime: currentMtime, size: currentSize };
        }
      }
    });

    const todayDateStr = new Date().toISOString().split("T")[0]; // e.g. "2026-06-10"

    if (detectedChanges) {
      syncData.lastSyncDate = todayDateStr;
      syncData.hasNewInfo = true;
      try {
        fs.writeFileSync(syncFilePath, JSON.stringify(syncData, null, 2), "utf8");
      } catch (err) {
        console.error("Error writing updated sync status:", err);
      }
    } else {
      syncData.hasNewInfo = false;
    }

    res.json({
      status: "synchronized_healthy",
      lastSyncDate: syncData.lastSyncDate,
      hasNewInfo: syncData.hasNewInfo,
      detectedChanges,
      changedFiles,
      checkedAt: new Date().toISOString()
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
