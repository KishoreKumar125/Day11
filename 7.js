function deepEqual(a, b) {

    // Check whether both values are exactly equal
    if (a === b) {
        return true;
    }

    // Check null and data types
    if (
        a === null ||
        b === null ||
        typeof a !== "object" ||
        typeof b !== "object"
    ) {
        return false;
    }

    // Check whether both are arrays
    if (Array.isArray(a) !== Array.isArray(b)) {
        return false;
    }

    // Get object keys
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);

    // Check number of keys
    if (keysA.length !== keysB.length) {
        return false;
    }

    // Compare every key and value
    return keysA.every(key =>
        Object.hasOwn(b, key) &&
        deepEqual(a[key], b[key])
    );
}


// Test 1: Same objects
const obj1 = {
    name: "Kishore",
    age: 20,
    address: {
        city: "Salem"
    }
};

const obj2 = {
    name: "Kishore",
    age: 20,
    address: {
        city: "Salem"
    }
};


// Test 2: Different objects
const obj3 = {
    name: "Kishore",
    age: 20
};

const obj4 = {
    name: "Kishore",
    age: 21
};


// Test 3: Same arrays
const arr1 = [10, 20, [30, 40]];
const arr2 = [10, 20, [30, 40]];


// Test 4: Different arrays
const arr3 = [10, 20, 30];
const arr4 = [10, 20, 40];


// Display results
const results = `
TEST 1 - Same Objects:
${deepEqual(obj1, obj2)}

TEST 2 - Different Objects:
${deepEqual(obj3, obj4)}

TEST 3 - Same Arrays:
${deepEqual(arr1, arr2)}

TEST 4 - Different Arrays:
${deepEqual(arr3, arr4)}
`;

document.getElementById("output").textContent = results;

console.log("Same Objects:", deepEqual(obj1, obj2));
console.log("Different Objects:", deepEqual(obj3, obj4));
console.log("Same Arrays:", deepEqual(arr1, arr2));
console.log("Different Arrays:", deepEqual(arr3, arr4));