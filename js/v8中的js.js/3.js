let obj = {
    a : 1,
    b : {n:2},
    c : 'cc',
    d : true,
    e : undefined,
    f : null,
    g : function(){},
    h : Symbol(1),
}
// obj.a = obj.b
// obj.b.m = obj.a
let s = JSON.stringify(obj);
JSON.parse(s)