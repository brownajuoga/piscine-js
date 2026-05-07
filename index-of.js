function indexOf(arr, val, start) {
  let i = 0
  if (start > 0) {
    i = start
  }
  if (start < 0) {
    i = arr.length + start
  }
  for (i; i < arr.length; i++) {
    if (arr[i] === val) {
      return i
    }
  }
  return -1
}

function lastIndexOf(arr, val, start) {
  let i = start === undefined ? arr.length - 1 : start
  if (start < 0) {
    i = arr.length + start
  }
  if (i >= arr.length) {
    i = arr.length - 1
  }
  for (let j = i; j >= 0; j--) {
    if (arr[j] === val) {
      return j
    }
  }
  return -1
}

function includes(arr, val) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === val) {
      return true
    }
  }
  return false
}
