import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  NavigationContainer,
  createNavigationContainerRef,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { Provider, useDispatch, useSelector } from "react-redux";

import { setUnauthorizedHandler } from "./services/api";
import HomeScreen from "./screens/HomeScreen";
import LoginScreen from "./screens/LoginScreen";
import ProjectDetailScreen from "./screens/ProjectDetailScreen";
import { logoutAction, restoreSession } from "./store/slices/authSlice";
import store from "./store/store";

const Stack = createNativeStackNavigator();
const navigationRef = createNavigationContainerRef();

const AppNavigator = () => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [bootstrapping, setBootstrapping] = useState(true);

  useEffect(() => {
    const bootstrap = async () => {
      const token = await AsyncStorage.getItem("token");
      dispatch(restoreSession(token));
      setBootstrapping(false);
    };

    bootstrap();
  }, [dispatch]);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      dispatch(logoutAction());
    });
  }, [dispatch]);

  if (bootstrapping) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f4f6f8",
        }}
      >
        <ActivityIndicator color="#2563eb" size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        initialRouteName={isAuthenticated ? "Home" : "Login"}
        screenOptions={{
          headerStyle: { backgroundColor: "#ffffff" },
          headerTintColor: "#111827",
          headerTitleStyle: { color: "#111827" },
          contentStyle: { backgroundColor: "#f4f6f8" },
        }}
      >
        {!isAuthenticated ? (
          <Stack.Screen
            component={LoginScreen}
            name="Login"
            options={{ headerShown: false }}
          />
        ) : (
          <>
            <Stack.Screen
              component={HomeScreen}
              name="Home"
              options={{ title: "Projects" }}
            />
            <Stack.Screen component={ProjectDetailScreen} name="ProjectDetail" />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const App = () => (
  <Provider store={store}>
    <AppNavigator />
  </Provider>
);

export default App;
