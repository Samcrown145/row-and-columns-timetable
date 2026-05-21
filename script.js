function calculateButton() {
    const rowsInput = Number(rows.value);
    const columnsInput = Number(columns.value);
    const Options = selectOptions.value;
    const showResultTable = document.getElementById("showResult")

    if (!rowsInput || !columnsInput || Options === "") {
        alert("Please enter both numbers and select an operator");
        return;
    }
 
    showResultTable.innerHTML = "";
    let tableHTML = "";

    for (let i = 1; i <= rowsInput; i++) {
        tableHTML += "<tr>";  
        for (let j = 1; j <= columnsInput; j++) {
            let content = "";
            let style = "";

            if (Options === "add") {
                content = `${i} + ${j} = ${i + j}`;
                style = "color:green;";
            }
            else if (Options === "subtract") {
                content = `${i} - ${j} = ${i - j}`;
                style = "color:blue;";
            }
            else if (Options === "multiply") {
                content = `${i} x ${j} = ${i * j}`;
                style = "color:black;";
            }
            else if (Options === "Divide") {
                content = `${i} / ${j} = ${(i / j).toFixed(2)}`;
                style = "color:goldenrod;";
            }
            
            tableHTML += `<td><p style="${style} font-weight:bolder; font-size:20px;">${content}</p></td>`;
        }
        tableHTML += "</tr>";  
    }
    showResultTable.innerHTML = tableHTML;
}