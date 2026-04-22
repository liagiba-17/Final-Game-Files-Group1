function saveUsername() {
    let username = document.forms["playerForm"]["username"].value.trim();

    // The regex remains the same to keep your security rules
    const regex = /^(?=.*[a-z])(?=.*[A-Z])[a-zA-Z0-9_]{8,}$/;

    if (username === "") {
        alert("⚠️ Username is required!");
        return;
    }

    if (!regex.test(username)) {
        // Restored your original detailed "pazzass" message
        alert("❌ Invalid username!\n\nRequirements:\n- At least 8 characters\n- At least 1 uppercase letter\n- At least 1 lowercase letter\n- Only letters, numbers, underscore (_)");
        return;
    }

    localStorage.setItem("username", username);
    alert("✅ Username saved! Good luck.");
    window.location.href = "difficulty.html";
}