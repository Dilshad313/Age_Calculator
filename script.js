function calculateAge() {
    const dobInput = document.getElementById('dob').value;
    const resultElement = document.getElementById('result');

    // Clear previous results
    resultElement.innerText = '';

    // Validate input
    if (!dobInput) {
        resultElement.innerText = 'Please enter your date of birth.';
        return;
    }

    const dob = new Date(dobInput);
    if (isNaN(dob.getTime())) {
        resultElement.innerText = 'Please enter a valid date.';
        return;
    }

    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age--;
    }

    resultElement.innerText = `Your age is ${age} years.`;
}

document.getElementById('dob').addEventListener('input', function() {
    const dobInput = this.value;
    const resultElement = document.getElementById('result');

    // Clear previous results if input is valid
    if (dobInput) {
        resultElement.innerText = '';
    }
});