import * as argon2 from 'argon2';
import AdminAuthEntity from '../../../entities/admin/admin-Auth-entity';

const createAdmin = async (
  adminData: {
    adminUserName: string;
    adminUserType: string;
    email: string;
    password: string;
  },
  adminRepositoryInt: any,
): Promise<any> => {
  const hash = await argon2.hash(adminData.password);

  const userEntity: AdminAuthEntity = new AdminAuthEntity(
    null,
    'N',
    adminData.adminUserName,
    adminData.adminUserType,
    adminData.email,
    hash,
    null,
    new Date(),
    null,
    new Date(),
    '',
  );
  return adminRepositoryInt.saveAdminDetails(userEntity);
};

export default createAdmin;
