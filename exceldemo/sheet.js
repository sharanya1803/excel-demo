
function addData(event) {
    event.preventDefault(); 

    let name = document.getElementById("name").value;
    let cls = document.getElementById("class").value;
    let roll = document.getElementById("roll").value;
    let marks = document.getElementById("marks").value;

    let table = document.getElementById("studentTable");
    let row = table.insertRow();

    row.insertCell(0).innerText = name;
    row.insertCell(1).innerText = cls;
    row.insertCell(2).innerText = roll;
    row.insertCell(3).innerText = marks;

    document.querySelector("form").reset();
}
function generateExcel() {
    const XLSX = window.XLSX;

    const table = document.getElementById("studentTable");


    const ws = XLSX.utils.table_to_sheet(table);



    const wb = XLSX.utils.book_new();


    XLSX.utils.book_append_sheet(wb, ws, "Students");
    XLSX.writeFile(wb, "StudentData.xlsx");
}




