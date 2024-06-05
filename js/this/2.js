function identify(){
    return this.name.toUpperCase();
}
function speek(){
    var greeting = "Hello I am "+ identify.call(this)
    console.log(greeting); 
}
var p = {
    name:'Tom'
}
speek.call(p)