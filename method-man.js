function words(str){
    return str.split(" ");
}

function sentence(astr){
    return astr.join(" ");
}

function yell(str){
    return str.toUpperCase();
}

function whisper(str){
    return "*" + str.toLowerCase() + "*";
}

function capitalize(str){
    return str.charAt(0).toUpperCase() + str.slice(1, str.length).toLowerCase();
}