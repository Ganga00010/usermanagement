// "Pretend database" (in reality, it's just an array in memory)
let dbUsers = [
    { id: 1, name: "John Doe", email: "john@mail.com", phone: "555-1234", role: "Admin" },
    { id: 2, name: "Jane Smith", email: "jane@mail.com", phone: "", role: "User" }
];
let nextId = 3;
let currentEditId = null;
let deleteId = null;

// Utility: update counter
function updateCount() {
    document.getElementById("userCount").textContent = dbUsers.length;
}

// Utility: show alert
function showAlert(msg, type="success") {
    let box = document.getElementById("alertBox");
    let div = document.createElement("div");
    div.className = "alert alert-" + type;
    div.innerText = msg;
    box.appendChild(div);
    setTimeout(() => div.remove(), 3000);
}

// Render user list
function renderUsers() {
    let list = document.getElementById("userList");
    if (dbUsers.length === 0) {
        list.innerHTML = "<p style='text-align:center;color:gray;'>No users yet...</p>";
        updateCount();
        return;
    }

    list.innerHTML = dbUsers.map(u => `
        <div class="user-card neomorph">
            <div class="user-info">
                <div class="user-name">${u.name}</div>
                <div class="user-email">${u.email}</div>
                <div class="user-id">Phone: ${u.phone || "n/a"} | Role: ${u.role}</div>
            </div>
            <div class="actions">
                <button class="neomorph-btn btn-warning" onclick="startEdit(${u.id})">Edit</button>
                <button class="neomorph-btn btn-danger" onclick="toggleDeleteModal(true, ${u.id})">Delete</button>
            </div>
        </div>
    `).join("");
    updateCount();
}

// Save form (create or update)
document.getElementById("userForm").addEventListener("submit", e => {
    e.preventDefault();
    let userObj = {
        name: document.getElementById("userName").value.trim(),
        email: document.getElementById("userEmail").value.trim(),
        phone: document.getElementById("userPhone").value.trim(),
        role: document.getElementById("userRole").value
    };

    if (!userObj.name || !userObj.email) {
        showAlert("Name and email required!", "error");
        return;
    }

    if (currentEditId) {
        // editing
        let idx = dbUsers.findIndex(u => u.id === currentEditId);
        if (idx > -1) dbUsers[idx] = { ...dbUsers[idx], ...userObj };
        showAlert("User updated!");
    } else {
        // creating
        dbUsers.push({ id: nextId++, ...userObj });
        showAlert("User added!");
    }

    resetForm();
    renderUsers();
});

// Start editing a user
function startEdit(id) {
    let u = dbUsers.find(x => x.id === id);
    if (!u) return;
    currentEditId = id;
    document.getElementById("userName").value = u.name;
    document.getElementById("userEmail").value = u.email;
    document.getElementById("userPhone").value = u.phone;
    document.getElementById("userRole").value = u.role;
    document.getElementById("formHeading").textContent = "Edit User";
    document.getElementById("saveBtn").textContent = "Update User";
    document.getElementById("cancelBtn").style.display = "block";
}

// Cancel edit
document.getElementById("cancelBtn").onclick = resetForm;

function resetForm() {
    document.getElementById("userForm").reset();
    currentEditId = null;
    document.getElementById("formHeading").textContent = "Add New User";
    document.getElementById("saveBtn").textContent = "Add User";
    document.getElementById("cancelBtn").style.display = "none";
}

// Delete logic
function toggleDeleteModal(show, id=null) {
    deleteId = id;
    document.getElementById("deleteModal").classList.toggle("active", show);
}

document.getElementById("confirmDelete").onclick = () => {
    if (deleteId) {
        dbUsers = dbUsers.filter(u => u.id !== deleteId);
        showAlert("User removed!", "success");
        renderUsers();
    }
    toggleDeleteModal(false);
};

// Kick things off
renderUsers();
