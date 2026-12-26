export const notificationService = {
  success(message) {
    console.log(`[OK] ${message}`);
  },
  error(message) {
    console.error(`[ERROR] ${message}`);
  },
};
