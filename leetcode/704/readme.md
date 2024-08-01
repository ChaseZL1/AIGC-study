# 二分法
- 要注意左闭右闭还是左闭右开，一定要是一个合法的区间
- middle值一定要是一个整数 在js里面 给middle赋值的时候建议使用 Math.floor 让middle成为一个整数 
- 当左闭右闭的时候 left = middle + 1 ， right = middle - 1
- Math.floor是向下取整