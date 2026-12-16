const form = document.getElementById("profileForm");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const bio = document.getElementById("bio").value.trim();
    const image_url = document.getElementById("image_url").value.trim();

    const message = document.getElementById("message");
    const profileCard = document.getElementById("profileCard");

    message.textContent = "Creating your profile...";
    message.style.color = "blue";

    profileCard.hidden = true;

    try {

        // Send data to Flask backend
        const response = await fetch("/profile", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: name,
                bio: bio,
                image_url: image_url
            })

        });

        // Receive JSON response
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Something went wrong");
        }

        // Display profile information
        document.getElementById("profileName").textContent =
            result.profile.name;

        document.getElementById("profileBio").textContent =
            result.profile.bio;

        const profileImage = document.getElementById("profileImage");

        profileImage.src = result.profile.image_url;

        profileImage.onerror = function() {
            message.textContent = "Profile created, but the image could not load.";
            message.style.color = "orange";
        };

        profileCard.hidden = false;

        message.textContent = result.message;
        message.style.color = "green";

    }

    catch (error) {

        message.textContent = error.message;
        message.style.color = "red";

    }

});
