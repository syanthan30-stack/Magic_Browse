// Views
let viewSignIn = document.getElementById('view_SignIn');
let viewStep1 = document.getElementById('view_CreateStep1');
let viewStep2 = document.getElementById('view_CreateStep2');
//inputs
let signin_email = document.getElementById('signin_email');
let signin_password = document.getElementById('signin_password');
let signup_email = document.getElementById('signup_email');
let signup_confirm_email = document.getElementById('signup_confirm_email');
let signup_password = document.getElementById('signup_password');
let confirm_password = document.getElementById('confirm_password');
//buttons
let btnGoToCreate = document.getElementById('CreateNewAccount');
let btnNext = document.getElementById('nextPage');
let btnSignIn = document.getElementById('SignIn');
let btnFinalCreate = document.getElementById('CreateAccount');

function switchView(currentView, nextView) {
    currentView.classList.remove('active');
    currentView.classList.add('slide-left');

    if(nextView) {
        nextView.classList.remove('slide-left');
        nextView.classList.add('active');
    }
}

btnGoToCreate.addEventListener('click', function(e) {
    e.preventDefault();
    switchView(viewSignIn, viewStep1);
});

let textFirstname = document.getElementById('textFirstname');
btnNext.addEventListener('click', function(e) {
    e.preventDefault();
    
    if(textFirstname.value.trim() === "") {
        alert("Please enter your First Name");
        return;
    }

    switchView(viewStep1, viewStep2);
});

btnSignIn.addEventListener('click', function(e) {
    e.preventDefault();

    if(signin_email.value.trim() === "" || signin_password.value.trim() === ""){
        alert("Please enter valid credentials.");
        return;
    }
    if(!signin_email.value.trim().endsWith("@smb.in")) {
        alert("Please enter a valid SMB email address.");
        return;
    }
});

// ... (Your existing variable declarations remain the same) ...

// --- 1. SIGN IN LOGIC (Updated to Fetch & Validate) ---
btnSignIn.addEventListener('click', function(e) {
    e.preventDefault();
    
    const email = signin_email.value.trim();
    const password = signin_password.value.trim();

    // Basic Validation
    if(email === "" || password === ""){
        alert("Please enter valid credentials.");
        return;
    }

    // A. FETCH DATA: Try to get the user from Local Storage
    const storedUserJSON = localStorage.getItem(email);

    // B. VALIDATE: Check if user exists
    if (!storedUserJSON) {
        alert("This SMB email is not registered. Please create an account.");
        return;
    }

    // Convert the string back into a JavaScript Object
    const storedUser = JSON.parse(storedUserJSON);

    // C. VALIDATE: Check if passwords match
    if (storedUser.password === password) {
        alert("Welcome back, " + storedUser.firstName + "! Signed in successfully.");
        // Here you would typically redirect to a dashboard
        window.location.href = "search_engine.html"; 
    } else {
        alert("Incorrect password. Please try again.");
    }
});


//(Your existing btnGoToCreate and btnNext listeners remain the same)

// 2. CREATE ACCOUNT LOGIC (Updated to Store Data)
btnFinalCreate.addEventListener('click', function(e) {
    e.preventDefault();

    const emailVal = signup_email.value.trim();
    const confirmEmailVal = signup_confirm_email.value.trim();
    const passVal = signup_password.value;
    const confirmPassVal = confirm_password.value;
    // We also want to save the First Name collected in Step 1
    const firstNameVal = textFirstname.value.trim(); 

    // Basic Validation
    if(emailVal === "" || passVal === "") {
        alert("Please fill in all fields.");
        return;
    }
    if(emailVal !== confirmEmailVal){
        alert("SMB Email addresses do not match.");
        return;
    }
    if(passVal.length < 12 || !/[!@#$%^&*]/.test(passVal) || !/[0-9]/.test(passVal) || !/[A-Z]/.test(passVal)){
        alert("Password must be at least 12 characters long and include at least one number, one special character, and one uppercase letter.");
        return;
    }

    if(passVal !== confirmPassVal){
        alert("Passwords do not match.");
        return;
    }

    // A. CHECK DUPLICATE: Check if this email already exists
    if (localStorage.getItem(emailVal)) {
        alert("A user with this SMB email already exists!");
        return;
    }

    // B. PREPARE DATA: Create a user object
    const userObject = {
        firstName: firstNameVal,
        email: emailVal,
        password: passVal
    };

    // C. STORE DATA: Save to Local Storage
    // We use JSON.stringify because localStorage only saves strings
    localStorage.setItem(emailVal, JSON.stringify(userObject));

    alert("Account successfully created! You can now sign in.");
    
    viewStep2.classList.remove('active');
    viewStep2.classList.add('slide-left');

    viewSignIn.classList.remove('slide-left');
    viewSignIn.classList.add('active');
});