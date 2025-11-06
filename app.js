var firebaseConfig = {
  apiKey: "AIzaSyAQUnHFjIxPs_DbkNVFNkeUk3FyvuXDdhc",
  authDomain: "client-web-site-login-signup.firebaseapp.com",
  projectId: "client-web-site-login-signup",
  storageBucket: "client-web-site-login-signup.firebasestorage.app",
  messagingSenderId: "186873759279",
  appId: "1:186873759279:web:e7363ebf279a07038068da",
  measurementId: "G-EQ32C1CX4N"
};

//  Initialize Firebase
var app =  firebase.initializeApp(firebaseConfig);
var auth = firebase.auth();
var database = firebase.database();


// SIGNUP 
document.addEventListener("DOMContentLoaded", function () {

    var nameInput = document.getElementById("name");
    var emailInput = document.getElementById("email");
    var passwordInput = document.getElementById("password");
    var signupBtn = document.getElementById("signupBtn");

    if (signupBtn) {
        signupBtn.addEventListener("click", function (e) {

            e.preventDefault();

            var name = nameInput.value;
            var email = emailInput.value;
            var password = passwordInput.value;

            if (!name || !email || !password) {
                alert("Please fill in all fields.");
                return;
            }

            auth.createUserWithEmailAndPassword(email, password)
            .then((userCredential) => {
                var user = userCredential.user;

                //  Save user data on Signup
                database.ref("users/" + user.uid).set({
                    name: name,
                    email: email
                });

                alert("Signup successful!");
                window.location.href = "index.html";
            })
            .catch((error) => {
                alert(error.message);
            });

        });
    }
});


//  lOGIN in Database
document.addEventListener("DOMContentLoaded", function () {

    var emailInput = document.getElementById("email");
    var passwordInput = document.getElementById("password");
    var loginBtn = document.getElementById("loginBtn");

    if (loginBtn) {
        loginBtn.addEventListener("click", function (e) {

            e.preventDefault();

            var email = emailInput.value;
            var password = passwordInput.value;

            if (!email || !password) {
                alert("Please enter both email and password.");
                return;
            }

            auth.signInWithEmailAndPassword(email, password)
            .then((userCredential) => {
                var user = userCredential.user;

                // lOGIN info in database
                database.ref("logins/" + user.uid).push({
                    email: email,
                    loginTime: new Date().toString()
                });

                alert("Login successful!");
                window.location.href = "index.html";
            })
            .catch((error) => {
                alert("Error: plz Signup first !");
            });

        });
    }
});
