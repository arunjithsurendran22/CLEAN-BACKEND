import jwt from 'jsonwebtoken';
import ERROR from '../../../frameworks/web-server/http-error';

const login = async (obj: { email: string; password: string }, adminRepositoryInt: any): Promise<any> => {
  const adminData: any = await adminRepositoryInt.getUserDetails(obj.email, obj.password);

  if (adminData && Object.keys(adminData).length) {
    // Create JWT token with adminId
    const token: string = jwt.sign({ adminId: adminData._id, email: adminData.email }, process.env.JWT_SECRET as string);

    if (!token) {
      throw new ERROR.AuthenticationError('Authentication failed! Token missing!');
    } else {
      adminData.token = token;
      return adminData;
    }
  } else {
    throw new ERROR.NotFoundError('Authentication failed! No user found!');
  }
};

export default login;
