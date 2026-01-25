const GRIDSIDE = 600; 
let squaresPerSide = 16;

const sketchArea = document.querySelector("#etchContainer");

sketchArea.style.width = sketchArea.style.height = `${GRIDSIDE}px`; 

function setBackgroundColor(){ 
    this.style.backgroundColor = "black"
};


function createGridCells() {
    const numOfSQuares = (squaresPerSide * squaresPerSide);
    const widthOrHeight = `${(GRIDSIDE / squaresPerSide)- 2}px`;
    
    for (let i = 0; i < numOfSQuares; i++) {
        const gridcell = document.createElement('div');

        gridcell.style.width = gridcell.style.height = widthOrHeight;
        gridcell.classList.add("cell");

        sketchArea.appendChild(gridcell);

        gridcell.addEventListener("mouseover", setBackgroundColor);
    };
};


createGridCells();