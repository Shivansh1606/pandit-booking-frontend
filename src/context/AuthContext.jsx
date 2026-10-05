//frontend/src/context/AuthContext.jsx
/* eslint-disable react/prop-types */
import { useEffect, useMemo, useState } from "react";
import {
  getCurrentUser,
  login as loginRequest,
  logout as logoutRequest,
  signUp as signUpRequest,
  updateCurrentUser,
  changePassword as changePasswordRequest,
  resetPassword as resetPasswordRequest,
} from "@/services/authService";
import { AuthContext } from "@/context/authStore";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    getCurrentUser()
      .then((currentUser) => {
        if (isMounted) setUser(currentUser);
      })
      .catch(() => {
        if (isMounted) setUser(null);
      })
      .finally(() => {
        if (isMounted) setIsAuthLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const login = async (credentials) => {
    const loggedInUser = await loginRequest(credentials);
    setUser(loggedInUser);
    return loggedInUser;
  };

  const signUp = async (account) => {
    const createdUser = await signUpRequest(account);
    setUser(createdUser);
    return createdUser;
  };

  const logout = async () => {
    await logoutRequest();
    setUser(null);
  };

  const refreshUser = async () => {
    const currentUser = await getCurrentUser();
    setUser(currentUser);
    return currentUser;
  };

  const updateProfile = async (profile) => {
    const response = await updateCurrentUser(profile);
    setUser(response.user);
    return response;
  };

  const changePassword = async (passwords) => {
    const response = await changePasswordRequest(passwords);
    setUser(null);
    return response;
  };

  const resetPassword = async (payload) => {
    const response = await resetPasswordRequest(payload);
    setUser(null);
    return response;
  };

  const value = useMemo(
    () => ({ user, isAuthLoading, login, signUp, logout, refreshUser, updateProfile, changePassword, resetPassword }),
    [isAuthLoading, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
