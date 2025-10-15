import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import ERROR from '../../frameworks/web-server/http-error';

export const verifyAdminToken = (req: Request, res: Response, next: NextFunction): void => {
  const authorizationHeader = req.headers['authorization'];

  if (!authorizationHeader) {
    return next(new ERROR.BadRequestError('Authorization Error: Authorization header missing!'));
  }

  const parts = authorizationHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return next(new ERROR.BadRequestError('Authorization Error: Invalid token format!'));
  }

  const token = parts[1];

  if (!token) {
    return next(new ERROR.BadRequestError('Authorization Error: Token missing!'));
  }

  try {
    // Verify the JWT token and check for adminId
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { adminId: string; email: string };

    if (!decoded || !decoded.adminId) {
      return next(new ERROR.HttpError('Authorization Error: Token verification failed!'));
    }

    console.log(decoded);
    
    req.body.adminId = decoded.adminId;
    next();
  } catch (error) {
    console.error('JWT Verification Error:', error);
    return next(new ERROR.AuthenticationError('Authorization Error: Invalid or expired token!'));
  }
};
