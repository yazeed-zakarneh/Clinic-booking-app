
import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

type Appointment = {
  id: number;
  startTime: string;
  status: "BOOKED" | "CANCELLED";
  doctor: {
    name: string;
    specialty: string;
  };
};

function Appointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [cancellingId, setCancellingId] = useState<number | null>(null);
  const [cancelError, setCancelError] = useState("");

  // Fetch patient appointments
  useEffect(() => {
    async function fetchAppointments() {
      try {
        const data = await apiRequest("/appointments/patient");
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

  // Cancel appointment
  async function handleCancelAppointment(appointmentId: number) {
    try {
      setCancellingId(appointmentId);
      setCancelError("");

      await apiRequest(`/appointments/${appointmentId}/cancel`, {
        method: "PATCH",
      });

      setAppointments((previousAppointments) =>
        previousAppointments.map((appointment) =>
          appointment.id === appointmentId
            ? { ...appointment, status: "CANCELLED" }
            : appointment
        )
      );
    } catch (err) {
      setCancelError(
        err instanceof Error
          ? err.message
          : "Failed to cancel appointment"
      );
    } finally {
      setCancellingId(null);
    }
  }

  if (loading) return <p>Loading appointments...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>My Appointments</h1>

      {cancelError && <p>{cancelError}</p>}

      {appointments.length === 0 ? (
        <p>You have no appointments.</p>
      ) : (
        appointments.map((appointment) => (
          <div key={appointment.id}>
            <h2>{appointment.doctor.name}</h2>

            <p>Specialty: {appointment.doctor.specialty}</p>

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

            {appointment.status === "BOOKED" && (
              <button
                disabled={cancellingId === appointment.id}
                onClick={() => handleCancelAppointment(appointment.id)}
              >
                {cancellingId === appointment.id
                  ? "Cancelling..."
                  : "Cancel Appointment"}
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default Appointments;
