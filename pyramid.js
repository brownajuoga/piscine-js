function pyramid(s, num){
    let res = ""
    for(let i=1;i<=num;i++){
        for(let j=1;j<num*2;j++){
            if(j===num || j > num && j < num+i || j < num && j > num-i){
                res += s
            }else{
                res += " "
            }
        }
        if(i < num){
            res += "\n"
        }
    }
    return res
}