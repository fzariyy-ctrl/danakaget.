function startHack() {
    const terminal = document.getElementById("terminal");
    const lines = [
        "Connecting to server...",
        "Bypassing firewall...",
        "Decrypting data...",
        "Access granted.",
        "Welcome, User."
    ];

    let i = 0;

    function typeLine() {
        if (i < lines.length) {
            terminal.innerHTML += lines[i] + "<br>";
            i++;
            setTimeout(typeLine, 800);
        }
    }

    typeLine();
}