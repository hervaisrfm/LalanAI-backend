export const jwtConstants = {
  secret: process.env.JWT_SECRET || 'SUPER_SECRET_KEY_CHANGE_ME_123456',
  expiresIn: '24h',
};
