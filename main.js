// Toggle Sidebar
function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    if (sidebar.classList.contains("open")) {
        sidebar.classList.remove("open");
        setTimeout(() => {
            sidebar.style.display = "none";
        }, 300);
    } else {
        sidebar.style.display = "block";
        setTimeout(() => {
            sidebar.classList.add("open");
        }, 0);
    }
}

// Close sidebar if clicked outside
document.addEventListener("click", function (event) {
    const sidebar = document.getElementById("sidebar");
    const userIcon = document.querySelector(".user-icon");
    if (!sidebar.contains(event.target) && !userIcon.contains(event.target) && sidebar.classList.contains("open")) {
        sidebar.classList.remove("open");
        setTimeout(() => {
            sidebar.style.display = "none";
        }, 300);
    }
});

// Chatbot responses
const responses = {
    "tractor": "A small farm needs a tractor with 20-50 horsepower for tasks like plowing and tilling. Popular brands are John Deere and Kubota.",
    "maintain": "To keep your tractor running smoothly, change the oil, check filters,and keep the tires inflated.",
    "harvester": "A harvester is used to gather crops. A combine is a type of harvester that does multiple tasks like cutting and separating grains.",
    "plow": "Choose the right plow based on your soil type. For breaking new ground, use a moldboard plow. For deeper tilling, try a chisel plow.",
    "safety": "Always follow safety instructions for your machinery. Wear protective gear and keep others at a safe distance.",
    "baler": "A baler compresses crops like hay into bundles for easy handling and storage.",
    "rent": "Yes, renting machinery is a cost-effective option for seasonal tasks.",
    "efficiency": "Keep your machinery in top shape by maintaining it regularly and upgrading to fuel-efficient models.",
    "attachments": "Tractors can be fitted with tools like plows and mowers to help with various farm tasks.",
    "troubleshoot": "Common combine issues include blockages and grain loss. Check settings and inspect belts and chains.",
    "unrelated": "Please ask about farming-related questions or contact support for other inquiries."
};

function toggleChat() {
    const chatArea = document.getElementById('chat-area');
    chatArea.style.display = chatArea.style.display === 'none' || chatArea.style.display === '' ? 'flex' : 'none';
    if (chatArea.style.display === 'flex') {
        document.getElementById('chat-log').innerHTML = '<div class="bot-message">Ask question here</div>';
        document.getElementById('user-input').placeholder = 'Text here';
    }
}

function sendMessage() {
    const userInput = document.getElementById('user-input').value.trim().toLowerCase();
    if (userInput === "") return;
    addMessageToLog(userInput, 'user-message');

    let response = responses["unrelated"];
    for (let keyword in responses) {
        if (userInput.includes(keyword)) {
            response = responses[keyword];
            break;
        }
    }
    addMessageToLog(response, 'bot-message');
    document.getElementById('user-input').value = '';
}

function addMessageToLog(message, className) {
    const chatLog = document.getElementById('chat-log');
    const newMessage = document.createElement('div');
    newMessage.className = className;
    newMessage.innerText = message;
    chatLog.appendChild(newMessage);
    chatLog.scrollTop = chatLog.scrollHeight;
}

// Chat close button logic
document.addEventListener('click', function(event) {
    const chatArea = document.getElementById('chat-area');
    const chatButton = document.querySelector('.chat-bot button');
    if (!chatArea.contains(event.target) && !chatButton.contains(event.target) && chatArea.style.display === 'flex') {
        chatArea.style.display = 'none';
    }
});

document.getElementById('close-chat').addEventListener('click', function() {
    const chatArea = document.getElementById('chat-area');
    chatArea.style.display = 'none';
});

document.getElementById('user-input').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
});

// Suggestions and search logic
const suggestions = [
    "tractor with trolley",
    "corn seeder",
    "baler",
    "cultivator",
    "disk-harrow",
    "forklift",
    "ground nut harvester",
    "ground drill",
    "sprayers",
    "standard buckets",
    "dozer",
    "tractor rotavator",
    "harvester"
];

const urlMapping = {
    "tractor with trolley": "http://localhost/farm/login/Interface/mac1_tractor/tractor.html",
    "corn seeder": "http://localhost/farmlogin/Interface/mac7_corn_seeder/corn.html",
    "baler": "http://localhost/farm/machines/mac5_baler/baler.html",
    "cultivator": "http://localhost/farm/login/Interface/mac2_cultivator/cultivator.html",
    "disk-harrow": "http://localhost/farm/machines/mac8_disc-harrow/disc.html",
    "forklift": "http://localhost/farm/machines/mac9_forklifts/forklift.html",
    "ground nut harvester": "http://localhost/farm/machines/mac10_Groundnut/groundnut.html",
    "ground drill": "http://localhost/farm/machines/mac13_grounddrill/ground_drill.html",
    "sprayers": "http://localhost/farm/machines/mac6_sprayers/sprayes.html",
    "standard buckets": "http://localhost/farm/machines/mac11_standard-bucket/srdbucket.html",
    "dozer": "http://localhost/farm/machines/mac3_dozer/dozer.html",
    "tractor rotavator": "http://localhost/farm/machines/mac12_tractorrotavator/rotavator.html",
    "harvester": "http://localhost/farm/machines/mac4_harvester/harvester.html"
};

const searchInput = document.getElementById('search-input');
const suggestionsList = document.getElementById('suggestions-list');
const searchIcon = document.querySelector('.search-icon');

function showSuggestions(inputValue) {
    suggestionsList.innerHTML = '';
    if (inputValue) {
        const filteredSuggestions = suggestions.filter(item =>
            item.toLowerCase().includes(inputValue.toLowerCase())
        );
        if (filteredSuggestions.length > 0) {
            filteredSuggestions.forEach(suggestion => {
                const li = document.createElement('li');
                li.textContent = suggestion;
                li.onclick = () => selectSuggestion(suggestion);
                suggestionsList.appendChild(li);
            });
        } else {
            const li = document.createElement('li');
            li.textContent = "Not Found";
            li.style.color = "white";
            suggestionsList.appendChild(li);
        }
        suggestionsList.style.display = 'block';
    } else {
        suggestionsList.style.display = 'none';
    }
}

function selectSuggestion(suggestion) {
    const url = urlMapping[suggestion.toLowerCase()];
    if (url) {
        window.location.href = url;
    } else {
        showNotFoundInSuggestions();
    }
}

function handleSearch() {
    const inputValue = searchInput.value.trim().toLowerCase();
    const suggestion = suggestions.find(sug => sug.toLowerCase() === inputValue);
    if (suggestion) {
        const url = urlMapping[suggestion.toLowerCase()];
        if (url) {
            window.location.href = url;
        } else {
            showNotFoundInSuggestions();
        }
    } else {
        showNotFoundInSuggestions();
    }
}

function showNotFoundInSuggestions() {
    suggestionsList.innerHTML = '';
    const li = document.createElement('li');
    li.textContent = "Not Found";
    li.style.color = "white";
    suggestionsList.appendChild(li);
    suggestionsList.style.display = 'block';
}

searchIcon.addEventListener('click', handleSearch);

// Hide suggestion list if clicked outside
document.addEventListener('click', (event) => {
    const isClickInside = searchInput.contains(event.target) || suggestionsList.contains(event.target);
    if (!isClickInside) {
        searchInput.value = '';
        suggestionsList.style.display = 'none';
    }
});

searchInput.addEventListener('click', (event) => {
    event.stopPropagation();
});

// Smooth scroll for internal anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Help form submission
document.getElementById('help-form').onsubmit = function(event) {
    event.preventDefault();
    const sentMessage = document.getElementById('sent-message');
    sentMessage.style.display = 'block';
    setTimeout(() => {
        sentMessage.style.display = 'none';
    }, 3000);
    document.getElementById('help-form').reset();
} 
