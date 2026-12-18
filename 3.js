
// Default Settings Object
const defaults = {
    theme: "light",
    language: "English",
    notifications: true,

    display: {
        sidebar: true,
        fontSize: 14,
        color: "black"
    }
};

// User Settings Object
const userSettings = {
    theme: "dark",
    notifications: false,

    display: {
        fontSize: 18,
        color: "blue"
    }
};


// Merge Two Objects
const mergedSettings = {
    ...defaults,
    ...userSettings,

    display: {
        ...defaults.display,
        ...userSettings.display
    }
};

// Show Original Objects and Merged Object
const result = {
    originalDefaults: defaults,
    originalUserSettings: userSettings,
    mergedSettings: mergedSettings
};

// Display in Browser
document.getElementById("output").textContent =
    JSON.stringify(result, null, 2);

// Console Output
console.log("Original Defaults:", defaults);

console.log("Original User Settings:", userSettings);

console.log("Merged Settings:", mergedSettings);

// Check Original Objects Unchanged
console.log(
    "Original Objects Unchanged:",
    defaults.theme === "light" &&
    defaults.display.fontSize === 14 &&
    userSettings.theme === "dark" &&
    userSettings.display.fontSize === 18
);
