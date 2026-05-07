function slice (input, start, end) {
  let res = typeof input === 'string' ? '' : [];
  let len = input.length;

  let first = start;
  if (start < 0) {
    first = len + start;
    if (first < 0) first = 0;
  }

  let last = end === undefined ? len : end;
  if (end < 0) {
    last = len + end;
  }
  if (last > len) {
    last = len;
  }

  for (let i = first; i < last; i++) {
    if (typeof input === 'string') {
      res += input[i];
    } else {
      res.push (input[i]);
    }
  }

  return res;
}
