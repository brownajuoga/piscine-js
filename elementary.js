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

function modulo(a, b){
     if (a < b) {
        return 0;
    }
    if(a < b){
        return a;
    }
    if(b < 0){
        return -modulo(a, -b)
    }
    return modulo(a-b, b);
}
