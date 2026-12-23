"use strict";

const syncButton = document.getElementById("syncButton");
const sendRequestButton = document.getElementById("sendRequestButton");
const interceptButton = document.getElementById("interceptButton");
const targetUserIdInput = document.getElementById("targetUserId");
const authTokenInput = document.getElementById("authToken");
const statusText = document.getElementById("statusText");
const authDot = document.getElementById("authDot");
const authStatusText = document.getElementById("authStatusText");

const runtime = (typeof browser !== 'undefined') ? browser.runtime : chrome.runtime;

function checkStatus() {
    runtime.sendMessage({ action: "getStatus" }, response => {
        if (response && response.ok) {
            authDot.className = "status-dot green";
            authStatusText.textContent = "Roblox Tab Synced";
        } else {
            authDot.className = "status-dot red";
            authStatusText.textContent = "Open roblox.com tab";
        }
    });
}

runtime.sendMessage({ action: "getToken" }, response => {
    if (response && response.success && response.token) {
        authTokenInput.value = response.token;
    }
});

syncButton.addEventListener("click", checkStatus);

interceptButton.addEventListener("click", () => {
    runtime.sendMessage({ action: "getToken" }, response => {
        if (response && response.success && response.token) {
            authTokenInput.value = response.token;
            statusText.textContent = "Success! Security token populated into input.";
        } else {
            statusText.textContent = "No token found yet. Ensure you are signed into roblox.com, then click Intercept again.";
        }
    });
});

sendRequestButton.addEventListener("click", async () => {
    const targetUserId = targetUserIdInput.value.trim();
    const securedToken = authTokenInput.value.trim();

    if (!targetUserId) {
        statusText.textContent = "Please enter a valid User ID.";
        return;
    }

    statusText.textContent = `Sending friend request to ID: ${targetUserId}...`;
    sendRequestButton.disabled = true;

    runtime.sendMessage({
        action: "sendFriendRequest",
        payload: { targetUserId, boundAuthToken: securedToken }
    }, response => {
        sendRequestButton.disabled = false;
        if (runtime.lastError) {
            statusText.textContent = "Error: " + runtime.lastError.message;
            return;
        }
        if (response && response.success) {
            statusText.textContent = `Success! Friend request sent by ${response.username} to user ${targetUserId}.`;
            targetUserIdInput.value = "";
        } else {
            statusText.textContent = "Error: " + (response?.error || "Failed to send request.");
        }
    });
});

checkStatus();
