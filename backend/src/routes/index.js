const express = require('express');
const router = express.Router();
const passport = require('passport');
const { authenticate, authorize } = require('../middleware/auth');
const profanityFilter = require("../middleware/profanityFilter");
const jwt      = require('jsonwebtoken');
const moderation = require('../middleware/moderation');
const decisionEngine = require('../middleware/decisionEngine');


const auth       = require('../controllers/authController');
const community  = require('../controllers/communityController');
const complaints = require('../controllers/complaintController');
const users      = require('../controllers/userController');

// ── Auth ──────────────────────────────────────────────────
router.post('/auth/register', auth.register);
router.post('/auth/login',    auth.login);
router.get ('/auth/me',       authenticate, auth.me);

// ── Google OAuth ──────────────────────────────────────────
// Step 1: redirect user to Google
router.get('/auth/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

// Step 2: Google redirects back here with code
router.get('/auth/google/callback',
  passport.authenticate('google', { session: false, failureRedirect: `${process.env.FRONTEND_URL}/login?error=google_failed` }),
  (req, res) => {
    // Issue our own JWT — same as normal login
    const token = jwt.sign({ userId: req.user.id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    });

    // Redirect to frontend with token in URL — frontend reads it and stores in localStorage
    res.redirect(`${process.env.FRONTEND_URL}/auth/callback?token=${token}&role=${req.user.role}`);
  }
)

// ── Community Board ───────────────────────────────────────
router.get   ('/community/categories', authenticate, community.getCategories);
router.get   ('/community',            authenticate, community.getPosts);
router.get   ('/community/:id',        authenticate, community.getPost);
router.post  ('/community',            authenticate, profanityFilter, moderation, decisionEngine, community.createPost);
router.post  ('/community/:id/comments', authenticate, profanityFilter, moderation, decisionEngine, community.addComment);
router.delete('/community/:id',        authenticate, authorize('admin'), community.removePost);

// ── Complaints ────────────────────────────────────────────
// Student
router.post('/complaints', authenticate, authorize('student'), profanityFilter, moderation, decisionEngine, complaints.submitComplaint);
router.get ('/complaints/mine',  authenticate, authorize('student'), complaints.getMyComplaints);

// Teacher
router.get ('/complaints/assigned',           authenticate, authorize('teacher'), complaints.getAssignedComplaints);
router.post('/complaints/:id/respond',        authenticate, authorize('teacher'), profanityFilter, moderation, decisionEngine, complaints.respondToComplaint);

// Admin
router.get  ('/complaints/analytics',         authenticate, authorize('admin'), complaints.getAnalytics);
router.get  ('/complaints',                   authenticate, authorize('admin'), complaints.getAllComplaints);
router.post ('/complaints/:id/assign',        authenticate, authorize('admin'), complaints.assignComplaint);
router.patch('/complaints/:id/status',        authenticate, authorize('admin'), complaints.updateStatus);
router.patch('/complaints/:id/reveal',        authenticate, authorize('admin'), complaints.revealIdentity);

// Shared — authenticated users (student sees own, teacher/admin see all)
router.get('/complaints/:id', authenticate, complaints.getComplaint);

// ── Users ─────────────────────────────────────────────────
router.get  ('/users/teachers',      authenticate, users.getTeachers);
router.get  ('/users/faculties',     users.getFaculties);
router.get  ('/users',               authenticate, authorize('admin'), users.getAllUsers);
router.post ('/users',               authenticate, authorize('admin'), users.createUser);
router.patch('/users/:id/toggle',    authenticate, authorize('admin'), users.toggleUserStatus);

// ── Notifications ─────────────────────────────────────────
router.get  ('/notifications',       authenticate, users.getNotifications);
router.patch('/notifications/read',  authenticate, users.markNotificationsRead);

module.exports = router;