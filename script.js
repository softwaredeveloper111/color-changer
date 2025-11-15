

const box = document.querySelector("#box");
const button = document.querySelector("main>button");


button.addEventListener("click",(e)=>{
  const r = Math.floor(Math.random()*256)
  const g = Math.floor(Math.random()*256)
  const b = Math.floor(Math.random()*256)

  box.style.backgroundColor = `rgb(${r},${g},${b})`
})