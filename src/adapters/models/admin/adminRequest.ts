export interface IAdminRequest {
    documentStatus: string,
    adminUserName: string,
    adminUserType: string,
    email: string,
    password: string,
    createdAt: Date,
    createdUser: string
    updatedUser: string
    updatedAt: Date,
    userNameOrEmail: string
}