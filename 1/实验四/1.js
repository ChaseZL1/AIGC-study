function changeBackgroundColor() {
    // 获取用户选择的颜色
    var selectedColor = document.getElementById('colorSelector').value;
    
    // 找到目标div并修改其背景色
    var colorDiv = document.getElementById('colorDiv');
    colorDiv.style.backgroundColor = selectedColor;
}