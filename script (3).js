function showAlert(){

    const alerts = [
        "Failed Login Attempt",
        "Suspicious IP Detected",
        "Malware Signature Found",
        "Port Scan Detected",
        "Firewall Blocked Connection"
    ];

    let randomAlert = alerts[Math.floor(Math.random()*alerts.length)];

    let li = document.createElement("li");
    li.innerHTML = randomAlert + " - " + new Date().toLocaleTimeString();

    document.getElementById("alertList").appendChild(li);
}