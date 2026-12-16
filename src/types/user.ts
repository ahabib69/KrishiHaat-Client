export type UserRole = "user" | "operator" | "admin";

// A user document as returned by GET /api/users/me
export type User = {
  _id: string;
  name: string;
  email: string;
  image?: string | null;
  role: UserRole;
  phone: string;
  district: string;
  address: string;
  farmName: string;
  isVerified: boolean;
  createdAt: string;
};
