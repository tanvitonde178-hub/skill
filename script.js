function validateLogin(){

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let savedEmail = localStorage.getItem("userEmail");
    let savedPassword = localStorage.getItem("userPassword");

    if(email=="" || password==""){
        alert("Please fill all fields");
        return false;
    }

    if(email===savedEmail && password===savedPassword){
        alert("Login Successful 🎉");
        window.location.href="dashboard.html";
        return false;
    }else{
        alert("Invalid Email or Password");
        return false;
    }
}



//////////////////////////////////


function validateRegister(){

    alert("Function Started");

    let fullname = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if(fullname==""){
        alert("Please Enter Full Name");
        return false;
    }

    if(email==""){
        alert("Please Enter Email");
        return false;
    }

    if(mobile.length!=10){
        alert("Mobile Number must be 10 digits");
        return false;
    }

    if(password.length<8){
        alert("Password must be at least 8 characters");
        return false;
    }

    if(password!=confirmPassword){
        alert("Passwords do not match");
        return false;
    }

    // Save user data
localStorage.setItem("userEmail", email);
localStorage.setItem("userPassword", password);
localStorage.setItem("userName", fullname);

    alert("Registration Successful 🎉");

    localStorage.setItem("userCourse", document.getElementById("course").value);

    window.location.href="login.html";

    return false;
}



// Dashboard Name

if(document.getElementById("username")){
    document.getElementById("username").innerHTML =
    localStorage.getItem("userName");
}

// Logout

function logout(){

    alert("Logged Out Successfully");

    window.location.href="login.html";

}

function checkQuiz(){

    let answered = document.querySelectorAll('input[type="radio"]:checked').length;

alert("Quiz Function Started");

    let score = 0;

    if(document.querySelector('input[name="q1"]:checked')?.value=="a"){
        score++;
    }

    if(document.querySelector('input[name="q2"]:checked')?.value=="a"){
        score++;
    }

    if(document.querySelector('input[name="q3"]:checked')?.value=="a"){
        score++;
    }

    document.getElementById("resultCard").style.display="block";

    document.getElementById("scoreText").innerHTML =
    "Your Score : " + score + " / 3";

    if(score>=2){

        document.getElementById("statusText").innerHTML =
        "✅ PASS";

        document.getElementById("statusText").style.color="green";

    }else{

        document.getElementById("statusText").innerHTML =
        "❌ FAIL";

        document.getElementById("statusText").style.color="red";

    }

}

// Certificate Page

if(document.getElementById("studentName")){

    document.getElementById("studentName").innerHTML =
    localStorage.getItem("userName");

    document.getElementById("date").innerHTML =
    new Date().toLocaleDateString();

}

// Profile Page

if(document.getElementById("profileName")){

    document.getElementById("profileName").innerHTML =
    localStorage.getItem("userName");

    document.getElementById("profileEmail").innerHTML =
    localStorage.getItem("userEmail");

    document.getElementById("profileCourse").innerHTML =
    localStorage.getItem("userCourse");

}

function searchCourse() {

    let input = document.getElementById("searchCourse").value.toLowerCase();

    let cards = document.querySelectorAll(".course-card");

    cards.forEach(function(card) {

        let title = card.querySelector(".course-title").textContent.toLowerCase();

        if (title.includes(input)) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }

    });

}

// Quiz Timer

if(document.getElementById("timer")){

    let time = 600;

    let timer = setInterval(function(){

        let minutes = Math.floor(time/60);
        let seconds = time%60;

        if(seconds<10){
            seconds="0"+seconds;
        }

        document.getElementById("timer").innerHTML =
        minutes+":"+seconds;

        time--;

        if(time<0){

            clearInterval(timer);

            alert("⏰ Time's Up!");

            checkQuiz();

        }

    },1000);

}

function updateProgress(){

    let total = 3;

    let answered = document.querySelectorAll('input[type="radio"]:checked').length;

    let percent = (answered / total) * 100;

    document.getElementById("progressBar").style.width = percent + "%";

    document.getElementById("questionCount").innerHTML =
    "Answered " + answered + " of " + total + " Questions";
}

function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");

}

window.addEventListener("load", function () {

    setTimeout(function () {

        let loader = document.getElementById("loader");

        if (loader) {
            loader.style.display = "none";
        }

    }, 1500);   // 1.5 seconds

});

function animateValue(id, start, end, duration){

    let obj = document.getElementById(id);

    if(!obj) return;

    let range = end - start;
    let increment = range / 50;
    let current = start;

    let timer = setInterval(function(){

        current += increment;

        if(current >= end){
            current = end;
            clearInterval(timer);
        }

        if(id=="progressCount"){
            obj.innerHTML = Math.floor(current) + "%";
            document.getElementById("progressBar").style.width = Math.floor(current) + "%";
        }else{
            obj.innerHTML = Math.floor(current);
        }

    }, duration/50);

}

// Dashboard Animation
animateValue("courseCount",0,6,1500);
animateValue("certificateCount",0,1,1500);
animateValue("progressCount",0,70,1500);

let topButton = document.getElementById("topBtn");

window.onscroll = function(){

    if(document.body.scrollTop > 200 || document.documentElement.scrollTop > 200){

        if(topButton){
            topButton.style.display = "block";
        }

    }else{

        if(topButton){
            topButton.style.display = "none";
        }

    }

}

function topFunction(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}