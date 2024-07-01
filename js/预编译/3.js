function fn(a,b){
    console.log(a); // 1
    c = 0
    var c; //undefined
    a = 3 //a = 3
    b = 2 //b = 2
    function a (){}
    console.log(b); // 2
    function b(){}
    console.log(b); // 2
}
fn(1)