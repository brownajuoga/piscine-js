function split (str, sep) {
  let res = [];
  let temp = '';

  if (sep === '') {
    for (let i = 0; i < str.length; i++) {
      res.push (str[i]);
    }
    return res;
  }

  for (let i = 0; i < str.length; i++) {
    let match = true;
    for (let j = 0; j < sep.length; j++) {
      if (str[i + j] !== sep[j]) {
        match = false;
        break;
      }
    }

    if (match) {
      res.push (temp);
      temp = '';
      i += sep.length - 1;
    } else {
      temp += str[i];
    }
  }

  res.push (temp);
  return res;
}

function join (arr, sep) {
  let res = '';
  for (let i = 0; i < arr.length; i++) {
    res += arr[i];
    if (i < arr.length - 1) {
      res += sep;
    }
  }
  return res;
}