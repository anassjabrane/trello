function nombredefaçon() {
    if (n===0 || n===1){
        return 1;
    }
    return nombredefaçon(n-1)+nombredefaçon(n-2);
}
let n 
console.log()