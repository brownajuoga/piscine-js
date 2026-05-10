function sameAmount(str, reg1, reg2) {
    const match1 = str.match(new RegExp(reg1, 'g'))
    const match2 = str.match(new RegExp(reg2, 'g'))
    const count1 = match1 ? match1.length : 0
    const count2 = match2 ? match2.length : 0
    return count1 === count2
}