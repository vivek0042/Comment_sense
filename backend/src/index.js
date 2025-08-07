require('dotenv').config();
const express = require('express');
const cors = require('cors');
const passport = require('passport');
const InstagramStrategy = require('passport-instagram').Strategy;
const mysql = require('mysql2/promise');

const app = express();
const port = process.env.PORT || 3001;

// Database connection
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'comment_sense'
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(passport.initialize());

// Instagram OAuth Strategy
passport.use(new InstagramStrategy({
    clientID: process.env.INSTAGRAM_CLIENT_ID,
    clientSecret: process.env.INSTAGRAM_CLIENT_SECRET,
    callbackURL: "http://localhost:3001/auth/instagram/callback"
  },
  async function(accessToken, refreshToken, profile, done) {
    try {
      // Store user in database
      const [rows] = await pool.execute(
        'INSERT INTO users (instagram_id, username, access_token) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE access_token = ?',
        [profile.id, profile.username, accessToken, accessToken]
      );
      return done(null, { ...profile, accessToken });
    } catch (error) {
      return done(error, null);
    }
  }
));

// Routes
app.get('/auth/instagram', passport.authenticate('instagram'));

app.get('/auth/instagram/callback',
  passport.authenticate('instagram', { failureRedirect: '/login' }),
  (req, res) => {
    res.redirect('http://localhost:3000/dashboard');
  }
);

// API endpoint to get top comments
app.get('/api/analyze-comments', async (req, res) => {
  try {
    const { postId } = req.query;
    const comments = await fetchCommentsFromInstagram(postId); // You'll need to implement this using Instagram API
    const topComments = analyzeComments(comments);
    res.json(topComments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

function analyzeComments(comments) {
  // Sort comments based on engagement metrics (likes, replies)
  const sortedComments = comments.sort((a, b) => {
    const aScore = calculateCommentScore(a);
    const bScore = calculateCommentScore(b);
    return bScore - aScore;
  });

  // Return top 5% of comments
  const numTopComments = Math.ceil(comments.length * 0.05);
  return sortedComments.slice(0, numTopComments);
}

function calculateCommentScore(comment) {
  // Simple scoring based on likes and replies
  return (comment.like_count || 0) + ((comment.reply_count || 0) * 2);
}

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
