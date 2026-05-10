const getURL = (dataSet) => {
  const regex = /https?:\/\/[^\s]+/g
  return dataSet.match(regex) || []
}

const greedyQuery = (dataSet) => {
  const urls = getURL(dataSet)
  return urls.filter((url) => {
    const queryMatch = url.match(/\?([^#]*)/)
    if (!queryMatch) return false
    const params = queryMatch[1].split('&')
    return params.length >= 3 && params.every(p => p.includes('='))
  })
}

const notSoGreedy = (dataSet) => {
  const urls = getURL(dataSet)
  return urls.filter((url) => {
    const queryMatch = url.match(/\?([^#]*)/)
    if (!queryMatch) return false
    const params = queryMatch[1].split('&')
    const count = params.filter(p => p.includes('=')).length
    return count >= 2 && count <= 3
  })
}
