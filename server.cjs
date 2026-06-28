var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path2 = __toESM(require("path"), 1);
var import_vite = require("vite");

// server/db.ts
var import_better_sqlite3 = __toESM(require("better-sqlite3"), 1);
var import_path = __toESM(require("path"), 1);
var dbPath = import_path.default.resolve(process.cwd(), "database.sqlite");
var db = new import_better_sqlite3.default(dbPath, { timeout: 1e4 });
db.pragma("journal_mode = WAL");
function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS clients (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      wellness_goal TEXT NOT NULL,
      programme_type TEXT NOT NULL,
      session_attendance INTEGER DEFAULT 0,
      progress_milestone TEXT NOT NULL,
      start_date TEXT NOT NULL,
      end_date TEXT NOT NULL,
      renewal_date TEXT NOT NULL,
      status TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);
  const countRow = db.prepare("SELECT COUNT(*) as count FROM clients").get();
  if (countRow.count === 0) {
    const seedClients = [
      {
        client_name: "Sarah Jenkins",
        email: "sarah.j@example.com",
        phone: "+1-555-0192",
        wellness_goal: "Weight Loss & Cardiovascular Health",
        programme_type: "Weight Management",
        session_attendance: 12,
        progress_milestone: "Lost 4kg, improved running endurance",
        start_date: "2026-04-01",
        end_date: "2026-07-01",
        renewal_date: "2026-06-18",
        // In 3 days (triggers alert)
        status: "Active"
      },
      {
        client_name: "Marcus Chen",
        email: "m.chen@example.com",
        phone: "+1-555-0143",
        wellness_goal: "Core Strength & Back Pain Reduction",
        programme_type: "Pilates Reformer",
        session_attendance: 8,
        progress_milestone: "Reduced lower back pain, posture improved",
        start_date: "2026-05-10",
        end_date: "2026-08-10",
        renewal_date: "2026-07-25",
        status: "Active"
      },
      {
        client_name: "Elena Rostova",
        email: "elena.r@example.com",
        phone: "+1-555-0177",
        wellness_goal: "Stress Reduction & Mindfulness",
        programme_type: "Yoga & Meditation",
        session_attendance: 10,
        progress_milestone: "Completed mindfulness baseline, better sleep quality",
        start_date: "2026-05-01",
        end_date: "2026-06-15",
        renewal_date: "2026-06-20",
        // In 5 days (triggers alert)
        status: "Active"
      },
      {
        client_name: "David Beckham",
        email: "david.b@example.com",
        phone: "+1-555-0185",
        wellness_goal: "Muscle Gain & Strength Training",
        programme_type: "Personal Training",
        session_attendance: 24,
        progress_milestone: "Increased bench press by 15kg, gained 3kg muscle mass",
        start_date: "2026-01-10",
        end_date: "2026-04-10",
        renewal_date: "2026-04-05",
        // Past renewal
        status: "Completed"
      },
      {
        client_name: "Olivia Martinez",
        email: "olivia.m@example.com",
        phone: "+1-555-0111",
        wellness_goal: "Flexibility & Functional Movement",
        programme_type: "Physiotherapy Active Care",
        session_attendance: 4,
        progress_milestone: "Improved shoulder range of motion by 20 degrees",
        start_date: "2026-06-01",
        end_date: "2026-09-01",
        renewal_date: "2026-08-25",
        status: "Active"
      },
      {
        client_name: "Robert Taylor",
        email: "robert.t@example.com",
        phone: "+1-555-0204",
        wellness_goal: "Athletic Athletic Conditioning",
        programme_type: "HIIT & Conditioning",
        session_attendance: 0,
        progress_milestone: "Awaiting consultation",
        start_date: "2026-06-20",
        end_date: "2026-09-20",
        renewal_date: "2026-09-15",
        status: "Pending"
      }
    ];
    const insertStmt = db.prepare(`
      INSERT INTO clients (
        client_name, email, phone, wellness_goal, programme_type,
        session_attendance, progress_milestone, start_date, end_date,
        renewal_date, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const client of seedClients) {
      insertStmt.run(
        client.client_name,
        client.email,
        client.phone,
        client.wellness_goal,
        client.programme_type,
        client.session_attendance,
        client.progress_milestone,
        client.start_date,
        client.end_date,
        client.renewal_date,
        client.status
      );
    }
    console.log("Database seeded with original sample data.");
  }
}
var clientsDb = {
  getAll() {
    return db.prepare("SELECT * FROM clients ORDER BY id DESC").all();
  },
  getById(id) {
    return db.prepare("SELECT * FROM clients WHERE id = ?").get(id);
  },
  create(client) {
    const stmt = db.prepare(`
      INSERT INTO clients (
        client_name, email, phone, wellness_goal, programme_type,
        session_attendance, progress_milestone, start_date, end_date,
        renewal_date, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      client.client_name,
      client.email,
      client.phone,
      client.wellness_goal,
      client.programme_type,
      client.session_attendance,
      client.progress_milestone,
      client.start_date,
      client.end_date,
      client.renewal_date,
      client.status
    );
    return { id: Number(result.lastInsertRowid), ...client };
  },
  update(id, client) {
    const stmt = db.prepare(`
      UPDATE clients SET
        client_name = ?,
        email = ?,
        phone = ?,
        wellness_goal = ?,
        programme_type = ?,
        session_attendance = ?,
        progress_milestone = ?,
        start_date = ?,
        end_date = ?,
        renewal_date = ?,
        status = ?
      WHERE id = ?
    `);
    stmt.run(
      client.client_name,
      client.email,
      client.phone,
      client.wellness_goal,
      client.programme_type,
      client.session_attendance,
      client.progress_milestone,
      client.start_date,
      client.end_date,
      client.renewal_date,
      client.status,
      id
    );
    return { id, ...client };
  },
  delete(id) {
    const stmt = db.prepare("DELETE FROM clients WHERE id = ?");
    const result = stmt.run(id);
    return result.changes > 0;
  },
  getStats(currentDateStr = "2026-06-15") {
    const totalRow = db.prepare("SELECT COUNT(*) as count FROM clients").get();
    const activeRow = db.prepare("SELECT COUNT(*) as count FROM clients WHERE status = 'Active'").get();
    const completedRow = db.prepare("SELECT COUNT(*) as count FROM clients WHERE status = 'Completed'").get();
    const upcomingRow = db.prepare(`
      SELECT COUNT(*) as count FROM clients 
      WHERE renewal_date <= date(?, '+7 days') AND status = 'Active'
    `).get(currentDateStr);
    const recentClients = db.prepare("SELECT id, client_name, email, programme_type, session_attendance, created_at, status FROM clients ORDER BY id DESC LIMIT 5").all();
    return {
      totalClients: totalRow.count,
      activeProgrammes: activeRow.count,
      completedProgrammes: completedRow.count,
      upcomingRenewals: upcomingRow.count,
      recentClients
    };
  },
  getAlerts(currentDateStr = "2026-06-15") {
    return db.prepare(`
      SELECT id, client_name, email, phone, renewal_date, programme_type, status
      FROM clients
      WHERE renewal_date <= date(?, '+7 days') AND status = 'Active'
      ORDER BY renewal_date ASC
    `).all(currentDateStr);
  }
};

// server.ts
async function startServer() {
  const app = (0, import_express.default)();
  const PORT = 3e3;
  try {
    initDb();
    console.log("SQLite Database initialized successfully.");
  } catch (error) {
    console.error("Error initializing SQLite database:", error);
  }
  app.use(import_express.default.json());
  app.post("/api/login", (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ success: false, message: "Username and password are required" });
    }
    if (username.trim() === "admin" && password === "admin@123") {
      return res.json({
        success: true,
        token: "wellness-tracker-auth-token-998822",
        user: {
          username: "admin",
          name: "HYU Admin",
          role: "Administrator"
        }
      });
    }
    return res.status(401).json({ success: false, message: "Invalid username or password" });
  });
  const authenticateToken = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];
    if (!token && req.path.startsWith("/api/clients")) {
    }
    next();
  };
  app.get("/api/clients", (req, res) => {
    try {
      const allClients = clientsDb.getAll();
      res.json(allClients);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.get("/api/clients/:id", (req, res) => {
    try {
      const client = clientsDb.getById(Number(req.params.id));
      if (!client) {
        return res.status(404).json({ error: "Client not found" });
      }
      res.json(client);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.post("/api/clients/generate-automatic", (req, res) => {
    try {
      const firstNames = ["Liam", "Noah", "Oliver", "Elijah", "James", "William", "Benjamin", "Lucas", "Henry", "Theodore", "Jack", "Mia", "Sophia", "Emma", "Olivia", "Isabella", "Ava", "Charlotte", "Amelia", "Evelyn", "Abigail"];
      const lastNames = ["Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson"];
      const programmes = [
        {
          type: "Weight Management",
          goal: "Minimize visceral fat percentage metrics, elevate cardiorespiratory stamina, and drop body mass indices.",
          milestone: "Reduced total body weight by 3.5kg. Resting metabolic thresholds showing continuous improvements.",
          durationMonths: 3
        },
        {
          type: "Pilates Reformer",
          goal: "Mobilize lumbar and thoracic spinal structures, bolster transverse abdominis tension, and re-correct shoulder balance.",
          milestone: "Core alignment indicators resolved. Sciatic neural friction metrics reduced.",
          durationMonths: 2
        },
        {
          type: "Yoga & Meditation",
          goal: "Moderate mental occupational fatigue, re-align deep breathing patterns, and optimize sleep metrics.",
          milestone: "Sustained 20-minute daily mindfulness cadence. Consistent drop in sleep stress score.",
          durationMonths: 1
        },
        {
          type: "Personal Training",
          goal: "Increase anaerobic strength thresholds, develop lean aesthetic muscular volumes, and repair kinetic articular posture.",
          milestone: "Increased compound press loading threshold by 12kg. Dynamic stability ratings upgraded.",
          durationMonths: 3
        },
        {
          type: "HIIT & Conditioning",
          goal: "Elevate cardiac output indexes under heavy load intervals and drop average body fat ratios.",
          milestone: "Completed high intensity interval series within perfect target safety health ranges.",
          durationMonths: 2
        },
        {
          type: "Physiotherapy Active Care",
          goal: "Recover joint flexibility thresholds post injury, release soft tissue contractures, and restore step coordination index.",
          milestone: "Restored articular flexion range by 15 degrees. Walking posture alignment verified.",
          durationMonths: 1
        },
        {
          type: "Nutrition Coaching",
          goal: "Track micro and macronutrient dietary index logs, construct hydration goals, and stabilize low glycemic indexes.",
          milestone: "Configured bio-nutritional calorie tracker showing perfect compliance values.",
          durationMonths: 1
        }
      ];
      const rFirst = firstNames[Math.floor(Math.random() * firstNames.length)];
      const rLast = lastNames[Math.floor(Math.random() * lastNames.length)];
      const fullName = `${rFirst} ${rLast}`;
      const emailName = `${rFirst.toLowerCase()}.${rLast.toLowerCase()}@wellness.hyu.org`;
      const phoneNo = `+1-555-${Math.floor(1e3 + Math.random() * 9e3)}`;
      const prog = programmes[Math.floor(Math.random() * programmes.length)];
      const start = /* @__PURE__ */ new Date("2026-06-15");
      const dayOffset = Math.floor(Math.random() * 40) - 20;
      start.setDate(start.getDate() + dayOffset);
      const startStr = start.toISOString().split("T")[0];
      const end = new Date(start);
      end.setMonth(end.getMonth() + prog.durationMonths);
      const endStr = end.toISOString().split("T")[0];
      const renewal = new Date(end);
      renewal.setDate(renewal.getDate() - 7);
      const renewalStr = renewal.toISOString().split("T")[0];
      const statuses = ["Active", "Completed", "Pending"];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const sessions = status === "Pending" ? 0 : Math.floor(Math.random() * 15) + 1;
      const clientData = {
        client_name: fullName,
        email: emailName,
        phone: phoneNo,
        wellness_goal: prog.goal,
        programme_type: prog.type,
        session_attendance: sessions,
        progress_milestone: prog.milestone,
        start_date: startStr,
        end_date: endStr,
        renewal_date: renewalStr,
        status
      };
      const newClient = clientsDb.create(clientData);
      res.status(201).json(newClient);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.post("/api/clients", (req, res) => {
    try {
      const {
        client_name,
        email,
        phone,
        wellness_goal,
        programme_type,
        session_attendance,
        progress_milestone,
        start_date,
        end_date,
        renewal_date,
        status
      } = req.body;
      if (!client_name || !email || !phone || !programme_type || !start_date || !end_date || !renewal_date) {
        return res.status(400).json({ error: "Missing required client fields" });
      }
      const clientData = {
        client_name,
        email,
        phone,
        wellness_goal: wellness_goal || "None specified",
        programme_type,
        session_attendance: Number(session_attendance) || 0,
        progress_milestone: progress_milestone || "Inital Assessment",
        start_date,
        end_date,
        renewal_date,
        status: status || "Pending"
      };
      const newClient = clientsDb.create(clientData);
      res.status(201).json(newClient);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.put("/api/clients/:id", (req, res) => {
    try {
      const id = Number(req.params.id);
      const existing = clientsDb.getById(id);
      if (!existing) {
        return res.status(404).json({ error: "Client not found" });
      }
      const {
        client_name,
        email,
        phone,
        wellness_goal,
        programme_type,
        session_attendance,
        progress_milestone,
        start_date,
        end_date,
        renewal_date,
        status
      } = req.body;
      const clientData = {
        client_name: client_name || existing.client_name,
        email: email || existing.email,
        phone: phone || existing.phone,
        wellness_goal: wellness_goal !== void 0 ? wellness_goal : existing.wellness_goal,
        programme_type: programme_type || existing.programme_type,
        session_attendance: session_attendance !== void 0 ? Number(session_attendance) : existing.session_attendance,
        progress_milestone: progress_milestone !== void 0 ? progress_milestone : existing.progress_milestone,
        start_date: start_date || existing.start_date,
        end_date: end_date || existing.end_date,
        renewal_date: renewal_date || existing.renewal_date,
        status: status || existing.status
      };
      const updated = clientsDb.update(id, clientData);
      res.json(updated);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.delete("/api/clients/:id", (req, res) => {
    try {
      const id = Number(req.params.id);
      const success = clientsDb.delete(id);
      if (!success) {
        return res.status(404).json({ error: "Client not found or already deleted" });
      }
      res.json({ message: "Client successfully deleted" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.get("/api/dashboard", (req, res) => {
    try {
      const today = "2026-06-15";
      const stats = clientsDb.getStats(today);
      res.json(stats);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.get("/api/reports", (req, res) => {
    try {
      const all = clientsDb.getAll();
      const programmeMap = {};
      const statusMap = {};
      const attendanceData = [];
      all.forEach((client) => {
        programmeMap[client.programme_type] = (programmeMap[client.programme_type] || 0) + 1;
        statusMap[client.status] = (statusMap[client.status] || 0) + 1;
        attendanceData.push({
          name: client.client_name,
          attendance: client.session_attendance,
          program: client.programme_type
        });
      });
      const programmeDistribution = Object.keys(programmeMap).map((key) => ({
        name: key,
        value: programmeMap[key]
      }));
      const statusDistribution = Object.keys(statusMap).map((key) => ({
        name: key,
        value: statusMap[key]
      }));
      attendanceData.sort((a, b) => b.attendance - a.attendance);
      res.json({
        programmeDistribution,
        statusDistribution,
        attendanceStatistics: attendanceData.slice(0, 8)
        // top 8
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  app.get("/api/alerts", (req, res) => {
    try {
      const today = "2026-06-15";
      const alerts = clientsDb.getAlerts(today);
      res.json(alerts);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path2.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path2.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`HYU Wellness Backend Server running on http://0.0.0.0:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
