import { useParams } from "react-router-dom";
import { doctors } from "../components/data/doctors";
import type { Doctor } from "../components/data/doctors";
import { useAppointments } from "../context/AppointmentContext";
import { useState } from "react";
import { toast } from "react-toastify";

function DoctorDetail() {
  const { id } = useParams<{ id: string }>();
  const doctor: Doctor | undefined = doctors.find((d) => d.id === Number(id));
  const { bookAppointment, isSlotBooked } = useAppointments();

  const [selectedDay, setSelectedDay] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"slots" | "services" | "about">(
    "slots"
  );

  if (!doctor) {
    return (
      <div className="p-6 text-center text-2xl text-red-500">
        Doctor not found!
      </div>
    );
  }

  const handleBooking = () => {
    if (selectedDay && selectedSlot) {
      bookAppointment({
        doctorId: doctor.id,
        doctorName: doctor.name,
        day: selectedDay,
        slot: selectedSlot,
      });
      toast.success(
        `✅ Appointment booked with ${doctor.name} on ${selectedDay} at ${selectedSlot}`
      );
      setSelectedSlot("");
      setSelectedDay("");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl mb-6 text-center font-bold">
        Doctor Details
      </h1>

      <div className="max-w-6xl mx-auto grid grid-cols-12 gap-6">
        {/* Left Profile Section */}
        <div className="col-span-12 md:col-span-4 bg-gradient-to-b from-blue-50 to-white shadow-lg p-6 rounded-2xl flex flex-col items-center">
          <img
            src={`/${doctor.image}`}
            alt={doctor.name}
            className="w-40 h-40 object-cover rounded-full mb-4 shadow-md border-4 border-blue-200"
          />
          <h2 className="text-xl font-bold dark:text-black">{doctor.name}</h2>
          <span className="text-sm bg-blue-100 text-blue-600 px-3 py-1 rounded-full mt-2">
            {doctor.specialty}
          </span>
          <div className="mt-4 space-y-1 text-gray-600 text-sm text-center">
            <p>
              <strong>Experience:</strong> {doctor.experience} years
            </p>
            <p>
              <strong>Education:</strong> {doctor.education}
            </p>
            <p>
              <strong>Email:</strong> {doctor.email}
            </p>
            <p>
              <strong>Phone:</strong> {doctor.phone}
            </p>
          </div>
        </div>

        {/* Right Tabbed Section */}
        <div className="col-span-12 md:col-span-8 bg-white shadow-lg rounded-2xl p-6">
          {/* Tabs */}
          <div className="flex mb-6 border-b border-gray-300">
            {["slots", "about", "services"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as typeof activeTab)}
                className={`px-4 py-2 font-semibold transition-colors ${
                  activeTab === tab
                    ? "border-b-2 border-blue-600 text-blue-600"
                    : "text-gray-500 hover:text-blue-500"
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === "slots" && (
            <div>
              <h2 className="text-lg font-bold mb-4 text-gray-800">
                Available Slots
              </h2>
              {Object.entries(doctor.slots).map(([day, slots]) => (
                <div key={day} className="mb-6">
                  <h3 className="font-semibold dark:text-black">{day}</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {slots.length > 0 ? (
                      slots.map((slot) => (
                        <button
                          key={slot}
                          disabled={isSlotBooked(doctor.id, day, slot)}
                          onClick={() => {
                            setSelectedDay(day);
                            setSelectedSlot(slot);
                          }}
                          className={`px-4 py-2 rounded-full text-sm transition ${
                            isSlotBooked(doctor.id, day, slot)
                              ? "bg-red-200 text-red-600 cursor-not-allowed dark:text-black"
                              : selectedDay === day && selectedSlot === slot
                              ? "bg-blue-600 text-white shadow dark:text-black"
                              : "bg-gray-100 hover:bg-blue-100 dark:text-black"
                          }`}
                        >
                          {slot}
                        </button>
                      ))
                    ) : (
                      <p className="text-sm text-gray-500">No slots</p>
                    )}
                  </div>
                </div>
              ))}
              <button
                onClick={handleBooking}
                disabled={!selectedSlot || !selectedDay}
                className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition"
              >
                Book Appointment
              </button>
            </div>
          )}

          {activeTab === "about" && (
            <div>
              <h2 className="text-lg font-bold mb-2 text-gray-800">
                About {doctor.name}
              </h2>
              <p className="text-gray-600 leading-relaxed">{doctor.about}</p>
            </div>
          )}

          {activeTab === "services" && (
            <div>
              <h2 className="text-lg font-bold mb-2 text-gray-800">
                {doctor.services.heading}
              </h2>
              <p className="text-gray-600 mb-4">{doctor.services.smalltext}</p>
              <h3 className="font-semibold mb-2">{doctor.services.serText}</h3>
              <ul className="list-disc list-inside space-y-1 text-gray-700">
                <li>{doctor.services.alltext1}</li>
                <li>{doctor.services.alltext2}</li>
                <li>{doctor.services.alltext3}</li>
                <li>{doctor.services.alltext4}</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DoctorDetail;
