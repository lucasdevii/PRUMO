import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import { theme } from "@/constants/theme";
import { emailValidator, getAuthErrorMessage } from "@/utils/authFunctions";
import { createUser } from "@/services/user/auth/authService";
import type { UserAuthData } from "@/types/user/authTypes";
import { saveAuthSession } from "@/utils/authStorage";

export default function RegisterForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  async function handleRegister() {
    const userData : UserAuthData = {
      email,
      password
    }

    setError("");

    if (!userData.email.trim() || !userData.password) {
      setError("Preencha todos os campos.");
      return;
    }

    if(!emailValidator(userData.email)) {
      setError("Email inválido.");

      return;
    } 

    setLoading(true);

    try {
      const response = await createUser(userData);
      console.log(response.token);
      
      await saveAuthSession(response);

      router.replace("/dashboard");

    } catch (requestError) {
      setError(getAuthErrorMessage(requestError));

    } finally {
      setLoading(false);

    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.field}>
        <Text style={styles.label}>E-mail</Text>

        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={20} color={theme.colors.placeholder} />

          <TextInput
            style={styles.input}
            placeholder="seu@email.com"
            placeholderTextColor={theme.colors.placeholder}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={setEmail}
          />
        </View>
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Senha</Text>

        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={20} color={theme.colors.placeholder} />

          <TextInput
            style={styles.input}
            placeholder="Digite sua senha"
            placeholderTextColor={theme.colors.placeholder}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
            value={password}
            onChangeText={setPassword}
            onSubmitEditing={handleRegister}
          />

          <Pressable onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-off-outline" : "eye-outline"}
              size={20}
              color={theme.colors.placeholder}
            />
          </Pressable>
        </View>
      </View>

      <Pressable style={styles.forgotPassword}>
        <Text style={styles.forgotText}>Esqueceu sua senha?</Text>
      </Pressable>

      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : null}

      <Pressable
        style={styles.button}
        onPress={handleRegister}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <>
            <Text style={styles.buttonText}>Criar minha conta</Text>
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          </>
        )}
      </Pressable>

      <View style={styles.registerContainer}>
        <Text style={styles.registerText}>Já possui uma conta?</Text>

        <Link href="/login" style={styles.registerLink}>
          Entrar
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 22,
  },

  field: {
    gap: 10,
  },

  label: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: "600",
  },

  inputContainer: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
  },

  input: {
    flex: 1,
    color: theme.colors.text,
    fontSize: 15,
  },

  forgotPassword: {
    alignSelf: "flex-end",
    marginTop: -10,
  },

  forgotText: {
    color: theme.colors.primary,
    fontSize: 13,
    fontWeight: "600",
  },

  error: {
    color: theme.colors.error,
    fontSize: 13,
  },

  button: {
    height: 56,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginTop: 4,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: 5,
    marginTop: 8,
  },

  registerText: {
    color: theme.colors.textSecondary,
    fontSize: 13,
  },

  registerLink: {
    color: theme.colors.primary,
    fontSize: 13,
    fontWeight: "700",
  },
});
