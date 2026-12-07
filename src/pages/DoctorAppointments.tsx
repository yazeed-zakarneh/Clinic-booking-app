
import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

type Appointment = {
  id: number;
  startTime: string;
  status: "BOOKED" | "CANCELLED";
  patientId: number;
  doctorId: number;
};

function DoctorAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchAppointments() {
      try {
        setLoading(true);
        setError("");

        const query = date ? `?date=${date}` : "";
        const data = await apiRequest(`/appointments/doctor${query}`);

        setAppointments(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to fetch appointments"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchAppointments();
  }, [date]);

  return (
    <div>
      <h1>My Appointments</h1>

      <label htmlFor="date">Select date:</label>

      <input
        id="date"
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      {loading && <p>Loading appointments...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && (
        appointments.length === 0 ? (
          <p>No appointments found for this date.</p>
        ) : (
          appointments.map((appointment) => (
            <div key={appointment.id}>
              <h2>Appointment #{appointment.id}</h2>

              <p>Patient ID: {appointment.patientId}</p>

              <p>
                Time:{" "}
                {new Date(appointment.startTime).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZone: "UTC",
                })}
              </p>

              <p>Status: {appointment.status}</p>
            </div>
          ))
        )
      )}
    </div>
  );
}

export default DoctorAppointments;
