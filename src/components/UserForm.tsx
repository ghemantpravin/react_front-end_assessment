import React, { useState, useEffect } from "react";
import type { User, UserRole } from "../types/User";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface Props {
  onSubmit: (user: User) => void;
  initialData?: User;
}

const UserForm: React.FC<Props> = ({ onSubmit, initialData }) => {
  const initialFormState = {
    firstName: "",
    username: "",
    gender: "" as "" | "Male" | "Female" | "Other",
    contact: "",
    email: "",
    password: "",
    role: "" as "" | UserRole,
    speciality: "",
    qualification: "",
    registrationNo: "",
    yearsOfExperience: "",
    profilePhoto: null as File | null,
  };

  const [form, setForm] = useState(initialFormState);
  const [preview, setPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Initialize form if editing
  useEffect(() => {
    if (initialData) {
      setForm({
        firstName: initialData.firstName,
        username: initialData.username,
        gender: initialData.gender,
        contact: initialData.contact,
        email: initialData.email,
        password: initialData.password,
        role: initialData.role,
        speciality: initialData.speciality || "",
        qualification: initialData.qualification || "",
        registrationNo: initialData.registrationNo || "",
        yearsOfExperience: initialData.yearsOfExperience?.toString() || "",
        profilePhoto: null,
      });
      setPreview(initialData.profilePhoto || null);
    }
  }, [initialData]);

  // Validation
  const validate = () => {
    const errs: Record<string, string> = {};

    if (!form.firstName) errs.firstName = "First Name is required";
    if (!form.username) errs.username = "Username is required";
    if (!form.gender) errs.gender = "Gender is required";

    if (!form.contact) {
      errs.contact = "Contact is required";
    } else if (!/^[0-9]{10}$/.test(form.contact)) {
      errs.contact = "Contact must be exactly 10 digits";
    }

    if (!form.email) errs.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) errs.email = "Invalid email format";

    if (!form.password) errs.password = "Password is required";
    else if (
      form.password.length < 8 ||
      !/[A-Z]/.test(form.password) ||
      !/[a-z]/.test(form.password) ||
      !/[0-9]/.test(form.password) ||
      !/[^a-zA-Z0-9]/.test(form.password)
    )
      errs.password = "Password must be 8+ chars with upper, lower, number, special";

    if (!form.role) errs.role = "Role is required";

    if (form.role === "Doctor") {
      if (!form.speciality) errs.speciality = "Speciality required";
      if (!form.qualification) errs.qualification = "Qualification required";
      if (!form.registrationNo) errs.registrationNo = "Registration No required";
      if (!form.yearsOfExperience) errs.yearsOfExperience = "Years of Experience required";
    }

    if (form.profilePhoto) {
      if (!["image/jpeg", "image/png"].includes(form.profilePhoto.type))
        errs.profilePhoto = "Only jpg/png allowed";
      else if (form.profilePhoto.size > 1024 * 1024) errs.profilePhoto = "Max 1MB allowed";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name === "contact") {
      if (!/^\d*$/.test(value)) return; // only digits
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setForm((prev) => ({ ...prev, profilePhoto: file }));
    if (file) setPreview(URL.createObjectURL(file));
  };

  const resetForm = () => {
    setForm(initialFormState);
    setPreview(null);
    setErrors({});
  };

  const handleSubmit = () => {
    if (!validate()) {
      toast.error("Please fix validation errors before submitting!");
      return;
    }

    const reader = new FileReader();

    const submitUser = (profilePhotoBase64: string | undefined) => {
      const newUser: User = {
        id: initialData?.id || Date.now().toString(),
        firstName: form.firstName,
        username: form.username,
        gender: form.gender as "Male" | "Female" | "Other",
        contact: form.contact,
        email: form.email,
        password: form.password,
        role: form.role as UserRole,
        speciality: form.speciality || undefined,
        qualification: form.qualification || undefined,
        registrationNo: form.registrationNo || undefined,
        yearsOfExperience: form.yearsOfExperience
          ? parseInt(form.yearsOfExperience)
          : undefined,
        profilePhoto: profilePhotoBase64,
      };

      onSubmit(newUser);

      if (initialData) {
        toast.success("User updated successfully!");
      } else {
        toast.success("User added successfully!");
      }

      // ✅ Reset form after successful submit
      resetForm();
    };

    if (form.profilePhoto) {
      reader.onloadend = () => submitUser(reader.result as string);
      reader.readAsDataURL(form.profilePhoto);
    } else {
      submitUser(preview || undefined);
    }
  };

  return (
    <div className="container">
      <div className="mx-auto">
        <div className="p-6 rounded shadow space-y-4 dark:bg-white">
          <label className="dark:text-black">Firstname</label>
          <input className="input dark:text-black" name="firstName" value={form.firstName} onChange={handleChange} />
          {errors.firstName && <p className="text-red-500">{errors.firstName}</p>}

          <label className="dark:text-black">Username</label>
          <input className="input dark:text-black" name="username" value={form.username} onChange={handleChange} />
          {errors.username && <p className="text-red-500">{errors.username}</p>}

          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="input dark:text-black text-white"
          >
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          {errors.gender && <p className="text-red-500">{errors.gender}</p>}

          <label className="dark:text-black">Contact</label>
          <input
            className="input dark:text-black"
            name="contact"
            maxLength={10}
            value={form.contact}
            onChange={handleChange}
          />
          {errors.contact && <p className="text-red-500">{errors.contact}</p>}

          <label className="dark:text-black">Email</label>
          <input className="input dark:text-black" name="email" value={form.email} onChange={handleChange} />
          {errors.email && <p className="text-red-500">{errors.email}</p>}

          <label className="dark:text-black">Password</label>
          <input
            className="input dark:text-black"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
          {errors.password && <p className="text-red-500">{errors.password}</p>}

          <input type="file" onChange={handleFile} className="input dark:text-black" />
          {errors.profilePhoto && <p className="text-red-500">{errors.profilePhoto}</p>}
          {preview && <img src={preview} className="w-20 h-20 rounded-full" />}

          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="input dark:text-black"
          >
            <option value="">Select Role</option>
            <option>Admin</option>
            <option>Front-desk</option>
            <option>Doctor</option>
            <option>Nurse</option>
            <option>Lab tech</option>
            <option>Scan tech</option>
          </select>
          {errors.role && <p className="text-red-500">{errors.role}</p>}

          {form.role === "Doctor" && (
            <>
              <input 
                className="input dark:text-black"
                name="speciality"
                placeholder="Speciality"
                value={form.speciality}
                onChange={handleChange}
              />
              {errors.speciality && <p className="text-red-500">{errors.speciality}</p>}

              <input
                className="input"
                name="qualification"
                placeholder="Qualification"
                value={form.qualification}
                onChange={handleChange}
              />
              {errors.qualification && <p className="text-red-500">{errors.qualification}</p>}

              <input
                className="input"
                name="registrationNo"
                placeholder="Registration No."
                value={form.registrationNo}
                onChange={handleChange}
              />
              {errors.registrationNo && <p className="text-red-500">{errors.registrationNo}</p>}

              <input
                className="input"
                name="yearsOfExperience"
                type="number"
                placeholder="Years of Experience"
                value={form.yearsOfExperience}
                onChange={handleChange}
              />
              {errors.yearsOfExperience && <p className="text-red-500">{errors.yearsOfExperience}</p>}
            </>
          )}

          <button
            className="px-4 py-2 bg-blue-600 text-white rounded"
            type="button"
            onClick={handleSubmit}
          >
            {initialData ? "Update" : "Register"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserForm;
