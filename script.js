
const GRIDSIDE = 600; 
let squaresPerSide = 16;

const sketchArea = document.querySelector("#etchContainer");
const resolutionContainer = document.querySelector("#resolutionSliderContainer");

sketchArea.style.width = sketchArea.style.height = `${GRIDSIDE}px`; 

//clear container: 
function clearGrid(baseContainer) { 
    const children = baseContainer.querySelectorAll('div');
    if (children.length > 0) {
        children.forEach((child) => {
            baseContainer.removeChild(child);
        });
    };
}; 



function setBackgroundColor(){ 
    this.style.backgroundColor = "black"
};

//creates grid at whatever number is given to squaresPerSide variable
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

function createResolutionSlider() {
   const resolutionSlider = document.createElement('input');
   resolutionSlider.type = "range";
   resolutionSlider.min = "1";
   resolutionSlider.max = "100";
   resolutionSlider.value = squaresPerSide;
   resolutionSlider.classList.add("slider");
   resolutionSlider.id = "myResolution";


   resolutionSlider.addEventListener('input', function() {
    squaresPerSide = this.value;
    clearGrid(sketchArea);
    createGridCells();
   });

   resolutionContainer.appendChild(resolutionSlider);

};


createResolutionSlider();