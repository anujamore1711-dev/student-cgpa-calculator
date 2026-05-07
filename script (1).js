function calculateCGPA() {
    let name = document.getElementById("name").value;

    let sem1 = parseFloat(document.getElementById("sem1").value);
    let sem2 = parseFloat(document.getElementById("sem2").value);
    let sem3 = parseFloat(document.getElementById("sem3").value);
    let sem4 = parseFloat(document.getElementById("sem4").value);

    if (name === "" || isNaN(sem1) || isNaN(sem2) || isNaN(sem3) || isNaN(sem4)) {
        document.getElementById("result").innerHTML = "Please enter all details correctly.";
        return;
    }

    let cgpa = (sem1 + sem2 + sem3 + sem4) / 4;

    document.getElementById("result").innerHTML =
        name + "'s CGPA is: " + cgpa.toFixed(2);
}