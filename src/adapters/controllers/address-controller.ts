import { Request, Response, NextFunction } from 'express';
import createAddressUseCase from '../../application/use-cases/address/create';
import updateAddressUseCase from '../../application/use-cases/address/update';
import deleteAddressUseCase from '../../application/use-cases/address/delete';
import getAddressesByUserIdUseCase from '../../application/use-cases/address/get';
import ERROR from '../../frameworks/web-server/http-error';
import ApiResponse from '../models/api-response';
import AddressEntity from '../../entities/address-entity';
import getSingleAddressUseCase from '../../application/use-cases/address/findOne';
import updateAddressPrimary from '../../application/use-cases/address/update-primary';

const addressController = (addressRepositoryInt: any, addressRepositoryImpl: any) => {
  const repository = addressRepositoryInt(addressRepositoryImpl());

  /**
   * addAddress
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const addAddress = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const addressData = req.body;
      const userId = addressData.loginUserId;

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const newAddress = await createAddressUseCase(addressData, repository, userId);
      let apiResponse: ApiResponse<{ address: AddressEntity }> = new ApiResponse<{ address: AddressEntity }>(
        { address: newAddress },
        201,
        'Address added successfully!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * updateAddress
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const updateAddress = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const addressUpdates = req.body;
      const userId = addressUpdates.loginUserId;

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const updatedAddress = await updateAddressUseCase(id, addressUpdates, repository);

      if (!updatedAddress) {
        throw new ERROR.NotFoundError('Address not found');
      }

      let apiResponse: ApiResponse<{ address: AddressEntity }> = new ApiResponse<{ address: AddressEntity }>(
        { address: updatedAddress },
        200,
        'Address updated successfully!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * deleteAddress
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const deleteAddress = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = req.body.loginUserId;

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const deleteAddress = await deleteAddressUseCase(id, repository);
      let apiResponse: ApiResponse<{ address: AddressEntity }> = new ApiResponse<{ address: AddressEntity }>(
        { address: deleteAddress },
        200,
        'Address deleted successfully!!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * getAddressesByUserId
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getAddressesByUserId = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const userId = req.body.loginUserId;

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const addresses = await getAddressesByUserIdUseCase(userId, repository);

      let apiResponse: ApiResponse<{ addresses: AddressEntity[] }> = new ApiResponse<{ addresses: AddressEntity[] }>({ addresses }, 200, 'Success!');
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * getSingleAddress
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const getSingleAddress = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const userId = req.body.loginUserId;

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const address = await getSingleAddressUseCase(id, repository);

      if (!address) {
        throw new ERROR.NotFoundError('Address not found');
      }

      let apiResponse: ApiResponse<{ address: AddressEntity }> = new ApiResponse<{ address: AddressEntity }>(
        { address },
        200,
        'Address fetched successfully!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  /**
   * update address as primary
   * @param {Request} req
   * @param {Response} res
   * @param {NextFunction} next
   */
  const updateAddressAsPrimary = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const addressUpdates = req.body;
      const userId = addressUpdates.loginUserId;

      if (!userId) {
        throw new ERROR.AuthenticationError('Unauthorized');
      }

      const updatedAddress = await updateAddressPrimary(id, userId, repository);


      let apiResponse: ApiResponse<{ address: AddressEntity }> = new ApiResponse<{ address: AddressEntity }>(
        { address: updatedAddress },
        200,
        'Address updated successfully!',
      );
      res.json(apiResponse);
    } catch (error: any) {
      next(error);
    }
  };

  return {
    addAddress,
    updateAddress,
    deleteAddress,
    getAddressesByUserId,
    getSingleAddress,
    updateAddressAsPrimary
  };
};

export default addressController;
