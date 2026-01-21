
let playArea = document.getElementById("container");

playArea.className += "etchGrid";

for (i = 0; i <= 255; i++) {
    let gridDiv = document.createElement("div");
    //Use backticks to append variable numbers within string
    gridDiv.id = `Box-${i}`;
    gridDiv.className += "gridItem";
    playArea.appendChild(gridDiv);
}

