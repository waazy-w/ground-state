const canvas = document.getElementById("game")
const ctx = canvas.getContext("2d")
const tunnelX = 20
const tunnelDepth = 3
const tunnelRadius = 1
const readings = []
for (let m = 0; m <= 40; m++){
    const signal = tunnelSignal(m,tunnelX,tunnelDepth,tunnelRadius)
    readings.push(takeReading(signal,true))
}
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
    ctx.arc(toPixels(tunnelX),390,25,0,Math.PI*2)
    ctx.fill()
} 
function drawGraph () {
    ctx.beginPath()
    for (let i = 0; i < readings.length; i++) {
        const x = toPixels(i)
        const y = 100 - readings[i]
        ctx.lineTo(x, y)
    }
    ctx.strokeStyle = "blue"
    ctx.stroke()
for(let i = 0; i < readings.length; i++)
{const x = toPixels(i)
 const y = 100 - readings[i]
  ctx.fillStyle = "blue"
    ctx.beginPath()
    ctx.arc(x,y,5,0,Math.PI*2)
    ctx.fill()
}
}
drawRoad()
drawGraph()
