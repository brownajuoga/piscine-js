const reverse = (arr) =>{
    if (typeof(arr) === 'string'){
        let str = ""
        for (let i = arr.length-1; i >= 0;i--){
            str = str + arr[i]
        }
        return str
    }
    let ar = []
    for (let i = arr.length-1; i >= 0; i--){
            ar = ar + arr[i]
    }
    return ar
}