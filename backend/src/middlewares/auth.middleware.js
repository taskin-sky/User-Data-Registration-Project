import JWTConfig from '../configs/jwt.config.js';

const AuthMiddleware = (req, res, next) => {
  // 1. Get token from cookies
  const token = req.cookies['Authentic-user-token'];

  if (!token) {
    return res
      .status(401)
      .json({ success: false, message: 'Unauthorized: Please login first' });
  }

  // 2. Verify token
  const decoded = JWTConfig.decodeToken(token);

  if (!decoded) {
    return res.status(401).json({
      success: false,
      message: 'Unauthorized: Invalid or expired token',
    });
  }

  // 3. Attach user info to request
  req.user = {
    phoneNumber: decoded.NIDNumber,
    id: decoded.phoneNumber,
  };

  next();
};

export default AuthMiddleware;
