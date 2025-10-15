import NotificationEntity from "../../entities/notification-entity";

const notificationRepositoryInit: any = (repository: any): any => {

    const getNotifications = (pageNumber :string, pageSize :string, userId: string) => {
        return repository.findAllNotifications(pageNumber, pageSize, userId)
    }

    const addNotification = (notificationEntity: NotificationEntity): Promise<NotificationEntity> => {
        return repository.addNotification(notificationEntity);
    };

    return {
        getNotifications,
        addNotification
    }
}

export default notificationRepositoryInit;