
import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

type Patient = {
  id: number;
  name: string;
  email: string;
};

export default function Profile() {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProfile() {
      try {
        const data = await apiRequest("/patients");
        setPatient(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load profile"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  if (loading) return <p>Loading profile...</p>;
  if (error) return <p>{error}</p>;
  if (!patient) return <p>Profile not found.</p>;

  return (
    <div>
      <h1>My Profile</h1>

      <p><strong>ID:</strong> {patient.id}</p>
      <p><strong>Name:</strong> {patient.name}</p>
      <p><strong>Email:</strong> {patient.email}</p>
    </div>
  );
}
