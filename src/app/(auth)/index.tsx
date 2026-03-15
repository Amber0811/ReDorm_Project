// src/app/(auth)/index.tsx
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// 1. Import your Supabase client (using the path we fixed earlier!)
import { supabase } from "../../lib/supabase/client";

// 2. Import your central theme
// Assuming you created theme.ts in src/constants/ as discussed
import { COLORS, FONTS, SPACING } from "../../constants/theme";

export default function LaunchPage() {
  const router = useRouter();
  const { referral } = useLocalSearchParams<{ referral?: string }>();

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const validateEmail = (emailText: string) => {
    if (emailText.length < 4 || !emailText.includes(".")) {
      Alert.alert(
        "Invalid Email",
        "Please enter a valid school email address.",
      );
      return false;
    }
    if (
      emailText.toLowerCase().includes("@gmail.com") ||
      emailText.toLowerCase().includes("@yahoo.com")
    ) {
      Alert.alert(
        "School Email Required",
        "Please use your official university email address.",
      );
      return false;
    }
    return true;
  };

  const handleGetStarted = async () => {
    if (!validateEmail(email)) return;

    setLoading(true);

    // Extract the domain (e.g., 'usc.edu' from 'tommy@usc.edu')
    const domain = email.split("@")[1].toLowerCase();

    try {
      // 3. THE MAGIC SUPABASE ARRAY CHECK
      // We query the 'institutions' table and look at the 'domains' column (which is a text[] array).
      // .contains() checks if the Postgres array contains the item(s) we pass in our Javascript array [domain]
      const { data: institutionData, error: institutionError } = await supabase
        .from("institutions")
        .select("name, mascot_name") // Grabbing mascot to pass to the verify page!
        .contains("domains", [domain])
        .maybeSingle(); // maybeSingle returns null instead of an error if it finds 0 rows

      if (institutionError) throw institutionError;

      // If no data came back, the domain isn't in any institution's approved list
      if (!institutionData) {
        Alert.alert(
          "Hang tight!",
          `It looks like ${domain} hasn't started on ReDorm yet. Check back soon!`,
        );
        setLoading(false);
        return;
      }

      // 4. If we made it here, the school is approved! Send the OTP.
      const { error: authError } = await supabase.auth.signInWithOtp({
        email: email,
      });

      if (authError) throw authError;

      // 5. Route to verify page, passing the email and the mascot we fetched!
      router.push({
        pathname: "/(auth)/verify",
        params: {
          email: email,
          mascot: institutionData.mascot_name || "there",
        },
      });
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {referral ? (
        <View style={styles.header}>
          <Text
            style={[
              styles.referralText,
              { color: COLORS.secondary, fontFamily: FONTS.serif },
            ]}
          >
            {referral}
          </Text>
          <Text style={styles.xText}>x</Text>

          {/* REPLACE with your actual local logo path */}
          <Image
            source={require("../../../assets/images/logo.png")} // Create this folder/file if you haven't!
            style={styles.logoImage}
            resizeMode="contain"
          />

          <Text style={styles.inviteText}>
            {referral} invited you to Campus Reps on ReDorm!
          </Text>
        </View>
      ) : (
        <View style={styles.header}>
          {/* REPLACE with your actual local logo path */}
          <Image
            source={require("../../../assets/images/logo.png")}
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>
      )}

      <Text style={styles.label}>Login to ReDorm student shop</Text>

      <TextInput
        style={styles.input}
        placeholder="School email"
        placeholderTextColor={COLORS.gray}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        editable={!loading}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleGetStarted}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Loading..." : "Get Started!"}
        </Text>
      </TouchableOpacity>

      {referral && (
        <TouchableOpacity style={styles.outlineButton}>
          <Text style={styles.outlineButtonText}>Learn More</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

// ------------------------------------------------------------------
// STYLES - Now powered by your single source of truth!
// ------------------------------------------------------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary, // Using theme!
    padding: SPACING.large, // Using theme!
    justifyContent: "center",
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
  },
  logoImage: {
    width: 200, // Adjust based on your actual logo proportions
    height: 80,
    marginBottom: SPACING.small,
  },
  referralText: {
    fontSize: 42,
    // fontFamily is applied inline above to show how to mix styles
  },
  xText: {
    color: COLORS.textLight,
    fontFamily: FONTS.regular,
    fontSize: 18,
    marginVertical: 10,
  },
  inviteText: {
    color: COLORS.textLight,
    fontFamily: FONTS.regular,
    marginTop: SPACING.large,
    textAlign: "center",
    fontSize: 16,
  },
  label: {
    color: COLORS.textLight,
    fontFamily: FONTS.bold,
    marginBottom: SPACING.small,
    fontSize: 16,
  },
  input: {
    backgroundColor: COLORS.background,
    fontFamily: FONTS.regular,
    padding: SPACING.medium,
    borderRadius: 5,
    marginBottom: SPACING.large,
    color: COLORS.textDark,
  },
  button: {
    backgroundColor: COLORS.secondary,
    padding: SPACING.medium,
    borderRadius: 5,
    alignItems: "center",
    marginBottom: SPACING.medium,
  },
  buttonText: {
    color: COLORS.primary,
    fontFamily: FONTS.bold,
    fontSize: 16,
  },
  outlineButton: {
    borderColor: COLORS.secondary,
    borderWidth: 1,
    padding: SPACING.medium,
    borderRadius: 5,
    alignItems: "center",
  },
  outlineButtonText: {
    color: COLORS.textLight,
    fontFamily: FONTS.bold,
  },
});
