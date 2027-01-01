const canvas = document.getElementById("game")
const ctx = canvas.getContext("2d")
ctx.fillStyle = "gray"
ctx.fillRect(0,300,900,20)
ctx.fillStyle = "saddlebrown"
ctx.fillRect(0,320,900,180)
ctx.fillStyle = "black"
ctx.beginPath()
ctx.arc(450,390,25,0,Math.PI*2)
ctx.fill()
