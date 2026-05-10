const getURL = (dataSet) => {
  const regex = /https?:\/\/[^\s,]+/g
  return dataSet.match(regex) || []
}

const greedyQuery = (dataSet) => {
  const urls = getURL(dataSet)
  return urls.filter((url) => {
    const queryMatch = url.match(/\?.+/)
    if (!queryMatch) return false
    const params = queryMatch[0].match(/[^?&=]+=[^?&=]+/g)
    return params && params.length >= 3
  })
}

const notSoGreedy = (dataSet) => {
  const urls = getURL(dataSet)
  return urls.filter((url) => {
    const queryMatch = url.match(/\?.+/)
    if (!queryMatch) return false
    const params = queryMatch[0].match(/[^?&=]+=[^?&=]+/g)
    return params && params.length >= 2 && params.length <= 3
  })
}
