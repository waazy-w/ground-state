function tunnelSignal(scanX,tunnelX,depth,radius){
    const d = scanX - tunnelX
    const top = depth * depth - d * d
    const bottom = depth * depth + d * d
    return -839 * radius * radius * top / (bottom * bottom)
}