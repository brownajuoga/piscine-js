function pyramid(s, num){
    let res = ""
    for(let i=1;i<=num;i++){
        for(let j=1;j<=num+i;j++){
            if(j===num || j > num && j < num+i || j < num && j > num-i){
                res += s
            }else{
                for (let k = 0; k < s.length; k++) {
                res += " "
        }
            }
        }
        if(i < num){
            res += "\n"
        }
    }
    return res
}