const express = require('express');
const passport = require('passport');
const router = express.Router();

router.get('/discord', passport.authenticate('discord'));

router.get('/discord/callback',
  passport.authenticate('discord', { failureRedirect: `${process.env.CLIENT_URL}/?auth=failed` }),
  (req, res) => {
    res.redirect(`${process.env.CLIENT_URL || 'http://localhost:3000'}/?auth=success`);
  }
);

router.get('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    res.json({ message: 'Logged out successfully' });
  });
});

router.get('/me', (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ user: null });
  }
  const { _id, discordId, username, avatar, email, role, balance, badges, bio, joinedAt, avatarURL } = req.user;
  res.json({ user: { _id, discordId, username, avatar, email, role, balance, badges, bio, joinedAt, avatarURL } });
});

module.exports = router;
