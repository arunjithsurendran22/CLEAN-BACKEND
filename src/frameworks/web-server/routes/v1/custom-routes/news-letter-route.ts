import { Router } from 'express';
import newsLetterController from '../../../../../adapters/controllers/news-letter-controller';
import newsLetterRepositoryInt from '../../../../../application/repositories/news-letter-repository-init';
import newsLetterRepositoryImpl from '../../../../../frameworks/database/mongodb/repositories/news-letter-repository-impl'

const newsLetterRouter = (router: Router) => {
  const controller = newsLetterController(newsLetterRepositoryInt, newsLetterRepositoryImpl);

  // USERS
  router.route('/subscribe').post(controller.createNewsLetter);

  return router;
};

export default newsLetterRouter;
