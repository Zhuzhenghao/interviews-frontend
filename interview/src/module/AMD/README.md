# JavaScript 模块化编程

## 参考

[AMD 规范] (<https://github.com/amdjs/amdjs-api/blob/master/AMD.md>)
[AMD]<http://www.ruanyifeng.com/blog/2012/10/asynchronous_module_definition.html>
[Require.js](https://requirejs.org/docs/start.html)

## AMD 是一个规范，Require.js 基于 AMD 规范实现的 JavaScript 文件和模块加载器，用于浏览器

- 异步加载： 使用 RequireJS，会在相关的 js 加载后执行回调函数，这个过程是异步的，所以它不会阻塞页面。
- 按需加载： 通过 RequireJS，你可以在需要加载 js 逻辑的时候再加载对应的 js 模块，不需要的模块就不加载，这样避免了在初始化网页的时候发生大量的请求和数据传输。

## CommonJS 是服务端模块化的先驱，同步加载，服务端效率很高
