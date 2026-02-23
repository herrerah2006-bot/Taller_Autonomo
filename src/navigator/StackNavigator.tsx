import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { AplicacionM } from '../screens/AplicacionM';
import { Formulario } from '../screens/Formulario'; 

export type RootStackParamList = {
  Bienvenida: undefined;
  Formulario: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export const StackNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Bienvenida" component={AplicacionM} />
      <Stack.Screen name="Formulario" component={Formulario} />
    </Stack.Navigator>
  );
};