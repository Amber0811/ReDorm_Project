import { Stack } from "expo-router";

export default function AuthLayout() {
    return (
        <Stack>
            <Stack.Screen
                name="index"
                options={{
                    headerShown: false, // Hide the header on the launch page
                }}
            />
            <Stack.Screen
                name="verify"
                options={{
                    title: "Verify Your Email",
                    headerBackTitle: "Back",
                }}
            />
        </Stack>
    );
}