export class GData<T> {
    message?: string;
    operation = true;
    data!: T;
    count!:number;
}