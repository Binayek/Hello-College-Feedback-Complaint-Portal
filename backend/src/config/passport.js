const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const pool = require('./db');

passport.use(new GoogleStrategy({
  clientID:     process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL:  process.env.GOOGLE_CALLBACK_URL,
},
async (accessToken, refreshToken, profile, done) => {
  try {
    const email = profile.emails[0].value.toLowerCase();
    const name  = profile.displayName;

    // Check if user already exists
    const existing = await pool.query(
      'SELECT id, name, email, role, faculty_id, is_active FROM users WHERE email = $1',
      [email]
    );

    if (existing.rows.length) {
      const user = existing.rows[0];
      if (!user.is_active) {
        return done(null, false, { message: 'Account is deactivated' });
      }
      await pool.query(
        `INSERT INTO audit_logs (action, performed_by, target_user, details)
         VALUES ('user_login_google', $1, $1, $2)`,
        [user.id, `Google OAuth login: ${email}`]
      );
      return done(null, user);
    }

    // New user — create as student
    const { rows } = await pool.query(
      `INSERT INTO users (name, email, password_hash, role)
       VALUES ($1, $2, 'GOOGLE_AUTH', 'student')
       RETURNING id, name, email, role, faculty_id`,
      [name, email]
    );

    await pool.query(
      `INSERT INTO audit_logs (action, performed_by, target_user, details)
       VALUES ('user_registered_google', $1, $1, $2)`,
      [rows[0].id, `New student via Google OAuth: ${email}`]
    );

    return done(null, rows[0]);
  } catch (err) {
    return done(err);
  }
}));

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser((id, done) => done(null, { id }));

module.exports = passport;
