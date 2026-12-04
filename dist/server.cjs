
      import { createRequire } from 'module';
      const require = createRequire(import.meta.url);
    
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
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

// node_modules/dotenv/dist/index.cjs
var require_dist = __commonJS({
  "node_modules/dotenv/dist/index.cjs"(exports2, module2) {
    "use strict";
    var j = (e, n) => () => {
      try {
        return n || e((n = { exports: {} }).exports, n), n.exports;
      } catch (t) {
        throw n = 0, t;
      }
    };
    var R = j((Z, N) => {
      function T(e) {
        return typeof e == "string" ? !["false", "0", "no", "off", ""].includes(e.toLowerCase()) : !!e;
      }
      function U(e = process.env) {
        let n = {};
        for (let t of ["ENCODING", "PATH", "QUIET", "DEBUG", "OVERRIDE", "FAST"]) {
          let r = e[`DOTENV_${t}`] != null ? e[`DOTENV_${t}`] : e[`DOTENV_CONFIG_${t}`];
          r != null && (n[t.toLowerCase()] = t === "ENCODING" || t === "PATH" ? r : T(r));
        }
        return n;
      }
      N.exports = { parseBoolean: T, optionsFromEnv: U };
    });
    var P = j((ee, b) => {
      var F = require("fs"), _ = require("path"), B = require("os"), { URL: L, fileURLToPath: Q } = require("url"), { parseBoolean: $, optionsFromEnv: I } = R(), G = /(?:^|^)\s*(?:export\s+)?([\w.-]+)(?:\s*=\s*?|:\s+?)(\s*'(?:\\'|[^'])*'|\s*"(?:\\"|[^"])*"|\s*`(?:\\`|[^`])*`|[^#\r\n]+)?\s*(?:#.*)?(?:$|$)/mg, y = new Uint8Array(256);
      for (let e = 48; e <= 57; e++) y[e] = 1;
      for (let e = 65; e <= 90; e++) y[e] = 1;
      for (let e = 97; e <= 122; e++) y[e] = 1;
      y[45] = 1;
      y[46] = 1;
      y[95] = 1;
      function H(e) {
        let n = {}, t = e.toString();
        t = t.replace(/\r\n?/mg, `
`);
        let r;
        for (; (r = G.exec(t)) != null; ) {
          let o = r[1], i = r[2] || "";
          i = i.trim();
          let c = i[0];
          i = i.replace(/^(['"`])([\s\S]*)\1$/mg, "$2"), c === '"' && (i = i.replace(/\\n/g, `
`), i = i.replace(/\\r/g, "\r")), n[o] = i;
        }
        return n;
      }
      function g(e) {
        return e <= 32 ? e === 32 || e >= 9 && e <= 13 : e >= 160 && (e === 160 || e === 5760 || e >= 8192 && e <= 8202 || e === 8232 || e === 8233 || e === 8239 || e === 8287 || e === 12288 || e === 65279);
      }
      function O(e) {
        return e === 10 || e === 8232 || e === 8233;
      }
      function V(e) {
        let n = {}, t = typeof e == "string" ? e : e.toString();
        t.indexOf("\r") !== -1 && (t = t.replace(/\r\n?/g, `
`));
        let r = t.length, o = 0;
        for (; o < r; ) {
          let i = t.charCodeAt(o);
          for (; o < r && g(i); ) o++, i = t.charCodeAt(o);
          if (o >= r) break;
          if (i === 35) {
            for (; o < r && !O(t.charCodeAt(o)); ) o++;
            continue;
          }
          let c = -1;
          if (i === 101 && o + 6 < r && t.charCodeAt(o + 1) === 120 && t.charCodeAt(o + 2) === 112 && t.charCodeAt(o + 3) === 111 && t.charCodeAt(o + 4) === 114 && t.charCodeAt(o + 5) === 116) {
            let u = t.charCodeAt(o + 6);
            if (g(u)) {
              let s = o + 7;
              for (; s < r && g(t.charCodeAt(s)); ) s++;
              y[t.charCodeAt(s)] && (c = o + 6, o = s);
            } else i = t.charCodeAt(o);
          }
          let E = o, p = 0;
          for (; o < r && (p = t.charCodeAt(o), y[p]); ) o++;
          if (o === E) {
            for (; o < r && !O(t.charCodeAt(o)); ) o++;
            continue;
          }
          let k = t.slice(E, o), D = o;
          if (o >= r && (p = 0), g(p)) do
            o++, p = o < r ? t.charCodeAt(o) : 0;
          while (g(p));
          if (p === 61) o++;
          else if (p === 58 && o === D && o + 1 < r && g(t.charCodeAt(o + 1))) o += 2;
          else {
            for (o = c === -1 ? D : c; o < r && !O(t.charCodeAt(o)); ) o++;
            continue;
          }
          let d = o, l = o;
          for (; l < r && g(t.charCodeAt(l)); ) l++;
          let C = t.charCodeAt(l), a, q = false;
          if (C === 39 || C === 34 || C === 96) {
            let u = t[l], s = t.indexOf(u, l + 1), f = -1, h = -1;
            for (; s !== -1; ) {
              let x = t.charCodeAt(s - 1) === 92, w = s + 1;
              for (; w < r && !O(t.charCodeAt(w)) && g(t.charCodeAt(w)); ) w++;
              if ((w === r || O(t.charCodeAt(w)) || t.charCodeAt(w) === 35) && (f = s, h = w), !x) break;
              s = t.indexOf(u, s + 1);
            }
            if (f !== -1) {
              if (a = t.slice(l + 1, f), o = h, t.charCodeAt(o) === 35) for (; o < r && !O(t.charCodeAt(o)); ) o++;
              q = true;
            }
          }
          if (!q) {
            let u = t.indexOf(`
`, d);
            u === -1 && (u = r);
            let s;
            if (r < 4096) s = t.indexOf("#", d), (s === -1 || s > u) && (s = u);
            else for (s = d; s < u && t.charCodeAt(s) !== 35; ) s++;
            let f = d, h = s;
            for (; f < h && g(t.charCodeAt(f)); ) f++;
            for (; h > f && g(t.charCodeAt(h - 1)); ) h--;
            let x = t.charCodeAt(f);
            if (a = t.slice(f, h), a.includes("\u2028") || a.includes("\u2029") ? a = a.replace(/^(['"`])([\s\S]*)\1$/mg, "$2") : h - f >= 2 && (x === 39 || x === 34 || x === 96) && t.charCodeAt(h - 1) === x && (a = t.slice(f + 1, h - 1)), o = s, s < u) for (; o < r && !O(t.charCodeAt(o)); ) o++;
          }
          C === 34 && (q || l < o) && a.indexOf("\\") !== -1 && (a = a.replace(/\\n/g, `
`).replace(/\\r/g, "\r")), n[k] = a;
        }
        return n;
      }
      function J(e, n) {
        return n && $(n.fast) ? V(e) : H(e);
      }
      function v(e) {
        console.log(`\u2506 ${e}`);
      }
      function W(e) {
        console.error(`\u25C7 ${e}`);
      }
      function S(e) {
        return e[0] === "~" ? _.join(B.homedir(), e.slice(1)) : e;
      }
      function K(e = {}) {
        let n = { ...e };
        for (let t of Object.keys(n)) n[t] === void 0 && delete n[t];
        return { ...I(), ...n };
      }
      function M(e) {
        e = K(e);
        let n = _.resolve(process.cwd(), ".env"), t = "utf8", r = process.env;
        e && e.processEnv != null && (r = e.processEnv);
        let o = $(e && e.debug);
        e && e.encoding ? t = e.encoding : o && v("no encoding is specified (UTF-8 is used by default)");
        let i = [n];
        if (e && e.path) if (!Array.isArray(e.path)) i = [S(e.path)];
        else {
          i = [];
          for (let d of e.path) i.push(S(d));
        }
        let c, E = {}, p = { fast: e.fast };
        for (let d of i) try {
          let l = A.parse(F.readFileSync(d, { encoding: t }), p);
          A.populate(E, l, e);
        } catch (l) {
          o && v(`failed to load ${d} ${l.message}`), c = l;
        }
        let k = A.populate(r, E, e), D = $(Object.prototype.hasOwnProperty.call(e, "quiet") ? e.quiet : I(r).quiet);
        if (o || !D) {
          let d = Object.keys(k).length, l = [];
          for (let C of i) try {
            let a = _.relative(process.cwd(), C instanceof L ? Q(C) : C);
            l.push(a);
          } catch (a) {
            o && v(`failed to load ${C} ${a.message}`), c = a;
          }
          W(`injected env (${d}) from ${l.join(",")}`);
        }
        return c ? { parsed: E, error: c } : { parsed: E };
      }
      function Y(e) {
        return A.configDotenv(e);
      }
      function z(e, n, t = {}) {
        let r = $(t && t.debug), o = $(t && t.override), i = {};
        if (e === null || typeof e != "object" || n === null || typeof n != "object") {
          let c = new Error("OBJECT_REQUIRED: Please check the processEnv argument being passed to populate");
          throw c.code = "OBJECT_REQUIRED", c;
        }
        for (let c of Object.keys(n)) Object.prototype.hasOwnProperty.call(e, c) ? (o === true && (e[c] = n[c], i[c] = n[c]), r && v(o === true ? `"${c}" is already defined and WAS overwritten` : `"${c}" is already defined and was NOT overwritten`)) : (e[c] = n[c], i[c] = n[c]);
        return i;
      }
      var A = { configDotenv: M, config: Y, parse: J, populate: z };
      b.exports.configDotenv = A.configDotenv;
      b.exports.config = A.config;
      b.exports.parse = A.parse;
      b.exports.populate = A.populate;
      b.exports = A;
    });
    var m = P();
    module2.exports = m;
    module2.exports.config = m.config;
    module2.exports.configDotenv = m.configDotenv;
    module2.exports.parse = m.parse;
    module2.exports.populate = m.populate;
  }
});

// src/app.ts
var import_express4 = __toESM(require("express"), 1);
var import_cors = __toESM(require("cors"), 1);

// src/modules/auth/auth.route.ts
var import_express = require("express");

// src/config/db.ts
var import_pg = __toESM(require("pg"), 1);

// src/config/env.ts
var import_dotenv = __toESM(require_dist(), 1);
var import_path = __toESM(require("path"), 1);
import_dotenv.default.config({ path: import_path.default.join(process.cwd(), ".env") });
var config = {
  port: process.env.PORT || 5e3,
  connection_string: process.env.DATABASE_URL,
  jwt_secret: process.env.JWT_SECRET,
  jwt_expires_in: process.env.JWT_EXPIRES_IN
};

// src/config/db.ts
var { Pool } = import_pg.default;
var pool = new Pool({ connectionString: config.connection_string });

// src/utils/jwtHelper.ts
var import_jsonwebtoken = __toESM(require("jsonwebtoken"), 1);
var generateToken = (payload) => {
  return import_jsonwebtoken.default.sign(payload, config.jwt_secret, {
    expiresIn: "1d"
  });
};
var verifyToken = (token) => {
  return import_jsonwebtoken.default.verify(token, config.jwt_secret);
};
var jwtHelpers = { generateToken, verifyToken };

// src/utils/passwordHelper.ts
var import_bcryptjs = __toESM(require("bcryptjs"), 1);
var hashPassword = async (plainPassword) => {
  return await import_bcryptjs.default.hash(plainPassword, 10);
};
var compareHash = async (plainPassword, hashPassword2) => {
  return await import_bcryptjs.default.compare(plainPassword, hashPassword2);
};
var passwordHelpers = {
  hashPassword,
  compareHash
};

// src/modules/auth/auth.service.ts
var signup = async (payload) => {
  const { name, email, role = "attendee", password } = payload;
  const hashPassword2 = await passwordHelpers.hashPassword(password);
  const result = await pool.query(`
         INSERT INTO users(name,email,password, role) VALUES($1,$2,$3,$4) RETURNING *
        `, [name, email, hashPassword2, role]);
  const { password: _, ...user } = result.rows[0];
  return user;
};
var login = async (email, password) => {
  const isUserExists = await pool.query(
    "SELECT * FROM users WHERE email=$1",
    [email]
  );
  const user = isUserExists.rows[0];
  if (!user || !await passwordHelpers.compareHash(password, user.password)) {
    const error = new Error("Invalid Email or Password");
    error.statusCode = 401;
    throw error;
  }
  const token = jwtHelpers.generateToken({
    id: user.id,
    email: user.email,
    role: user.role
  });
  const { password: _, ...safeUser } = user;
  return { user: safeUser, token };
};
var authService = { login, signup };

// src/modules/auth/auth.controller.ts
var signup2 = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body ?? {};
    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: [{ field: "name", message: "name is required" }]
      });
    }
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: [{ field: "email", message: "email is required" }]
      });
    }
    if (!password) {
      return res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: [{ field: "password", message: "password is required" }]
      });
    }
    if (role !== void 0 && role !== "attendee" && role !== "organizer") {
      return res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: [{ field: "role", message: "role must be attendee or organizer" }]
      });
    }
    const result = await authService.signup(req.body);
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: result
    });
  } catch (error) {
    next(error);
  }
};
var login2 = async (req, res, next) => {
  try {
    const { email, password } = req.body ?? {};
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: [{ field: "email", message: "email is required" }]
      });
    }
    if (!password) {
      return res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: [{ field: "password", message: "password is required" }]
      });
    }
    const { user, token } = await authService.login(email, password);
    res.status(200).json({
      success: true,
      message: "Login successful",
      data: { token, user }
    });
  } catch (error) {
    next(error);
  }
};
var authController = {
  signup: signup2,
  login: login2
};

// src/modules/auth/auth.route.ts
var authRoute = (0, import_express.Router)();
authRoute.post("/signup", authController.signup);
authRoute.post("/login", authController.login);
var auth_route_default = authRoute;

// src/modules/event/event.route.ts
var import_express2 = require("express");

// src/middleware/auth.middleware.ts
var verifyToken2 = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) {
    const error = new Error("Access Denied! Token not found!");
    error.statusCode = 401;
    return next(error);
  }
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : header;
  try {
    req.user = jwtHelpers.verifyToken(token);
  } catch {
    const error = new Error("Invalid or expired token.");
    error.statusCode = 401;
    return next(error);
  }
  next();
};
var authorizedRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      const error = new Error("Forbidden: You don't have access");
      error.statusCode = 403;
      return next(error);
    }
    next();
  };
};
var authMiddleware = { verifyToken: verifyToken2, authorizedRoles };

// src/modules/event/event.service.ts
var createEvent = async (payload, organizerId) => {
  const { title, description, category, date, location, total_seats, price } = payload;
  const result = await pool.query(`
    INSERT INTO events(title,description,category, date, location, total_seats,available_seats, price,organizer_id) VALUES($1,$2,$3,$4,$5,$6,$6,$7,$8) RETURNING *
    `, [title, description, category, date, location, total_seats, price, organizerId]);
  return result.rows[0];
};
var getAllEvents = async (search) => {
  let sql = `SELECT * FROM events ORDER BY created_at DESC`;
  let params = [];
  if (search) {
    sql = `SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $1 ORDER BY created_at DESC`;
    params = [`%${search}%`];
  }
  const result = await pool.query(sql, params);
  return result.rows;
};
var getEventById = async (id) => {
  const result = await pool.query("SELECT * FROM events WHERE id=$1", [id]);
  const event = result.rows[0];
  if (!event) {
    const error = new Error("Event not found");
    error.statusCode = 404;
    throw error;
  }
  const user = await pool.query("SELECT id,name,email FROM users WHERE id=$1", [event.organizer_id]);
  return { ...event, organizer: user.rows[0] };
};
var updateEvent = async (id, userId, payload) => {
  const { title, description, category, date, location, total_seats, price } = payload;
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result1 = await client.query("SELECT * FROM events WHERE id=$1 FOR UPDATE", [id]);
    const event = result1.rows[0];
    if (!event) {
      const error = new Error("Event not found");
      error.statusCode = 404;
      throw error;
    }
    if (event.organizer_id !== userId) {
      const error = new Error("Forbidden");
      error.statusCode = 403;
      throw error;
    }
    let availableSeats = null;
    if (total_seats !== void 0) {
      const soldResult = await client.query(
        `
             SELECT COALESCE(SUM(tickets_booked),0 )::int AS sold FROM bookings WHERE event_id=$1 AND status='confirmed'  
            `,
        [id]
      );
      const sold = soldResult.rows[0].sold;
      const calculated = total_seats - sold;
      if (calculated < 0) {
        const error = new Error("total seats cannot be lower than tickets already sold");
        error.statusCode = 400;
        throw error;
      }
      availableSeats = calculated;
    }
    const result = await client.query(
      `UPDATE events
        SET title = COALESCE($1, title),
            description = COALESCE($2, description),
            category = COALESCE($3, category),
            date = COALESCE($4, date),
            location = COALESCE($5, location),
            total_seats = COALESCE($6, total_seats),
            price = COALESCE($7, price),
            available_seats = COALESCE($8, available_seats),
            updated_at = NOW()
      WHERE id = $9
      RETURNING *`,
      [
        title ?? null,
        description ?? null,
        category ?? null,
        date ?? null,
        location ?? null,
        total_seats ?? null,
        price ?? null,
        availableSeats,
        id
      ]
    );
    await client.query("COMMIT");
    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};
var deleteEvent = async (id, userId) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const result = await client.query("SELECT * FROM events WHERE id=$1 FOR UPDATE", [id]);
    const event = result.rows[0];
    if (!event) {
      const error = new Error("Event not found");
      error.statusCode = 404;
      throw error;
    }
    if (event.organizer_id !== userId) {
      const error = new Error("Forbidden");
      error.statusCode = 403;
      throw error;
    }
    const confirmed = await client.query("SELECT id FROM bookings WHERE event_id=$1 AND status='confirmed' ", [id]);
    if (confirmed.rowCount) {
      const error = new Error("Cannot delete event with confirmed bookings");
      error.statusCode = 400;
      throw error;
    }
    await client.query("DELETE FROM events WHERE id=$1", [id]);
    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};
var eventService = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent
};

// src/modules/event/event.controller.ts
var createEvent2 = async (req, res, next) => {
  try {
    const { title, description, category, date, location, total_seats, price } = req.body ?? {};
    if (!title) {
      res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: [{ field: "title", message: "title is required" }]
      });
      return;
    }
    if (!description) {
      res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: [{ field: "description", message: "description is required" }]
      });
      return;
    }
    if (!category) {
      res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: [{ field: "category", message: "category is required" }]
      });
      return;
    }
    if (!date) {
      res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: [{ field: "date", message: "date is required" }]
      });
      return;
    }
    if (!location) {
      res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: [{ field: "location", message: "location is required" }]
      });
      return;
    }
    if (!Number.isInteger(total_seats) || total_seats <= 0) {
      res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: [{ field: "total_seats", message: "total_seats must be greater than 0" }]
      });
      return;
    }
    if (typeof price !== "number" || price < 0) {
      res.status(400).json({
        success: false,
        message: "Validation Error",
        errors: [{ field: "price", message: "price must be 0 or greater" }]
      });
      return;
    }
    const event = await eventService.createEvent(req.body, req.user.id);
    res.status(201).json({
      success: true,
      message: "Event created successfully",
      data: event
    });
  } catch (error) {
    next(error);
  }
};
var updateEvent2 = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      const error = new Error("Invalid event id");
      error.statusCode = 400;
      throw error;
    }
    const body = req.body ?? {};
    const { title, description, category, date, location, total_seats, price } = body;
    const textFields = ["title", "description", "category", "date", "location"];
    const allFields = [...textFields, "total_seats", "price"];
    if (allFields.every((field) => body[field] === void 0)) {
      const error = new Error("No fields provided to update");
      error.statusCode = 400;
      throw error;
    }
    if (textFields.some((field) => body[field] === "")) {
      const error = new Error("Fields cannot be empty");
      error.statusCode = 400;
      throw error;
    }
    if (total_seats !== void 0 && (!Number.isInteger(total_seats) || total_seats <= 0)) {
      const error = new Error("total_seats must be greater than 0");
      error.statusCode = 400;
      throw error;
    }
    if (price !== void 0 && (typeof price !== "number" || price < 0)) {
      const error = new Error("price must be 0 or greater");
      error.statusCode = 400;
      throw error;
    }
    const result = await eventService.updateEvent(id, req.user.id, body);
    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      data: result
    });
  } catch (error) {
    next(error);
  }
};
var getAllEvents2 = async (req, res, next) => {
  try {
    const search = typeof req.query.search === "string" ? req.query.search : void 0;
    const result = await eventService.getAllEvents(search);
    res.status(200).json({
      success: true,
      message: "Events retrieved successfully",
      data: result
    });
  } catch (error) {
    next(error);
  }
};
var getEventById2 = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      const error = new Error("Invalid event id");
      error.statusCode = 400;
      throw error;
    }
    const result = await eventService.getEventById(id);
    res.status(200).json({
      success: true,
      message: "Event retrieved successfully",
      data: result
    });
  } catch (error) {
    next(error);
  }
};
var deleteEvent2 = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      const error = new Error("Invalid event id");
      error.statusCode = 400;
      throw error;
    }
    await eventService.deleteEvent(id, req.user.id);
    res.status(200).json({
      success: true,
      message: "Event deleted successfully",
      data: null
    });
  } catch (error) {
    next(error);
  }
};
var eventController = {
  createEvent: createEvent2,
  getAllEvents: getAllEvents2,
  getEventById: getEventById2,
  updateEvent: updateEvent2,
  deleteEvent: deleteEvent2
};

// src/modules/event/event.route.ts
var eventRoute = (0, import_express2.Router)();
eventRoute.post("/", authMiddleware.verifyToken, authMiddleware.authorizedRoles("organizer"), eventController.createEvent);
eventRoute.get("/", eventController.getAllEvents);
eventRoute.get("/:id", eventController.getEventById);
eventRoute.patch("/:id", authMiddleware.verifyToken, eventController.updateEvent);
eventRoute.delete("/:id", authMiddleware.verifyToken, eventController.deleteEvent);
var event_route_default = eventRoute;

// src/modules/booking/booking.route.ts
var import_express3 = require("express");

// src/modules/booking/booking.service.ts
var createBooking = async (payload, userId) => {
  const client = await pool.connect();
  const { event_id, tickets_booked } = payload;
  try {
    await client.query("BEGIN");
    const eventResult = await client.query("SELECT * FROM events WHERE id=$1 FOR UPDATE", [event_id]);
    const event = eventResult.rows[0];
    if (!event) {
      const error = new Error("Event not found");
      error.statusCode = 404;
      throw error;
    }
    if (event.organizer_id === userId) {
      const error = new Error("Organizers cannot book their own events");
      error.statusCode = 403;
      throw error;
    }
    if (new Date(event.date) <= /* @__PURE__ */ new Date()) {
      const error = new Error("Event has already passed");
      error.statusCode = 400;
      throw error;
    }
    if (event.available_seats < tickets_booked) {
      const error = new Error("Insufficient available seats for this event");
      error.statusCode = 400;
      throw error;
    }
    const totalPrice = Number(event.price) * tickets_booked;
    await client.query(
      "UPDATE events SET  available_seats=available_seats -$1 , updated_at=NOW() WHERE id=$2",
      [tickets_booked, event.id]
    );
    const result = await client.query(
      `INSERT INTO bookings(event_id, attendee_id, tickets_booked,total_price) VALUES($1,$2,$3,$4) RETURNING *`,
      [event.id, userId, tickets_booked, totalPrice]
    );
    await client.query("COMMIT");
    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};
var getMyBooking = async (userId) => {
  const result = await pool.query(
    `SELECT b.id,b.tickets_booked,b.total_price,b.status,b.created_at,e.id As event_id, e.title, e.date,e.location FROM bookings b JOIN events e ON e.id=b.event_id WHERE b.attendee_id=$1 ORDER BY b.created_at DESC`,
    [userId]
  );
  return result.rows.map((row) => ({
    id: row.id,
    event: {
      id: row.event_id,
      title: row.title,
      date: row.date,
      location: row.location
    },
    tickets_booked: row.tickets_booked,
    total_price: row.total_price,
    status: row.status,
    created_at: row.created_at
  }));
};
var cancelBooking = async (bookingId, userId) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const bookingResult = await client.query(
      `SELECT b.* , e.date AS event_date FROM bookings b JOIN events e ON e.id=b.event_id WHERE b.id=$1 FOR UPDATE OF b`,
      [bookingId]
    );
    const booking = bookingResult.rows[0];
    if (!booking) {
      const error = new Error("Booking not found");
      error.statusCode = 404;
      throw error;
    }
    if (booking.attendee_id !== userId) {
      const error = new Error("Forbidden");
      error.statusCode = 403;
      throw error;
    }
    if (booking.status === "cancelled") {
      const error = new Error("Booking is already cancelled");
      error.statusCode = 409;
      throw error;
    }
    if (new Date(booking.event_date) <= /* @__PURE__ */ new Date()) {
      const error = new Error("Cannot cancel booking after the event has started");
      error.statusCode = 400;
      throw error;
    }
    const result = await client.query(
      `UPDATE bookings SET status = 'cancelled', updated_at = NOW()
       WHERE id = $1 RETURNING *`,
      [bookingId]
    );
    await client.query(
      "UPDATE events SET available_seats = available_seats + $1, updated_at = NOW() WHERE id = $2",
      [booking.tickets_booked, booking.event_id]
    );
    await client.query("COMMIT");
    return result.rows[0];
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
};
var bookingService = {
  createBooking,
  getMyBooking,
  cancelBooking
};

// src/modules/booking/booking.controller.ts
var createBooking2 = async (req, res, next) => {
  try {
    const { event_id, tickets_booked } = req.body ?? {};
    if (!Number.isInteger(event_id) || event_id <= 0) {
      const error = new Error("event_id must be a positive integer");
      error.statusCode = 400;
      throw error;
    }
    if (!Number.isInteger(tickets_booked) || tickets_booked <= 0) {
      const error = new Error("tickets_booked must be greater than 0");
      error.statusCode = 400;
      throw error;
    }
    const booking = await bookingService.createBooking(
      { event_id, tickets_booked },
      req.user.id
    );
    res.status(201).json({
      success: true,
      message: "Tickets booked successfully",
      data: booking
    });
  } catch (error) {
    next(error);
  }
};
var getMyBooking2 = async (req, res, next) => {
  try {
    const bookings = await bookingService.getMyBooking(req.user.id);
    res.status(200).json({ success: true, message: "Bookings retrieved successfully", data: bookings });
  } catch (error) {
    next(error);
  }
};
var cancelBooking2 = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      const error = new Error("Invalid booking id");
      error.statusCode = 400;
      throw error;
    }
    const cancelled = await bookingService.cancelBooking(id, req.user.id);
    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      data: cancelled
    });
  } catch (error) {
    next(error);
  }
};
var bookingController = {
  createBooking: createBooking2,
  getMyBooking: getMyBooking2,
  cancelBooking: cancelBooking2
};

// src/modules/booking/booking.route.ts
var bookingRoute = (0, import_express3.Router)();
bookingRoute.post("/", authMiddleware.verifyToken, authMiddleware.authorizedRoles("attendee", "organizer"), bookingController.createBooking);
bookingRoute.get("/", authMiddleware.verifyToken, bookingController.getMyBooking);
bookingRoute.patch("/:id/cancel", authMiddleware.verifyToken, bookingController.cancelBooking);
var booking_route_default = bookingRoute;

// src/middleware/error.middleware.ts
var globalErrorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode ?? 500;
  let message = err.message || "Internal Server Error";
  if (err.code === "23505") {
    statusCode = 409;
    message = "Email already registered";
  }
  if (statusCode === 500) {
    message = "Internal Server Error";
  }
  res.status(statusCode).json({
    success: false,
    message
  });
};
var error_middleware_default = globalErrorHandler;

// src/app.ts
var app = (0, import_express4.default)();
app.use((0, import_cors.default)({ origin: "http://localhost:3000" }));
app.use(import_express4.default.json());
app.use(import_express4.default.urlencoded({ extended: true }));
app.use("/api/v1/auth", auth_route_default);
app.use("/api/v1/events", event_route_default);
app.use("/api/v1/bookings", booking_route_default);
app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "EventHive API is running" });
});
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    data: null
  });
});
app.use(error_middleware_default);
var app_default = app;

// src/config/initDb.ts
var createTableQuery = `
CREATE TABLE IF NOT EXISTS users(
id SERIAL PRIMARY KEY ,
name VARCHAR(150)  NOT NULL,
email VARCHAR(200) UNIQUE  NOT NULL,
password VARCHAR(150)  NOT NULL,
role VARCHAR(20) NOT NULL DEFAULT 'attendee' CHECK (role IN ('attendee', 'organizer')),
created_at TIMESTAMP NOT NULL DEFAULT NOW(),
updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS events(
id SERIAL PRIMARY KEY,
title VARCHAR(255) NOT NULL,
description TEXT NOT NULL,
category VARCHAR(50) NOT NULL,
date TIMESTAMP NOT NULL,
location VARCHAR(255) NOT NULL,
total_seats INTEGER NOT NULL CHECK (total_seats>0),
available_seats INTEGER NOT NULL CHECK (available_seats>=0 AND available_seats<=total_seats),
price NUMERIC (10,2) NOT NULL CHECK (price>=0),
organizer_id INTEGER NOT NULL REFERENCES users(id),
created_at TIMESTAMP NOT NULL DEFAULT NOW(),
updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bookings(
id  SERIAL PRIMARY KEY,
event_id  INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
attendee_id  INTEGER NOT NULL REFERENCES users(id),
tickets_booked  INTEGER NOT NULL CHECK (tickets_booked > 0),
total_price NUMERIC(12, 2) NOT NULL,
status  VARCHAR(20) NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled')),
created_at TIMESTAMP NOT NULL DEFAULT NOW(),
updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

`;
var initDatabase = async () => {
  await pool.query(createTableQuery);
  console.log("Database table created");
};

// src/server.ts
var startServer = async () => {
  try {
    initDatabase();
    app_default.listen(config.port, () => {
      console.log(`Server is running on Port ${config.port}`);
    });
  } catch (error) {
    console.error("Failed to connect server", error);
  }
};
startServer();
//# sourceMappingURL=server.cjs.map