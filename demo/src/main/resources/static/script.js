
const API_URL = "http://localhost:9090/api/purifier-services";

let services = [];

// Show notification
function showToast(message, error = false) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.className = error ? "toast show error" : "toast show";

    setTimeout(() => {
        toast.className = "toast";
    }, 3000);
}

// Escape values before displaying them in HTML
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// GET - Retrieve all services
async function loadServices() {
    const table = document.getElementById("serviceTable");

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to retrieve services");
        }

        services = await response.json();

        displayServices(services);
        updateDashboard();

    } catch (error) {
        table.innerHTML = `
            <tr>
                <td colspan="8" class="empty">
                    Unable to load services. Check your backend connection.
                </td>
            </tr>`;

        showToast(error.message, true);
    }
}

// Display records in table
function displayServices(data) {
    const table = document.getElementById("serviceTable");

    document.getElementById("recordCount").textContent =
        `${data.length} records`;

    if (data.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="8" class="empty">
                    No service records found.
                </td>
            </tr>`;
        return;
    }

    table.innerHTML = data.map(item => {

        const status = String(item.serviceStatus || "").toLowerCase()
            .replace(/\s+/g, "-");

        return `
        <tr>
            <td>#${escapeHTML(item.serviceId)}</td>

            <td>
                <div class="customer-name">
                    ${escapeHTML(item.customerName || "Not provided")}
                </div>
                <div class="muted">
                    ${escapeHTML(item.phone)}
                </div>
            </td>

            <td>
                <div class="customer-name">
                    ${escapeHTML(item.purifierBrand)}
                </div>
                <div class="muted">
                    ${escapeHTML(item.purifierModel)}
                </div>
            </td>

            <td>${escapeHTML(item.serviceType)}</td>

            <td>${escapeHTML(item.serviceDate)}</td>

            <td>₹${Number(item.serviceCost || 0).toLocaleString("en-IN")}</td>

            <td>
                <span class="status status-${escapeHTML(status)}">
                    ${escapeHTML(item.serviceStatus)}
                </span>
            </td>

            <td>
                <div class="actions">
                    <button class="action-btn edit-btn"
                        onclick="editService(${Number(item.serviceId)})">
                        Edit
                    </button>

                    <button class="action-btn delete-btn"
                        onclick="deleteService(${Number(item.serviceId)})">
                        Delete
                    </button>
                </div>
            </td>
        </tr>
        `;
    }).join("");
}

// Update dashboard statistics
function updateDashboard() {

    document.getElementById("totalCount").textContent =
        services.length;

    const pending = services.filter(
        item => item.serviceStatus === "Pending"
    ).length;

    const completed = services.filter(
        item => item.serviceStatus === "Completed"
    ).length;

    const totalCost = services.reduce(
        (sum, item) => sum + Number(item.serviceCost || 0), 0
    );

    document.getElementById("pendingCount").textContent = pending;

    document.getElementById("completedCount").textContent = completed;

    document.getElementById("totalCost").textContent =
        "₹" + totalCost.toLocaleString("en-IN");
}

// POST and PUT - Save service
document.getElementById("serviceForm").addEventListener("submit",
    async function(event) {

        event.preventDefault();

        const id = document.getElementById("serviceId").value;

        const service = {
            customerName: document.getElementById("customerName").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            purifierBrand: document.getElementById("purifierBrand").value.trim(),
            purifierModel: document.getElementById("purifierModel").value.trim(),
            serviceCost: Number(document.getElementById("serviceCost").value),
            serviceDate: document.getElementById("serviceDate").value,
            serviceType: document.getElementById("serviceType").value,
            serviceStatus: document.getElementById("serviceStatus").value
        };

        if (!/^[0-9]{10}$/.test(service.phone)) {
            showToast("Enter a valid 10-digit phone number", true);
            return;
        }

        if (service.serviceCost < 0) {
            showToast("Service cost cannot be negative", true);
            return;
        }

        try {
            const url = id ? `${API_URL}/${id}` : API_URL;
            const method = id ? "PUT" : "POST";

            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(service)
            });

            if (!response.ok) {
                throw new Error("Unable to save service");
            }

            showToast(id
                ? "Service updated successfully!"
                : "Service added successfully!");

            resetForm();
            await loadServices();

            document.getElementById("services").scrollIntoView({
                behavior: "smooth"
            });

        } catch (error) {
            showToast(error.message, true);
        }
    }
);

// GET by ID - Edit service
async function editService(id) {

    try {
        const response = await fetch(`${API_URL}/${id}`);

        if (!response.ok) {
            throw new Error("Service not found");
        }

        const item = await response.json();

        document.getElementById("serviceId").value = item.serviceId;
        document.getElementById("customerName").value = item.customerName || "";
        document.getElementById("phone").value = item.phone || "";
        document.getElementById("purifierBrand").value = item.purifierBrand || "";
        document.getElementById("purifierModel").value = item.purifierModel || "";
        document.getElementById("serviceCost").value = item.serviceCost ?? "";
        document.getElementById("serviceDate").value = item.serviceDate || "";
        document.getElementById("serviceType").value = item.serviceType || "";
        document.getElementById("serviceStatus").value = item.serviceStatus || "";

        document.getElementById("formTitle").textContent =
            "Update Service Details";

        document.getElementById("saveBtn").textContent =
            "Update Service";

        document.getElementById("service-form").scrollIntoView({
            behavior: "smooth"
        });

    } catch (error) {
        showToast(error.message, true);
    }
}

// DELETE - Remove service
async function deleteService(id) {

    const confirmDelete = confirm(
        `Are you sure you want to delete service ID ${id}?`
    );

    if (!confirmDelete) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete service");
        }

        showToast("Service deleted successfully!");

        await loadServices();

    } catch (error) {
        showToast(error.message, true);
    }
}

// Clear form
function resetForm() {

    document.getElementById("serviceForm").reset();

    document.getElementById("serviceId").value = "";

    document.getElementById("formTitle").textContent =
        "Add New Service";

    document.getElementById("saveBtn").textContent =
        "Save Service";
}

// Open add form
function openAddForm() {

    resetForm();

    document.getElementById("service-form").scrollIntoView({
        behavior: "smooth"
    });
}

// Search records
document.getElementById("searchInput").addEventListener("input",
    filterServices
);

// Filter by status
document.getElementById("statusFilter").addEventListener("change",
    filterServices
);

function filterServices() {

    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const status = document.getElementById("statusFilter").value;

    const filtered = services.filter(item => {

        const matchesSearch =
            String(item.serviceId).includes(search) ||
            (item.customerName || "").toLowerCase().includes(search) ||
            (item.phone || "").includes(search) ||
            (item.purifierBrand || "").toLowerCase().includes(search);

        const matchesStatus =
            !status || item.serviceStatus === status;

        return matchesSearch && matchesStatus;
    });

    displayServices(filtered);
}

// Load records when page opens
loadServices();
