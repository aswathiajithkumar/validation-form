let form = document.getElementById("studentForm");

form.addEventListener('submit', function(e){
    e.preventDefault();
    let name = document.getElementById("name").value; 
    let age = document.getElementById("age").value;
    let email = document.getElementById("email").value;
    let mark1 = document.getElementById("mark1").value;
    let mark2 = document.getElementById("mark2").value;
    let mark3 = document.getElementById("mark3").value;
    let password = document.getElementById("password").value;
    let conpassword = document.getElementById("confirmPassword").value;
    let sucess = document.getElementById("successMsg")


    let nameError = document.getElementById("nameError");
    let ageError = document.getElementById("ageError");
    let emailError = document.getElementById("emailError");
    let mark1Error = document.getElementById("mark1Error");
    let mark2Error = document.getElementById("mark2Error");
    let mark3Error = document.getElementById("mark3Error");
    let passError = document.getElementById("passwordError"); 
    let conError = document.getElementById("confirmError");
    let isValid = true;

    nameError.innerHTML="";
    ageError.innerHTML="";
    emailError.innerHTML="";
    mark1Error.innerHTML="";
    mark2Error.innerHTML="";
    mark3Error.innerHTML="";
    passError.innerHTML="";
    conError.innerHTML="";


    if (name === "") {
        nameError.innerHTML="Must not be empty";
        isValid = false;
    } else if(name.length < 3){
        nameError.innerHTML="Minimum 3 characters";
        isValid = false;
    }
    else{
        for (let i=0;i<name.length;i++){
            let char=name[i];
            if(!((char>='A' && char<='Z') || (char>='a' && char<='z') || char===" ")){
                nameError.innerText="Name must be alphabets";
                isValid=false;
                break;
            }

        }
    }


    if (age === ""){
        ageError.innerHTML="Age cannot be empty";
        isValid = false;
    } else if(isNaN(age)){
        ageError.innerHTML="Must be number";
        isValid = false;
    } else if(age < 18 || age > 30){
        ageError.innerHTML="Age must be between 18 and 30";
        isValid = false;
    }


    if (email === ""){
        emailError.innerHTML="Email should not be empty";
        isValid = false;
    }
    else{
        let at=false;
        let space=false;
        let dot=false;
        for (let i=0;i<email.length;i++){
            if(email[i]==="@"){
                at=true;
            }
            if (email[i]==="."){
                dot=true;
            }
            if(email[i]===" "){
                space=true;
            }
        }
        if(!at){
            emailError.innerHTML="Email must have @";
            isValid = false; 
        }
        else if(!dot){
            emailError.innerHTML="Email must have .";
            isValid = false; 
        }
        else if(space){
            emailError.innerHTML="Email should not have spaces";
            isValid = false; 
        }
    }
    function validateMark(mark, errorElement) {
        if (mark === "") {
            errorElement.innerText = "Marks cannot be empty";
            isValid = false;
        } else if (isNaN(mark)) {
            errorElement.innerText = "Marks must be a number";
            isValid = false;
        } else if (mark < 0 || mark > 100) {
            errorElement.innerText = "Marks must be between 0 and 100";
            isValid = false;
        }
    }
    validateMark(mark1, mark1Error);
    validateMark(mark2, mark2Error);
    validateMark(mark3, mark3Error);

    
    if(password === ""){
        passError.innerHTML = "Password cannot be empty";
        isValid = false;
    }
    else if(password.length<6){
        passError.innerText="Password Minimum 6 characters";
        isValid=false;
    }
    if(conpassword === ""){
        conError.innerHTML = "Confirm Password cannot be empty";
        isValid = false;
    }
    else if (password!=conpassword){
        conError.innerHTML = "Password did not match";
        isValid = false;
    }
    if(isValid){
        sucess.innerText="Registration sucessfull";
        let m1=Number(mark1);
        let m2=Number(mark2);
        let m3=Number(mark3);
        let grade;
        let total= m1+m2+m3;
        let persentage = (total / 300) * 100;
        let result; 
        if (m1>=40 && m2>=40 && m3>=40){
            result="pass";
        }
        else{
            result="fail"
        }
        if(persentage >=75){
            grade = "Grade A"
        }
        else if(persentage >=60){
            grade = "Grade B"
        }
        else if(persentage >=40){
            grade="Grade C"
        }
        else{
            grade="Fail"
        }
        let eligibility; 
        if (age>=18 && age <=30){
            eligibility = "Eligible";
        }
        else{
            eligibility = "Not Eligible";
        }
        document.getElementById('dName').innerText=name;
        document.getElementById('dAge').innerText=age;
        document.getElementById('dEmail').innerText=email;
        document.getElementById('dTotal').innerText=total;
        document.getElementById('dPercentage').innerText=persentage;
        document.getElementById('dResult').innerText=result;
        document.getElementById('dGrade').innerText=grade;
        document.getElementById('dEligibility').innerText=eligibility;
    }
});