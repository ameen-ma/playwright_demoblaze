export const generateRandomUsername = (prefix: string = 'testuser') => {
  return `${prefix}_${Date.now()}`;
};
