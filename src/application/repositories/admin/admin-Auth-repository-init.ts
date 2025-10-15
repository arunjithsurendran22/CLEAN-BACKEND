import AdminEntity from '../../../entities/admin/admin-Auth-entity';

const adminRepositoryInt = (repository: any) => {
  const saveAdminDetails = (adminEntity: AdminEntity) => {
    return repository.addAdmin(adminEntity);
  };

  const getUserDetails = (email: string, password: string): Promise<AdminEntity> => {
    return repository.findUserByEmail(email, password);
  };

  return {
    saveAdminDetails,
    getUserDetails,
  };
};

export default adminRepositoryInt;
