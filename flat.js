function flat(arr) {
    let res = []
    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
        let nested = flat(arr[i])
        for (let j = 0; j < nested.length; j++) {
        res.push(nested[j])
        }
    } else {
        res.push(arr[i])
    }
    }

    return res
}
