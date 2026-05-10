function ionOut(str) {
    const regex = /\b(\w*t)ion\b/g
    let res = []
    let match
    while ((match = regex.exec(str)) !== null) {
    res.push(match[1])
    }
    return res
}
