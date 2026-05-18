export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: "user" | "admin" | "moderator";
  permissions?: string[];
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
  profile?: UserProfile;
  preferences?: UserPreferences;
  subscription?: UserSubscription;
}

export interface UserProfile {
  firstName?: string;
  lastName?: string;
  bio?: string;
  location?: string;
  website?: string;
  company?: string;
  phone?: string;
  timezone?: string;
  language?: string;
  notifications?: NotificationSettings;
}

export interface UserPreferences {
  theme: "light" | "dark" | "system";
  language: string;
  timezone: string;
  emailNotifications: boolean;
  pushNotifications: boolean;
  marketingEmails: boolean;
  twoFactorEnabled: boolean;
  profileVisibility: "public" | "private" | "friends";
}

export interface NotificationSettings {
  email: {
    marketing: boolean;
    security: boolean;
    product: boolean;
    digest: boolean;
  };
  push: {
    mentions: boolean;
    messages: boolean;
    updates: boolean;
  };
  sms: {
    security: boolean;
    alerts: boolean;
  };
}

export interface UserSubscription {
  plan: "free" | "pro" | "enterprise";
  status: "active" | "inactive" | "canceled" | "past_due";
  currentPeriodEnd?: string;
  cancelAtPeriodEnd?: boolean;
  trialEnd?: string;
}

// Authentication Request/Response Types
export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface SignupData {
  email: string;
  password: string;
  name: string;
  firstName?: string;
  lastName?: string;
  acceptTerms: boolean;
  marketingOptIn?: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
  refreshToken?: string;
  expiresAt: string;
}

export interface ResetPasswordRequest {
  email: string;
}

export interface ResetPasswordData {
  token: string;
  password: string;
  confirmPassword: string;
}

export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface UpdateProfileData {
  name?: string;
  firstName?: string;
  lastName?: string;
  bio?: string;
  location?: string;
  website?: string;
  company?: string;
  phone?: string;
  avatar?: File | string;
}

export interface VerifyEmailRequest {
  token: string;
}

export interface ResendVerificationRequest {
  email: string;
}

// Two-Factor Authentication
export interface TwoFactorSetup {
  secret: string;
  qrCode: string;
  backupCodes: string[];
}

export interface TwoFactorVerification {
  code: string;
}

export interface TwoFactorBackupCode {
  code: string;
  used: boolean;
}

// OAuth Types
export interface OAuthProvider {
  name: string;
  id: "google" | "github" | "facebook" | "twitter" | "apple";
  enabled: boolean;
  clientId?: string;
}

export interface OAuthCallback {
  provider: string;
  code: string;
  state?: string;
}

// Session Types
export interface Session {
  id: string;
  userId: string;
  device: string;
  browser: string;
  ip: string;
  location?: string;
  current: boolean;
  createdAt: string;
  lastActivity: string;
}

// API Error Types
export interface AuthError {
  message: string;
  code: string;
  field?: string;
  details?: Record<string, any>;
}

export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

// Invitation Types (for team features)
export interface Invitation {
  id: string;
  email: string;
  role: string;
  organizationId: string;
  invitedBy: User;
  expiresAt: string;
  status: "pending" | "accepted" | "expired" | "revoked";
  createdAt: string;
}

export interface InviteUserData {
  email: string;
  role: string;
  organizationId: string;
  message?: string;
}

// Organization/Team Types
export interface Organization {
  id: string;
  name: string;
  slug: string;
  description?: string;
  logo?: string;
  website?: string;
  plan: "free" | "pro" | "enterprise";
  memberCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrganizationMember {
  id: string;
  user: User;
  organization: Organization;
  role: "owner" | "admin" | "member" | "viewer";
  joinedAt: string;
  invitedBy?: User;
}

// JWT Token Types
export interface JWTPayload {
  sub: string; // User ID
  email: string;
  name: string;
  role: string;
  permissions: string[];
  iat: number;
  exp: number;
  iss: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: ValidationError[];
}

export interface PaginatedResponse<T = any> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Form Types
export type LoginFormData = LoginCredentials;
export type SignupFormData = SignupData;
export type ForgotPasswordFormData = ResetPasswordRequest;
export type ResetPasswordFormData = ResetPasswordData;
export type ChangePasswordFormData = ChangePasswordData;
export type UpdateProfileFormData = UpdateProfileData;

// Auth State Types (for Redux)
export interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  lastActivity: string | null;
}

// Auth Context Types (for React Context)
export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (
    credentials: LoginCredentials
  ) => Promise<{ success: boolean; error?: string }>;
  signup: (data: SignupData) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  updateProfile: (
    data: UpdateProfileData
  ) => Promise<{ success: boolean; error?: string }>;
  resetPassword: (
    email: string
  ) => Promise<{ success: boolean; error?: string }>;
  verifyEmail: (token: string) => Promise<{ success: boolean; error?: string }>;
  refreshToken: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

// Utility Types
export type AuthAction =
  | { type: "LOGIN_START" }
  | { type: "LOGIN_SUCCESS"; payload: { user: User; token: string } }
  | { type: "LOGIN_FAILURE"; payload: string }
  | { type: "LOGOUT" }
  | { type: "UPDATE_USER"; payload: Partial<User> }
  | { type: "CLEAR_ERROR" }
  | { type: "SET_LOADING"; payload: boolean };

export type UserRole = User["role"];
export type SubscriptionPlan = UserSubscription["plan"];
export type NotificationChannel = keyof NotificationSettings;
