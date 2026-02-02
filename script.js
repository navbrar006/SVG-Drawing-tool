const svg = document.getElementById("canvas");
const colorPicker = document.getElementById("colorPicker");
let isDrawing = false;
let paths = [];
let currentPath;

svg.addEventListener("mousedown", (e) => {
  isDrawing = true;
  currentPath = document.createElementNS("http://www.w3.org/2000/svg", "path");
  currentPath.setAttribute("stroke", colorPicker.value);
  currentPath.setAttribute("fill", "none");
  currentPath.setAttribute("stroke-width", "2");
  currentPath.setAttribute("d", `M ${e.offsetX} ${e.offsetY}`);
  svg.appendChild(currentPath);
  paths.push(currentPath);
});

svg.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;
  let d = currentPath.getAttribute("d");
  currentPath.setAttribute("d", d + ` L ${e.offsetX} ${e.offsetY}`);
});

svg.addEventListener("mouseup", () => isDrawing = false);
svg.addEventListener("mouseleave", () => isDrawing = false);

function undo() {
  if (paths.length > 0) {
    svg.removeChild(paths.pop());
  }
}
