import { Request, Response, NextFunction } from 'express';
import { generateSignedUrl } from '../../frameworks/aws-s3/signed-url-service'
/**
 * Create signed url
 * @param { Request } req
 * @param { Response } res
 * @param { NextFunction } next
 */
export const getSignedUrl = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const obj = req.body;
    const signedUrl = await generateSignedUrl(obj);
    const apiRespose: any = {}
    apiRespose.status = true;
    apiRespose.message = 'Success!';
    apiRespose.data = { signedUrl: signedUrl };
    apiRespose.statusCode = 201;
    res.json(apiRespose);
  } catch (e) {
    next(e);
  }
};