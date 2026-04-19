const API = "http://localhost:5000/api/users";
let editId = null;

const submitBtn = document.getElementById("submitBtn");
submitBtn.addEventListener("click", createUser);

// CREATE + UPDATE
async function createUser() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const age = document.getElementById("age").value;

  if (!name || !email) {
    alert("Name and Email required!");
    return;
  }

  const method = editId ? "PUT" : "POST";
  const url = editId ? `${API}/${editId}` : API;

  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, age })
  });

  const data = await res.json();
  alert(data.error || (editId ? "User Updated!" : "User Added!"));

  editId = null;
  submitBtn.innerText = "Add User";

  clearForm();
  getUsers();
}

// READ
async function getUsers() {
  const res = await fetch(API);
  const users = await res.json();

  const list = document.getElementById("userList");
  list.innerHTML = "";

  users.forEach(u => {
    const li = document.createElement("li");

    li.innerHTML = `
      <strong>${u.name}</strong>
      <div class="email">${u.email}</div>

      <div class="actions">
        <button class="edit-btn" onclick="editUser('${u._id}', '${u.name}', '${u.email}', '${u.age}')">Edit</button>
        <button class="delete-btn" onclick="deleteUser('${u._id}')">Delete</button>
      </div>
    `;

    list.appendChild(li);
  });
}

// EDIT
function editUser(id, name, email, age) {
  document.getElementById("name").value = name;
  document.getElementById("email").value = email;
  document.getElementById("age").value = age;

  editId = id;
  submitBtn.innerText = "Update User";
}

// DELETE
async function deleteUser(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  getUsers();
}

// CLEAR FORM
function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("age").value = "";
}

// LOAD USERS
getUsers();