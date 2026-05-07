function repeat(arg, num){
    if(num <= 0){
        return "";
    }
    return arg + repeat(arg, num-1);
}