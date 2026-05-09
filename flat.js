function flat(arr, depth = 1) {
  if (depth === 0) {
    return arr
  }
  let res = []
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      let flattenedSubArray = flat(arr[i], depth - 1)
      for (let j = 0; j < flattenedSubArray.length; j++) {
        res.push(flattenedSubArray[j])
      }
    } else {
      res.push(arr[i])
    }
  }
  return res
}