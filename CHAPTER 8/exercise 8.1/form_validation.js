document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("employeeSalaryForm");

    const employeeName = document.getElementById("employeeName");
    const employeeID = document.getElementById("employeeID");
    const dob = document.getElementById("dob");
    const male = document.getElementById("male");
    const female = document.getElementById("female");
    const employeeEmail = document.getElementById("employeeEmail");
    const salaryPeriod = document.getElementById("salaryPeriod");
    const basicSalary = document.getElementById("basicSalary");

    const employeeNameError = document.getElementById("employeeNameError");
    const employeeIDError = document.getElementById("employeeIDError");
    const dobError = document.getElementById("dobError");
    const genderError = document.getElementById("genderError");
    const employeeEmailError = document.getElementById("employeeEmailError");
    const salaryPeriodError = document.getElementById("salaryPeriodError");
    const basicSalaryError = document.getElementById("basicSalaryError");

    function showError(input, errorElement, message) {
        errorElement.textContent = message;
        errorElement.classList.add("error-message");
        input.classList.add("invalid");
    }

    function clearError(input, errorElement) {
        errorElement.textContent = "";
        errorElement.classList.remove("error-message");
        input.classList.remove("invalid");
    }

    function validateEmployeeName() {
        if (employeeName.value.trim() === "") {
            showError(employeeName, employeeNameError, "Full Name is required.");
            return false;
        }

        clearError(employeeName, employeeNameError);
        return true;
    }

    function validateEmployeeID() {
        if (employeeID.value.trim() === "") {
            showError(employeeID, employeeIDError, "Employee ID is required.");
            return false;
        }

        clearError(employeeID, employeeIDError);
        return true;
    }

    function validateDOB() {
        if (dob.value === "") {
            showError(dob, dobError, "Date of Birth is required.");
            return false;
        }

        clearError(dob, dobError);
        return true;
    }

    function validateGender() {
        if (!male.checked && !female.checked) {
            genderError.textContent = "Please select your gender.";
            genderError.classList.add("error-message");
            male.classList.add("invalid");
            female.classList.add("invalid");
            return false;
        }

        genderError.textContent = "";
        genderError.classList.remove("error-message");
        male.classList.remove("invalid");
        female.classList.remove("invalid");
        return true;
    }

    function validateEmail() {
        const emailValue = employeeEmail.value.trim();

        if (emailValue === "") {
            clearError(employeeEmail, employeeEmailError);
            return true;
        }

        if (!emailValue.includes("@") || !emailValue.includes(".")) {
            showError(employeeEmail, employeeEmailError, "Please enter a valid email address.");
            return false;
        }

        clearError(employeeEmail, employeeEmailError);
        return true;
    }

    function validateSalaryPeriod() {
        if (salaryPeriod.value === "") {
            showError(salaryPeriod, salaryPeriodError, "Salary Period is required.");
            return false;
        }

        clearError(salaryPeriod, salaryPeriodError);
        return true;
    }

    function validateBasicSalary() {
        if (basicSalary.value.trim() === "") {
            showError(basicSalary, basicSalaryError, "Basic Salary is required.");
            return false;
        }

        if (Number(basicSalary.value) <= 0) {
            showError(basicSalary, basicSalaryError, "Basic Salary must be greater than 0.");
            return false;
        }

        clearError(basicSalary, basicSalaryError);
        return true;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        let isValid = true;

        if (!validateEmployeeName()) isValid = false;
        if (!validateEmployeeID()) isValid = false;
        if (!validateDOB()) isValid = false;
        if (!validateGender()) isValid = false;
        if (!validateEmail()) isValid = false;
        if (!validateSalaryPeriod()) isValid = false;
        if (!validateBasicSalary()) isValid = false;

        if (isValid) {
            alert("Form successfully validated!");
        }
    });

    employeeName.addEventListener("input", validateEmployeeName);
    employeeID.addEventListener("input", validateEmployeeID);
    dob.addEventListener("change", validateDOB);

    male.addEventListener("change", validateGender);
    female.addEventListener("change", validateGender);

    employeeEmail.addEventListener("input", validateEmail);
    salaryPeriod.addEventListener("change", validateSalaryPeriod);
    basicSalary.addEventListener("input", validateBasicSalary);

});
