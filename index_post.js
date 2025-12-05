const newDosen = {
  nidn: "2001014",
  nama_dosen: "Dr. Widya Lestari",
  gender: "P",
  prodi: "SI",
  email: "widya@kampus.ac.id",
};

const dosenNidnUpdate = "2001001";
const updatedDosen = {
  nama_dosen: "Dr. Andika Pramono Updated",
  gender: "L",
  prodi: "TI",
  email: "andika.updated@kampus.ac.id",
};

const dosenNidnDelete = "2001003";

function postDosen() {
  fetch("http://localhost:3000/dosen", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newDosen),
  })
    .then((res) => res.json())
    .then((data) => console.log("POST Dosen Response:", data))
    .catch((err) => console.error("Error:", err));
}

function putDosen() {
  fetch(`http://localhost:3000/dosen/${dosenNidnUpdate}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedDosen),
  })
    .then((res) => res.json())
    .then((data) => console.log("PUT Dosen Response:", data))
    .catch((err) => console.error("Error:", err));
}

function deleteDosen() {
  fetch(`http://localhost:3000/dosen/${dosenNidnDelete}`, {
    method: "DELETE",
  })
    .then((res) => res.json())
    .then((data) => console.log("DELETE Dosen Response:", data))
    .catch((err) => console.error("Error:", err));
}

postDosen();
putDosen();
deleteDosen();
