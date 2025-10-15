import * as argon2 from 'argon2';
import { IAdmin } from '../../models/admin/admin-Auth-model';
import ADMIN from '../../models/admin/admin-Auth';
import ERROR from '../../../../web-server/http-error';

const authRepositoryImpl = () => {
  const findUserByEmail = async (email: string, password: string): Promise<IAdmin> => {
    const query = {
      email: email,
      documentStatus: 'N',
    };

    const userData: any = await ADMIN.findOne(query);

    if (userData && Object.keys(userData).length) {
      if (await argon2.verify(userData.password, password)) {
        return userData;
      } else {
        throw new ERROR.AuthenticationError('Authentication failed! Invalid password!');
      }
    } else {
      throw new ERROR.NotFoundError('Authentication failed! No user found!');
    }
  };

  const addAdmin = async (adminEntity: IAdmin) => {
    const user = new ADMIN(adminEntity);
    const newUser = await user.save();
    return newUser;
  };

  return {
    findUserByEmail,
    addAdmin,
  };
};

export default authRepositoryImpl;
