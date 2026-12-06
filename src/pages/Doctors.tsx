
import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

type Doctor = {
  id: number;
  name: string;
  specialty: string;
};

function Doctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [specialty, setSpecialty] = useState("");

  const [selectedDoctorId, setSelectedDoctorId] = useState<number | null>(null);
  const [date, setDate] = useState("");

  const [slots, setSlots] = useState<string[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState("");

  const [booking, setBooking] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch doctors
  useEffect(() => {
    async function fetchDoctors() {
      try {
        const data = await apiRequest("/doctors");
        setDoctors(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to fetch doctors"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchDoctors();
  }, []);

  // Fetch available slots
  useEffect(() => {
    if (!selectedDoctorId || !date) {
      setSlots([]);
      return;
    }

    async function fetchSlots() {
      try {
        setSlotsLoading(true);
        setSlotsError("");
        setSlots([]);

        const data = await apiRequest(
          `/doctors/${selectedDoctorId}/free-slots?date=${date}`
        );

        setSlots(data);
      } catch (err) {
        setSlotsError(
          err instanceof Error
            ? err.message
            : "Failed to fetch available slots"
        );
      } finally {
        setSlotsLoading(false);
      }
    }

    fetchSlots();
  }, [selectedDoctorId, date]);

  // Book appointment
  async function handleBookAppointment(
    doctorId: number,
    slot: string
  ) {
    try {
      setBooking(true);
      setBookingError("");
      setBookingSuccess("");

      await apiRequest("/appointments", {
        method: "POST",
        body: JSON.stringify({
          doctorId,
          startTime: slot,
        }),
      });

      setBookingSuccess("Appointment booked successfully!");

      const data = await apiRequest(
        `/doctors/${doctorId}/free-slots?date=${date}`
      );

      setSlots(data);
    } catch (err) {
      setBookingError(
        err instanceof Error ? err.message : "Failed to book appointment"
      );
    } finally {
      setBooking(false);
    }
  }

  // Get unique specialties
  const specialties = [
    ...new Set(doctors.map((doctor) => doctor.specialty)),
  ];

  // Filter doctors
  const filteredDoctors = specialty
    ? doctors.filter((doctor) => doctor.specialty === specialty)
    : doctors;

  if (loading) return <p>Loading doctors...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>Doctors</h1>

      <label htmlFor="specialty">Filter by specialty:</label>

      <select
        id="specialty"
        value={specialty}
        onChange={(e) => setSpecialty(e.target.value)}
      >
        <option value="">All specialties</option>

        {specialties.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      {filteredDoctors.length === 0 ? (
        <p>No doctors found.</p>
      ) : (
        filteredDoctors.map((doctor) => (
          <div key={doctor.id}>
            <h2>{doctor.name}</h2>
            <p>Specialty: {doctor.specialty}</p>

            <button
              onClick={() => {
                setSelectedDoctorId(doctor.id);
                setDate("");
                setSlots([]);
                setSlotsError("");
                setBookingError("");
                setBookingSuccess("");
              }}
            >
              View Available Slots
            </button>

            {selectedDoctorId === doctor.id && (
              <div>
                <label htmlFor={`date-${doctor.id}`}>
                  Select a date:
                </label>

                <input
                  id={`date-${doctor.id}`}
                  type="date"
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    setBookingError("");
                    setBookingSuccess("");
                  }}
                />

                {slotsLoading && <p>Loading available slots...</p>}

                {slotsError && <p>{slotsError}</p>}

                {!slotsLoading && !slotsError && date && (
                  slots.length > 0 ? (
                    <div>
                      <h3>Available Slots</h3>

                      {slots.map((slot) => (
                        <button
                          key={slot}
                          disabled={booking}
                          onClick={() =>
                            handleBookAppointment(doctor.id, slot)
                          }
                        >
                          {new Date(slot).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                            timeZone: "UTC",
                          })}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p>No available slots for this date.</p>
                  )
                )}

                {booking && <p>Booking appointment...</p>}

                {bookingError && <p>{bookingError}</p>}

                {bookingSuccess && <p>{bookingSuccess}</p>}
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default Doctors;
