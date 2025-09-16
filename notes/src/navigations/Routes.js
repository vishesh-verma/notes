import {
  createStaticNavigation,
  NavigationContainer,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import NotesList from '../screens/NotesList';
import Notification from '../screens/Notification';
import WeatherBoard from '../screens/WeatherBoard';
import EditNotes from '../screens/EditNotes';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const NotesStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="NotesList"
      component={NotesList}
      options={{ headerShown: false }}
    />
    <Stack.Screen
      name="EditNotes"
      component={EditNotes}
      options={{ headerShown: false }}
    />

    {/* Add more screens for Notes flow here */}
  </Stack.Navigator>
);

const NotificationStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="Notification"
      component={Notification}
      options={{ headerShown: false }}
    />
    {/* Add more Notification-related screens here */}
  </Stack.Navigator>
);

const WeatherStack = () => (
  <Stack.Navigator>
    <Stack.Screen
      name="WeatherBoard"
      component={WeatherBoard}
      options={{ headerShown: false }}
    />
    {/* Add more Weather-related screens here */}
  </Stack.Navigator>
);

const Routes = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        // initialRouteName="NotesList"
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName = '';

            if (route.name === 'Notes') {
              iconName = 'aim';
            } else if (route.name === 'Notifications') {
              iconName = 'circle-notifications';
            } else if (route.name === 'Weather') {
              iconName = 'aim';
            }

            return <Icon name={iconName} size={30} color={color} />;
          },
          tabBarActiveTintColor: 'black', // one place for active color
          tabBarInactiveTintColor: 'gray', // one place for inactive color
        })}
      >
        <Tab.Screen
          name="Notes"
          component={NotesStack}
          options={{ headerShown: false }}
        />
        <Tab.Screen
          name="Notifications"
          component={NotificationStack}
          options={{ headerShown: false }}
        />
        <Tab.Screen
          name="Weather"
          component={WeatherStack}
          options={{ headerShown: false }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default Routes;
