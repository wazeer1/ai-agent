import { useSelector, useDispatch } from "react-redux";
import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { RootState, AppDispatch } from "@/app/store";
import {
  loginStart,
  loginSuccess,
  loginFailure,
  logout as logoutAction,
  setUser,
  clearError,
} from "@/features/auth/store/authSlice";

import type { LoginCredentials, SignupData, User } from "@/types/auth.types";
import { useNotifications } from "@/stores/uiStore";
import {
  useLoginMutation,
  useLogoutMutation,
  useSignupMutation,
  useGetCurrentUserQuery,
  useUpdateProfileMutation,
} from "../services/authApi";

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { success, error } = useNotifications();

  const {
    user,
    isAuthenticated,
    loading,
    error: authError,
    token,
  } = useSelector((state: RootState) => state.auth);

  // RTK Query mutations
  const [loginMutation] = useLoginMutation();
  const [logoutMutation] = useLogoutMutation();
  const [signupMutation] = useSignupMutation();
  const [updateProfileMutation] = useUpdateProfileMutation();

  // Auto-fetch user data when authenticated
  const {
    data: currentUser,
    isLoading: isUserLoading,
    refetch: refetchUser,
  } = useGetCurrentUserQuery(undefined, {
    skip: !isAuthenticated || !token,
  });

  // Login function
  const login = useCallback(
    async (credentials: LoginCredentials) => {
      try {
        dispatch(loginStart());
        const result = await loginMutation(credentials).unwrap();
        dispatch(
          loginSuccess({
            user: result.user,
            token: result.token,
          })
        );
        success("Welcome back!", `Hello ${result.user.name}`);
        const redirectTo =
          result.user.role === "admin" ? "/dashboard/admin" : "/dashboard";
        navigate(redirectTo, { replace: true });
        return { success: true, user: result.user };
      } catch (err: any) {
        const errorMessage =
          err?.data?.message || "Login failed. Please try again.";
        dispatch(loginFailure(errorMessage));
        error("Login Failed", errorMessage);
        return { success: false, error: errorMessage };
      }
    },
    [dispatch, error, loginMutation, navigate, success]
  );

  // Signup function
  const signup = useCallback(
    async (userData: SignupData) => {
      try {
        dispatch(loginStart());
        const result = await signupMutation(userData).unwrap();
        dispatch(
          loginSuccess({
            user: result.user,
            token: result.token,
          })
        );
        success(
          "Account Created!",
          `Welcome ${result.user.name}! Your account has been created successfully.`
        );
        navigate("/onboarding", { replace: true });
        return { success: true, user: result.user };
      } catch (err: any) {
        const errorMessage =
          err?.data?.message || "Signup failed. Please try again.";
        dispatch(loginFailure(errorMessage));
        error("Signup Failed", errorMessage);
        return { success: false, error: errorMessage };
      }
    },
    [dispatch, error, navigate, signupMutation, success]
  );

  // Logout function
  const logout = useCallback(async () => {
    try {
      await logoutMutation().unwrap();
    } catch (err) {
      console.warn("Logout API failed, continuing logout locally");
    } finally {
      dispatch(logoutAction());
      success("Signed Out", "You have been successfully signed out.");
      navigate("/auth/login", { replace: true });
    }
  }, [dispatch, logoutMutation, navigate, success]);

  // Update Profile function
  const updateProfile = useCallback(
    async (updates: Partial<User>) => {
      try {
        const result = await updateProfileMutation(updates).unwrap();
        dispatch(setUser(result));
        success("Profile Updated", "Your profile has been updated successfully.");
        return { success: true, user: result };
      } catch (err: any) {
        const errorMessage = err?.data?.message || "Failed to update profile.";
        error("Update Failed", errorMessage);
        return { success: false, error: errorMessage };
      }
    },
    [dispatch, error, success, updateProfileMutation]
  );

  // Clear auth error
  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  // Check for role
  const hasRole = useCallback(
    (role: string) => user?.role === role,
    [user]
  );

  // Check for permission
  const hasPermission = useCallback(
    (permission: string) => !!user?.permissions?.includes(permission),
    [user]
  );

  // Refresh user data
  const refreshUser = useCallback(async () => {
    if (isAuthenticated && token) {
      try {
        await refetchUser();
      } catch {
        console.warn("Failed to refresh user data");
      }
    }
  }, [isAuthenticated, refetchUser, token]);

  return {
    user: currentUser || user,
    isAuthenticated,
    loading: loading || isUserLoading,
    error: authError,
    token,

    login,
    signup,
    logout,
    updateProfile,
    clearAuthError,
    refreshUser,

    isLoginLoading: false, // could map mutation loading states if needed
    isSignupLoading: false,
    isLogoutLoading: false,
    isUpdateProfileLoading: false,

    hasRole,
    hasPermission,
  };
};
