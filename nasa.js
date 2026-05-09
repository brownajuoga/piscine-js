function nasa(num){
    let res = []
    for(let i = 1; i <= num; i++){
        res.push(i)
    }
    for(let i = 0; i <= num; i++){
        if (res[i]%3===0 && res[i]%5===0){
            res[i]="NASA"
        }
        if (res[i]%3 === 0){
            res[i] = "NA"
        }
        if (res[i]%5===0){
            res[i]="SA"
        }
    }
    return res.join(" ")
}