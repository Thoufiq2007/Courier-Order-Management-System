
const API = "http://localhost:8080/api/couriers";

const $ = id => document.getElementById(id);

const form = $("courierForm");
const tbody = $("tbody");

function toast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");

    setTimeout(() => t.classList.remove("show"), 2500);
}

async function request(path = "", options = {}) {
    const res = await fetch(API + path, options);

    if (!res.ok) {
        throw new Error("Request failed: " + res.status);
    }

    const text = await res.text();

    try {
        return JSON.parse(text);
    } catch {
        return text;
    }
}

function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));
}

// Display all couriers

function render(couriers) {
    tbody.innerHTML = "";

    $("count").textContent = couriers.length
        ? `(${couriers.length})` : "";

    $("empty").hidden = couriers.length > 0;

    couriers.forEach(c => {
        const status = c.courierStatus || "";

        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${c.courierId}</td>
            <td>${esc(c.trackingNumber)}</td>
            <td>${esc(c.senderName)}</td>
            <td>${esc(c.receiverName)}</td>
            <td>${esc(c.senderAddress)}</td>
            <td>${esc(c.receiverAddress)}</td>
            <td>
                <span class="badge ${status.toLowerCase().replaceAll(" ", "-")}">
                    ${esc(status)}
                </span>
            </td>
            <td>${esc(c.bookingDate)}</td>
            <td class="btns">
                <button class="small ghost"
                    data-edit="${c.courierId}">Edit</button>

                <button class="small danger"
                    data-del="${c.courierId}">Delete</button>
            </td>
        `;

        tbody.appendChild(tr);
    });
}

// Get all couriers

async function loadAll() {
    try {
        const couriers = await request();
        render(couriers);
    } catch (e) {
        toast("Could not load couriers. Check server.");
        console.error(e);
    }
}

// Search by tracking number (frontend filtering)

async function searchCourier() {
    const tracking = $("searchTracking").value.trim().toLowerCase();

    try {
        const couriers = await request();

        const result = couriers.filter(c =>
            (c.trackingNumber || "").toLowerCase().includes(tracking)
        );

        render(result);
    } catch (e) {
        toast("Search failed");
        console.error(e);
    }
}

// Get courier by ID and edit

async function startEdit(id) {
    try {
        const c = await request("/" + id);

        if (!c) {
            toast("Courier not found");
            return;
        }

        $("courierId").value = c.courierId;
        $("trackingNumber").value = c.trackingNumber;
        $("senderName").value = c.senderName;
        $("receiverName").value = c.receiverName;
        $("senderAddress").value = c.senderAddress;
        $("receiverAddress").value = c.receiverAddress;
        $("courierStatus").value = c.courierStatus;
        $("bookingDate").value = c.bookingDate;

        $("formTitle").textContent = "Edit Courier #" + id;
        $("btnSave").textContent = "Save Changes";
        $("btnCancel").hidden = false;

        window.scrollTo({ top: 0, behavior: "smooth" });

    } catch (e) {
        toast("Could not load courier");
        console.error(e);
    }
}

// Delete courier

async function deleteCourier(id) {
    if (!confirm("Delete courier #" + id + "?")) return;

    try {
        await request("/" + id, {
            method: "DELETE"
        });

        toast("Courier deleted successfully");
        loadAll();

    } catch (e) {
        toast("Delete failed");
        console.error(e);
    }
}

// Reset form

function resetForm() {
    form.reset();

    $("courierId").value = "";

    $("bookingDate").value =
        new Date().toLocaleDateString("en-CA");

    $("formTitle").textContent = "New Courier";
    $("btnSave").textContent = "Add Courier";
    $("btnCancel").hidden = true;
}

// Add or update courier

form.addEventListener("submit", async e => {
    e.preventDefault();

    const id = $("courierId").value;

    const body = {
        trackingNumber: $("trackingNumber").value.trim(),
        senderName: $("senderName").value.trim(),
        receiverName: $("receiverName").value.trim(),
        senderAddress: $("senderAddress").value.trim(),
        receiverAddress: $("receiverAddress").value.trim(),
        courierStatus: $("courierStatus").value,
        bookingDate: $("bookingDate").value
    };

    try {
        await request(id ? "/" + id : "", {
            method: id ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        });

        toast(id ? "Courier updated" : "Courier added");

        resetForm();
        loadAll();

    } catch (e) {
        toast("Save failed. Check the server.");
        console.error(e);
    }
});

// Edit and delete buttons

tbody.addEventListener("click", e => {
    const edit = e.target.dataset.edit;
    const del = e.target.dataset.del;

    if (edit) startEdit(edit);
    if (del) deleteCourier(del);
});

// Search buttons

$("btnSearch").addEventListener("click", searchCourier);

$("searchTracking").addEventListener("keydown", e => {
    if (e.key === "Enter") searchCourier();
});

$("btnAll").addEventListener("click", () => {
    $("searchTracking").value = "";
    loadAll();
});

$("btnCancel").addEventListener("click", resetForm);

// Initial loading

resetForm();
loadAll();
