export function ref(val){
    return createRef(val);
}

function createRef(val){
    return new RefImpl(val);
}

class RefImpl{
    constructor(val){
        this._val = val; //原始类型
    }
}