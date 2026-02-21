export const requireRole = (role) => {
  return (req, res, next) => {
    const userRole = req.headers['x-role']; // admin | user

    if (!userRole) {
      return res.status(403).json({
        success: false,
        message: 'Role is required',
      });
    }

    if (userRole !== role) {
      return res.status(403).json({
        success: false,
        message: 'Access denied',
      });
    }

    next();
  };
};