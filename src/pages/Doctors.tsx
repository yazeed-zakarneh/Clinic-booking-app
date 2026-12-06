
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  const specialties = [
    ...new Set(doctors.map((doctor) => doctor.specialty)),
  ];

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

            <button onClick={() => console.log(doctor.id)}>
              View Available Slots
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Doctors;
