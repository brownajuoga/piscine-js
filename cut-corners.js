function floor(num) {
  if (num >= 0) {
    let i = 0
    while(num > i+100000){
        i = i+10000
    }
    for (i; ; i++) {
      if (i + 1 > num) return i
    }
  } else {
    for (let i = 0; ; i--) {
      if (i <= num) return i
    }
  }
}

function ceil(num) {
  let f = floor(num)
  return f === num ? num : f + 1
}

function trunc(num) {
  return num >= 0 ? floor(num) : ceil(num)
}

function round(num) {
  if (num >= 0) {
    return num - floor(num) >= 0.5 ? ceil(num) : floor(num)
  } else {
    return num - floor(num) >= 0.5 ? ceil(num) : floor(num)
  }
}