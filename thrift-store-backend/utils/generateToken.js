const jwt = require('jsonwebtoken');

// Generates a signed JWT and (optionally) sets it as an httpOnly cookie.
// Returns the raw token so it can also be sent in the JSON response body,
// which is convenient for React apps that store the token in memory/localStorage.
const generateToken = (res, userId) => {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

  const cookieDays = Number(process.env.JWT_COOKIE_EXPIRES_DAYS || 7);

  res.cookie('jwt', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: cookieDays * 24 * 60 * 60 * 1000,
  });

  return token;
};

module.exports = generateToken;
