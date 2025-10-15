import { Router } from 'express';
import ticketController from '../../../../../adapters/controllers/ticket-controller';
import ticketRepositoryInit from '../../../../../application/repositories/ticket-repository-init';
import ticketRepositoryImpl from '../../../../../frameworks/database/mongodb/repositories/ticket-repository-impl';
import ticketCategoryRepositoryInit from '../../../../../application/repositories/ticket-category-repository-init';
import ticketCategoryRepositoryImpl from '../../../../../frameworks/database/mongodb/repositories/ticket-category-repository-impl';
import { verifyUser } from '../../../../../middlewares/auth/verify-user';
import { verifyAdminToken } from '../../../../../middlewares/auth/verify-admin-token';
import chatRepositoryInit from '../../../../../application/repositories/chat-repository-init';
import chatRepositoryImpl from '../../../../database/mongodb/repositories/chat-repository-impl';

const ticketRouter = (router: Router) => {
    const controller = ticketController(
        ticketRepositoryInit,
        ticketRepositoryImpl,
        ticketCategoryRepositoryInit,
        ticketCategoryRepositoryImpl,
        chatRepositoryInit,
        chatRepositoryImpl
    );

    // USERS
    router.route('/ticket-categories').get(verifyUser, controller.getTicketCategories);
    router.route('/create-ticket').post(verifyUser, controller.addTicket);
    router.route('/tickets').get(verifyUser, controller.getTickets);
    router.route('/ticket-details/:id').get(verifyUser, controller.getTicketDetails);
    router.route('/update-ticekt/:id').put(verifyUser, controller.updateTicket);
    router.route('/delete-ticket/:id').delete(verifyUser, controller.removeTicket);
    router.route('/close-ticekt/:id').put(verifyUser, controller.closeTicket);
    router.route('/save-chat').post(verifyUser, controller.createChatUser);
    router.route('/get-chat/:ticketId').get(verifyUser, controller.getChats);
    //ADMIN
    router.route('/get-tickets-admin').get(verifyAdminToken, controller.getTicketsAdmin);
    router.route('/ticket-details-admin/:id').get(verifyAdminToken, controller.getTicketDetailsAdmin);
    router.route('/save-chat-from-admin').post(verifyAdminToken, controller.createChat);
    router.route('/get-chat-from-admin/:ticketId').get(verifyAdminToken, controller.getChats);
    router.route('/close-ticekt-from-admin/:id').put(verifyAdminToken, controller.closeTicket);


    return router;
};

export default ticketRouter;
