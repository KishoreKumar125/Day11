
const user = {
    name: "Kishore",
    role: "Web Developer",
    city: "Salem",
    skills: ["HTML", "CSS", "JavaScript"]
};


function createUserCard(user) {

  
    const {
        name = "Guest",
        role = "Student",
        city = "Unknown",
        skills = ["No skills available"]
    } = user;

    const card = `
        <div style="border: 2px solid black; padding: 20px; width: 300px; border-radius: 10px;">

            <h2>${name}</h2>

            <p><b>Role:</b> ${role}</p>

            <p><b>City:</b> ${city}</p>

            <p><b>Skills:</b> ${skills.join(", ")}</p>

        </div>
    `;

    // Print Card
    document.getElementById("userCard").innerHTML = card;

    console.log(card);
}

// Function Call
createUserCard(user);