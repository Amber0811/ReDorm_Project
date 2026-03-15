// src/app/_layout.tsx
import { useFonts } from "expo-font";
import { Stack, useRouter } from "expo-router";
import * as SplashScreen from "expo-splash-screen"; // Import the Splash Screen API
import { useEffect } from "react";

// Prevent the splash screen from disappearing before our fonts are ready
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const router = useRouter();

  // 1. Load the fonts from your assets folder
  // Note: Adjust the path if your fonts are not in root/assets/fonts/
  const [fontsLoaded, fontError] = useFonts({
    "Recoleta-Bold": require("../../assets/fonts/recoleta-bold.otf"),
    "SpaceGrotesk-Regular": require("../../assets/fonts/SpaceGrotesk-Regular.ttf"),
    "SpaceGrotesk-Bold": require("../../assets/fonts/SpaceGrotesk-Bold.ttf"), // Kept your exact spelling here!
  });

  // 2. Handle Splash Screen and Routing
  useEffect(() => {
    // If there's an issue loading the fonts, throw an error to catch it early
    if (fontError) throw fontError;

    // Only run the routing and hide the splash screen ONCE fonts are completely loaded
    if (fontsLoaded) {
      SplashScreen.hideAsync();

      // Your placeholder Auth logic
      let isAuth = false; // Placeholder: Replace with actual auth check logic

      if (isAuth) {
        router.replace("/(tabs)");
      } else {
        router.replace("/(auth)");
      }
    }
  }, [fontsLoaded, fontError]); // Re-run this effect when fonts finish loading

  // 3. Keep the screen blank (showing the native splash screen) until fonts are ready
  if (!fontsLoaded) {
    return null;
  }

  // 4. Render the actual app
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="(auth)" />
    </Stack>
  );
}
