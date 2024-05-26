function foo(){
    var a =1
    function bar(){
        console.log(a);
    }
    //return bar
    window.fn = bar
}
foo()
window.fn()