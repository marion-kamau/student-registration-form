//Reading the form values with Javascript (.querySelector())
const nameInput = document.querySelector("#fullname");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const messageInput = document.querySelector("#message");
const form = document.querySelector("#registration-form");
const submissionList = document.querySelector("#submission-list");

//Reading the preview values with Javascript 
const previewName = document.querySelector("#preview-name");
const previewEmail = document.querySelector("#preview-email");
const previewPassword = document.querySelector("#preview-password");
const previewMessage = document.querySelector("#preview-message");

//Array that will hold objects
const submissions = [];

function updatePreview() {
    previewName.textContent = nameInput.value;
    previewEmail.textContent = emailInput.value;
    previewMessage.textContent = messageInput.value;
}

nameInput.addEventListener("input", updatePreview);
emailInput.addEventListener("input", updatePreview);
passwordInput.addEventListener("input", updatePreview);
messageInput.addEventListener("input", updatePreview);

//Function to validate the name (It should contaion atleast 3 caharacters)
function isValidName(value) {
    return value.trim().length >= 3;
}

//Function to validate email
function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

//Function to validate password (Password conatins atleast six characters)
function isValidPassword(value) {
    return value.length >= 6;
}

//Function to validate email (Should have atleast 10 characters)
function isValidMessage(value) {
    return value.trim().length === 0 || value.trim().length >= 10;
}

function createErrorElement(input) {
    const errorElement = document.createElement("small");//Creates a new HTML element
    errorElement.className = "error-message";//Name of the class of the new HTML element added
    input.insertAdjacentElement("afterend", errorElement);//Places a new elemnt immediatelly after the input field
    return errorElement;
}

//Error element for each field
const nameError = createErrorElement(nameInput);
const emailError = createErrorElement(emailInput);
const passwordError = createErrorElement(passwordInput);
const messageError = createErrorElement(messageInput);

function showFieldError(input, errorElement, message) {
    errorElement.textContent = message;//Displays the error message beside the field
    input.classList.add("error");//Adds the existing CSS class to the input
    input.classList.remove("success");//Removes the sucess class if the field prevoiusly passed validation
}
function showFieldSuccess(input, errorElement) {
    errorElement.textContent = "";//Clears the error message and applies sucess class
    input.classList.remove("error");
    input.classList.add("success");
}

//Function to validate the name
function validateName() {
    const name = nameInput.value.trim();//Reads the name
    if (!isValidName(name)) {//Checks whether tha name is valid 
        //Displays an error if invalid
        showFieldError(nameInput,nameError,"Name must contain at least 3 characters.");
        return false;//Returns false if validation fails
    }
    showFieldSuccess(nameInput, nameError);
    return true;//Returns true if validation succeeds
}

//Function to validate the email
function validateEmail() {
    const email = emailInput.value.trim();
    if (!isValidEmail(email)) {
        showFieldError(emailInput,emailError,"Please enter a valid email address.");
         return false;
    }
    showFieldSuccess(emailInput, emailError);
    return true;
}

//Function to validate the password
function validatePassword() {
    const password = passwordInput.value;

    if (!isValidPassword(password)) {
        showFieldError(passwordInput,passwordError,"Password must contain at least 6 characters.");
        return false;
    }
    showFieldSuccess(passwordInput, passwordError);
    return true;
}

//Function to validate the message
function validateMessage() {
    const message = messageInput.value.trim();
    if (!isValidMessage(message)) {
        showFieldError(messageInput, messageError,"Short bio must contain at least 10 characters.");
        return false;
    }
    showFieldSuccess(messageInput, messageError);
    return true;
}
//Disables the browsers automatic validation so that js diplays custom error message beside the fields
form.noValidate = true;



function renderSubmissions() {
    submissionList.textContent = "";// Clear the existing list
    submissions.forEach(function(submission) {// Go through every submission
        const listItem = document.createElement("li"); // Create a new list item
        // Display the submission details
        listItem.textContent =`Name: ${submission.name} | `+`Email: ${submission.email} | `+`Bio: ${submission.message}`;
         // Add the list item to the ul
        submissionList.appendChild(listItem);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();
    const nameIsValid = validateName();
    const emailIsValid = validateEmail();
    const passwordIsValid = validatePassword();
    const messageIsValid = validateMessage();
    if (!nameIsValid ||!emailIsValid ||!passwordIsValid ||!messageIsValid)
         {
        return;//Stops the process if validation is invalid
        }

        const submission = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            message: messageInput.value.trim()
        };
        submissions.push(submission);//Store the object in the array
        renderSubmissions();//Display all submissions below the form
    updatePreview();
    console.log("Registration sucessful!");

});