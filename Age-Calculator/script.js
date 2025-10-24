document.getElementById('ageBtn').addEventListener('click', displayAge);

function displayAge() {
    const day = parseInt(document.getElementById('birthDay').value);
    const month = parseInt(document.getElementById('birthMonth').value);
    const year = parseInt(document.getElementById('birthYear').value);
    const output = document.getElementById('output');

    if (!day || !month || !year) {
        output.textContent = "Please enter all fields!";
        return;
    }

    const birthDate = new Date(year, month - 1, day);
    const today = new Date();

    // Validate date correctness
    if (birthDate.getFullYear() !== year || birthDate.getMonth() !== (month - 1) || birthDate.getDate() !== day) {
        output.textContent = "Invalid date entered.";
        return;
    }

    if (birthDate > today) {
        output.textContent = "Birth date cannot be in the future.";
        return;
    }

    // Age calculation
    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        const lastMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days += lastMonthDays;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    output.innerHTML = `You are <b>${years}</b> years, <b>${months}</b> months, and <b>${days}</b> days old.`;
}
