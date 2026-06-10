let str = "programming";

let result = str
    .split("")
    .filter(function(item,index){
        return str.indexOf(item) === index;
    })
    .join("");

console.log(result);
