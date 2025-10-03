import { useAppointments } from "../context/AppointmentContext";
import { useState } from "react";
import { FaEdit, FaTrash, FaSave, FaTimes } from "react-icons/fa";

function AppointmentsPage() {
  const { appointments, editAppointment, deleteAppointment } = useAppointments();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [newSlot, setNewSlot] = useState<string>("");

  return (
    <div className="container">
      <div className="max-w-screen-xl mx-auto px-2 py-4">
      {/* Header */}
      <h1 className="text-2xl mb-4 text-center font-bold">All Appointments</h1>
      {/* <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-xl p-6 shadow">
        
      </div> */}

      <div className="bg-white shadow-md rounded-b-xl p-6">
        {appointments.length === 0 ? (
          <div className="text-center py-10 text-gray-500">
            <p className="text-lg">No appointments booked yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-gray-100 text-gray-700">
                  <th className="border px-4 py-3">Doctor</th>
                  <th className="border px-4 py-3">Day</th>
                  <th className="border px-4 py-3">Slot</th>
                  <th className="border px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appt, index) => (
                  <tr
                    key={appt.id}
                    className={`text-center transition ${
                      index % 2 === 0 ? "bg-gray-50" : "bg-white"
                    } hover:bg-blue-50`}
                  >
                    <td className="border px-4 py-3 font-medium text-gray-800">
                      {appt.doctorName}
                    </td>
                    <td className="border px-4 py-3 dark:text-black">{appt.day}</td>
                    <td className="border px-4 py-3 dark:text-black">
                      {editingId === appt.id ? (
                        <input
                          value={newSlot}
                          onChange={(e) => setNewSlot(e.target.value)}
                          className="border rounded px-2 py-1 text-sm w-32"
                        />
                      ) : (
                        appt.slot
                      )}
                    </td>
                    <td className="border px-4 py-3 space-x-2">
                      {editingId === appt.id ? (
                        <>
                          <button
                            onClick={() => {
                              editAppointment(appt.id, { slot: newSlot });
                              setEditingId(null);
                            }}
                            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-full inline-flex items-center gap-1"
                          >
                            <FaSave /> Save
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded-full inline-flex items-center gap-1"
                          >
                            <FaTimes /> Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => {
                              setEditingId(appt.id);
                              setNewSlot(appt.slot);
                            }}
                            className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-full inline-flex items-center gap-1"
                          >
                            <FaEdit /> Edit
                          </button>
                          <button
                            onClick={() => deleteAppointment(appt.id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-full inline-flex items-center gap-1"
                          >
                            <FaTrash /> Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
    </div>
  );
}

export default AppointmentsPage;
