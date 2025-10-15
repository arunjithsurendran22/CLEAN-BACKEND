export default class ApiResponse<T> {
    message?: string;
    status = true;
    statusCode = 200;
    data!: T;

    constructor(data: T, statusCode: number, message :string){
      this.data = data;
      this.message = message;
      this.statusCode = statusCode;
    }
  }