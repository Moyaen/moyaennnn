
$(document).ready(function () {
  $("#myForm").on("submit", function (event) {
    event.preventDefault();


    let password = $("#password").val();
    let confirmPassword = $("#confirm-password").val();
    let errorMessage = "";


    const minLength = /.{8,}/;
    const hasUpperCase = /[A-Z]/;
    const hasNumber = /[0-9]/;
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/;


    if (!minLength.test(password)) {
      errorMessage = "Password must be at least 8 characters long.";
    } else if (!hasUpperCase.test(password)) {
      errorMessage = "Password must contain at least 1 uppercase letter.";
    } else if (!hasNumber.test(password)) {
      errorMessage = "Password must contain at least 1 number.";
    } else if (!hasSpecialChar.test(password)) {
      errorMessage = "Password must contain at least 1 special character.";
    } else if (password !== confirmPassword) {
      errorMessage = "Passwords do not match.";
    }


    if (errorMessage) {
      $("#error").text(errorMessage).css("color", "red");
    } else {
      $("#error").text("Registration successful!").css("color", "green");
      console.log("Submitted password:", password);


    }
  });
});

