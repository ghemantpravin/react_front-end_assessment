export type UserRole =
  | "Admin"
  | "Front-desk"
  | "Doctor"
  | "Nurse"
  | "Lab tech"
  | "Scan tech";

export interface User {
  id: string;
  firstName: string;
  username: string;
  gender: "Male" | "Female" | "Other";
  contact: string;
  email: string;
  password: string;
  profilePhoto?: string; // base64
  role: UserRole;
  speciality?: string;
  qualification?: string;
  registrationNo?: string;
  yearsOfExperience?: number;
}
