const memberContainer = document.getElementById("memberContainer");
const availableCount = document.getElementById("availableCount");
const errorMessage = document.getElementById("errorMessage");

let members = [];

async function loadMembers() {
    try {
        const response = await fetch("/members");

        if (!response.ok) {
            throw new Error("Failed to load members");
        }

        members = await response.json();

        displayMembers();

    } catch (error) {
        errorMessage.textContent = error.message;
    }
}

function displayMembers() {
    memberContainer.innerHTML = "";

    members.forEach(member => {

        const card = document.createElement("div");

        card.className = member.available
            ? "card available"
            : "card unavailable";

        card.innerHTML = `
            <h3>${member.name}</h3>
            <p>${member.role}</p>

            <div class="status">
                ${member.available ? "Available" : "Not Available"}
            </div>

            <label>
                <input
                    type="checkbox"
                    class="toggle"
                    ${member.available ? "checked" : ""}
                >
                Available
            </label>
        `;

        const toggle = card.querySelector(".toggle");

        toggle.addEventListener("change", () => {
            updateAvailability(member, toggle);
        });

        memberContainer.appendChild(card);
    });

    updateCount();
}

function updateCount() {
    const count = members.filter(
        member => member.available
    ).length;

    availableCount.textContent = count;
}

async function updateAvailability(member, toggle) {

    const newValue = toggle.checked;

    // Prevent multiple requests
    toggle.disabled = true;

    errorMessage.textContent = "";

    try {
        const response = await fetch(
            `/members/${member.id}`,
            {
                method: "PATCH",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    available: newValue
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Update failed");
        }

        // Update local data only after server confirmation
        member.available = result.available === 1 ||
                           result.available === true;

        displayMembers();

    } catch (error) {

        // Restore previous toggle state
        toggle.checked = member.available;

        errorMessage.textContent =
            "Error: " + error.message;

    } finally {
        toggle.disabled = false;
    }
}

// Load data when page opens
loadMembers();