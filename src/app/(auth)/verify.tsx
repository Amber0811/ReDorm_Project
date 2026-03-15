// src/app/(auth)/verify.tsx
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { supabase } from "../../lib/supabase/client";

export default function VerifyPage() {
  const router = useRouter();
  // Retrieve the email and mascot passed from the index page
  const { email, mascot } = useLocalSearchParams<{
    email: string;
    mascot?: string;
  }>();

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!code) {
      Alert.alert("Code missing", "Please enter the code sent to your email.");
      return;
    }

    setLoading(true);

    try {
      // 1. Verify the OTP with Supabase
      const { data: authData, error: verifyError } =
        await supabase.auth.verifyOtp({
          email: email as string,
          token: code,
          type: "email",
        });

      if (verifyError) throw verifyError;

      // 2. If successful, check their profile to see if they have a first name
      if (authData.user) {
        const { data: profileData, error: profileError } = await supabase
          .from("profiles") // Assuming your table is named 'profiles'
          .select("first_name")
          .eq("id", authData.user.id)
          .single();

        if (profileError && profileError.code !== "PGRST116") {
          // PGRST116 means no rows returned, which is fine for a brand new user
          console.error("Profile fetch error:", profileError);
        }

        // 3. Route based on profile completion
        if (profileData && profileData.first_name) {
          // User exists and has a name, send to the main app!
          router.replace("/(tabs)");
        } else {
          // New user (or incomplete profile), send to the onboarding page
          router.replace("/(auth)/onboarding");
        }
      }
    } catch (error: any) {
      Alert.alert("Verification Failed", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Whats the code,{"\n"}
        {mascot || "there"}?
      </Text>

      <Text style={styles.instructions}>
        We just emailed a one-time code to{" "}
        <Text style={{ fontWeight: "bold" }}>{email}</Text> to confirm it's
        really you. This is how you'll always sign in, so don't worry about
        remembering another password :)
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Code"
        value={code}
        onChangeText={setCode}
        keyboardType="number-pad"
        autoCapitalize="none"
        editable={!loading}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleVerify}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Verifying..." : "Continue"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.reenterText}>
          Was there a typo in the email you entered?{" "}
          <Text style={{ textDecorationLine: "underline" }}>
            Reenter it here
          </Text>
          .
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F0",
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  instructions: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 30,
    color: "#555",
    lineHeight: 20,
  },
  input: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 5,
    marginBottom: 20,
    borderColor: "#ccc",
    borderWidth: 1,
  },
  button: {
    backgroundColor: "#334E3E",
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: { color: "white", fontWeight: "bold", fontSize: 16 },
  reenterText: { textAlign: "center", color: "#555" },
});
