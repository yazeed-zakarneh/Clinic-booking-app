
import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

type Appointment = {
  id: number;
  startTime: string;
  status: "BOOKED" | "CANCELLED";
  patient: {
    name: string;
    email: string;
  };
};

function DoctorAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchAppointments() {
      try {
        const data = await apiRequest("/appointments/doctor");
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
  }, []);

  if (loading) return <p>Loading appointments...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>My Patients' Appointments</h1>

      {appointments.length === 0 ? (
        <p>You have no appointments.</p>
      ) : (
        appointments.map((appointment) => (
          <div key={appointment.id}>
            <h2>{appointment.patient.name}</h2>

            <p>Email: {appointment.patient.email}</p>

            <p>
              Date:{" "}
              {new Date(appointment.startTime).toLocaleDateString()}
            </p>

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
      )}
    </div>
  );
}

export default DoctorAppointments;
