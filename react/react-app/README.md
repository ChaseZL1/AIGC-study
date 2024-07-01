# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

- #root 挂载点， react 接管 
- react/vue 开启了前端开发的新篇章
    - say goodbye to dom coding 
    - mvvm 的世界
- React.createElement('div',props,children)
- JSX 语法  <div>{name}</div> html 也是一种xml  xml in js 界面表现力
    src/index.js JSX -> 编译一下(stylus) -> react 支持JSX 
- ReactDOM.render()

## create-react-app 生产工艺流程的理解

## react 不同的环境 

- /src 开发目录 development 
- npm run build 打包 上线 production
- test 测试阶段 
- 外网没法访问

- 开发流程
    - 当你拿到billbill的offer
    - 领到了开发任务  登录功能
    - src/ 做相应的功能开发
    - localhost:3000 调试
    - npm run build 打包一个上线的代码包 ./build 
    - serve -s ./   本地模拟线上环境
    - PC 局域网地址 移动设备上测试 
    - deply 真正的push上线
    
- vercel 
    - 云开发
    - 本地一键上云
        vercel login 
        vercel deploy 
    - 免费的二级域名 指向你上传的build 目录

- JSX 拥有强大的表现力
    React.createElement() 太繁琐
    写html一样  

模块化，职责分离
- index.js 就负责根节点的接洽 
- App.jsx 根组件 

