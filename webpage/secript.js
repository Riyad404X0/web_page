
//const player = document.getElementById("input").value
array=[]
function random_function(){
  number=Math.floor(Math.random()*10)
  
  return number
  
  
  
  

 
}

let player;
document.getElementById("btn").onclick =function play(){
 player=document.getElementById("input").value

  

 console.log(player)
 
 if(number==player){
  console.log('win')
  win()
  setTimeout(() => {
    location.reload()
  }, 5000);
 }else{
  console.log("lose")
  lose()
  setTimeout(() => {
    location.reload()
  }, 2000);
 
  
  setTimeout(() => {
    console.clear()
  }, 2000);

 }

}



console.log(random_function())
console.clear()

function win(){
const p = document.createElement("p");    
p.textContent = "win";
p.style.color = "green";
p.style.position="absolute"
p.style.top="340px"
p.style.left="700px"
p.style.padding = "10px";
p.style.fontSize = "50px";            
p.style.borderRadius = "8px";
document.body.appendChild(p)

const image_win=document.createElement("img")
image_win.src=("images/win.jfif")
document.body.appendChild(image_win)
image_win.style.position="absolute"
image_win.style.top="500px"
image_win.style.left="650px"

}

function lose(){
const p = document.createElement("p");    
p.textContent = "lose";
p.style.color = "red";
p.style.position="absolute"
p.style.top="340px"
p.style.left="700px"
p.style.padding = "10px";
p.style.fontSize = "50px";            
p.style.borderRadius = "8px";
document.body.appendChild(p)

const image_lose=document.createElement("img")
image_lose.src=("images/lose.gif")
document.body.appendChild(image_lose)
image_lose.style.position="absolute"
image_lose.style.top="500px"
image_lose.style.left="650px"

}











  








