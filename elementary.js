function multiply(a, b){
    if (b === 0){
        return 0;
    }
    if(b < 0){
        return -multiply(a, -b);
    }
    return a + multiply(a, b-1);
}

function divide(a, b){
    if(a === 0){
        return 0;
    }
    if(b < 0){
        return -divide(a, -b);
    }
    if(a < 0){
        return -divide(-a, b);
    }
    if (a < b) {
        return 0;
    }

    return 1 + divide(a-b, b);
}

function modulo(a, b) {
    if (b === 0) return undefined;
    let absB = b;
    if (b < 0) {
        absB = -b;
    }
    if (a < 0) {
        return -modulo(-a, absB);
    }
    if (a < absB) {
        return a;
    }
    return modulo(a - absB, absB);
}