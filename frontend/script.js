const BASE_URL = "http://localhost:8080";

let students = [];

const getStudents = async () => {
  const res = await fetch(BASE_URL + "/student");
  if (!res.ok) {
    alert("Failed to fetch students");
  }

  return await res.json();
};

students = await getStudents();

