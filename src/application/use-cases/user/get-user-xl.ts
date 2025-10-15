// import * as ExcelJS from "exceljs";
// import * as fs from "fs";
// import ERROR from "../../../frameworks/web-server/http-error";

// const findAllXl = async ( pageNumber: string, 
//     pageSize: string, 
//     searchTag: string, 
//     packageId :string, 
//     getAll: string, 
//     fromDate: string, 
//     toDate: string, 
//     parentId: string,
//     userRepository: any, 
//     upload: any): Promise<any> => {

//     //const userData = await userRepositoryInit.viewAllUsers(userId, skip, limit, phoneNumber, userType, fromDate, toDate);
//     const userData = await userRepository.getUsersXl(pageNumber, pageSize, searchTag, packageId, getAll, fromDate, toDate, parentId);

//     if (userData && userData.users && userData.users.length) {

//         const dirnamedownload: string = "download";
//         const folderNameUserXl: string = "userXl";
//         const fileNameUser: string = (fromDate && toDate) ? `user_list_from_${fromDate}_to_${toDate}_${Date.now()}.xlsx` 
//         :( fromDate ? `user_list_from_${fromDate}_${Date.now()}.xlsx` 
//         : ( toDate ? `user_list_to_${toDate}_${Date.now()}.xlsx` : `user_list_${Date.now()}.xlsx`))

//         const workbook = new ExcelJS.Workbook();
//         const sheet = workbook.addWorksheet("User_List_And_Wallet_balance");
//         const filePath = `${dirnamedownload}/${folderNameUserXl}/${fileNameUser}`;

//         let stream = fs.createWriteStream(filePath);

//         sheet.columns = [
//             { header: "Sl. No", key: "slno", width: 20 },
//             { header: "Name", key: "name", width: 20 },
//             { header: "Phone", key: "phone", width: 20 },
//             { header: "Email", key: "email", width: 20 },
//             { header: "Aadhaar", key: "aadhaar", width: 20 },
//             { header: "PAN", key: "PAN", width: 20 },
//             { header: "OrgId", key: "orgId", width: 20 },
//             { header: "ParentId", key: "parentId", width: 20 },
//             { header: "Package Name", key: "packageName", width: 20 },
//             { header: "PV", key: "PV", width: 20 },
//             { header: "Wallet Balance", key: "walletBalance", width: 20 },
//             { header: "Promotion Wallet Balance", key: "promotionWalletBalance", width: 20 },
//             { header: "Bank Name", key: "bankName", width: 20 },
//             { header: "Branch Name", key: "branchName", width: 20 },
//             { header: "Account Holder Name", key: "accountHolder", width: 20 },
//             { header: "IFSC", key: "bankIFSC", width: 20 },
//             { header: "Account Number", key: "accountNumber", width: 20 },

//         ];
//         sheet.getRow(1).font = { bold: true };

//         await userData.users.map((list: any, index: any) => {
//             sheet.addRow({
//                 slno: index + 1,
//                 name: list.name,
//                 phone: `+${list.countryCode} ${list.mobileNumber}`,
//                 email: list.email,
//                 aadhaar: list.aadhaar,
//                 PAN: list.PAN,
//                 orgId: list.orgId,
//                 parentId: list.parentId,
//                 packageName: list.packageName,
//                 PV: list.PV,
//                 walletBalance: list.walletBalance,
//                 promotionWalletBalance: list.promotionWalletBalance,
//                 bankName: (list.bankAccountDetails && list.bankAccountDetails.length) ? list.bankAccountDetails[0].bankName : '',
//                 branchName: (list.bankAccountDetails && list.bankAccountDetails.length) ? list.bankAccountDetails[0].branchName : '',
//                 accountHolder: (list.bankAccountDetails && list.bankAccountDetails.length) ? list.bankAccountDetails[0].accountHolder : '',
//                 bankIFSC: (list.bankAccountDetails && list.bankAccountDetails.length) ? list.bankAccountDetails[0].bankIFSC : '',
//                 accountNumber: (list.bankAccountDetails && list.bankAccountDetails.length) ? list.bankAccountDetails[0].accountNumber : ''
//             });
//         });

//         //await workbook.xlsx.write(stream);
//         await new Promise<void>((resolve, reject) => {
//             stream.on('finish', resolve);
//             stream.on('error', reject);
    
//             workbook.xlsx.write(stream).catch(reject);
//         });

//         const cloudFilePath = await upload(filePath, folderNameUserXl, fileNameUser);

//         fs.unlink(filePath, (error)=>{
//             console.log(error)
//         })

//         return cloudFilePath;

//     } else {
//         throw new ERROR.NotFoundError('No data found!');
//     }

// };

// export default findAllXl; 
