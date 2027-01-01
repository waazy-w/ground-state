const canvas = document.getElementById("game")
const ctx = canvas.getContext("2d")
const readings = [100,100,98,80,40,80,98,100,100]
function toPixels(metres){
    return 50 + metres * 20
}
function drawRoad(){
    ctx.fillStyle = "gray"
    ctx.fillRect(0,300,900,20)
    ctx.fillStyle = "saddlebrown"
    ctx.fillRect(0,320,900,180)
    ctx.fillStyle = "black"
    ctx.beginPath()
    ctx.arc(toPixels(20),390,25,0,Math.PI*2)
    ctx.fill()
} 
function drawGraph () {
    ctx.beginPath()
    for (let i = 0; i < readings.length; i++) {
        const x = toPixels(i * 5)
        const y = 250 - readings[i] * 2
        ctx.lineTo(x, y)
    }
    ctx.strokeStyle = "blue"
    ctx.stroke()
for(let i = 0; i < readings.length; i++)
{const x = toPixels(i * 5)
 const y = 250 - readings[i] * 2
  ctx.fillStyle = "blue"
    ctx.beginPath()
    ctx.arc(x,y,5,0,Math.PI*2)
    ctx.fill()
}
}
drawRoad()
drawGraph()
