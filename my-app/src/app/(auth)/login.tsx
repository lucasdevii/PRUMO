
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import LoginForm from "@/components/auth/LoginForm";
import { theme } from "@/constants/theme";

export default function LoginScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            <View style={styles.logoContainer}>
              <View style={styles.logo}>
                <Ionicons name="fitness" size={30} color="#FFFFFF" />
              </View>

              <Text style={styles.logoText}>PRUMO</Text>
            </View>

            <View style={styles.heading}>
              <Text style={styles.title}>
                Bem-vindo{"\n"}de volta.
              </Text>

              <Text style={styles.subtitle}>
                Entre na sua conta e continue acompanhando sua evolução.
              </Text>
            </View>

            <LoginForm />

            <View style={styles.footer}>
              <Text style={styles.footerText}>
                SUA EVOLUÇÃO, NO SEU RITMO.
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  keyboard: {
    flex: 1,
  },

  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 28,
    paddingVertical: 36,
  },

  container: {
    width: "100%",
    maxWidth: 440,
    alignSelf: "center",
  },

  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 64,
  },

  logo: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  logoText: {
    color: theme.colors.text,
    fontSize: 23,
    fontWeight: "900",
    letterSpacing: 2,
  },

  heading: {
    gap: 14,
    marginBottom: 36,
  },

  title: {
    color: theme.colors.text,
    fontSize: 38,
    fontWeight: "800",
    lineHeight: 46,
    letterSpacing: -1,
  },

  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: 15,
    lineHeight: 23,
    maxWidth: 320,
  },

  footer: {
    marginTop: 64,
    alignItems: "center",
  },

  footerText: {
    color: theme.colors.placeholder,
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2,
  },
});
