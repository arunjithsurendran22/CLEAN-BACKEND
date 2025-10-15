import { 
  adminRouter, 
  authRouter, 
  packageRouter, 
  userRouter, 
  productRouter, 
  subCategoryRouter, 
  signedUrlRouter, 
  bannerRouter,
  dealsBannerRouter ,
  salesBannerRouter,
  notificationRouter,
  bankAccountRouter,
  ticketRouter,
  walletRouter,
  promotionWalletRouter,
  newsLetterRouter
} from './v1/custom-routes/index';
import { Request, Response, Express } from 'express';
import { Router } from 'express';
import categoryRouter from './v1/custom-routes/category-route';
import adRouter from './v1/custom-routes/ad-route';
import ratingRouter from './v1/custom-routes/rating-route';
import addressRouter from './v1/custom-routes/address-route';
import cartRouter from './v1/custom-routes/cart-route';
import promocodeRouter from './v1/custom-routes/promocode-route';
import orderRouter from './v1/custom-routes/order-route';

export const routes = (app: Express) => {
  const router = Router();

  //custom route goes here
  router.use('/api/v1/admin', adminRouter(router));
  router.use('/api/v1/auth', authRouter(router));
  router.use('/api/v1/category', categoryRouter(router));
  router.use('/api/v1/sub-category', subCategoryRouter(router));
  router.use('/api/v1/products', productRouter(router));
  router.use('/api/v1/rating-reviews', ratingRouter(router));
  router.use('/api/v1/address', addressRouter(router));
  router.use('/api/v1/cart', cartRouter(router));
  router.use('/api/v1/promocode', promocodeRouter(router));
  router.use('/api/v1/orders', orderRouter(router));
  router.use('/api/v1/user', userRouter(router));
  router.use('/api/v1/package', packageRouter(router));
  router.use('/api/v1/ad', adRouter(router));
  router.use('/api/v1/signed-url', signedUrlRouter(router));
  router.use('/api/v1/banner', bannerRouter(router));
  router.use('/api/v1/deals-banner', dealsBannerRouter(router));
  router.use('/api/v1/sales-banner', salesBannerRouter(router));
  router.use('/api/v1/notification', notificationRouter(router));
  router.use('/api/v1/bank-account', bankAccountRouter(router));
  router.use('/api/v1/ticket', ticketRouter(router));
  router.use('/api/v1/wallet', walletRouter(router));
  router.use('/api/v1/promotion-wallet', promotionWalletRouter(router));
  router.use('/api/v1/news-letter', newsLetterRouter(router));

  /** */
  router.get('/', (req: Request, res: Response) => {
    res.send('This is the router home page');
  });

  app.use(router);
};

export default routes;
