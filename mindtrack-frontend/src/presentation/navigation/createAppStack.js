// Stack de navegação: JS stack na web, native stack no mobile.

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createStackNavigator } from '@react-navigation/stack';
import { Platform } from 'react-native';

export const createAppStack =
  Platform.OS === 'web' ? createStackNavigator : createNativeStackNavigator;
