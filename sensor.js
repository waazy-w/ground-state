let seed = 20272027
function nextRandom(){
    seed = seed * 16807 % 2147483647
    return seed / 2147483647
}

function bellNoise(size){
    const a = nextRandom()
    const b = nextRandom()
    const spread = Math.sqrt(-2 * Math.log(a))
    const turn = Math.cos(2 * Math.PI * b)
    return spread * size * turn
}