const API = "http://localhost:5000/api/employees";

const form = document.getElementById("employeeForm");
const table = document.getElementById("employeeTable");
const search = document.getElementById("search");

let employees = [];
let editingId = null;

const message = (text) => {
    document.getElementById("message").textContent = text;
};

async function apiRequest(url, options = {}) {
    const response = await fetch(url, options);
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
    }

    return result;
}

async function loadEmployees() {
    try {
        employees = await apiRequest(API);
        displayEmployees(employees);
        updateStats();
    } catch (error) {
        message(error.message);
    }
}

function updateStats() {
    document.getElementById("totalEmployees").textContent =
        employees.length;

    document.getElementById("itEmployees").textContent =
        employees.filter(e =>
            e.department.toLowerCase() === "it"
        ).length;

    document.getElementById("hrEmployees").textContent =
        employees.filter(e =>
            e.department.toLowerCase() === "hr"
        ).length;
}

function displayEmployees(data) {
    table.innerHTML = "";

    if (!data.length) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 7;
        cell.textContent = "No employees found";

        row.appendChild(cell);
        table.appendChild(row);
        return;
    }

    data.forEach(emp => {
        const row = document.createElement("tr");

        [
            emp.id,
            emp.name,
            emp.email,
            emp.phone || "-",
            emp.department,
            `₹${Number(emp.salary).toLocaleString("en-IN")}`
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actions = document.createElement("td");

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit";
        editBtn.addEventListener("click", () => editEmployee(emp.id));

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";
        deleteBtn.addEventListener("click", () => deleteEmployee(emp.id));

        actions.append(editBtn, deleteBtn);
        row.appendChild(actions);

        table.appendChild(row);
    });
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const employee = {
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        department: document.getElementById("department").value.trim(),
        salary: Number(document.getElementById("salary").value)
    };

    try {
        const result = await apiRequest(
            editingId ? `${API}/${editingId}` : API,
            {
                method: editingId ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(employee)
            }
        );

        message(result.message);
        resetForm();
        await loadEmployees();

    } catch (error) {
        message(error.message);
    }
});

function editEmployee(id) {
    const emp = employees.find(e => e.id === id);

    if (!emp) return;

    editingId = id;

    document.getElementById("name").value = emp.name;
    document.getElementById("email").value = emp.email;
    document.getElementById("phone").value = emp.phone || "";
    document.getElementById("department").value = emp.department;
    document.getElementById("salary").value = emp.salary;

    document.getElementById("formTitle").textContent = "Update Employee";
    document.getElementById("submitBtn").textContent = "Update Employee";
    document.getElementById("cancelBtn").hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function deleteEmployee(id) {
    if (!confirm("Do you really want to delete this employee?")) return;

    try {
        const result = await apiRequest(`${API}/${id}`, {
            method: "DELETE"
        });

        message(result.message);
        await loadEmployees();

    } catch (error) {
        message(error.message);
    }
}

function resetForm() {
    form.reset();
    editingId = null;

    document.getElementById("formTitle").textContent = "Add New Employee";
    document.getElementById("submitBtn").textContent = "Add Employee";
    document.getElementById("cancelBtn").hidden = true;
}

document.getElementById("cancelBtn").addEventListener("click", resetForm);

search.addEventListener("input", () => {
    const value = search.value.toLowerCase();

    const filtered = employees.filter(emp =>
        [emp.name, emp.email, emp.department, emp.phone || ""]
            .some(item => item.toLowerCase().includes(value))
    );

    displayEmployees(filtered);
});

loadEmployees();