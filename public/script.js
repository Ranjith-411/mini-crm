const API = "http://localhost:5000/api/leads";

async function fetchLeads() {
    const res = await fetch(API);
    const leads = await res.json();
    
    const table = document.getElementById("leadTable");
    table.innerHTML = "";

    leads.forEach(lead => {
        table.innerHTML += `
            <tr>
                <td>${lead.name}</td>
                <td>${lead.email}</td>
                <td>${lead.source}</td>
                <td>
                    <select onchange="updateStatus('${lead._id}', this.value)">
                        <option ${lead.status=="New"?"selected":""}>New</option>
                        <option ${lead.status=="Contacted"?"selected":""}>Contacted</option>
                        <option ${lead.status=="Converted"?"selected":""}>Converted</option>
                    </select>
                </td>
                <td>${lead.notes}</td>
                <td>
                    <button onclick="deleteLead('${lead._id}')">Delete</button>
                </td>
            </tr>
        `;
    });
}

async function addLead() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const source = document.getElementById("source").value;
    const notes = document.getElementById("notes").value;

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, source, notes })
    });

    fetchLeads();
}

async function updateStatus(id, status) {
    await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
    });

    fetchLeads();
}

async function deleteLead(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    fetchLeads();
}

fetchLeads();
