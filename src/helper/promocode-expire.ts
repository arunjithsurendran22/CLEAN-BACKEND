import PROMOCODE from "../frameworks/database/mongodb/models/promocode/promocode";

const checkAndUpdatePromocodeStatus = async () => {
  const currentDate = new Date();

  // Find all promocodes where endDate has passed and documentStatus is still true
  const expiredPromocodes = await PROMOCODE.find({
    endDate: { $lt: currentDate },
    documentStatus: true,
  });

  for (const promocode of expiredPromocodes) {
    // Update the documentStatus to false
    promocode.documentStatus = false;
    await promocode.save();
  }

  console.log(`${expiredPromocodes.length} promocode(s) updated.`);
};

export default checkAndUpdatePromocodeStatus;
