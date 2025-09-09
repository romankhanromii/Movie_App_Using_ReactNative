import { Stack } from "expo-router";
import "./globals.css"; // Import global styles
import { StatusBar } from "react-native";

export default function RootLayout() {
  return (
    <>
      <StatusBar hidden={true} />
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false, // Hide the header for the main screen
          }}
        />
        <Stack.Screen
          name="movie/[id]"
          options={{
            headerShown: false, // Hide the header for the main screen
          }}
        />
      </Stack>
    </>
  );
}
