/**
 * Get all available ads from repository
 * @param {any}notificationRepository 
 * @returns 
 */
const getAllNotifications = async (pageNumber: string, pageSize: string, userId: string, notificationRepository: any) => {
    return await notificationRepository.getNotifications(pageNumber, pageSize, userId);
}

export default getAllNotifications