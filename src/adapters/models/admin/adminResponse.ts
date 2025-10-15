export class AdminResponse {
    public _id!: string;
    public adminUserName!: string;
    public adminUserType!: string;
    public email!: string;
    public token!: string;


    fromJson(obj :any):AdminResponse{
        this._id = obj._id;
        this.adminUserName = obj.adminUserName;
        this.adminUserType = obj.adminUserType;
        this.email = obj.email;
        this.token = obj.token;


        return this
    }

    toJson(): Object {
        return {
            _id:  this._id,
            adminUserName: this.adminUserName,
            adminUserType: this.adminUserType,
            email: this.email,
            token: this.token
           
        }
    }
}