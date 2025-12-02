import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import FeedPage from "./screens/FeedPage";
import { NavigationContainer } from "@react-navigation/native";
import { Provider } from "react-redux";
import { store } from "context/redux/store";

type RootPageParamList = {
  Feed: undefined;
};

const BottomTabs = createBottomTabNavigator<RootPageParamList>();

function Pages() {
  return (
    <BottomTabs.Navigator>
      <BottomTabs.Screen
        options={{
          headerShown: false,
        }}
        name="Feed"
        component={FeedPage}
      />
    </BottomTabs.Navigator>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <Pages />
      </NavigationContainer>
    </Provider>
  );
}
