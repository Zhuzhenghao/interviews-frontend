const jsonp = (url, params, callbackName) => {
  const generateURL = () => {
    let query = '';
    for (const key in params) {
      if (Object.hasOwnProperty.call(params, key)) {
        const element = params[key];
        query += `${key}=${element}&`;
      }
    }

    return `${url}?${query}callback=${callbackName}`;
  };
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = generateURL();
    document.body.appendChild(script);
    window[callbackName] = data => {
      resolve(data);
      document.removeChild(script);
    };
  });
};
