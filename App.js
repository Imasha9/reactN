import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Onboarding1 from './screens/Onboarding1';
import Onboarding2 from './screens/Onboarding2';
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/Dashboard';
import ProfileScreen from './screens/Profile';
import EditProfileScreen from './screens/EditProfile';
import AttendanceScreen from './screens/AttendanceScreen';
import AttendanceHistoryScreen from './screens/AttendanceHistoryScreen';
import LeaveScreen from './screens/LeaveScreen';
import ApplyLeaveScreen from './screens/ApplyLeaveScreen';
import PayrollScreen from './screens/PayrollScreen';
import MyAssetsScreen from './screens/MyAssetsScreen';
import ReportIssueScreen from './screens/ReportIssueScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import TransferWorkflowScreen from './screens/TransferWorkflowScreen';
import ResignationScreen from './screens/ResignationScreen';
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Onboarding1" component={Onboarding1} />
        <Stack.Screen name="Onboarding2" component={Onboarding2} />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="EditProfile" component={EditProfileScreen} />
        <Stack.Screen name="AttendanceScreen" component={AttendanceScreen} />
        <Stack.Screen name="AttendanceHistoryScreen" component={AttendanceHistoryScreen} />
        <Stack.Screen name="LeaveScreen" component={LeaveScreen} />
        <Stack.Screen name="ApplyLeaveScreen" component={ApplyLeaveScreen} />
        <Stack.Screen name="PayrollScreen" component={PayrollScreen} />
        <Stack.Screen name="MyAssetsScreen" component={MyAssetsScreen} />
        <Stack.Screen name="ReportIssueScreen" component={ReportIssueScreen} />
        <Stack.Screen name="NotificationsScreen" component={NotificationsScreen} />
        <Stack.Screen name="TransferWorkFlowScreen" component={TransferWorkflowScreen} /> 
        <Stack.Screen name="ResignationScreen" component={ResignationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
