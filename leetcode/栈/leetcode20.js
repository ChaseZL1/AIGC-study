let s = '(]' // ()[]{}

var isValid = function(s) {
    const obj = {
        '(' : ')',
        '[' : ']',
        '{' : '}'
    }
    // 建栈
    // 遍历字符串s
    // 取到的是左括号，就把另一半存到栈中
    // 如果取到的是右括号，将栈顶的元素取出和该字符对比
    const stack = []
    for(i=0;i<s.length;i++){
        if(s[i]===Object.keys(ojb)){
            stack[i] = obj["s.charAt(s.length)"]
            s.substring(0, s.length - 1);
        }else{
            if(s.charAt(s.length)!==stack[i]){

            }
        }
        
    }
    return true
    


};

console.log(isValid(s));
