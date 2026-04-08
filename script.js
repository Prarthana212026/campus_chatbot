function sendMessage() {
    let input = document.getElementById("user-input");
    let message = input.value;

    if (message === "") return;

    let chatBox = document.getElementById("chat-box");

    // Show user message
    chatBox.innerHTML += `<p class="user">${message}</p>`;

    // Simple bot response
    let reply = getBotReply(message);

    // Show bot reply
    chatBox.innerHTML += `<p class="bot">${reply}</p>`;

    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotReply(msg) {
    msg = msg.toLowerCase();

    if (msg.includes("admission")) {
        return "Admissions start in June.";
    } else if (msg.includes("fees")) {
        return "Please check the accounts section which is located in left side of the main block.";
    } else if (msg.includes("courses")) {
        return "We offer BE and MBA,BE include ISE,CSE,CSD and IOT and many more branches.";
    } else if (msg.includes(" clg")) {
        return "The name of the college is Alvas institute of engineering and technology.";
    } else if (msg.includes(" library")) {
        return "library is located in front of the college.";
    } else if (msg.includes("alvas clg location")) {
        return "AIET located in Shobavana,Mijar";    
    } else  {
        return "Sorry, I don't understand. Please ask about campus info.";
    }
}