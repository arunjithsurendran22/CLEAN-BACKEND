import { Request, Response, NextFunction } from 'express';
import { IAdminRequest } from '../models/admin/adminRequest';
import { GData } from '../../entities/GData/gdataEntity';
import { AdminResponse } from '../models/admin/adminResponse';
import createAdmin from '../../application/use-cases/admin/create';
import login from '../../application/use-cases/admin/login';

const adminAuthController = (adminAuthRepositoryInt: any, AdminAuthRepositoryImpl: any) => {
  const repository = adminAuthRepositoryInt(AdminAuthRepositoryImpl());

  const addAdmin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const adminData: IAdminRequest = req.body;

      await createAdmin(adminData, repository);
      let newAdminRes: GData<any> = new GData<any>();
      newAdminRes.message = 'Success';
      res.json(newAdminRes);
    } catch (e) {
      next(e);
    }
  };

  const adminLogin = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, password }: { email: string; password: string } = req.body;

      const adminResponse: AdminResponse = new AdminResponse();

      const user = await login({ email, password }, repository);
      let authUserResponse: GData<AdminResponse> = new GData<AdminResponse>();
      authUserResponse.data = adminResponse.fromJson(user);
      authUserResponse.message = 'Success!';
      res.json(authUserResponse);
    } catch (error) {
      next(error);
    }
  };

  return {
    addAdmin,
    adminLogin,
  };
};

export default adminAuthController;
