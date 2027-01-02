function makeCandidates(){
    const list = []
    for(let x = 0; x <= 40; x += 0.5){
list.push(x)
    }
    return list
}

function mismatch(guessX,scans){
    let total = 0
    for(const scan of scans){
        const predicted = tunnelSignal(scan.x,guessX,3,1)
        const gap = scan.reading - predicted
        total = total + gap * gap 
    }
    return total
}

function bestGuess(scans){
    let best = 0
    let lowest = Infinity
    for(const guess of makeCandidates()){
        const score = mismatch(guess,scans)
        if(score < lowest){
            lowest = score
            best = guess
        }
    }
    return best
}