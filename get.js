function get(src, path) {
    let arr = path.split('.')
    let res = src 
    for (let i = 0; i < arr.length; i++) {
        if (res === undefined || res === null) {
        return undefined
    }
    res = res[arr[i]]
    }
    return res
}