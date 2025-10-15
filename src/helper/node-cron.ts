import cron from 'node-cron';
import checkAndUpdatePromocodeStatus from './promocode-expire';

// Schedule the job to run at midnight every day
cron.schedule('0 0 * * *', () => {
  checkAndUpdatePromocodeStatus();
});
