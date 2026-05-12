import { createContext, PropsWithChildren, useContext, useMemo, useState } from "react";
import { SessionUser, UserRole } from "../types";

interface AuthContextValue {
  sessionUser: SessionUser;
  isAdmin: boolean;
  setRole: (role: UserRole) => void;
  setName: (name: string) => void;
}

const defaultUsers: Record<UserRole, string> = {
  citizen: "Common Citizen",
  president: "Panchayath President",
  "vice-president": "Vice-President",
  security: "Security Officer",
  member: "Panchayath Member",
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [sessionUser, setSessionUser] = useState<SessionUser>({
    name: defaultUsers.citizen,
    role: "citizen",
  });

  const value = useMemo<AuthContextValue>(
    () => ({
      sessionUser,
      isAdmin: sessionUser.role !== "citizen",
      setRole: (role) =>
        setSessionUser((current) => ({
          name: current.name === defaultUsers[current.role] ? defaultUsers[role] : current.name,
          role,
        })),
      setName: (name) =>
        setSessionUser((current) => ({
          ...current,
          name,
        })),
    }),
    [sessionUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
