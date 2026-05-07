const is = {};

is.num = function(value) {
    if (typeof value !== 'number') {
        return false;
    }
    if (Number.isNaN(value)) {
        return false;
    }
    return true;
};

is.nan = function(value) {
    if (Number.isNaN(value)) {
        return true;
    }
    return false;
};

is.str = function(value) {
    if (typeof value === 'string') {
        return true;
    }
    return false;
};

is.bool = function(value) {
    if (typeof value === 'boolean') {
        return true;
    }
    return false;
};

is.undef = function(value) {
    if (value === undefined) {
        return true;
    }
    return false;
};

is.def = function(value) {
    if (value !== undefined) {
        return true;
    }
    return false;
};

is.arr = function(value) {
    if (Array.isArray(value)) {
        return true;
    }
    return false;
};

is.obj = function(value) {
    if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
        return true;
    }
    return false;
};

is.fun = function(value) {
    if (typeof value === 'function') {
        return true;
    }
    return false;
};

is.truthy = function(value) {
    if (value) {
        return true;
    }
    return false;
};

is.falsy = function(value) {
    if (!value) {
        return true;
    }
    return false;
};