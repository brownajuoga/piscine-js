const escapeStr = "`\\/\"'";
const arr = [4, "2"];
const obj = {str:"age", num: 18, bool:true, undef:undefined};
const nested = {arr:[4, undefined, '2'], obj:{str:"Hello", num:19, bool:true}};

Object.freeze(arr);
Object.freeze(obj);
Object.freeze(nested);
Object.freeze(nested.obj);
Object.freeze(nested.arr);