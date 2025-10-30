import AsyncStorage from '@react-native-async-storage/async-storage';

const TOKEN_KEY = '@travifai_token';
const ROLE_KEY = '@travifai_role';
// const ROLE_FLAG = '@travifai_hasPickedRole';

export const saveRole = async (role: string) => {
  if (!role) return;
  await AsyncStorage.multiSet([
    ['@travifai_role', role],
    ['@travifai_hasPickedRole', 'true'],
  ]);
};

export const checkTokenExpiry = async (): Promise<boolean> => {
  const token = await AsyncStorage.getItem(TOKEN_KEY);
  const savedAt = await AsyncStorage.getItem('authTokenSavedAt');

  if (!token || !savedAt) return false;

  const savedDate = new Date(savedAt);
  const now = new Date();
  const diffInDays =
    (now.getTime() - savedDate.getTime()) / (1000 * 60 * 60 * 24);

  if (diffInDays >= 20) {
    await clearAuthData();
    await AsyncStorage.removeItem('authTokenSavedAt');
    return false;
  }

  return true;
};

export const getAuthData = async () => {
  const [[, token], [, role]] = await AsyncStorage.multiGet([
    '@travifai_token',
    '@travifai_role',
  ]);

  const resolvedRole = role || 'Hotelier';

  return {token, role: resolvedRole};
};

export const clearAuthData = async () => {
  await AsyncStorage.multiRemove([TOKEN_KEY, ROLE_KEY]);
};

export const devReset = async () => {
  await AsyncStorage.multiRemove([
    '@travifai_token',
    '@travifai_role',
    '@travifai_hasPickedRole',
  ]);
};
