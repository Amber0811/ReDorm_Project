import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Account() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [newEmail, setNewEmail] = useState("");

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Account Information</Text>

        <Text style={styles.label}>First Name</Text>
        <TextInput
          placeholder="First name"
          placeholderTextColor="#8a8a8a"
          style={styles.input}
          value={firstName}
          onChangeText={setFirstName}
        />

        <Text style={styles.label}>Last Name</Text>
        <TextInput
          placeholder="Last name"
          placeholderTextColor="#8a8a8a"
          style={styles.input}
          value={lastName}
          onChangeText={setLastName}
        />

        <Text style={styles.label}>Job Title</Text>
        <TextInput
          placeholder="Job title"
          placeholderTextColor="#8a8a8a"
          style={styles.input}
          value={jobTitle}
          onChangeText={setJobTitle}
        />

        <Text style={styles.label}>Department</Text>
        <TextInput
          placeholder="Department"
          placeholderTextColor="#8a8a8a"
          style={styles.input}
          value={department}
          onChangeText={setDepartment}
        />

        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Save Changes</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Change Email</Text>

        <Text style={styles.label}>Current Email</Text>
        <TextInput
          placeholder="Current Email"
          placeholderTextColor="#8a8a8a"
          style={[styles.input, styles.disabledInput]}
          editable={false}
          value="success@redorm.co"
        />

        <Text style={styles.label}>New Email</Text>
        <TextInput
          placeholder="New Email"
          placeholderTextColor="#8a8a8a"
          style={styles.input}
          value={newEmail}
          onChangeText={setNewEmail}
        />

        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Send Verification Link</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Support</Text>

        <View style={styles.supportItem}>
          <View style={styles.iconCircle}>
            <Ionicons name="call-outline" size={20} color="#1f4d3a" />
          </View>
          <View style={styles.supportContent}>
            <Text style={styles.supportHeading}>Call us</Text>
            <Text style={styles.supportText}>
              Monday–Friday, 9am - 6pm Pacific. Estimated wait time: less than 5 minutes.
            </Text>
            <TouchableOpacity style={styles.supportButton}>
              <Text style={styles.supportButtonText}>(323) 813-7084</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.supportDivider} />

        <View style={styles.supportItem}>
          <View style={styles.iconCircle}>
            <Ionicons name="mail-outline" size={20} color="#1f4d3a" />
          </View>
          <View style={styles.supportContent}>
            <Text style={styles.supportHeading}>Email us</Text>
            <Text style={styles.supportText}>
              Please allow 1 business day for a response.
            </Text>
            <TouchableOpacity style={styles.supportButton}>
              <Text style={styles.supportButtonText}>success@redorm.co</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.supportDivider} />

        <View style={styles.supportItem}>
          <View style={styles.iconCircle}>
            <Ionicons name="calendar-outline" size={20} color="#1f4d3a" />
          </View>
          <View style={styles.supportContent}>
            <Text style={styles.supportHeading}>Schedule a virtual meeting</Text>
            <Text style={styles.supportText}>
              Book time with the ReDorm team for help, feedback, or onboarding support.
            </Text>
            <TouchableOpacity style={styles.supportButton}>
              <Text style={styles.supportButtonText}>Calendly Scheduler</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.dangerCard}>
        <Text style={styles.cardTitle}>Delete Account and Data</Text>
        <Text style={styles.dangerText}>
          If you would like your account or data removed, please email
          {" "}success@redorm.co{" "}
          with details about what you want deleted. We handle all requests carefully
          and responsibly.
        </Text>

        <TouchableOpacity style={styles.deleteButton}>
          <Text style={styles.deleteButtonText}>Request Account Deletion</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },
  content: {
    padding: 16,
    paddingBottom: 40,
  },
  headerCard: {
    backgroundColor: "#1f4d3a",
    borderRadius: 22,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  brand: {
    fontSize: 30,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 8,
  },
  headerSubtext: {
    fontSize: 15,
    color: "#f2e0b6",
    marginBottom: 3,
  },
  headerEmail: {
    fontSize: 14,
    color: "#ffffff",
    opacity: 0.9,
    marginTop: 10,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  dangerCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#f0d0d0",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111111",
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#555555",
    marginBottom: 8,
    marginTop: 2,
  },
  input: {
    backgroundColor: "#fafafa",
    padding: 15,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#dddddd",
    fontSize: 16,
  },
  disabledInput: {
    color: "#888888",
    backgroundColor: "#f2f2f2",
  },
  primaryButton: {
    backgroundColor: "#1f4d3a",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 8,
  },
  primaryButtonText: {
    color: "#f2d08b",
    fontWeight: "700",
    fontSize: 16,
  },
  supportItem: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#edf5f1",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    marginTop: 2,
  },
  supportContent: {
    flex: 1,
  },
  supportHeading: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111111",
    marginBottom: 6,
  },
  supportText: {
    fontSize: 15,
    color: "#666666",
    lineHeight: 22,
    marginBottom: 12,
  },
  supportButton: {
    backgroundColor: "#1f4d3a",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignSelf: "flex-start",
  },
  supportButtonText: {
    color: "#d4b06a",
    fontSize: 16,
    fontWeight: "700",
  },
  supportDivider: {
    height: 1,
    backgroundColor: "#ececec",
    marginVertical: 18,
  },
  dangerText: {
    fontSize: 15,
    color: "#666666",
    lineHeight: 23,
    marginBottom: 16,
  },
  deleteButton: {
    borderWidth: 1.5,
    borderColor: "#b84040",
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: "center",
  },
  deleteButtonText: {
    color: "#b84040",
    fontWeight: "700",
    fontSize: 16,
  },
});