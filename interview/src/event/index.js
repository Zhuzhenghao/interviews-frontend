// document.querySelector('#title').addEventListener('mousedown', (event) => {
//   console.log(event);
//   // if the user’s pointing device is over text, a text selection will not begin.
//   event.preventDefault();
// });

// window.onerror = (err) => {
//   console.log(error);
// };

// var passiveSupported = false;

// try {
//   var options = Object.defineProperty({}, 'passive', {
//     get: function () {
//       passiveSupported = true;
//     },
//   });

//   window.addEventListener('test', null, options);
// } catch (err) {}

let outer = document.getElementsByClassName('outer')[0];
let middle = document.getElementsByClassName('middle')[0];
let inner1 = document.getElementsByClassName('inner1')[0];
let inner2 = document.getElementsByClassName('inner2')[0];

let capture = {
  capture: true,
};
let noneCapture = {
  capture: false,
};
let once = {
  once: true,
};
let noneOnce = {
  once: false,
};
let passive = {
  passive: true,
};
let nonePassive = {
  passive: false,
};

alert = console.log;

// outer.addEventListener('click', onceHandler, once);
// outer.addEventListener('click', noneOnceHandler, noneOnce);
// middle.addEventListener('click', captureHandler, capture);
// middle.addEventListener('click', noneCaptureHandler, noneCapture);
// inner1.addEventListener('click', passiveHandler, passive);
// inner2.addEventListener('click', nonePassiveHandler, nonePassive);

// function onceHandler(event) {
//   alert('outer, once');
// }
// function noneOnceHandler(event) {
//   console.log(this);
//   console.log(this === event.currentTarget);
//   alert('outer, none-once, default');
// }
// function captureHandler(event) {
//   //event.stopImmediatePropagation();
//   alert('middle, capture');
// }
// function noneCaptureHandler(event) {
//   alert('middle, none-capture, default');
// }
// function passiveHandler(event) {
//   // Unable to preventDefault inside passive event listener invocation.
//   //在调用passive事件监听器内部不能使用preventDefault
//   event.preventDefault();
//   alert('inner1, passive, open new page');
// }
// function nonePassiveHandler(event) {
//   event.preventDefault();
//   //event.stopPropagation();
//   alert('inner2, none-passive, default, not open new page');
// }

// var Something = function (element) {
//   // |this| is a newly created object
//   this.name = 'Something Good';
//   this.onclick1 = function (event) {
//     console.log(this.name); // undefined, as |this| is the element
//     console.log(this);
//   };
//   this.onclick2 = function (event) {
//     console.log(this);
//     console.log(this.name); // 'Something Good', as |this| is bound to newly created object
//   };
//   element.addEventListener('click', this.onclick1, false);
//   element.addEventListener('click', this.onclick2.bind(this), false); // Trick
// };
// var s = new Something(document.body);

var Something = function (element) {
  // |this| is a newly created object
  this.name = 'Something Good';
  this.handleEvent = function (event) {
    console.log(this.name); // 'Something Good', as this is bound to newly created object
    switch (event.type) {
      case 'click':
        // some code here...
        break;
      case 'dblclick':
        // some code here...
        break;
    }
  };

  console.log(element);
  // Note that the listeners in this case are |this|, not this.handleEvent
  element.addEventListener('click', this, false);
  // element.addEventListener('dblclick', this, false);

  // You can properly remove the listeners
  // element.removeEventListener('click', this, false);
  // element.removeEventListener('dblclick', this, false);
};
var s = new Something(document.body);
