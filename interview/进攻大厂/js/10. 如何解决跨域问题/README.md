# 跨域

## JSONP

**JSONP (JSON with Padding)** 是一种早期的解决跨域问题的技术，常用于浏览器端实现跨域请求。它的基本原理是通过 `<script>` 标签的跨域能力来实现数据传输。

### JSONP 的工作原理

1. **通过 `<script>` 标签发起请求**：由于 `<script>` 标签没有跨域限制，浏览器允许从其他域加载脚本，因此可以通过动态创建 `<script>` 标签，向目标服务器请求数据。
2. **回调函数包装**：服务器返回的数据不是普通的 JSON，而是一个包含回调函数的 JavaScript 代码。例如，返回的数据形式如下：

   ```javascript
   myCallbackFunction({ name: 'Alice', age: 25 });
   ```

3. **执行回调函数**：客户端在发送请求时传递一个回调函数的名字，服务器返回的数据会直接调用这个回调函数，将数据传递给客户端。

### 示例：

1. **客户端代码**：

   ```javascript
   function handleResponse(data) {
     console.log(data); // 这里可以处理返回的数据
   }

   var script = document.createElement('script');
   script.src = 'https://example.com/data?callback=handleResponse'; // 请求URL中带有回调函数的名称
   document.body.appendChild(script);
   ```

2. **服务器返回的数据**：

   ```javascript
   handleResponse({ name: 'Alice', age: 25 });
   ```

### JSONP 的优缺点

**优点**：

- 简单易用：能够解决浏览器同源策略下的跨域请求问题。
- 支持 GET 请求：可以用来获取数据。

**缺点**：

- 只能支持 GET 请求，不能处理其他 HTTP 方法（如 POST）。
- 存在安全风险，因为返回的是可执行的 JavaScript 代码，可能会被恶意利用（如 XSS 攻击）。
- 难以处理错误（例如，网络请求失败或返回非预期数据）。

### 现代替代方案

由于 JSONP 存在安全性和功能的限制，现代的跨域解决方案更多地依赖于以下几种方法：

- **CORS (跨源资源共享)**：通过设置 HTTP 头部来允许跨域请求。
- **服务器代理**：前端通过同源的服务器中转请求，从而避开浏览器的跨域限制。

## CORS

**CORS (Cross-Origin Resource Sharing)**，即跨源资源共享，是一种浏览器安全机制，允许网页从不同的域（即不同的源）请求资源。通过设置 HTTP 头部，CORS 使得服务器能够声明哪些源（域、协议和端口）被允许访问资源，从而克服了浏览器的同源策略限制。

### CORS 的工作原理

CORS 基于 HTTP 请求和响应头，通过以下步骤来实现跨域资源的共享：

1. **浏览器发起请求**：当一个网页想要访问另一个域的资源时，浏览器会自动发送一个带有特殊头部（`Origin`）的 HTTP 请求。`Origin` 头部表示发起请求的源（协议 + 域名 + 端口），例如：

   ```http
   Origin: http://example.com
   ```

2. **服务器响应 CORS 头部**：服务器在响应中会包含 CORS 相关的 HTTP 头部，指明允许哪些域进行访问。这些头部通常包括：

   - `Access-Control-Allow-Origin`：指定允许访问资源的源，通常是发起请求的域。
   - `Access-Control-Allow-Methods`：指定允许的 HTTP 方法（如 `GET`, `POST`, `PUT`, `DELETE` 等）。
   - `Access-Control-Allow-Headers`：指定允许的自定义请求头。
   - `Access-Control-Allow-Credentials`：指示浏览器是否应该发送用户凭证（如 cookies 或 HTTP 认证信息）。
   - `Access-Control-Expose-Headers`：指定哪些响应头可以被浏览器访问。
   - `Access-Control-Max-Age`：指定预检请求结果的缓存时间。

3. **简单请求与预检请求**：
   - **简单请求**：如果浏览器发起的请求符合 CORS 标准中定义的简单请求条件（如请求方法为 GET、POST 或 HEAD，且自定义头部不超过某些限制），浏览器会直接发送请求并接收响应。
   - **预检请求**：如果请求不符合简单请求的条件（例如，使用了其他 HTTP 方法，或包含自定义头部），浏览器会先发送一个 **OPTIONS** 请求，称为预检请求。预检请求会询问服务器是否允许跨域请求，只有在服务器返回允许的 CORS 头部时，浏览器才会发送实际的请求。

### CORS 请求类型

- **简单请求**：满足以下条件的请求被认为是简单请求：

  - 使用的方法是 `GET`、`POST` 或 `HEAD`。
  - 只有以下几个常见的 HTTP 请求头部：`Accept`、`Content-Type`（且仅限于 `text/plain`, `application/x-www-form-urlencoded` 或 `multipart/form-data`）。
  - 没有自定义请求头部。

- **预检请求**：如果请求方法是其他如 `PUT` 或 `DELETE`，或者包含自定义请求头部，浏览器会先发送一个 `OPTIONS` 请求作为预检请求，询问服务器是否允许跨域请求。

### 示例

#### 1. 客户端请求（JavaScript）：

```javascript
fetch('https://api.example.com/data', {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
    Authorization: 'Bearer token',
  },
  credentials: 'include', // 是否发送 cookies
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
```

#### 2. 服务器响应 CORS 头部：

服务器响应的 HTTP 头部可能如下：

```http
Access-Control-Allow-Origin: https://example.com
Access-Control-Allow-Methods: GET, POST, PUT
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

### CORS 相关的常见头部说明：

- **`Access-Control-Allow-Origin`**：指定允许哪些源访问该资源。例如：

  ```http
  Access-Control-Allow-Origin: *
  ```

  表示允许任何域访问该资源；如果需要限制，可以指定具体的域：

  ```http
  Access-Control-Allow-Origin: https://example.com
  ```

- **`Access-Control-Allow-Methods`**：指定允许的 HTTP 方法，常见的方法有 `GET`、`POST`、`PUT`、`DELETE` 等：

  ```http
  Access-Control-Allow-Methods: GET, POST, PUT
  ```

- **`Access-Control-Allow-Headers`**：指定允许的请求头部，例如：

  ```http
  Access-Control-Allow-Headers: Content-Type, X-Custom-Header
  ```

- **`Access-Control-Allow-Credentials`**：指定是否允许发送 cookie 或身份凭证：

  ```http
  Access-Control-Allow-Credentials: true
  ```

- **`Access-Control-Max-Age`**：指定预检请求的结果缓存多久（秒），减少频繁的预检请求：
  ```http
  Access-Control-Max-Age: 86400  // 1天
  ```

### CORS 错误处理

如果 CORS 设置不正确，浏览器会阻止跨域请求，并显示错误信息。常见错误包括：

- **No 'Access-Control-Allow-Origin' header is present on the requested resource**：服务器没有返回 `Access-Control-Allow-Origin` 头部，表示没有允许跨域访问。
- **The 'Access-Control-Allow-Origin' header has a value 'null' that is not allowed**：服务器返回的 `Access-Control-Allow-Origin` 头部值为 `null`，不被允许。
- **Preflight response is not successful**：预检请求失败，通常是由于 `OPTIONS` 请求的响应不符合预期。

### CORS 安全性

CORS 机制可以有效防止恶意网站进行跨域请求，但仍然需要开发者注意以下几点安全问题：

- **不要随意允许所有源**：使用 `*` 作为 `Access-Control-Allow-Origin` 的值时，意味着所有网站都可以访问资源，这可能会暴露数据给恶意网站。
- **限制 HTTP 方法和头部**：避免暴露敏感的 HTTP 方法（如 `DELETE`）和自定义头部。
- **验证凭证（cookies）**：当 `Access-Control-Allow-Credentials` 设置为 `true` 时，务必谨慎，确保请求者是可信的。

### 现代替代方案

除了 CORS，另一种常见的跨域解决方案是通过服务器代理请求。比如，前端向同源的服务器发送请求，然后由该服务器向目标服务器发起请求，从而避免跨域问题。

总结来说，CORS 是一种灵活且安全的跨域解决方案，广泛应用于现代 Web 开发中，可以通过设置合适的 HTTP 头部来控制跨域访问。
