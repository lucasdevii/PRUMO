import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";
import type { AuthResponse } from "@/types/user/authTypes";

const SESSION_KEY = "authSession";

export async function saveAuthSession(session: Pick<AuthResponse, "token" | "user">): Promise<void> {
  const serializedSession = JSON.stringify(session);

  if (Platform.OS === "web") {
    if (typeof localStorage === "undefined") {
      throw new Error("O armazenamento da sessão não está disponível.");
    }

    localStorage.setItem(SESSION_KEY, serializedSession);
    return;
  }

  await SecureStore.setItemAsync(SESSION_KEY, serializedSession);
}