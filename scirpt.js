let allUsers = [];

fetch("https://jsonplaceholder.typicode.com/users")
.then(response => response.json())
.then(data => {

    allUsers = data;
    displayUsers(allUsers);

})
.catch(error => {
    document.getElementById("users").innerText =
        "Unable to load users.";
});

function displayUsers(users) {

    const container = document.getElementById("users");

    container.innerHTML = "";

    if (users.length === 0) {
        container.innerHTML = "No users found!";
        return;
    }

    users.forEach(user => {

        container.innerHTML += `
            <div class="user-card">
                <h2>${user.name}</h2>
                <p>${user.email}</p>
                <p>${user.address.city}</p>
            </div>
        `;

    });
}

document.getElementById("search").addEventListener("input", function() {

    const value = this.value.toLowerCase();

    const filteredUsers = allUsers.filter(user =>
        user.name.toLowerCase().includes(value)
    );

    displayUsers(filteredUsers);

});