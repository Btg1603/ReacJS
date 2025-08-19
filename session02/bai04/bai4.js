const checkElement = (element, ...arr) => {
    if(arr.length===0){
        return false;
    }
    return arr.some(item =>item===element);
}
console.log(checkElement([1, 2, 3, 4, 5], 3));
console.log(checkElement([1, 2, 3, 4, 5], 6)); 
