function findExpression(target) {
  function search(current, expression) {
    if (current === target) {
      return expression
    }
    if (current > target) {
      return undefined
    }
    let addPath = search(current + 4, expression + " " + add4)
    if (addPath !== undefined) {
      return addPath
    }
    let mulPath = search(current * 2, expression + " " + mul2)
    if (mulPath !== undefined) {
      return mulPath
    }
    return undefined
  }
  return search(1, "1")
}
