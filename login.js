function toggleView(view) {
    const signin = document.getElementById('signin');
    const signup = document.getElementById('signup');
    
    if (view === 'signup') {
        signin.classList.remove('visible');
        signin.classList.add('hidden');
        setTimeout(() => {
            signin.style.display = 'none';
            signup.style.display = 'block';
            setTimeout(() => {
                signup.classList.remove('hidden');
                signup.classList.add('visible');
            }, 50);
        }, 400);
    } else {
        signup.classList.remove('visible');
        signup.classList.add('hidden');
        setTimeout(() => {
            signup.style.display = 'none';
            signin.style.display = 'block';
            setTimeout(() => {
                signin.classList.remove('hidden');
                signin.classList.add('visible');
            }, 50);
        }, 400);
    }
}

function setUserType(type) {
    const isStudent = type === 'student';
    const studentInfo = document.getElementById('student');
    const btnStudent = document.getElementById('student-btn');
    const btnteacher = document.getElementById('teacher-btn');
    const inputs = studentInfo.querySelectorAll('input');

    if (isStudent) {
        studentInfo.style.display = 'block';
        btnStudent.classList.add('active');
        btnteacher.classList.remove('active');
        inputs.forEach(input => input.required = true);
    } else {
        studentInfo.style.display = 'none';
        btnStudent.classList.remove('active');
        btnteacher.classList.add('active');
        inputs.forEach(input => input.required = false);
    }
}

function handleSubmit(event, type) {
    event.preventDefault();
    // alert(type.charAt(0).toUpperCase() + type.slice(1) + ' réussie ! (Mode démo)');
    // console.log(type + ' form submitted');

    
}

// Ensure proper initial state
window.addEventListener('DOMContentLoaded', () => {
    const signupCard = document.getElementById('signup');
    if (signupCard) signupCard.style.display = 'none';
});

