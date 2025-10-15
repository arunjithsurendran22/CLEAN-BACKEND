export default class BankAccountEntity {
    _id: string | null;
    documentStatus: boolean;
    userId: string;
    bankName: string;
    branchName: string;
    accountHolder: string;
    bankIFSC: string;
    accountNumber: string;
    contactId: string | null;
    fundAccountId: string | null;
    primary: boolean;
    createdUser: string | null | null;
    createdAt: Date | null;
    updatedUser: string | null | null;
    updatedAt: Date | null;

    constructor(
        _id: string | null,
        documentStatus: boolean,
        userId: string,
        bankName: string,
        branchName: string,
        accountHolder: string,
        bankIFSC: string,
        accountNumber: string,
        contactId: string | null,
        fundAccountId: string | null,
        primary: boolean,
        createdUser: string | null | null,
        createdAt: Date | null,
        updatedUser: string | null | null,
        updatedAt: Date | null
    ) {
        this._id = _id;
        this.documentStatus = documentStatus;
        this.userId = userId;
        this.bankName = bankName;
        this.branchName = branchName;
        this.accountHolder = accountHolder;
        this.bankIFSC = bankIFSC;
        this.accountNumber = accountNumber;
        this.contactId = contactId;
        this.fundAccountId = fundAccountId;
        this.primary = primary;
        this.createdUser = createdUser;
        this.createdAt = createdAt;
        this.updatedUser = updatedUser;
        this.updatedAt = updatedAt;
    }
}
