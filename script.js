
document.addEventListener("DOMContentLoaded", function () {

    const signupForm = document.getElementById("signupForm");

    if (signupForm) {
        signupForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const employeeID =
                document.getElementById("employeeID").value;

            const email =
                document.getElementById("email").value;

            const password =
                document.getElementById("password").value;

            // Save demo account details locally
            localStorage.setItem("employeeID", employeeID);
            localStorage.setItem("email", email);

            // Password deliberately not stored in this prototype

            window.location.href = "dashboard.html";
        });
    }

});
