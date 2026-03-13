// ================= REGISTER USER =================

document.getElementById("registerForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const user = {
        name: name,
        email: email,
        password: password
    };

    try {

        const response = await fetch("http://localhost:8082/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        const result = await response.text();
        alert(result);

    } catch (error) {
        console.error(error);
        alert("Server not reachable");
    }

});



// ================= LOGIN USER =================

document.getElementById("loginForm").addEventListener("submit", async function (e) {

    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const loginData = {
        email: email,
        password: password
    };

    try {

        const response = await fetch("http://localhost:8082/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(loginData)
        });

        const result = await response.text();
        alert(result);

    } catch (error) {
        console.error(error);
        alert("Server not reachable");
    }

});



// ================= DELETE USER BY ID =================

async function deleteUser() {

    const id = document.getElementById("deleteId").value;

    if (!id) {
        alert("Please enter ID");
        return;
    }

    try {

        const response = await fetch("http://localhost:8082/delete/" + id, {
            method: "DELETE"
        });

        const result = await response.text();
        alert(result);

    } catch (error) {
        console.error(error);
        alert("Server not reachable");
    }

}