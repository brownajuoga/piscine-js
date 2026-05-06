function get(key){
    return this.sourceObject[key];
}
function set(key, value){
    sourceObject[key] = value;
    return this.sourceObject[key];
}