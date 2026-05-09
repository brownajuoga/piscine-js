const triangle = (s, num) =>{
    let res = ""
    for(let i=1;i<=num;i++){
        for(let j=1; j<=i;j++){
            res += s
            if(i< num && j === i){
                res += "\n"
            }
        }
    }
    return res
}