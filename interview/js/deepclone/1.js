//有俩个容器 盒子A 有钥匙和钱包
//盒子B 有手机和充电宝

const target = {
    a:1
}
const source ={
    b:2
}
const source2 ={
    c:3
}

// 把盒子B的东西 拷贝到 盒子A
const newTarget = Object.assign(target,source)


console.log(newTarget)
target.a = 3

