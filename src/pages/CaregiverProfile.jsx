import { useEffect, useState } from "react";

export default function CaregiverProfile() {
  const user_id = localStorage.getItem("user_id");
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`http://127.0.0.1:5000/caregiver/patient/${user_id}`)
      .then(res => res.json())
      .then(data => setData(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Patient Profile</h2>
      {data ? (
        <>
          <p><b>Name:</b> {data.name}</p>
          <p><b>Relation:</b> {data.relation}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
