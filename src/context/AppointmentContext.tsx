import { createContext, useState, useContext, type ReactNode } from "react";

export interface Appointment {
  id: number; // unique id
  doctorId: number;
  doctorName: string;
  slot: string;
  day: string;
}

interface AppointmentContextType {
  appointments: Appointment[];
  bookAppointment: (appointment: Omit<Appointment, "id">) => void;
  editAppointment: (id: number, updated: Partial<Appointment>) => void;
  deleteAppointment: (id: number) => void;
  isSlotBooked: (doctorId: number, day: string, slot: string) => boolean;
}

const AppointmentContext = createContext<AppointmentContextType | undefined>(
  undefined
);

export const AppointmentProvider = ({ children }: { children: ReactNode }) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  const bookAppointment = (appointment: Omit<Appointment, "id">) => {
    const newAppointment: Appointment = {
      id: Date.now(),
      ...appointment,
    };
    setAppointments((prev) => [...prev, newAppointment]);
  };

  const editAppointment = (id: number, updated: Partial<Appointment>) => {
    setAppointments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...updated } : a))
    );
  };

  const deleteAppointment = (id: number) => {
    setAppointments((prev) => prev.filter((a) => a.id !== id));
  };

  const isSlotBooked = (doctorId: number, day: string, slot: string) => {
    return appointments.some(
      (a) => a.doctorId === doctorId && a.day === day && a.slot === slot
    );
  };

  return (
    <AppointmentContext.Provider
      value={{
        appointments,
        bookAppointment,
        editAppointment,
        deleteAppointment,
        isSlotBooked,
      }}
    >
      {children}
    </AppointmentContext.Provider>
  );
};

// ✅ Custom Hook for easy access
// eslint-disable-next-line react-refresh/only-export-components
export const useAppointments = () => {
  const context = useContext(AppointmentContext);
  if (!context) {
    throw new Error(
      "useAppointments must be used within an AppointmentProvider"
    );
  }
  return context;
};
