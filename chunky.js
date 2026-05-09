function chunk(arr, size) {
  if (size <= 0) return []
  let res = []
  let ind = 0
  for (let i = 0; i < arr.length; i++) {
    if (!res[ind]) {
      res[ind] = []
    }
   res[ind].push(arr[i])
    if (res[ind].length === size) {
      ind++
    }
  }
  return res
}
