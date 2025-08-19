const checkEndString=(end = "", ...arr) => {
    if(arr.length===0){
        return false;
    }
    return arr.some(item => item.endsWith(end));
}
console.log(checkEndString(".com", "example.com"));
console.log(checkEndString(".org", "example.com"));