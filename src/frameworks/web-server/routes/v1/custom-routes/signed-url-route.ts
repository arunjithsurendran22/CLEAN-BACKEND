import { Router } from 'express';
import { getSignedUrl } from '../../../../../middlewares/image-upload/get-signed-url'

const signedUrlRouter = (router: Router) => {

  router.route('/get-signed-url').post(getSignedUrl);

  return router;
};

export default signedUrlRouter;