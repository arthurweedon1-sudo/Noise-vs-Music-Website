let isDrawing=false;
let points=[];
const box = document.getElementById("box");
const area = overlay.getBoundingClientRect();
const options = document.querySelectorAll(".option")

const submitButton=document.getElementById("submitButton")
const choiceLabel=document.getElementById("choiceLabel")

function addPoint(event) {
    points.push([event.clientX-area.left, event.clientY-area.top]);
    line.setAttribute("points", points.join(" "));
}

box.addEventListener("pointerdown", (event) => {
    points=[]
    addPoint(event)
    isDrawing=true;
});
box.addEventListener("pointerup", (event) => {
    addPoint(event)
    isDrawing=false;
});
box.addEventListener("pointermove", (event) => {
    if (isDrawing) {
        addPoint(event);
    }
});
page.addEventListener("pointerup", (event) => {
    isDrawing=false;
});

function findClosestOption() {
    let total=0
    let count=0
    for (const point of points){
        total+=point[0]
    }
    if (total===0){
        return false
    }
    let average=total/points.length;
    for (const option of options) {
        if ((option.offsetLeft+option.offsetWidth/2)<average){ //if the option lies befor the line average
            count+=1;
        }
    }
    if (count===0){
        return 0
    }
    return options[count-1]
}
submitButton.addEventListener("click", () => {
    const closestOption = findClosestOption()
    console.log(closestOption)
    if (closestOption===false){
        choiceLabel.textContent="No line drawn!"
    }
    else{
        if (closestOption===0){
            choiceLabel.textContent="You draw the line before anything?"
        }
        else{
            if (closestOption===7){
                choiceLabel.textContent="You don't have a limit!"
            }
            else{
                choiceLabel.textContent="You draw the line at "+ closestOption.textContent
            }
            
        }
    }
})
console.log(options)