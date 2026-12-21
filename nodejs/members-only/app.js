/////// app.js

const path = require("node:path");
const { Pool } = require("pg");
const express = require("express");
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require('passport-local').Strategy;
const { argv } = require('node:process');
const bcrypt = require("bcryptjs");

const pool = new Pool({
  host: "localhost", // or wherever the db is hosted
    user: process.env.DB_USER,
    database: "members_only",
    password: process.env.DB_PASSWORD,
    port: 5432 // The default port
});

const app = express();
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

app.use(session({ secret: "cats", resave: false, saveUninitialized: false }));
app.use(passport.session());
app.use(express.urlencoded({ extended: false }));
passport.use(
  new LocalStrategy({ usernameField: "email" }, async (email, password, done) => {
    try {
        const { rows } = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        const user = rows[0];
        if (!user) {
            return done(null, false, { message: "Incorrect email" });
        }
        const match = await bcrypt.compare(password, user.password_hash);
        if (!match) {
        // passwords do not match!
        return done(null, false, { message: "Incorrect password" })
        }

        return done(null, user);
    } catch(err) {
        return done(err);
    }
  })
);

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const { rows } = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
    const user = rows[0];

    done(null, user);
  } catch(err) {
    done(err);
  }
});


app.get("/", async (req, res) => {
    const messages = (await pool.query("SELECT users.first_name, users.last_name, messages.title, messages.body, messages.created_at, users.email, messages.user_id, messages.id AS message_id FROM messages JOIN users ON users.id = messages.user_id"))["rows"];
    res.render("index", { user: req.user, messages: messages });
});

app.get("/secret", (req, res) => {
    res.render("secret", { user: req.user })
})

app.post("/message", async (req, res, next) => {
    try {
        if (req.user === undefined) {
            res.redirect("/")
            return
        }
        await pool.query("INSERT INTO messages (title, body, user_id) VALUES ($1, $2, $3)", [req.body.title, req.body.body, req.user.id])
        res.redirect("/")
    } catch (error) {
        console.error(error);
        next(error);
    }
})

app.post("/delete", async (req, res, next) => {
    try {
        if (req.user === undefined || !req.user.admin_status) {
            res.redirect("/")
            return
        }
         await pool.query("DELETE FROM messages WHERE id = $1", [req.body.message_id])
        res.redirect("/")
    } catch (error) {
        console.error(error);
        next(error);
    }
})

app.post("/membership", async (req, res, next) => {
    try {
        if (req.user === undefined) {
            res.redirect("/")
        }
        const is_member = (req.body.secretword == process.env.ADMIN_WORD) || req.body.secretword == process.env.MEMBERSHIP_WORD
        const is_admin = req.body.secretword == process.env.ADMIN_WORD
        if (is_member || is_admin) {
            await pool.query("UPDATE users SET is_member = $1, admin_status = $2 WHERE email = $3;", [is_member, is_admin, req.user.email]);
        }
        res.redirect("/");
    } catch (error) {
        console.error(error);
        next(error);
    }
})

app.post("/sign-up", async (req, res, next) => {
    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        await pool.query("INSERT INTO users (email, password_hash, first_name, last_name) VALUES ($1, $2, $3, $4)", [req.body.email, hashedPassword, req.body.firstname, req.body.lastname]);
        res.redirect("/");
    } catch (error) {
        console.error(error);
        next(error);
    }
});

app.get("/sign-up", (req, res) => res.render("sign-up-form"));

app.post(
  "/log-in",
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/",
    failureMessage: true,
  })
);


app.get("/log-out", (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    res.redirect("/");
  });
});

app.listen(3000, (error) => {
  if (error) {
    throw error;
  }
  console.log("app listening on port 3000!");
});
