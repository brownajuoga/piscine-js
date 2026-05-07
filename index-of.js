function indexOf(arr, val, start){
    let i = 0;
    if(start > 0){
        i = start;
    }
    if(start < 0){
        i = arr.length + start;
    }
    
    for(i ; i < arr.length; i++){
        if (arr[i] === val){
            return i;
        }
    }
    return -1;
}

function lastIndexOf(arr, val, start){
    let res = -1;
    let i = 0;
    if(start > 0){
        i = start;
    }
    for(i; i < arr.length; i++){
        if (arr[i] === val){
            res = i;
        }
    }
    return res;
}

function includes(arr, val){
    for(let i = 0; i < arr.length; i++){
        if (arr[i] === val){
            return true;
        }
    }
    return false;
}
const t = 't'; 
