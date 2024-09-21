// Array of orchid names and locations (provinces)
const orchids = [
    {
        name: "Amerorchis rotundifolia",
        location: "Newfoundland, New Brunswick, Quebec, Ontario, Manitoba, Saskatchewan, Alberta, British Columbia, Yukon, Northwest Territories"
    },
    {
        name: "Aplectrum hyemale",
        location: "Quebec, Ontario"
    },
    {
        name: "Arethusa bulbosa",
        location: "Newfoundland, Nova Scotia, Prince Edward Island, New Brunswick, Quebec, Ontario, Manitoba, Saskatchewan"
    },
    {
        name: "Calopogon tuberosus",
        location: "Newfoundland, Nova Scotia, Prince Edward Island, New Brunswick, Quebec, Ontario, Manitoba"
    },
    {
        name: "Calypso bulbosa",
        location: "Newfoundland, New Brunswick, Quebec, Ontario, Manitoba, Saskatchewan, Alberta, British Columbia, Yukon, Northwest Territories"
    },
    {
        name: "Cephalanthera austinae",
        location: "British Columbia"
    },
    {
        name: "Coeloglossum viride var. virescens",
        location: "Newfoundland, Nova Scotia, New Brunswick, Quebec, Ontario, Manitoba, Saskatchewan, Alberta, British Columbia, Yukon, Northwest Territories"
    },
    {
        name: "Corallorhiza maculata",
        location: "Newfoundland, Nova Scotia, Prince Edward Island, New Brunswick, Quebec, Ontario, Manitoba, Saskatchewan, Alberta, British Columbia"
    },
    {
        name: "Corallorhiza mertensiana",
        location: "British Columbia"
    },
    {
        name: "Corallorhiza odontorhiza",
        location: "Ontario"
    },
    {
        name: "Corallorhiza striata",
        location: "Quebec, Ontario, Manitoba, Saskatchewan, Alberta, British Columbia"
    },
    {
        name: "Corallorhiza trifida",
        location: "Newfoundland, Nova Scotia, Prince Edward Island, New Brunswick, Quebec, Ontario, Manitoba, Saskatchewan, Alberta, British Columbia, Yukon, Northwest Territories"
    },
    {
        name: "Cypripedium acaule",
        location: "Newfoundland, Nova Scotia, Prince Edward Island, New Brunswick, Quebec, Ontario, Manitoba, Saskatchewan, Alberta, Northwest Territories"
    },
    {
        name: "Cypripedium arietinum",
        location: "Nova Scotia, Quebec, Ontario, Manitoba, Saskatchewan"
    },
    {
        name: "Cypripedium candidum",
        location: "Ontario, Manitoba, Saskatchewan"
    }
];

// Function to show the popup with orchid names
function showPopup(results) {
    const popupContent = document.getElementById("popupContent");
    popupContent.innerHTML = results.length > 0 ? results.map(o => `<p>${o.name}</p>`).join('') : "<p>No results found.</p>";
    document.getElementById("popup").classList.remove("hidden");
}

// Function to search orchids by name
function searchOrchid() {
    const input = document.getElementById("searchInput").value.trim();

    // Validate input length
    if (input.length > 20) {
        alert("Error: Input must not exceed 20 characters.");
        return;
    }

    const regex = /^[A-Za-z\s]+$/; // Only letters and spaces
    if (!regex.test(input)) {
        alert("Error: Input must contain only letters A-Z.");
        return;
    }

    // Find all matching orchids
    const matchingOrchids = orchids.filter(o => o.name.toLowerCase().includes(input.toLowerCase()));

    // Show results in popup
    showPopup(matchingOrchids.slice(0, 5));
}

// Function to show orchids in selected province
function showOrchidsInProvince() {
    const selectedProvince = document.getElementById("provinceSelect").value;
    const orchidsInProvince = orchids.filter(o => o.location.includes(selectedProvince));
    
    // Show results in popup
    showPopup(orchidsInProvince.slice(0, 5));
}

// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", function() {
    // Close popup
    document.getElementById("closePopup").addEventListener("click", function() {
        document.getElementById("popup").classList.add("hidden");
    });

    // Event listeners for buttons
    document.getElementById("searchButton").addEventListener("click", searchOrchid);
    document.getElementById("provinceButton").addEventListener("click", showOrchidsInProvince);
    document.getElementById("searchInput").addEventListener("keypress", function(event) {
        if (event.key === "Enter") {
            searchOrchid();
        }
    });
});