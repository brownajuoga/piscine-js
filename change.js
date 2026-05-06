const sourceObject = {
  num: 42,
  bool: true,
  str: "some text",
  log: console.log,
};

function get(arg){
    return sourceObject[arg];
}
function set(key, val){
    sourceObject[key] = val;
    return sourceObject[key];
}