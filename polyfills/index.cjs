'use strict';

var node_module = require('node:module');

var _documentCurrentScript = typeof document !== 'undefined' ? document.currentScript : null;
var _isNode = typeof document === 'undefined' || (typeof module === 'object' && module !== null && typeof module.require === 'function');
function getDefaultExportFromCjs (x) {
	return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, 'default') ? x['default'] : x;
}

function getAugmentedNamespace(n) {
  if (Object.prototype.hasOwnProperty.call(n, '__esModule')) return n;
  var f = n.default;
	if (typeof f == "function") {
		var a = function a () {
			var isInstance = false;
      try {
        isInstance = this instanceof a;
      } catch (e) {}
			if (isInstance) {
        return Reflect.construct(f, arguments, this.constructor);
			}
			return f.apply(this, arguments);
		};
		a.prototype = f.prototype;
  } else a = {};
  Object.defineProperty(a, '__esModule', {value: true});
	Object.keys(n).forEach(function (k) {
		var d = Object.getOwnPropertyDescriptor(n, k);
		Object.defineProperty(a, k, d.get ? d : {
			enumerable: true,
			get: function () {
				return n[k];
			}
		});
	});
	return a;
}

var whatwgUrl = {};

var webidl2jsWrapper = {};

function _arrayLikeToArray(r, a) {
  (null == a || a > r.length) && (a = r.length);
  for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e];
  return n;
}
function _assertClassBrand(e, t, n) {
  if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;
  throw new TypeError("Private element is not present on this object");
}
function _assertThisInitialized(e) {
  if (void 0 === e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return e;
}
function asyncGeneratorStep(n, t, e, r, o, a, c) {
  try {
    var i = n[a](c),
      u = i.value;
  } catch (n) {
    return void e(n);
  }
  i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
  return function () {
    var t = this,
      e = arguments;
    return new Promise(function (r, o) {
      var a = n.apply(t, e);
      function _next(n) {
        asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
      }
      function _throw(n) {
        asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
      }
      _next(void 0);
    });
  };
}
function _callSpread(a, e, l) {
  return a.apply(e, l);
}
function _callSuper(e, c, p) {
  return c = _getPrototypeOf(c), _possibleConstructorReturn(e, _isNativeReflectConstruct() ? Reflect.construct(c, p || [], _getPrototypeOf(e).constructor) : c.apply(e, p));
}
function _checkPrivateRedeclaration(e, t) {
  if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");
}
function _classCallCheck(a, n) {
  if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function");
}
function _classPrivateFieldGet2(e, r) {
  return e.get(_assertClassBrand(e, r));
}
function _classPrivateFieldInitSpec(t, i, a) {
  _checkPrivateRedeclaration(t, i), i.set(t, a);
}
function _classPrivateFieldSet2(e, r, s) {
  return e.set(_assertClassBrand(e, r), s), s;
}
function _classPrivateMethodInitSpec(t, a) {
  _checkPrivateRedeclaration(t, a), a.add(t);
}
function _construct(e, o, p) {
  if (_isNativeReflectConstruct()) return Reflect.construct.apply(null, arguments);
  var n = [null];
  n.push.apply(n, o);
  var l = new (e.bind.apply(e, n))();
  return p && _setPrototypeOf(l, p.prototype), l;
}
function _defineProperties(r, t) {
  for (var o = 0; o < t.length; o++) {
    var i = t[o];
    i.enumerable = i.enumerable || false, i.configurable = true, "value" in i && (i.writable = true), Object.defineProperty(r, _toPropertyKey(i.key), i);
  }
}
function _createClass(e, r, t) {
  return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", {
    writable: false
  }), e;
}
function _createForOfIteratorHelper(e, t) {
  var n = "undefined" != typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
  if (!n) {
    if (Array.isArray(e) || (n = _unsupportedIterableToArray(e)) || t) {
      n && (e = n);
      var o = 0,
        F = function () {};
      return {
        s: F,
        n: function () {
          return o >= e.length ? {
            done: true
          } : {
            done: false,
            value: e[o++]
          };
        },
        e: function (r) {
          throw r;
        },
        f: F
      };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var a,
    i,
    u = true;
  return {
    s: function () {
      n = n.call(e);
    },
    n: function () {
      u = true;
      var r = n.next();
      return r.done ? {
        done: true
      } : {
        value: r.value,
        done: u = false
      };
    },
    e: function (r) {
      a = true, i = r;
    },
    f: function () {
      try {
        if (!u && null != n.return) {
          var r = n.return();
          if (Object(r) !== r) throw TypeError("iterator result is not an object");
        }
      } finally {
        if (a) throw i;
      }
    }
  };
}
function _defineProperty(r, t, o) {
  return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, {
    value: o,
    enumerable: true,
    configurable: true,
    writable: true
  }) : r[t] = o, r;
}
function _getPrototypeOf(t) {
  return _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (t) {
    return t.__proto__ || Object.getPrototypeOf(t);
  }, _getPrototypeOf(t);
}
function _inherits(t, r) {
  if ("function" != typeof r && null !== r) throw new TypeError("Super expression must either be null or a function");
  t.prototype = Object.create(r && r.prototype, {
    constructor: {
      value: t,
      writable: true,
      configurable: true
    }
  }), Object.defineProperty(t, "prototype", {
    writable: false
  }), r && _setPrototypeOf(t, r);
}
function _isNativeFunction(t) {
  try {
    return -1 !== Function.toString.call(t).indexOf("[native code]");
  } catch (n) {
    return "function" == typeof t;
  }
}
function _isNativeReflectConstruct() {
  try {
    var t = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
  } catch (t) {}
  return (_isNativeReflectConstruct = function () {
    return !!t;
  })();
}
function _iterableToArray(r) {
  var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value);
    return o;
  }
}
function _iterableToArrayLimit(r, t) {
  var e = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r;
  if (null != e) {
    var l,
      n,
      i,
      a,
      u = [],
      o = true,
      f = false;
    try {
      if (i = (e = e.call(r)).next, 0 === t) ; else for (; !(o = (l = i.call(e)).done) && (u.push(l.value), u.length !== t); o = !0);
    } catch (r) {
      f = true, n = r;
    } finally {
      try {
        if (!o && null != e.return && (a = e.return(), Object(a) !== a)) return;
      } finally {
        if (f) throw n;
      }
    }
    return u;
  }
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _possibleConstructorReturn(t, e) {
  if (e && ("object" == typeof e || "function" == typeof e)) return e;
  if (void 0 !== e) throw new TypeError("Derived constructors may only return object or undefined");
  return _assertThisInitialized(t);
}
function _regenerator() {
  /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */
  var r,
    e,
    o = "function" == typeof Symbol ? Symbol : {},
    n = o.iterator || "@@iterator",
    a = o.toStringTag || "@@toStringTag";
  function i(o, n, a, i) {
    var u = n && n.prototype instanceof Generator ? n : Generator,
      f = Object.create(u.prototype);
    return _regeneratorDefine(f, "_invoke", function (t, o, n) {
      var a,
        i,
        u,
        f = 0,
        p = n || [],
        y = false,
        G = {
          p: 0,
          n: 0,
          v: r,
          a: l,
          f: l.bind(r, 4),
          d: function (t, e) {
            return a = t, i = 0, u = r, G.n = e, c;
          }
        };
      function l(t, o) {
        for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) {
          var n,
            a = p[e],
            l = G.p,
            F = a[2];
          t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0));
        }
        if (n || t > 1) return c;
        throw y = true, o;
      }
      return function (n, p, F) {
        if (f > 1) throw TypeError("Generator is already running");
        for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) {
          a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u);
          try {
            if (f = 2, a) {
              if (i || (n = "next"), e = a[n]) {
                if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object");
                if (!e.done) return e;
                u = e.value, i < 2 && (i = 0);
              } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1);
              a = r;
            } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break;
          } catch (t) {
            a = r, i = 1, u = t;
          } finally {
            f = 1;
          }
        }
        return {
          value: e,
          done: y
        };
      };
    }(o, a, i), true), f;
  }
  var c = {};
  function Generator() {}
  function GeneratorFunction() {}
  function GeneratorFunctionPrototype() {}
  e = Object.getPrototypeOf;
  var u = [][n] ? e(e([][n]())) : (_regeneratorDefine(e = {}, n, function () {
      return this;
    }), e),
    f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u);
  function p(r) {
    return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r;
  }
  return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine(f), _regeneratorDefine(f, a, "Generator"), _regeneratorDefine(f, n, function () {
    return this;
  }), _regeneratorDefine(f, "toString", function () {
    return "[object Generator]";
  }), (_regenerator = function () {
    return {
      w: i,
      m: p
    };
  })();
}
function _regeneratorDefine(e, r, n, t) {
  var i = Object.defineProperty;
  try {
    i({}, "", {});
  } catch (e) {
    i = 0;
  }
  _regeneratorDefine = function (e, r, n, t) {
    function o(r, n) {
      _regeneratorDefine(e, r, function (e) {
        return this._invoke(r, n, e);
      });
    }
    r ? i ? i(e, r, {
      value: n,
      enumerable: !t,
      configurable: !t,
      writable: !t
    }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2));
  }, _regeneratorDefine(e, r, n, t);
}
function _setPrototypeOf(t, e) {
  return _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (t, e) {
    return t.__proto__ = e, t;
  }, _setPrototypeOf(t, e);
}
function _slicedToArray(e, i) {
  return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest();
}
function _toConsumableArray(t) {
  var m = _iterableToArray(t);
  return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread();
}
function _toPrimitive(t, e) {
  if ("object" != typeof t && "function" != typeof t || !t) return t;
  for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;
  throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");
}
function _toPropertyKey(r) {
  var o = _toPrimitive(r, "string");
  return "symbol" == typeof o ? o : o + "";
}
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
function _unsupportedIterableToArray(t, e) {
  if (t) {
    if ("string" == typeof t) return _arrayLikeToArray(t, e);
    var o = {}.toString.call(t).slice(8, -1);
    return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0;
  }
}
function _wrapNativeSuper(p) {
  var n = "function" == typeof Map ? new Map() : void 0;
  return _wrapNativeSuper = function (p) {
    if (null === p || !_isNativeFunction(p)) return p;
    if ("function" != typeof p) throw new TypeError("Super expression must either be null or a function");
    if (void 0 !== n) {
      if (n.has(p)) return n.get(p);
      n.set(p, Wrapper);
    }
    function Wrapper() {
      return _construct(p, arguments, _getPrototypeOf(this).constructor);
    }
    return Wrapper.prototype = Object.create(p.prototype, {
      constructor: {
        value: Wrapper,
        enumerable: false,
        writable: true,
        configurable: true
      }
    }), _setPrototypeOf(Wrapper, p);
  }, _wrapNativeSuper(p);
}

var $conversions$1 = require("webidl-conversions");
var $webidl2js$1 = require("./webidl2js-internals.js");
var $enumerablePrototypeMembers$1 = ["toJSON", "href", "toString", "origin", "protocol", "username", "password", "host", "hostname", "port", "pathname", "search", "searchParams", "hash"];
var $enumerableStaticMembers = ["parse", "canParse"];
var ctorRegistrySymbol$1 = $webidl2js$1.ctorRegistrySymbol;
var interfaceName$1 = "URL";
var $interfaceDescriptor$1 = $webidl2js$1.createInterfaceDescriptor();
exports.interfaceDescriptor = $interfaceDescriptor$1;
function $requireImpl$1(wrapper, globalObject, context) {
  return $webidl2js$1.requireImplForWrapper(wrapper, $interfaceDescriptor$1, globalObject, interfaceName$1, context);
}
exports.is = function (value) {
  return $webidl2js$1.implForWrapperWithInterface(value, $interfaceDescriptor$1) !== null;
};
exports.isImpl = function (value) {
  return $webidl2js$1.isObject(value) && value instanceof Impl$1.implementation;
};
exports.convert = function (globalObject, value) {
  var _ref = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {},
    _ref$context = _ref.context,
    context = _ref$context === void 0 ? "The provided value" : _ref$context;
  var impl = $webidl2js$1.implForWrapperWithInterface(value, $interfaceDescriptor$1);
  if (impl !== null) {
    return impl;
  }
  throw new globalObject.TypeError("".concat(context, " is not of type 'URL'."));
};
function makeWrapper$1(globalObject, newTarget) {
  var proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }
  if (!$webidl2js$1.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol$1]["URL"].prototype;
  }
  return Object.create(proto);
}
exports.create = function (globalObject, constructorArgs, privateData) {
  var wrapper = makeWrapper$1(globalObject);
  return exports.setup(wrapper, globalObject, constructorArgs, privateData);
};
exports.createImpl = function (globalObject, constructorArgs, privateData) {
  var wrapper = exports.create(globalObject, constructorArgs, privateData);
  return $webidl2js$1.implForWrapper(wrapper);
};
exports._internalSetup = function (wrapper, globalObject) {};
exports.setup = function (wrapper, globalObject) {
  var constructorArgs = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
  var privateData = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
  privateData.wrapper = wrapper;
  exports._internalSetup(wrapper, globalObject);
  var impl = new Impl$1.implementation(globalObject, constructorArgs, privateData);
  $webidl2js$1.registerWrapper(wrapper, impl, $interfaceDescriptor$1);
  impl[$webidl2js$1.wrapperSymbol] = wrapper;
  if (Impl$1.init) {
    Impl$1.init(impl);
  }
  return wrapper;
};
exports["new"] = function (globalObject, newTarget) {
  var wrapper = makeWrapper$1(globalObject, newTarget);
  exports._internalSetup(wrapper, globalObject);
  var impl = Object.create(Impl$1.implementation.prototype);
  $webidl2js$1.registerWrapper(wrapper, impl, $interfaceDescriptor$1);
  impl[$webidl2js$1.wrapperSymbol] = wrapper;
  if (Impl$1.init) {
    Impl$1.init(impl);
  }
  return impl;
};
var exposed$1 = new Set(["Window", "Worker"]);
exports.install = function (globalObject, globalNames) {
  if (!globalNames.some(function (globalName) {
    return exposed$1.has(globalName);
  })) {
    return;
  }
  var ctorRegistry = $webidl2js$1.initCtorRegistry(globalObject);
  var URL = /*#__PURE__*/function () {
    function URL(url) {
      _classCallCheck(this, URL);
      if (arguments.length < 1) {
        throw new globalObject.TypeError("Failed to construct 'URL': 1 argument required, but only ".concat(arguments.length, " present."));
      }
      var args = [];
      {
        var curArg = arguments[0];
        curArg = $conversions$1["USVString"](curArg, {
          context: "Failed to construct 'URL': parameter 1",
          globals: globalObject
        });
        args.push(curArg);
      }
      {
        var _curArg = arguments[1];
        if (_curArg !== undefined) {
          _curArg = $conversions$1["USVString"](_curArg, {
            context: "Failed to construct 'URL': parameter 2",
            globals: globalObject
          });
        }
        args.push(_curArg);
      }
      return exports.setup(Object.create((this instanceof URL ? this.constructor : void 0).prototype), globalObject, args);
    }
    return _createClass(URL, [{
      key: "toJSON",
      value: function toJSON() {
        var _this;
        var $impl = $requireImpl$1((_this = this) !== null && _this !== void 0 ? _this : globalObject, globalObject, "toJSON");
        return $impl.toJSON();
      }
    }, {
      key: "href",
      get: function get() {
        var _this2;
        var $impl = $requireImpl$1((_this2 = this) !== null && _this2 !== void 0 ? _this2 : globalObject, globalObject, "get href");
        return $impl["href"];
      },
      set: function set(V) {
        var _this3;
        var $impl = $requireImpl$1((_this3 = this) !== null && _this3 !== void 0 ? _this3 : globalObject, globalObject, "set href");
        V = $conversions$1["USVString"](V, {
          context: "Failed to set the 'href' property on 'URL': The provided value",
          globals: globalObject
        });
        $impl["href"] = V;
      }
    }, {
      key: "toString",
      value: function toString() {
        var $impl = $requireImpl$1(this, globalObject, "toString");
        return $impl["href"];
      }
    }, {
      key: "origin",
      get: function get() {
        var _this4;
        var $impl = $requireImpl$1((_this4 = this) !== null && _this4 !== void 0 ? _this4 : globalObject, globalObject, "get origin");
        return $impl["origin"];
      }
    }, {
      key: "protocol",
      get: function get() {
        var _this5;
        var $impl = $requireImpl$1((_this5 = this) !== null && _this5 !== void 0 ? _this5 : globalObject, globalObject, "get protocol");
        return $impl["protocol"];
      },
      set: function set(V) {
        var _this6;
        var $impl = $requireImpl$1((_this6 = this) !== null && _this6 !== void 0 ? _this6 : globalObject, globalObject, "set protocol");
        V = $conversions$1["USVString"](V, {
          context: "Failed to set the 'protocol' property on 'URL': The provided value",
          globals: globalObject
        });
        $impl["protocol"] = V;
      }
    }, {
      key: "username",
      get: function get() {
        var _this7;
        var $impl = $requireImpl$1((_this7 = this) !== null && _this7 !== void 0 ? _this7 : globalObject, globalObject, "get username");
        return $impl["username"];
      },
      set: function set(V) {
        var _this8;
        var $impl = $requireImpl$1((_this8 = this) !== null && _this8 !== void 0 ? _this8 : globalObject, globalObject, "set username");
        V = $conversions$1["USVString"](V, {
          context: "Failed to set the 'username' property on 'URL': The provided value",
          globals: globalObject
        });
        $impl["username"] = V;
      }
    }, {
      key: "password",
      get: function get() {
        var _this9;
        var $impl = $requireImpl$1((_this9 = this) !== null && _this9 !== void 0 ? _this9 : globalObject, globalObject, "get password");
        return $impl["password"];
      },
      set: function set(V) {
        var _this0;
        var $impl = $requireImpl$1((_this0 = this) !== null && _this0 !== void 0 ? _this0 : globalObject, globalObject, "set password");
        V = $conversions$1["USVString"](V, {
          context: "Failed to set the 'password' property on 'URL': The provided value",
          globals: globalObject
        });
        $impl["password"] = V;
      }
    }, {
      key: "host",
      get: function get() {
        var _this1;
        var $impl = $requireImpl$1((_this1 = this) !== null && _this1 !== void 0 ? _this1 : globalObject, globalObject, "get host");
        return $impl["host"];
      },
      set: function set(V) {
        var _this10;
        var $impl = $requireImpl$1((_this10 = this) !== null && _this10 !== void 0 ? _this10 : globalObject, globalObject, "set host");
        V = $conversions$1["USVString"](V, {
          context: "Failed to set the 'host' property on 'URL': The provided value",
          globals: globalObject
        });
        $impl["host"] = V;
      }
    }, {
      key: "hostname",
      get: function get() {
        var _this11;
        var $impl = $requireImpl$1((_this11 = this) !== null && _this11 !== void 0 ? _this11 : globalObject, globalObject, "get hostname");
        return $impl["hostname"];
      },
      set: function set(V) {
        var _this12;
        var $impl = $requireImpl$1((_this12 = this) !== null && _this12 !== void 0 ? _this12 : globalObject, globalObject, "set hostname");
        V = $conversions$1["USVString"](V, {
          context: "Failed to set the 'hostname' property on 'URL': The provided value",
          globals: globalObject
        });
        $impl["hostname"] = V;
      }
    }, {
      key: "port",
      get: function get() {
        var _this13;
        var $impl = $requireImpl$1((_this13 = this) !== null && _this13 !== void 0 ? _this13 : globalObject, globalObject, "get port");
        return $impl["port"];
      },
      set: function set(V) {
        var _this14;
        var $impl = $requireImpl$1((_this14 = this) !== null && _this14 !== void 0 ? _this14 : globalObject, globalObject, "set port");
        V = $conversions$1["USVString"](V, {
          context: "Failed to set the 'port' property on 'URL': The provided value",
          globals: globalObject
        });
        $impl["port"] = V;
      }
    }, {
      key: "pathname",
      get: function get() {
        var _this15;
        var $impl = $requireImpl$1((_this15 = this) !== null && _this15 !== void 0 ? _this15 : globalObject, globalObject, "get pathname");
        return $impl["pathname"];
      },
      set: function set(V) {
        var _this16;
        var $impl = $requireImpl$1((_this16 = this) !== null && _this16 !== void 0 ? _this16 : globalObject, globalObject, "set pathname");
        V = $conversions$1["USVString"](V, {
          context: "Failed to set the 'pathname' property on 'URL': The provided value",
          globals: globalObject
        });
        $impl["pathname"] = V;
      }
    }, {
      key: "search",
      get: function get() {
        var _this17;
        var $impl = $requireImpl$1((_this17 = this) !== null && _this17 !== void 0 ? _this17 : globalObject, globalObject, "get search");
        return $impl["search"];
      },
      set: function set(V) {
        var _this18;
        var $impl = $requireImpl$1((_this18 = this) !== null && _this18 !== void 0 ? _this18 : globalObject, globalObject, "set search");
        V = $conversions$1["USVString"](V, {
          context: "Failed to set the 'search' property on 'URL': The provided value",
          globals: globalObject
        });
        $impl["search"] = V;
      }
    }, {
      key: "searchParams",
      get: function get() {
        var _this19;
        var $impl = $requireImpl$1((_this19 = this) !== null && _this19 !== void 0 ? _this19 : globalObject, globalObject, "get searchParams");
        return $webidl2js$1.getSameObject(this, "searchParams", function () {
          return $webidl2js$1.tryWrapperForImpl($impl["searchParams"]);
        });
      }
    }, {
      key: "hash",
      get: function get() {
        var _this20;
        var $impl = $requireImpl$1((_this20 = this) !== null && _this20 !== void 0 ? _this20 : globalObject, globalObject, "get hash");
        return $impl["hash"];
      },
      set: function set(V) {
        var _this21;
        var $impl = $requireImpl$1((_this21 = this) !== null && _this21 !== void 0 ? _this21 : globalObject, globalObject, "set hash");
        V = $conversions$1["USVString"](V, {
          context: "Failed to set the 'hash' property on 'URL': The provided value",
          globals: globalObject
        });
        $impl["hash"] = V;
      }
    }], [{
      key: "parse",
      value: function parse(url) {
        var _Impl$implementation;
        if (arguments.length < 1) {
          throw new globalObject.TypeError("Failed to execute 'parse' on 'URL': 1 argument required, but only ".concat(arguments.length, " present."));
        }
        var args = [];
        {
          var curArg = arguments[0];
          curArg = $conversions$1["USVString"](curArg, {
            context: "Failed to execute 'parse' on 'URL': parameter 1",
            globals: globalObject
          });
          args.push(curArg);
        }
        {
          var _curArg2 = arguments[1];
          if (_curArg2 !== undefined) {
            _curArg2 = $conversions$1["USVString"](_curArg2, {
              context: "Failed to execute 'parse' on 'URL': parameter 2",
              globals: globalObject
            });
          }
          args.push(_curArg2);
        }
        return $webidl2js$1.tryWrapperForImpl((_Impl$implementation = Impl$1.implementation).parse.apply(_Impl$implementation, [globalObject].concat(args)));
      }
    }, {
      key: "canParse",
      value: function canParse(url) {
        var _Impl$implementation2;
        if (arguments.length < 1) {
          throw new globalObject.TypeError("Failed to execute 'canParse' on 'URL': 1 argument required, but only ".concat(arguments.length, " present."));
        }
        var args = [];
        {
          var curArg = arguments[0];
          curArg = $conversions$1["USVString"](curArg, {
            context: "Failed to execute 'canParse' on 'URL': parameter 1",
            globals: globalObject
          });
          args.push(curArg);
        }
        {
          var _curArg3 = arguments[1];
          if (_curArg3 !== undefined) {
            _curArg3 = $conversions$1["USVString"](_curArg3, {
              context: "Failed to execute 'canParse' on 'URL': parameter 2",
              globals: globalObject
            });
          }
          args.push(_curArg3);
        }
        return (_Impl$implementation2 = Impl$1.implementation).canParse.apply(_Impl$implementation2, args);
      }
    }]);
  }();
  $webidl2js$1.makeEnumerable(URL.prototype, $enumerablePrototypeMembers$1);
  Object.defineProperties(URL.prototype, _defineProperty({}, Symbol.toStringTag, {
    value: "URL",
    configurable: true
  }));
  $webidl2js$1.makeEnumerable(URL, $enumerableStaticMembers);
  ctorRegistry[interfaceName$1] = URL;
  Object.defineProperty(globalObject, interfaceName$1, {
    configurable: true,
    writable: true,
    value: URL
  });
  if (globalNames.includes("Window")) {
    Object.defineProperty(globalObject, "webkitURL", {
      configurable: true,
      writable: true,
      value: URL
    });
  }
};
var Impl$1 = require("./URL-impl.js");

var URL$1 = /*#__PURE__*/Object.freeze({
	__proto__: null
});

var require$$0 = /*@__PURE__*/getAugmentedNamespace(URL$1);

var $conversions = require("webidl-conversions");
var $webidl2js = require("./webidl2js-internals.js");
var Function$1 = require("./Function.js");
var $enumerablePrototypeMembers = ["append", "delete", "get", "getAll", "has", "set", "sort", "toString", "keys", "values", "entries", "forEach", "size"];
var newObjectInRealm = $webidl2js.newObjectInRealm;
var ctorRegistrySymbol = $webidl2js.ctorRegistrySymbol;
var interfaceName = "URLSearchParams";
var $interfaceDescriptor = $webidl2js.createInterfaceDescriptor();
exports.interfaceDescriptor = $interfaceDescriptor;
function $requireImpl(wrapper, globalObject, context) {
  return $webidl2js.requireImplForWrapper(wrapper, $interfaceDescriptor, globalObject, interfaceName, context);
}
exports.is = function (value) {
  return $webidl2js.implForWrapperWithInterface(value, $interfaceDescriptor) !== null;
};
exports.isImpl = function (value) {
  return $webidl2js.isObject(value) && value instanceof Impl.implementation;
};
exports.convert = function (globalObject, value) {
  var _ref = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {},
    _ref$context = _ref.context,
    context = _ref$context === void 0 ? "The provided value" : _ref$context;
  var impl = $webidl2js.implForWrapperWithInterface(value, $interfaceDescriptor);
  if (impl !== null) {
    return impl;
  }
  throw new globalObject.TypeError("".concat(context, " is not of type 'URLSearchParams'."));
};
exports.createDefaultIterator = function (globalObject, target, kind) {
  var ctorRegistry = globalObject[ctorRegistrySymbol];
  var iteratorPrototype = ctorRegistry["URLSearchParams Iterator"];
  var iterator = Object.create(iteratorPrototype);
  Object.defineProperty(iterator, $webidl2js.iterInternalSymbol, {
    value: {
      target: target,
      kind: kind,
      index: 0
    },
    configurable: true
  });
  return iterator;
};
function makeWrapper(globalObject, newTarget) {
  var proto;
  if (newTarget !== undefined) {
    proto = newTarget.prototype;
  }
  if (!$webidl2js.isObject(proto)) {
    proto = globalObject[ctorRegistrySymbol]["URLSearchParams"].prototype;
  }
  return Object.create(proto);
}
exports.create = function (globalObject, constructorArgs, privateData) {
  var wrapper = makeWrapper(globalObject);
  return exports.setup(wrapper, globalObject, constructorArgs, privateData);
};
exports.createImpl = function (globalObject, constructorArgs, privateData) {
  var wrapper = exports.create(globalObject, constructorArgs, privateData);
  return $webidl2js.implForWrapper(wrapper);
};
exports._internalSetup = function (wrapper, globalObject) {};
exports.setup = function (wrapper, globalObject) {
  var constructorArgs = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
  var privateData = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
  privateData.wrapper = wrapper;
  exports._internalSetup(wrapper, globalObject);
  var impl = new Impl.implementation(globalObject, constructorArgs, privateData);
  $webidl2js.registerWrapper(wrapper, impl, $interfaceDescriptor);
  impl[$webidl2js.wrapperSymbol] = wrapper;
  if (Impl.init) {
    Impl.init(impl);
  }
  return wrapper;
};
exports["new"] = function (globalObject, newTarget) {
  var wrapper = makeWrapper(globalObject, newTarget);
  exports._internalSetup(wrapper, globalObject);
  var impl = Object.create(Impl.implementation.prototype);
  $webidl2js.registerWrapper(wrapper, impl, $interfaceDescriptor);
  impl[$webidl2js.wrapperSymbol] = wrapper;
  if (Impl.init) {
    Impl.init(impl);
  }
  return impl;
};
var exposed = new Set(["Window", "Worker"]);
exports.install = function (globalObject, globalNames) {
  if (!globalNames.some(function (globalName) {
    return exposed.has(globalName);
  })) {
    return;
  }
  var ctorRegistry = $webidl2js.initCtorRegistry(globalObject);
  var URLSearchParams = /*#__PURE__*/function () {
    function URLSearchParams() {
      _classCallCheck(this, URLSearchParams);
      var args = [];
      {
        var curArg = arguments[0];
        if (curArg !== undefined) {
          {
            var sequence;
            if ($webidl2js.isObject(curArg) && (sequence = $webidl2js.tryConvertSequence(globalObject, curArg, function (item) {
              if (!$webidl2js.isObject(item)) {
                throw new globalObject.TypeError("Failed to construct 'URLSearchParams': parameter 1's element is not an iterable object.");
              } else {
                var V = [];
                var tmp = item;
                var _iterator = _createForOfIteratorHelper(tmp),
                  _step;
                try {
                  for (_iterator.s(); !(_step = _iterator.n()).done;) {
                    var nextItem = _step.value;
                    nextItem = $conversions["USVString"](nextItem, {
                      context: "Failed to construct 'URLSearchParams': parameter 1's element's element",
                      globals: globalObject
                    });
                    V.push(nextItem);
                  }
                } catch (err) {
                  _iterator.e(err);
                } finally {
                  _iterator.f();
                }
                item = V;
              }
              return item;
            }, "Failed to construct 'URLSearchParams': parameter 1")) !== undefined) {
              curArg = sequence;
            } else if ($webidl2js.isObject(curArg)) {
              if (!$webidl2js.isObject(curArg)) {
                throw new globalObject.TypeError("Failed to construct 'URLSearchParams': parameter 1 record is not an object.");
              } else {
                var result = Object.create(null);
                var _iterator2 = _createForOfIteratorHelper(Reflect.ownKeys(curArg)),
                  _step2;
                try {
                  for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
                    var key = _step2.value;
                    var desc = Object.getOwnPropertyDescriptor(curArg, key);
                    if (desc && desc.enumerable) {
                      var typedKey = key;
                      typedKey = $conversions["USVString"](typedKey, {
                        context: "Failed to construct 'URLSearchParams': parameter 1 record's key",
                        globals: globalObject
                      });
                      var typedValue = curArg[key];
                      typedValue = $conversions["USVString"](typedValue, {
                        context: "Failed to construct 'URLSearchParams': parameter 1 record's value",
                        globals: globalObject
                      });
                      result[typedKey] = typedValue;
                    }
                  }
                } catch (err) {
                  _iterator2.e(err);
                } finally {
                  _iterator2.f();
                }
                curArg = result;
              }
            } else {
              curArg = $conversions["USVString"](curArg, {
                context: "Failed to construct 'URLSearchParams': parameter 1",
                globals: globalObject
              });
            }
          }
        } else {
          curArg = "";
        }
        args.push(curArg);
      }
      return exports.setup(Object.create((this instanceof URLSearchParams ? this.constructor : void 0).prototype), globalObject, args);
    }
    return _createClass(URLSearchParams, [{
      key: "append",
      value: function append(name, value) {
        var _this;
        var $impl = $requireImpl((_this = this) !== null && _this !== void 0 ? _this : globalObject, globalObject, "append");
        if (arguments.length < 2) {
          throw new globalObject.TypeError("Failed to execute 'append' on 'URLSearchParams': 2 arguments required, but only ".concat(arguments.length, " present."));
        }
        var args = [];
        {
          var curArg = arguments[0];
          curArg = $conversions["USVString"](curArg, {
            context: "Failed to execute 'append' on 'URLSearchParams': parameter 1",
            globals: globalObject
          });
          args.push(curArg);
        }
        {
          var _curArg = arguments[1];
          _curArg = $conversions["USVString"](_curArg, {
            context: "Failed to execute 'append' on 'URLSearchParams': parameter 2",
            globals: globalObject
          });
          args.push(_curArg);
        }
        return $webidl2js.tryWrapperForImpl($impl.append.apply($impl, args));
      }
    }, {
      key: "delete",
      value: function _delete(name) {
        var _this2;
        var $impl = $requireImpl((_this2 = this) !== null && _this2 !== void 0 ? _this2 : globalObject, globalObject, "delete");
        if (arguments.length < 1) {
          throw new globalObject.TypeError("Failed to execute 'delete' on 'URLSearchParams': 1 argument required, but only ".concat(arguments.length, " present."));
        }
        var args = [];
        {
          var curArg = arguments[0];
          curArg = $conversions["USVString"](curArg, {
            context: "Failed to execute 'delete' on 'URLSearchParams': parameter 1",
            globals: globalObject
          });
          args.push(curArg);
        }
        {
          var _curArg2 = arguments[1];
          if (_curArg2 !== undefined) {
            _curArg2 = $conversions["USVString"](_curArg2, {
              context: "Failed to execute 'delete' on 'URLSearchParams': parameter 2",
              globals: globalObject
            });
          }
          args.push(_curArg2);
        }
        return $webidl2js.tryWrapperForImpl($impl["delete"].apply($impl, args));
      }
    }, {
      key: "get",
      value: function get(name) {
        var _this3;
        var $impl = $requireImpl((_this3 = this) !== null && _this3 !== void 0 ? _this3 : globalObject, globalObject, "get");
        if (arguments.length < 1) {
          throw new globalObject.TypeError("Failed to execute 'get' on 'URLSearchParams': 1 argument required, but only ".concat(arguments.length, " present."));
        }
        var args = [];
        {
          var curArg = arguments[0];
          curArg = $conversions["USVString"](curArg, {
            context: "Failed to execute 'get' on 'URLSearchParams': parameter 1",
            globals: globalObject
          });
          args.push(curArg);
        }
        return $impl.get.apply($impl, args);
      }
    }, {
      key: "getAll",
      value: function getAll(name) {
        var _this4;
        var $impl = $requireImpl((_this4 = this) !== null && _this4 !== void 0 ? _this4 : globalObject, globalObject, "getAll");
        if (arguments.length < 1) {
          throw new globalObject.TypeError("Failed to execute 'getAll' on 'URLSearchParams': 1 argument required, but only ".concat(arguments.length, " present."));
        }
        var args = [];
        {
          var curArg = arguments[0];
          curArg = $conversions["USVString"](curArg, {
            context: "Failed to execute 'getAll' on 'URLSearchParams': parameter 1",
            globals: globalObject
          });
          args.push(curArg);
        }
        return $webidl2js.tryWrapperForImpl($impl.getAll.apply($impl, args));
      }
    }, {
      key: "has",
      value: function has(name) {
        var _this5;
        var $impl = $requireImpl((_this5 = this) !== null && _this5 !== void 0 ? _this5 : globalObject, globalObject, "has");
        if (arguments.length < 1) {
          throw new globalObject.TypeError("Failed to execute 'has' on 'URLSearchParams': 1 argument required, but only ".concat(arguments.length, " present."));
        }
        var args = [];
        {
          var curArg = arguments[0];
          curArg = $conversions["USVString"](curArg, {
            context: "Failed to execute 'has' on 'URLSearchParams': parameter 1",
            globals: globalObject
          });
          args.push(curArg);
        }
        {
          var _curArg3 = arguments[1];
          if (_curArg3 !== undefined) {
            _curArg3 = $conversions["USVString"](_curArg3, {
              context: "Failed to execute 'has' on 'URLSearchParams': parameter 2",
              globals: globalObject
            });
          }
          args.push(_curArg3);
        }
        return $impl.has.apply($impl, args);
      }
    }, {
      key: "set",
      value: function set(name, value) {
        var _this6;
        var $impl = $requireImpl((_this6 = this) !== null && _this6 !== void 0 ? _this6 : globalObject, globalObject, "set");
        if (arguments.length < 2) {
          throw new globalObject.TypeError("Failed to execute 'set' on 'URLSearchParams': 2 arguments required, but only ".concat(arguments.length, " present."));
        }
        var args = [];
        {
          var curArg = arguments[0];
          curArg = $conversions["USVString"](curArg, {
            context: "Failed to execute 'set' on 'URLSearchParams': parameter 1",
            globals: globalObject
          });
          args.push(curArg);
        }
        {
          var _curArg4 = arguments[1];
          _curArg4 = $conversions["USVString"](_curArg4, {
            context: "Failed to execute 'set' on 'URLSearchParams': parameter 2",
            globals: globalObject
          });
          args.push(_curArg4);
        }
        return $webidl2js.tryWrapperForImpl($impl.set.apply($impl, args));
      }
    }, {
      key: "sort",
      value: function sort() {
        var _this7;
        var $impl = $requireImpl((_this7 = this) !== null && _this7 !== void 0 ? _this7 : globalObject, globalObject, "sort");
        return $webidl2js.tryWrapperForImpl($impl.sort());
      }
    }, {
      key: "toString",
      value: function toString() {
        var _this8;
        var $impl = $requireImpl((_this8 = this) !== null && _this8 !== void 0 ? _this8 : globalObject, globalObject, "toString");
        return $impl.toString();
      }
    }, {
      key: "keys",
      value: function keys() {
        var $impl = $requireImpl(this, globalObject, "keys");
        return exports.createDefaultIterator(globalObject, $impl, "key");
      }
    }, {
      key: "values",
      value: function values() {
        var $impl = $requireImpl(this, globalObject, "values");
        return exports.createDefaultIterator(globalObject, $impl, "value");
      }
    }, {
      key: "entries",
      value: function entries() {
        var $impl = $requireImpl(this, globalObject, "entries");
        return exports.createDefaultIterator(globalObject, $impl, "key+value");
      }
    }, {
      key: "forEach",
      value: function forEach(callback) {
        var $impl = $requireImpl(this, globalObject, "forEach");
        if (arguments.length < 1) {
          throw new globalObject.TypeError("Failed to execute 'forEach' on 'iterable': 1 argument required, but only 0 present.");
        }
        callback = Function$1.convert(globalObject, callback, {
          context: "Failed to execute 'forEach' on 'iterable': The callback provided as parameter 1"
        });
        var thisArg = arguments[1];
        var pairs = Array.from($impl);
        var i = 0;
        while (i < pairs.length) {
          var _pairs$i$map = pairs[i].map($webidl2js.tryWrapperForImpl),
            _pairs$i$map2 = _slicedToArray(_pairs$i$map, 2),
            key = _pairs$i$map2[0],
            value = _pairs$i$map2[1];
          callback.call(thisArg, value, key, this);
          pairs = Array.from($impl);
          i++;
        }
      }
    }, {
      key: "size",
      get: function get() {
        var _this9;
        var $impl = $requireImpl((_this9 = this) !== null && _this9 !== void 0 ? _this9 : globalObject, globalObject, "get size");
        return $impl["size"];
      }
    }]);
  }();
  $webidl2js.makeEnumerable(URLSearchParams.prototype, $enumerablePrototypeMembers);
  Object.defineProperties(URLSearchParams.prototype, _defineProperty(_defineProperty({}, Symbol.toStringTag, {
    value: "URLSearchParams",
    configurable: true
  }), Symbol.iterator, {
    value: URLSearchParams.prototype.entries,
    configurable: true,
    writable: true
  }));
  ctorRegistry[interfaceName] = URLSearchParams;
  ctorRegistry["URLSearchParams Iterator"] = Object.create(ctorRegistry["%IteratorPrototype%"], _defineProperty({}, Symbol.toStringTag, {
    configurable: true,
    value: "URLSearchParams Iterator"
  }));
  $webidl2js.define(ctorRegistry["URLSearchParams Iterator"], {
    next: function next() {
      var internal = this && this[$webidl2js.iterInternalSymbol];
      if (!internal) {
        throw new globalObject.TypeError("next() called on a value that is not a URLSearchParams iterator object");
      }
      var target = internal.target,
        kind = internal.kind,
        index = internal.index;
      var values = Array.from(target);
      var len = values.length;
      if (index >= len) {
        return newObjectInRealm(globalObject, {
          value: undefined,
          done: true
        });
      }
      var pair = values[index];
      internal.index = index + 1;
      return newObjectInRealm(globalObject, $webidl2js.iteratorResult(pair.map($webidl2js.tryWrapperForImpl), kind));
    }
  });
  Object.defineProperty(globalObject, interfaceName, {
    configurable: true,
    writable: true,
    value: URLSearchParams
  });
};
var Impl = require("./URLSearchParams-impl.js");

var URLSearchParams = /*#__PURE__*/Object.freeze({
	__proto__: null
});

var require$$1$2 = /*@__PURE__*/getAugmentedNamespace(URLSearchParams);

var hasRequiredWebidl2jsWrapper;

function requireWebidl2jsWrapper () {
	if (hasRequiredWebidl2jsWrapper) return webidl2jsWrapper;
	hasRequiredWebidl2jsWrapper = 1;

	var URL = require$$0;
	var URLSearchParams = require$$1$2;
	webidl2jsWrapper.URL = URL;
	webidl2jsWrapper.URLSearchParams = URLSearchParams;
	return webidl2jsWrapper;
}

require("@exodus/bytes/encoding.js"); // for legacy multi-byte encodings
var _require$2 = require("@exodus/bytes/whatwg.js"),
  percentEncodeAfterEncoding = _require$2.percentEncodeAfterEncoding;
var infra$2 = require("./infra");
var _require2$1 = require("./encoding"),
  utf8DecodeWithoutBOM = _require2$1.utf8DecodeWithoutBOM;
var _require3 = require("./url-miscellaneous"),
  containsForbiddenHostCodePoint$1 = _require3.containsForbiddenHostCodePoint,
  containsPercentEncodedByte$1 = _require3.containsPercentEncodedByte,
  defaultPort$1 = _require3.defaultPort,
  domainParser$1 = _require3.domainParser,
  endsInANumber$1 = _require3.endsInANumber,
  failure$1 = _require3.failure,
  isInvalidURLCodePoint$1 = _require3.isInvalidURLCodePoint,
  isNormalizedWindowsDriveLetterString$1 = _require3.isNormalizedWindowsDriveLetterString,
  isSpecialScheme$1 = _require3.isSpecialScheme,
  isWindowsDriveLetterCodePoints$1 = _require3.isWindowsDriveLetterCodePoints,
  isWindowsDriveLetterString$1 = _require3.isWindowsDriveLetterString,
  parseIPv4Number$1 = _require3.parseIPv4Number,
  p$2 = _require3.p;
var _require4 = require("./percent-encoding"),
  percentDecodeString$1 = _require4.percentDecodeString,
  utf8PercentEncodeCodePoint$1 = _require4.utf8PercentEncodeCodePoint,
  utf8PercentEncodeString$1 = _require4.utf8PercentEncodeString,
  isC0ControlPercentEncode$1 = _require4.isC0ControlPercentEncode,
  isFragmentPercentEncode$1 = _require4.isFragmentPercentEncode,
  extraQueryPercentEncodeChars$1 = _require4.extraQueryPercentEncodeChars,
  extraSpecialQueryPercentEncodeChars$1 = _require4.extraSpecialQueryPercentEncodeChars,
  isPathPercentEncode$1 = _require4.isPathPercentEncode,
  isUserinfoPercentEncode$1 = _require4.isUserinfoPercentEncode;
function countSymbols(str) {
  return _toConsumableArray(str).length;
}
function at(input, idx) {
  var c = input[idx];
  return isNaN(c) ? undefined : String.fromCodePoint(c);
}
function isSingleDot(buffer) {
  return buffer === "." || buffer.toLowerCase() === "%2e";
}
function isDoubleDot(buffer) {
  buffer = buffer.toLowerCase();
  return buffer === ".." || buffer === "%2e." || buffer === ".%2e" || buffer === "%2e%2e";
}
function isInvalidPercentEncoding(input, pointer) {
  return input[pointer] === p$2("%") && (!infra$2.isASCIIHex(input[pointer + 1]) || !infra$2.isASCIIHex(input[pointer + 2]));
}
function validateURLUnits(input) {
  var validationErrors = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  if (validationErrors === null) {
    return;
  }
  var codePoints = Array.from(input, function (c) {
    return c.codePointAt(0);
  });
  if (codePoints.some(isInvalidURLCodePoint$1)) {
    validationErrors.push("invalid-URL-unit");
  }
  if (codePoints.some(function (_, i) {
    return isInvalidPercentEncoding(codePoints, i);
  })) {
    validationErrors.push("invalid-URL-unit");
  }
}
function isSpecial(url) {
  return isSpecialScheme$1(url.scheme);
}
function isNotSpecial(url) {
  return !isSpecialScheme$1(url.scheme);
}
function parseIPv4(input) {
  var validationErrors = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  var parts = input.split(".");
  if (parts[parts.length - 1] === "") {
    validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv4-empty-part");
    if (parts.length > 1) {
      parts.pop();
    }
  }
  if (parts.length > 4) {
    validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv4-too-many-parts");
    return failure$1;
  }
  if (parts.length < 4) {
    validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv4-too-few-parts");
  }
  var numbers = [];
  var _iterator = _createForOfIteratorHelper(parts),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var part = _step.value;
      var _n = parseIPv4Number$1(part, validationErrors);
      if (_n === failure$1) {
        validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv4-non-numeric-part");
        return failure$1;
      }
      numbers.push(_n);
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  if (validationErrors !== null && numbers.some(function (n) {
    return n > 255;
  })) {
    validationErrors.push("IPv4-out-of-range-part");
  }
  for (var i = 0; i < numbers.length - 1; ++i) {
    if (numbers[i] > 255) {
      return failure$1;
    }
  }
  if (numbers[numbers.length - 1] >= Math.pow(256, 5 - numbers.length)) {
    return failure$1;
  }
  var ipv4 = numbers.pop();
  var counter = 0;
  for (var _i = 0, _numbers = numbers; _i < _numbers.length; _i++) {
    var n = _numbers[_i];
    ipv4 += n * Math.pow(256, 3 - counter);
    ++counter;
  }
  return ipv4;
}
function serializeIPv4(address) {
  var output = "";
  var n = address;
  for (var i = 1; i <= 4; ++i) {
    output = String(n % 256) + output;
    if (i !== 4) {
      output = ".".concat(output);
    }
    n = Math.floor(n / 256);
  }
  return output;
}
function parseIPv6(input) {
  var validationErrors = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  var address = [0, 0, 0, 0, 0, 0, 0, 0];
  var pieceIndex = 0;
  var compress = null;
  var pointer = 0;
  input = Array.from(input, function (c) {
    return c.codePointAt(0);
  });
  if (input[pointer] === p$2(":")) {
    if (input[pointer + 1] !== p$2(":")) {
      validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv6-invalid-compression");
      return failure$1;
    }
    pointer += 2;
    ++pieceIndex;
    compress = pieceIndex;
  }
  while (pointer < input.length) {
    if (pieceIndex === 8) {
      validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv6-too-many-pieces");
      return failure$1;
    }
    if (input[pointer] === p$2(":")) {
      if (compress !== null) {
        validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv6-multiple-compression");
        return failure$1;
      }
      ++pointer;
      ++pieceIndex;
      compress = pieceIndex;
      continue;
    }
    var value = 0;
    var length = 0;
    while (length < 4 && infra$2.isASCIIHex(input[pointer])) {
      value = value * 0x10 + parseInt(at(input, pointer), 16);
      ++pointer;
      ++length;
    }
    if (input[pointer] === p$2(".")) {
      if (length === 0) {
        validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv4-in-IPv6-invalid-code-point");
        return failure$1;
      }
      pointer -= length;
      if (pieceIndex > 6) {
        validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv4-in-IPv6-too-many-pieces");
        return failure$1;
      }
      var numbersSeen = 0;
      while (input[pointer] !== undefined) {
        var ipv4Piece = null;
        if (numbersSeen > 0) {
          if (input[pointer] === p$2(".") && numbersSeen < 4) {
            ++pointer;
          } else {
            validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv4-in-IPv6-invalid-code-point");
            return failure$1;
          }
        }
        if (!infra$2.isASCIIDigit(input[pointer])) {
          validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv4-in-IPv6-invalid-code-point");
          return failure$1;
        }
        while (infra$2.isASCIIDigit(input[pointer])) {
          var number = parseInt(at(input, pointer), 10);
          if (ipv4Piece === null) {
            ipv4Piece = number;
          } else if (ipv4Piece === 0) {
            validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv4-in-IPv6-invalid-code-point");
            return failure$1;
          } else {
            ipv4Piece = ipv4Piece * 10 + number;
          }
          if (ipv4Piece > 255) {
            validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv4-in-IPv6-out-of-range-part");
            return failure$1;
          }
          ++pointer;
        }
        address[pieceIndex] = address[pieceIndex] * 0x100 + ipv4Piece;
        ++numbersSeen;
        if (numbersSeen === 2 || numbersSeen === 4) {
          ++pieceIndex;
        }
      }
      if (numbersSeen !== 4) {
        validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv4-in-IPv6-too-few-parts");
        return failure$1;
      }
      break;
    } else if (input[pointer] === p$2(":")) {
      ++pointer;
      if (input[pointer] === undefined) {
        validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv6-invalid-code-point");
        return failure$1;
      }
    } else if (input[pointer] !== undefined) {
      validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv6-invalid-code-point");
      return failure$1;
    }
    if (length > 1 && value < Math.pow(0x10, length - 1)) {
      validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv6-piece-leading-zero");
    }
    address[pieceIndex] = value;
    ++pieceIndex;
  }
  if (compress !== null) {
    var swaps = pieceIndex - compress;
    pieceIndex = 7;
    while (pieceIndex !== 0 && swaps > 0) {
      var temp = address[compress + swaps - 1];
      address[compress + swaps - 1] = address[pieceIndex];
      address[pieceIndex] = temp;
      --pieceIndex;
      --swaps;
    }
  } else if (compress === null && pieceIndex !== 8) {
    validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv6-too-few-pieces");
    return failure$1;
  }
  return address;
}
function serializeIPv6(address) {
  var output = "";
  var compress = findTheIPv6AddressCompressedPieceIndex(address);
  var ignore0 = false;
  for (var pieceIndex = 0; pieceIndex <= 7; ++pieceIndex) {
    if (ignore0 && address[pieceIndex] === 0) {
      continue;
    } else if (ignore0) {
      ignore0 = false;
    }
    if (compress === pieceIndex) {
      var separator = pieceIndex === 0 ? "::" : ":";
      output += separator;
      ignore0 = true;
      continue;
    }
    output += address[pieceIndex].toString(16);
    if (pieceIndex !== 7) {
      output += ":";
    }
  }
  return output;
}
function parseHost(input) {
  var validationErrors = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  var isOpaque = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
  if (input[0] === "[") {
    if (input[input.length - 1] !== "]") {
      validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv6-unclosed");
      return failure$1;
    }
    return parseIPv6(input.substring(1, input.length - 1), validationErrors);
  }
  if (isOpaque) {
    return parseOpaqueHost(input, validationErrors);
  }
  if (validationErrors && containsPercentEncodedByte$1(input)) {
    validationErrors.push("domain-percent-encoded");
  }
  var domain = utf8DecodeWithoutBOM(percentDecodeString$1(input));
  var asciiDomain = domainParser$1(domain, validationErrors);
  if (asciiDomain === failure$1) {
    return failure$1;
  }
  if (endsInANumber$1(asciiDomain)) {
    if (!infra$2.isASCIIString(domain)) {
      validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv4-non-ASCII-input");
    }
    return parseIPv4(asciiDomain, validationErrors);
  }
  return asciiDomain;
}
function parseOpaqueHost(input, validationErrors) {
  if (containsForbiddenHostCodePoint$1(input)) {
    validationErrors === null || validationErrors === void 0 || validationErrors.push("host-invalid-code-point");
    return failure$1;
  }
  validateURLUnits(input, validationErrors);
  return utf8PercentEncodeString$1(input, isC0ControlPercentEncode$1);
}
function findTheIPv6AddressCompressedPieceIndex(address) {
  var longestIndex = null;
  var longestSize = 1; // only find elements > 1
  var foundIndex = null;
  var foundSize = 0;
  for (var pieceIndex = 0; pieceIndex < address.length; ++pieceIndex) {
    if (address[pieceIndex] !== 0) {
      if (foundSize > longestSize) {
        longestIndex = foundIndex;
        longestSize = foundSize;
      }
      foundIndex = null;
      foundSize = 0;
    } else {
      if (foundIndex === null) {
        foundIndex = pieceIndex;
      }
      ++foundSize;
    }
  }
  if (foundSize > longestSize) {
    return foundIndex;
  }
  return longestIndex;
}
function serializeHost(host) {
  if (typeof host === "number") {
    return serializeIPv4(host);
  }

  // IPv6 serializer
  if (host instanceof Array) {
    return "[".concat(serializeIPv6(host), "]");
  }
  return host;
}
function trimControlChars(string) {
  // Avoid using regexp because of this V8 bug: https://issues.chromium.org/issues/42204424

  var start = 0;
  var end = string.length;
  for (; start < end; ++start) {
    if (string.charCodeAt(start) > 0x20) {
      break;
    }
  }
  for (; end > start; --end) {
    if (string.charCodeAt(end - 1) > 0x20) {
      break;
    }
  }
  return string.substring(start, end);
}
function trimTabAndNewline(url) {
  return url.replace(/\t|\n|\r/g, "");
}
function shortenPath(url) {
  var path = url.path;
  if (path.length === 0) {
    return;
  }
  if (url.scheme === "file" && path.length === 1 && isNormalizedWindowsDriveLetterString$1(path[0])) {
    return;
  }
  path.pop();
}
function includesCredentials(url) {
  return url.username !== "" || url.password !== "";
}
function cannotHaveAUsernamePasswordPort(url) {
  return url.host === null || url.host === "" || url.scheme === "file";
}
function hasAnOpaquePath(url) {
  return typeof url.path === "string";
}
var fileOtherwiseCodePoints = new Set([p$2("/"), p$2("\\"), p$2("?"), p$2("#")]);
function startsWithWindowsDriveLetter(input, pointer) {
  var length = input.length - pointer;
  return length >= 2 && isWindowsDriveLetterCodePoints$1(input[pointer], input[pointer + 1]) && (length === 2 || fileOtherwiseCodePoints.has(input[pointer + 2]));
}
function validateURLUnit(codePoints, pointer, validationErrors) {
  if (validationErrors === null) {
    return;
  }
  if (isInvalidURLCodePoint$1(codePoints[pointer])) {
    validationErrors.push("invalid-URL-unit");
  }
  if (isInvalidPercentEncoding(codePoints, pointer)) {
    validationErrors.push("invalid-URL-unit");
  }
}

// https://url.spec.whatwg.org/#concept-basic-url-parser
function basicURLParse(input) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var validationErrors = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
  var base = options.baseURL || null;
  var encoding = options.encoding || "utf-8";
  var url = options.url;
  var stateOverride = options.stateOverride;
  if (!url) {
    url = {
      scheme: "",
      username: "",
      password: "",
      host: null,
      port: null,
      path: [],
      query: null,
      fragment: null
    };
    var _trimmed = trimControlChars(input);
    if (_trimmed !== input) {
      validationErrors === null || validationErrors === void 0 || validationErrors.push("invalid-URL-unit");
    }
    input = _trimmed;
  }
  var trimmed = trimTabAndNewline(input);
  if (trimmed !== input) {
    validationErrors === null || validationErrors === void 0 || validationErrors.push("invalid-URL-unit");
  }
  var codePoints = Array.from(trimmed, function (c) {
    return c.codePointAt(0);
  });
  var state = stateOverride || "scheme start";
  var buffer = "";
  var atSignSeen = false;
  var insideBrackets = false;
  var passwordTokenSeen = false;
  for (var pointer = 0; pointer <= codePoints.length; ++pointer) {
    var c = codePoints[pointer];
    switch (state) {
      case "scheme start":
        if (infra$2.isASCIIAlpha(c)) {
          buffer += String.fromCodePoint(c).toLowerCase();
          state = "scheme";
        } else if (!stateOverride) {
          state = "no scheme";
          --pointer;
        } else {
          return null;
        }
        break;
      case "scheme":
        if (infra$2.isASCIIAlphanumeric(c) || c === p$2("+") || c === p$2("-") || c === p$2(".")) {
          buffer += String.fromCodePoint(c).toLowerCase();
        } else if (c === p$2(":")) {
          if (stateOverride) {
            if (isSpecial(url) && !isSpecialScheme$1(buffer)) {
              return url;
            }
            if (!isSpecial(url) && isSpecialScheme$1(buffer)) {
              return url;
            }
            if ((includesCredentials(url) || url.port !== null) && buffer === "file") {
              return url;
            }
            if (url.scheme === "file" && url.host === "") {
              return url;
            }
          }
          url.scheme = buffer;
          if (stateOverride) {
            if (url.port === defaultPort$1(url.scheme)) {
              url.port = null;
            }
            return url;
          }
          buffer = "";
          if (url.scheme === "file") {
            if (codePoints[pointer + 1] !== p$2("/") || codePoints[pointer + 2] !== p$2("/")) {
              validationErrors === null || validationErrors === void 0 || validationErrors.push("special-scheme-missing-following-solidus");
            }
            state = "file";
          } else if (isSpecial(url) && base !== null && base.scheme === url.scheme) {
            state = "special relative or authority";
          } else if (isSpecial(url)) {
            state = "special authority slashes";
          } else if (codePoints[pointer + 1] === p$2("/")) {
            state = "path or authority";
            ++pointer;
          } else {
            url.path = "";
            state = "opaque path";
          }
        } else if (!stateOverride) {
          buffer = "";
          state = "no scheme";
          pointer = -1;
        } else {
          return null;
        }
        break;
      case "no scheme":
        if (base === null || hasAnOpaquePath(base) && c !== p$2("#")) {
          validationErrors === null || validationErrors === void 0 || validationErrors.push("missing-scheme-non-relative-URL");
          return null;
        } else if (hasAnOpaquePath(base) && c === p$2("#")) {
          url.scheme = base.scheme;
          url.path = base.path;
          url.query = base.query;
          url.fragment = "";
          state = "fragment";
        } else if (base.scheme === "file") {
          state = "file";
          --pointer;
        } else {
          state = "relative";
          --pointer;
        }
        break;
      case "special relative or authority":
        if (c === p$2("/") && codePoints[pointer + 1] === p$2("/")) {
          state = "special authority ignore slashes";
          ++pointer;
        } else {
          validationErrors === null || validationErrors === void 0 || validationErrors.push("special-scheme-missing-following-solidus");
          state = "relative";
          --pointer;
        }
        break;
      case "path or authority":
        if (c === p$2("/")) {
          state = "authority";
        } else {
          state = "path";
          --pointer;
        }
        break;
      case "relative":
        url.scheme = base.scheme;
        if (c === p$2("/")) {
          state = "relative slash";
        } else if (isSpecial(url) && c === p$2("\\")) {
          validationErrors === null || validationErrors === void 0 || validationErrors.push("invalid-reverse-solidus");
          state = "relative slash";
        } else {
          url.username = base.username;
          url.password = base.password;
          url.host = base.host;
          url.port = base.port;
          url.path = base.path.slice();
          url.query = base.query;
          if (c === p$2("?")) {
            url.query = "";
            state = "query";
          } else if (c === p$2("#")) {
            url.fragment = "";
            state = "fragment";
          } else if (c !== undefined) {
            url.query = null;
            url.path.pop();
            state = "path";
            --pointer;
          }
        }
        break;
      case "relative slash":
        if (isSpecial(url) && (c === p$2("/") || c === p$2("\\"))) {
          if (c === p$2("\\")) {
            validationErrors === null || validationErrors === void 0 || validationErrors.push("invalid-reverse-solidus");
          }
          state = "special authority ignore slashes";
        } else if (c === p$2("/")) {
          state = "authority";
        } else {
          url.username = base.username;
          url.password = base.password;
          url.host = base.host;
          url.port = base.port;
          state = "path";
          --pointer;
        }
        break;
      case "special authority slashes":
        if (c === p$2("/") && codePoints[pointer + 1] === p$2("/")) {
          state = "special authority ignore slashes";
          ++pointer;
        } else {
          validationErrors === null || validationErrors === void 0 || validationErrors.push("special-scheme-missing-following-solidus");
          state = "special authority ignore slashes";
          --pointer;
        }
        break;
      case "special authority ignore slashes":
        if (c !== p$2("/") && c !== p$2("\\")) {
          state = "authority";
          --pointer;
        } else {
          validationErrors === null || validationErrors === void 0 || validationErrors.push("special-scheme-missing-following-solidus");
        }
        break;
      case "authority":
        if (c === p$2("@")) {
          validationErrors === null || validationErrors === void 0 || validationErrors.push("invalid-credentials");
          if (atSignSeen) {
            buffer = "%40".concat(buffer);
          }
          atSignSeen = true;

          // Iterate over the buffer's code points independently of `pointer`.
          var _iterator2 = _createForOfIteratorHelper(buffer),
            _step2;
          try {
            for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
              var codePointStr = _step2.value;
              var codePoint = codePointStr.codePointAt(0);
              if (codePoint === p$2(":") && !passwordTokenSeen) {
                passwordTokenSeen = true;
                continue;
              }
              var encodedCodePoints = utf8PercentEncodeCodePoint$1(codePoint, isUserinfoPercentEncode$1);
              if (passwordTokenSeen) {
                url.password += encodedCodePoints;
              } else {
                url.username += encodedCodePoints;
              }
            }
          } catch (err) {
            _iterator2.e(err);
          } finally {
            _iterator2.f();
          }
          buffer = "";
        } else if (c === undefined || c === p$2("/") || c === p$2("?") || c === p$2("#") || isSpecial(url) && c === p$2("\\")) {
          if (atSignSeen && buffer === "") {
            validationErrors === null || validationErrors === void 0 || validationErrors.push("host-missing");
            return null;
          }
          pointer -= countSymbols(buffer) + 1;
          buffer = "";
          state = "host";
        } else {
          buffer += String.fromCodePoint(c);
        }
        break;
      case "host":
      case "hostname":
        if (stateOverride && url.scheme === "file") {
          --pointer;
          state = "file host";
        } else if (c === p$2(":") && !insideBrackets) {
          if (buffer === "") {
            validationErrors === null || validationErrors === void 0 || validationErrors.push("host-missing");
            return null;
          }
          if (stateOverride === "hostname") {
            return null;
          }
          var host = parseHost(buffer, validationErrors, isNotSpecial(url));
          if (host === failure$1) {
            return null;
          }
          url.host = host;
          buffer = "";
          state = "port";
        } else if (c === undefined || c === p$2("/") || c === p$2("?") || c === p$2("#") || isSpecial(url) && c === p$2("\\")) {
          --pointer;
          if (isSpecial(url) && buffer === "") {
            validationErrors === null || validationErrors === void 0 || validationErrors.push("host-missing");
            return null;
          } else if (stateOverride && buffer === "" && (includesCredentials(url) || url.port !== null)) {
            return null;
          }
          var _host = parseHost(buffer, validationErrors, isNotSpecial(url));
          if (_host === failure$1) {
            return null;
          }
          url.host = _host;
          buffer = "";
          state = "path start";
          if (stateOverride) {
            return url;
          }
        } else {
          if (c === p$2("[")) {
            insideBrackets = true;
          } else if (c === p$2("]")) {
            insideBrackets = false;
          }
          buffer += String.fromCodePoint(c);
        }
        break;
      case "port":
        if (infra$2.isASCIIDigit(c)) {
          buffer += String.fromCodePoint(c);
        } else if (c === undefined || c === p$2("/") || c === p$2("?") || c === p$2("#") || isSpecial(url) && c === p$2("\\") || stateOverride) {
          if (buffer !== "") {
            var port = parseInt(buffer, 10);
            if (port > Math.pow(2, 16) - 1) {
              validationErrors === null || validationErrors === void 0 || validationErrors.push("port-out-of-range");
              return null;
            }
            url.port = port === defaultPort$1(url.scheme) ? null : port;
            buffer = "";
            if (stateOverride) {
              return url;
            }
          }
          if (stateOverride) {
            return null;
          }
          state = "path start";
          --pointer;
        } else {
          validationErrors === null || validationErrors === void 0 || validationErrors.push("port-invalid");
          return null;
        }
        break;
      case "file":
        url.scheme = "file";
        url.host = "";
        if (c === p$2("/") || c === p$2("\\")) {
          if (c === p$2("\\")) {
            validationErrors === null || validationErrors === void 0 || validationErrors.push("invalid-reverse-solidus");
          }
          state = "file slash";
        } else if (base !== null && base.scheme === "file") {
          url.host = base.host;
          url.path = base.path.slice();
          url.query = base.query;
          if (c === p$2("?")) {
            url.query = "";
            state = "query";
          } else if (c === p$2("#")) {
            url.fragment = "";
            state = "fragment";
          } else if (c !== undefined) {
            url.query = null;
            if (!startsWithWindowsDriveLetter(codePoints, pointer)) {
              shortenPath(url);
            } else {
              validationErrors === null || validationErrors === void 0 || validationErrors.push("file-invalid-Windows-drive-letter");
              url.path = [];
            }
            state = "path";
            --pointer;
          }
        } else {
          state = "path";
          --pointer;
        }
        break;
      case "file slash":
        if (c === p$2("/") || c === p$2("\\")) {
          if (c === p$2("\\")) {
            validationErrors === null || validationErrors === void 0 || validationErrors.push("invalid-reverse-solidus");
          }
          state = "file host";
        } else {
          if (base !== null && base.scheme === "file") {
            if (!startsWithWindowsDriveLetter(codePoints, pointer) && isNormalizedWindowsDriveLetterString$1(base.path[0])) {
              url.path.push(base.path[0]);
            }
            url.host = base.host;
          }
          state = "path";
          --pointer;
        }
        break;
      case "file host":
        if (c === undefined || c === p$2("/") || c === p$2("\\") || c === p$2("?") || c === p$2("#")) {
          --pointer;
          if (!stateOverride && isWindowsDriveLetterString$1(buffer)) {
            validationErrors === null || validationErrors === void 0 || validationErrors.push("file-invalid-Windows-drive-letter-host");
            state = "path";
          } else if (buffer === "") {
            url.host = "";
            if (stateOverride) {
              return url;
            }
            state = "path start";
          } else {
            var _host2 = parseHost(buffer, validationErrors, isNotSpecial(url));
            if (_host2 === failure$1) {
              return null;
            }
            if (_host2 === "localhost") {
              _host2 = "";
            }
            url.host = _host2;
            if (stateOverride) {
              return url;
            }
            buffer = "";
            state = "path start";
          }
        } else {
          buffer += String.fromCodePoint(c);
        }
        break;
      case "path start":
        if (isSpecial(url)) {
          if (c === p$2("\\")) {
            validationErrors === null || validationErrors === void 0 || validationErrors.push("invalid-reverse-solidus");
          }
          state = "path";
          if (c !== p$2("/") && c !== p$2("\\")) {
            --pointer;
          }
        } else if (!stateOverride && c === p$2("?")) {
          url.query = "";
          state = "query";
        } else if (!stateOverride && c === p$2("#")) {
          url.fragment = "";
          state = "fragment";
        } else if (c !== undefined) {
          state = "path";
          if (c !== p$2("/")) {
            --pointer;
          }
        } else if (stateOverride && url.host === null) {
          url.path.push("");
        }
        break;
      case "path":
        if (c === undefined || c === p$2("/") || isSpecial(url) && c === p$2("\\") || !stateOverride && (c === p$2("?") || c === p$2("#"))) {
          if (isSpecial(url) && c === p$2("\\")) {
            validationErrors === null || validationErrors === void 0 || validationErrors.push("invalid-reverse-solidus");
          }
          if (isDoubleDot(buffer)) {
            shortenPath(url);
            if (c !== p$2("/") && !(isSpecial(url) && c === p$2("\\"))) {
              url.path.push("");
            }
          } else if (isSingleDot(buffer) && c !== p$2("/") && !(isSpecial(url) && c === p$2("\\"))) {
            url.path.push("");
          } else if (!isSingleDot(buffer)) {
            if (url.scheme === "file" && url.path.length === 0 && isWindowsDriveLetterString$1(buffer)) {
              buffer = "".concat(buffer[0], ":");
            }
            url.path.push(buffer);
          }
          buffer = "";
          if (c === p$2("?")) {
            url.query = "";
            state = "query";
          }
          if (c === p$2("#")) {
            url.fragment = "";
            state = "fragment";
          }
        } else {
          validateURLUnit(codePoints, pointer, validationErrors);
          buffer += utf8PercentEncodeCodePoint$1(c, isPathPercentEncode$1);
        }
        break;
      case "opaque path":
        if (c === p$2("?")) {
          url.query = "";
          state = "query";
        } else if (c === p$2("#")) {
          url.fragment = "";
          state = "fragment";
        } else if (c === p$2(" ")) {
          validationErrors === null || validationErrors === void 0 || validationErrors.push("invalid-URL-unit");
          var remaining = codePoints[pointer + 1];
          if (remaining === p$2("?") || remaining === p$2("#")) {
            url.path += "%20";
          } else {
            url.path += " ";
          }
        } else if (c !== undefined) {
          validateURLUnit(codePoints, pointer, validationErrors);
          url.path += utf8PercentEncodeCodePoint$1(c, isC0ControlPercentEncode$1);
        }
        break;
      case "query":
        if (!isSpecial(url) || url.scheme === "ws" || url.scheme === "wss") {
          encoding = "utf-8";
        }
        if (!stateOverride && c === p$2("#") || c === undefined) {
          var percentEncodeSet = isSpecial(url) ? extraSpecialQueryPercentEncodeChars$1 : extraQueryPercentEncodeChars$1;
          url.query += percentEncodeAfterEncoding(encoding, buffer, percentEncodeSet);
          buffer = "";
          if (c === p$2("#")) {
            url.fragment = "";
            state = "fragment";
          }
        } else if (c !== undefined) {
          validateURLUnit(codePoints, pointer, validationErrors);
          buffer += String.fromCodePoint(c);
        }
        break;
      case "fragment":
        if (c !== undefined) {
          validateURLUnit(codePoints, pointer, validationErrors);
          url.fragment += utf8PercentEncodeCodePoint$1(c, isFragmentPercentEncode$1);
        }
        break;
      default:
        throw new TypeError("Unknown URL parser state: ".concat(state));
    }
  }
  return url;
}
function serializeURL(url, excludeFragment) {
  var output = "".concat(url.scheme, ":");
  if (url.host !== null) {
    output += "//";
    if (url.username !== "" || url.password !== "") {
      output += url.username;
      if (url.password !== "") {
        output += ":".concat(url.password);
      }
      output += "@";
    }
    output += serializeHost(url.host);
    if (url.port !== null) {
      output += ":".concat(url.port);
    }
  }
  if (url.host === null && !hasAnOpaquePath(url) && url.path.length > 1 && url.path[0] === "") {
    output += "/.";
  }
  output += serializePath(url);
  if (url.query !== null) {
    output += "?".concat(url.query);
  }
  if (!excludeFragment && url.fragment !== null) {
    output += "#".concat(url.fragment);
  }
  return output;
}
function serializeOrigin(tuple) {
  var result = "".concat(tuple.scheme, "://");
  result += serializeHost(tuple.host);
  if (tuple.port !== null) {
    result += ":".concat(tuple.port);
  }
  return result;
}
function serializePath(url) {
  if (hasAnOpaquePath(url)) {
    return url.path;
  }
  var output = "";
  var _iterator3 = _createForOfIteratorHelper(url.path),
    _step3;
  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var segment = _step3.value;
      output += "/".concat(segment);
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }
  return output;
}
module.exports.serializeURL = serializeURL;
module.exports.serializePath = serializePath;
module.exports.serializeURLOrigin = function (url) {
  // https://url.spec.whatwg.org/#concept-url-origin
  switch (url.scheme) {
    case "blob":
      {
        var pathURL = module.exports.parseURL(serializePath(url));
        if (pathURL === null) {
          return "null";
        }
        if (pathURL.scheme !== "http" && pathURL.scheme !== "https") {
          return "null";
        }
        return module.exports.serializeURLOrigin(pathURL);
      }
    case "ftp":
    case "http":
    case "https":
    case "ws":
    case "wss":
      return serializeOrigin({
        scheme: url.scheme,
        host: url.host,
        port: url.port
      });
    case "file":
      // The spec says:
      // > Unfortunate as it is, this is left as an exercise to the reader. When in doubt, return a new opaque origin.
      // Browsers tested so far:
      // - Chrome says "file://", but treats file: URLs as cross-origin for most (all?) purposes; see e.g.
      //   https://bugs.chromium.org/p/chromium/issues/detail?id=37586
      // - Firefox says "null", but treats file: URLs as same-origin sometimes based on directory stuff; see
      //   https://developer.mozilla.org/en-US/docs/Archive/Misc_top_level/Same-origin_policy_for_file:_URIs
      return "null";
    default:
      // serializing an opaque origin returns "null"
      return "null";
  }
};
module.exports.basicURLParse = function (input) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  return basicURLParse(input, options);
};
module.exports.setTheUsername = function (url, username) {
  url.username = utf8PercentEncodeString$1(username, isUserinfoPercentEncode$1);
};
module.exports.setThePassword = function (url, password) {
  url.password = utf8PercentEncodeString$1(password, isUserinfoPercentEncode$1);
};
module.exports.serializeHost = serializeHost;
module.exports.cannotHaveAUsernamePasswordPort = cannotHaveAUsernamePasswordPort;
module.exports.hasAnOpaquePath = hasAnOpaquePath;
module.exports.serializeInteger = function (integer) {
  return String(integer);
};
module.exports.parseURL = function (input) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  // We don't handle blobs, so this just delegates:
  return module.exports.basicURLParse(input, {
    baseURL: options.baseURL,
    encoding: options.encoding
  });
};
module.exports.parseURLWithValidationErrors = function (input) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var validationErrors = [];

  // We don't handle blobs, so this just delegates:
  var url = basicURLParse(input, {
    baseURL: options.baseURL,
    encoding: options.encoding
  }, validationErrors);
  return {
    url: url,
    validationErrors: validationErrors
  };
};

var urlStateMachine = /*#__PURE__*/Object.freeze({
	__proto__: null
});

var require$$1$1 = /*@__PURE__*/getAugmentedNamespace(urlStateMachine);

var _require$1 = require("./infra"),
  isASCIIHex = _require$1.isASCIIHex;
var _require2 = require("./encoding"),
  utf8Encode = _require2.utf8Encode;
function p$1(_char) {
  return _char.codePointAt(0);
}

// https://url.spec.whatwg.org/#percent-encode
function percentEncode(c) {
  var hex = c.toString(16).toUpperCase();
  if (hex.length === 1) {
    hex = "0".concat(hex);
  }
  return "%".concat(hex);
}

// https://url.spec.whatwg.org/#percent-decode
function percentDecodeBytes(input) {
  var output = new Uint8Array(input.byteLength);
  var outputIndex = 0;
  for (var i = 0; i < input.byteLength; ++i) {
    var _byte = input[i];
    if (_byte !== 0x25) {
      output[outputIndex++] = _byte;
    } else if (_byte === 0x25 && (!isASCIIHex(input[i + 1]) || !isASCIIHex(input[i + 2]))) {
      output[outputIndex++] = _byte;
    } else {
      var bytePoint = parseInt(String.fromCodePoint(input[i + 1], input[i + 2]), 16);
      output[outputIndex++] = bytePoint;
      i += 2;
    }
  }
  return output.slice(0, outputIndex);
}

// https://url.spec.whatwg.org/#string-percent-decode
function percentDecodeString(input) {
  var bytes = utf8Encode(input);
  return percentDecodeBytes(bytes);
}

// https://url.spec.whatwg.org/#c0-control-percent-encode-set
function isC0ControlPercentEncode(c) {
  return c <= 0x1f || c > 0x7e;
}

// https://url.spec.whatwg.org/#fragment-percent-encode-set
var extraFragmentPercentEncodeSet = new Set([p$1(" "), p$1('"'), p$1("<"), p$1(">"), p$1("`")]);
function isFragmentPercentEncode(c) {
  return isC0ControlPercentEncode(c) || extraFragmentPercentEncodeSet.has(c);
}

// https://url.spec.whatwg.org/#query-percent-encode-set
var extraQueryPercentEncodeSet = new Set([p$1(" "), p$1('"'), p$1("#"), p$1("<"), p$1(">")]);
var extraQueryPercentEncodeChars = _callSpread(String.fromCodePoint, String, _toConsumableArray(_toConsumableArray(extraQueryPercentEncodeSet).sort()));
function isQueryPercentEncode(c) {
  return isC0ControlPercentEncode(c) || extraQueryPercentEncodeSet.has(c);
}

// https://url.spec.whatwg.org/#special-query-percent-encode-set
var extraSpecialQueryPercentEncodeSet = new Set([].concat(_toConsumableArray(extraQueryPercentEncodeSet), [p$1("'")]));
var extraSpecialQueryPercentEncodeChars = _callSpread(String.fromCodePoint, String, _toConsumableArray(_toConsumableArray(extraSpecialQueryPercentEncodeSet).sort()));
function isSpecialQueryPercentEncode(c) {
  return isC0ControlPercentEncode(c) || extraSpecialQueryPercentEncodeSet.has(c);
}

// https://url.spec.whatwg.org/#path-percent-encode-set
var extraPathPercentEncodeSet = new Set([p$1("?"), p$1("`"), p$1("{"), p$1("}"), p$1("^")]);
function isPathPercentEncode(c) {
  return isQueryPercentEncode(c) || extraPathPercentEncodeSet.has(c);
}

// https://url.spec.whatwg.org/#userinfo-percent-encode-set
var extraUserinfoPercentEncodeSet = new Set([p$1("/"), p$1(":"), p$1(";"), p$1("="), p$1("@"), p$1("["), p$1("\\"), p$1("]"), p$1("|")]);
function isUserinfoPercentEncode(c) {
  return isPathPercentEncode(c) || extraUserinfoPercentEncodeSet.has(c);
}

// https://url.spec.whatwg.org/#component-percent-encode-set
var extraComponentPercentEncodeSet = new Set([p$1("$"), p$1("%"), p$1("&"), p$1("+"), p$1(",")]);
function isComponentPercentEncode(c) {
  return isUserinfoPercentEncode(c) || extraComponentPercentEncodeSet.has(c);
}

// https://url.spec.whatwg.org/#application-x-www-form-urlencoded-percent-encode-set
var extraURLEncodedPercentEncodeSet = new Set([p$1("!"), p$1("'"), p$1("("), p$1(")"), p$1("~")]);
function isURLEncodedPercentEncode(c) {
  return isComponentPercentEncode(c) || extraURLEncodedPercentEncodeSet.has(c);
}

// https://url.spec.whatwg.org/#code-point-percent-encode-after-encoding
// https://url.spec.whatwg.org/#utf-8-percent-encode
// Assuming encoding is always utf-8 allows us to trim one of the logic branches. TODO: support encoding.
// The "-Internal" variant here has code points as JS strings. The external version used by other files has code points
// as JS numbers, like the rest of the codebase.
function utf8PercentEncodeCodePointInternal(codePoint, percentEncodePredicate) {
  var bytes = utf8Encode(codePoint);
  var output = "";
  var _iterator = _createForOfIteratorHelper(bytes),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _byte2 = _step.value;
      // Our percentEncodePredicate operates on bytes, not code points, so this is slightly different from the spec.
      if (!percentEncodePredicate(_byte2)) {
        output += String.fromCharCode(_byte2);
      } else {
        output += percentEncode(_byte2);
      }
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return output;
}
function utf8PercentEncodeCodePoint(codePoint, percentEncodePredicate) {
  return utf8PercentEncodeCodePointInternal(String.fromCodePoint(codePoint), percentEncodePredicate);
}

// https://url.spec.whatwg.org/#string-percent-encode-after-encoding
// https://url.spec.whatwg.org/#string-utf-8-percent-encode
function utf8PercentEncodeString(input, percentEncodePredicate) {
  var spaceAsPlus = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
  var output = "";
  var _iterator2 = _createForOfIteratorHelper(input),
    _step2;
  try {
    for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
      var codePoint = _step2.value;
      if (spaceAsPlus && codePoint === " ") {
        output += "+";
      } else {
        output += utf8PercentEncodeCodePointInternal(codePoint, percentEncodePredicate);
      }
    }
  } catch (err) {
    _iterator2.e(err);
  } finally {
    _iterator2.f();
  }
  return output;
}
module.exports = {
  isC0ControlPercentEncode: isC0ControlPercentEncode,
  isFragmentPercentEncode: isFragmentPercentEncode,
  isQueryPercentEncode: isQueryPercentEncode,
  isSpecialQueryPercentEncode: isSpecialQueryPercentEncode,
  isPathPercentEncode: isPathPercentEncode,
  isUserinfoPercentEncode: isUserinfoPercentEncode,
  isURLEncodedPercentEncode: isURLEncodedPercentEncode,
  extraQueryPercentEncodeChars: extraQueryPercentEncodeChars,
  extraSpecialQueryPercentEncodeChars: extraSpecialQueryPercentEncodeChars,
  percentDecodeString: percentDecodeString,
  percentDecodeBytes: percentDecodeBytes,
  utf8PercentEncodeString: utf8PercentEncodeString,
  utf8PercentEncodeCodePoint: utf8PercentEncodeCodePoint
};

var percentEncoding = /*#__PURE__*/Object.freeze({
	__proto__: null
});

var require$$2 = /*@__PURE__*/getAugmentedNamespace(percentEncoding);

var infra$1;
var hasRequiredInfra;

function requireInfra () {
	if (hasRequiredInfra) return infra$1;
	hasRequiredInfra = 1;

	// Note that we take code points as JS numbers, not JS strings.
	function isASCIIDigit(c) {
	  return c >= 0x30 && c <= 0x39;
	}
	function isASCIIAlpha(c) {
	  return c >= 0x41 && c <= 0x5a || c >= 0x61 && c <= 0x7a;
	}
	function isASCIIAlphanumeric(c) {
	  return isASCIIAlpha(c) || isASCIIDigit(c);
	}
	function isASCIIHex(c) {
	  return isASCIIDigit(c) || c >= 0x41 && c <= 0x46 || c >= 0x61 && c <= 0x66;
	}
	function isASCIIString(string) {
	  return !/(?:[\x80-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/.test(string);
	}
	function isNoncharacter(c) {
	  return c >= 0xfdd0 && c <= 0xfdef || (c & 0xfffe) === 0xfffe;
	}
	infra$1 = {
	  isASCIIDigit: isASCIIDigit,
	  isASCIIAlpha: isASCIIAlpha,
	  isASCIIAlphanumeric: isASCIIAlphanumeric,
	  isASCIIHex: isASCIIHex,
	  isASCIIString: isASCIIString,
	  isNoncharacter: isNoncharacter
	};
	return infra$1;
}

var tr46 = require("tr46");
var infra = require("./infra");
function p(_char) {
  return _char.codePointAt(0);
}
var failure = Symbol("failure");
var specialSchemes = new Map([["ftp", 21], ["file", null], ["http", 80], ["https", 443], ["ws", 80], ["wss", 443]]);
var urlCodePoints = new Set([p("!"), p("$"), p("&"), p("'"), p("("), p(")"), p("*"), p("+"), p(","), p("-"), p("."), p("/"), p(":"), p(";"), p("="), p("?"), p("@"), p("_"), p("~")]);
var forbiddenHostCodePoints = new Set([0x00, 0x09, 0x0a, 0x0d, 0x20, p("#"), p("/"), p(":"), p("<"), p(">"), p("?"), p("@"), p("["), p("\\"), p("]"), p("^"), p("|")]);
function isURLCodePoint(c) {
  return infra.isASCIIAlphanumeric(c) || urlCodePoints.has(c) || c >= 0xa0 && c <= 0x10fffd && (c < 0xd800 || c > 0xdfff) && !infra.isNoncharacter(c);
}
function isInvalidURLCodePoint(c) {
  return !isURLCodePoint(c) && c !== p("%");
}
function isPercentEncodedByteAt(input, index) {
  return index + 2 < input.length && input[index] === "%" && infra.isASCIIHex(input.charCodeAt(index + 1)) && infra.isASCIIHex(input.charCodeAt(index + 2));
}
function containsPercentEncodedByte(input) {
  return /%[0-9A-Fa-f]{2}/.test(input);
}
function containsForbiddenHostCodePoint(string) {
  return _toConsumableArray(string).some(function (c) {
    return forbiddenHostCodePoints.has(c.codePointAt(0));
  });
}
function containsForbiddenDomainCodePoint(string) {
  return _toConsumableArray(string).some(function (c) {
    var cp = c.codePointAt(0);
    return forbiddenHostCodePoints.has(cp) || cp >= 0x00 && cp <= 0x1f || cp === p("%") || cp === 0x7f;
  });
}
function domainParserToASCII(domain, beStrict) {
  return tr46.toASCII(domain, {
    checkHyphens: beStrict,
    checkBidi: true,
    checkJoiners: true,
    useSTD3ASCIIRules: beStrict,
    transitionalProcessing: false,
    verifyDNSLength: beStrict,
    ignoreInvalidPunycode: false
  });
}
function parseIPv4Number(input) {
  var validationErrors = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  if (input === "") {
    return failure;
  }
  var validationErrorSeen = false;
  var R = 10;
  if (input.length >= 2 && input.charAt(0) === "0" && input.charAt(1).toLowerCase() === "x") {
    validationErrorSeen = true;
    input = input.substring(2);
    R = 16;
  } else if (input.length >= 2 && input.charAt(0) === "0") {
    validationErrorSeen = true;
    input = input.substring(1);
    R = 8;
  }
  if (input === "") {
    validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv4-non-decimal-part");
    return 0;
  }
  var regex = /(?:[\0-\/8-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/;
  if (R === 10) {
    regex = /(?:[\0-\/:-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/;
  }
  if (R === 16) {
    regex = /(?:[\0-\/:-@G-`g-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF])/;
  }
  if (regex.test(input)) {
    return failure;
  }
  if (validationErrorSeen) {
    validationErrors === null || validationErrors === void 0 || validationErrors.push("IPv4-non-decimal-part");
  }
  return parseInt(input, R);
}
function endsInANumber(input) {
  var parts = input.split(".");
  if (parts[parts.length - 1] === "") {
    if (parts.length === 1) {
      return false;
    }
    parts.pop();
  }
  var last = parts[parts.length - 1];
  if (/^[0-9]+$/.test(last)) {
    return true;
  }
  if (parseIPv4Number(last) !== failure) {
    return true;
  }
  return false;
}
function domainParser(domain) {
  var validationErrors = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : null;
  var beStrict = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
  // A domain-to-ASCII validation error is reported whenever the strict Unicode ToASCII (CheckHyphens,
  // UseSTD3ASCIIRules, and VerifyDnsLength all true) fails, even when the relaxed parameters used
  // for non-strict parsing succeed. This step does not itself fail the algorithm.
  //
  // Spec divergence (performance): the URL Standard runs this strict pass unconditionally, but when
  // beStrict is false its only effect is that validation error, so we skip it when we are neither
  // being strict nor collecting validation errors.
  if (beStrict || validationErrors) {
    var strictResult = domainParserToASCII(domain, true);
    if (strictResult === null) {
      validationErrors === null || validationErrors === void 0 || validationErrors.push("domain-to-ASCII");
    }
    if (beStrict) {
      return strictResult === null ? failure : strictResult;
    }
  }
  var result;
  if (infra.isASCIIString(domain)) {
    // For web compatibility an ASCII domain is returned lowercased regardless of ToASCII's outcome.
    result = domain.toLowerCase();
  } else {
    result = domainParserToASCII(domain, false);
    if (result === null) {
      return failure;
    }
  }
  if (result === "") {
    return failure;
  }
  if (containsForbiddenDomainCodePoint(result)) {
    return failure;
  }
  return result;
}
function isSpecialScheme(scheme) {
  return specialSchemes.has(scheme.toLowerCase());
}
function isSpecialSchemeExceptFile(scheme) {
  return isSpecialScheme(scheme) && scheme.toLowerCase() !== "file";
}
function defaultPort(scheme) {
  return specialSchemes.get(scheme.toLowerCase());
}
function isWindowsDriveLetterCodePoints(cp1, cp2) {
  return infra.isASCIIAlpha(cp1) && (cp2 === p(":") || cp2 === p("|"));
}
function isWindowsDriveLetterString(string) {
  return string.length === 2 && infra.isASCIIAlpha(string.codePointAt(0)) && (string[1] === ":" || string[1] === "|");
}
function isNormalizedWindowsDriveLetterString(string) {
  return string.length === 2 && infra.isASCIIAlpha(string.codePointAt(0)) && string[1] === ":";
}
module.exports = {
  containsForbiddenHostCodePoint: containsForbiddenHostCodePoint,
  containsPercentEncodedByte: containsPercentEncodedByte,
  defaultPort: defaultPort,
  domainParser: domainParser,
  endsInANumber: endsInANumber,
  failure: failure,
  forbiddenHostCodePoints: forbiddenHostCodePoints,
  isInvalidURLCodePoint: isInvalidURLCodePoint,
  isNormalizedWindowsDriveLetterString: isNormalizedWindowsDriveLetterString,
  isPercentEncodedByteAt: isPercentEncodedByteAt,
  parseIPv4Number: parseIPv4Number,
  isSpecialScheme: isSpecialScheme,
  isSpecialSchemeExceptFile: isSpecialSchemeExceptFile,
  isURLCodePoint: isURLCodePoint,
  isWindowsDriveLetterCodePoints: isWindowsDriveLetterCodePoints,
  isWindowsDriveLetterString: isWindowsDriveLetterString,
  p: p
};

var urlMiscellaneous = /*#__PURE__*/Object.freeze({
	__proto__: null
});

var require$$1 = /*@__PURE__*/getAugmentedNamespace(urlMiscellaneous);

var urlStringValidator;
var hasRequiredUrlStringValidator;

function requireUrlStringValidator () {
	if (hasRequiredUrlStringValidator) return urlStringValidator;
	hasRequiredUrlStringValidator = 1;

	var infra = requireInfra();
	var _require = require$$1,
	  domainParser = _require.domainParser,
	  endsInANumber = _require.endsInANumber,
	  failure = _require.failure,
	  forbiddenHostCodePoints = _require.forbiddenHostCodePoints,
	  isPercentEncodedByteAt = _require.isPercentEncodedByteAt,
	  isSpecialSchemeExceptFile = _require.isSpecialSchemeExceptFile,
	  isURLCodePoint = _require.isURLCodePoint,
	  p = _require.p;
	var _require2 = require$$1$1,
	  hasAnOpaquePath = _require2.hasAnOpaquePath;
	var pathSegmentExcludedCodePoints = new Set([p("/"), p("?")]);
	var opaquePathExcludedCodePoints = new Set([p("?")]);
	function splitOffFragment(input) {
	  var fragmentStart = input.indexOf("#");
	  if (fragmentStart === -1) {
	    return {
	      beforeFragment: input,
	      fragment: null
	    };
	  }
	  return {
	    beforeFragment: input.substring(0, fragmentStart),
	    fragment: input.substring(fragmentStart + 1)
	  };
	}
	function splitOffQuery(input) {
	  var queryStart = input.indexOf("?");
	  if (queryStart === -1) {
	    return {
	      beforeQuery: input,
	      query: null
	    };
	  }
	  return {
	    beforeQuery: input.substring(0, queryStart),
	    query: input.substring(queryStart + 1)
	  };
	}
	function isValidURLString(input) {
	  var _options$baseURL;
	  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
	  var baseURL = (_options$baseURL = options.baseURL) !== null && _options$baseURL !== void 0 ? _options$baseURL : null;
	  return isValidAbsoluteURLWithFragmentString(input) || baseURL !== null && isValidRelativeURLWithFragmentString(input, baseURL);
	}
	function isValidAbsoluteURLWithFragmentString(input) {
	  var _splitOffFragment = splitOffFragment(input),
	    beforeFragment = _splitOffFragment.beforeFragment,
	    fragment = _splitOffFragment.fragment;
	  return (fragment === null || isValidURLFragmentString(fragment)) && isValidAbsoluteURLString(beforeFragment);
	}
	function isValidAbsoluteURLString(input) {
	  var _splitOffQuery = splitOffQuery(input),
	    beforeQuery = _splitOffQuery.beforeQuery,
	    query = _splitOffQuery.query;
	  if (query !== null && !isValidURLQueryString(query)) {
	    return false;
	  }
	  var schemeMatch = /^([A-Za-z][\+\x2D\.0-9A-Za-z]*):/.exec(beforeQuery);
	  if (schemeMatch === null) {
	    return false;
	  }
	  var scheme = schemeMatch[1].toLowerCase();
	  var afterScheme = beforeQuery.substring(schemeMatch[0].length);
	  if (isSpecialSchemeExceptFile(scheme)) {
	    return isValidSchemeRelativeSpecialURLString(afterScheme);
	  }
	  if (scheme === "file") {
	    return isValidSchemeRelativeFileURLString(afterScheme);
	  }
	  return isValidSchemeRelativeURLString(afterScheme) || isValidPathAbsoluteNonAuthorityURLString(afterScheme) || isValidOpaquePathURLString(afterScheme);
	}
	function isValidRelativeURLWithFragmentString(input, baseURL) {
	  if (hasAnOpaquePath(baseURL)) {
	    return input.startsWith("#") && isValidURLFragmentString(input.substring(1));
	  }
	  var _splitOffFragment2 = splitOffFragment(input),
	    beforeFragment = _splitOffFragment2.beforeFragment,
	    fragment = _splitOffFragment2.fragment;
	  return isValidRelativeURLString(beforeFragment, baseURL) && (fragment === null || isValidURLFragmentString(fragment));
	}
	function isValidRelativeURLString(input, baseURL) {
	  var _splitOffQuery2 = splitOffQuery(input),
	    beforeQuery = _splitOffQuery2.beforeQuery,
	    query = _splitOffQuery2.query;
	  var hasValidQuery = query === null || isValidURLQueryString(query);
	  if (isValidPathAbsoluteNonAuthorityURLString(beforeQuery)) {
	    return hasValidQuery;
	  }
	  if (isValidPathRelativeSchemeLessURLString(beforeQuery)) {
	    return hasValidQuery;
	  }
	  if (isSpecialSchemeExceptFile(baseURL.scheme)) {
	    return isValidSchemeRelativeSpecialURLString(beforeQuery) && hasValidQuery;
	  }
	  if (baseURL.scheme === "file") {
	    return isValidSchemeRelativeFileURLString(beforeQuery) && hasValidQuery;
	  }
	  return isValidSchemeRelativeURLString(beforeQuery) && hasValidQuery;
	}
	function isValidSchemeRelativeSpecialURLString(input) {
	  if (!input.startsWith("//")) {
	    return false;
	  }
	  var _splitOffPath = splitOffPath(input.substring(2)),
	    authority = _splitOffPath.authority,
	    path = _splitOffPath.path;
	  return isValidHostAndPortString(authority, isValidHostString) && (path === null || isValidPathAbsoluteURLString(path));
	}
	function isValidSchemeRelativeURLString(input) {
	  if (!input.startsWith("//")) {
	    return false;
	  }
	  var _splitOffPath2 = splitOffPath(input.substring(2)),
	    authority = _splitOffPath2.authority,
	    path = _splitOffPath2.path;
	  return isValidOpaqueHostAndPortString(authority) && (path === null || isValidPathAbsoluteURLString(path));
	}
	function isValidSchemeRelativeFileURLString(input) {
	  if (!input.startsWith("//")) {
	    return false;
	  }
	  var afterSlashes = input.substring(2);
	  return afterSlashes === "" || isValidHostAndPathAbsoluteURLString(afterSlashes) || isValidPathAbsoluteURLString(afterSlashes);
	}
	function isValidHostAndPathAbsoluteURLString(input) {
	  var _splitOffPath3 = splitOffPath(input),
	    authority = _splitOffPath3.authority,
	    path = _splitOffPath3.path;
	  return isValidHostString(authority) && (path === null || isValidPathAbsoluteURLString(path));
	}
	function splitOffPath(input) {
	  var pathStart = input.indexOf("/");
	  if (pathStart === -1) {
	    return {
	      authority: input,
	      path: null
	    };
	  }
	  return {
	    authority: input.substring(0, pathStart),
	    path: input.substring(pathStart)
	  };
	}
	function isValidHostAndPortString(input, isValidHost) {
	  var parsed = splitHostAndPort(input);
	  return parsed !== null && parsed.host !== "" && isValidHost(parsed.host) && (parsed.port === null || isValidURLPortString(parsed.port));
	}
	function isValidOpaqueHostAndPortString(input) {
	  if (input === "") {
	    return true;
	  }
	  var parsed = splitHostAndPort(input);
	  return parsed !== null && parsed.host !== "" && isValidOpaqueHostString(parsed.host) && (parsed.port === null || isValidURLPortString(parsed.port));
	}
	function splitHostAndPort(input) {
	  if (input.startsWith("[")) {
	    var hostEnd = input.indexOf("]");
	    if (hostEnd === -1) {
	      return null;
	    }
	    var rest = input.substring(hostEnd + 1);
	    if (rest !== "" && !rest.startsWith(":")) {
	      return null;
	    }
	    return {
	      host: input.substring(0, hostEnd + 1),
	      port: rest === "" ? null : rest.substring(1)
	    };
	  }
	  var portStart = input.indexOf(":");
	  if (portStart === -1) {
	    return {
	      host: input,
	      port: null
	    };
	  }
	  return {
	    host: input.substring(0, portStart),
	    port: input.substring(portStart + 1)
	  };
	}
	function isValidHostString(input) {
	  return isValidDomainString(input) || isValidIPv4AddressString(input) || isValidBracketedIPv6AddressString(input);
	}
	function isValidDomainString(input) {
	  var domain = domainParser(input, null, true);
	  return domain !== failure && !endsInANumber(domain);
	}
	function isValidIPv4AddressString(input) {
	  var pieces = input.split(".");
	  return pieces.length === 4 && pieces.every(isValidIPv4AddressPieceString);
	}
	function isValidIPv4AddressPieceString(input) {
	  if (input === "" || input.length > 3) {
	    return false;
	  }
	  for (var i = 0; i < input.length; ++i) {
	    if (!infra.isASCIIDigit(input.codePointAt(i))) {
	      return false;
	    }
	  }
	  if (input.length > 1 && input[0] === "0") {
	    return false;
	  }
	  return Number(input) <= 255;
	}
	function isValidBracketedIPv6AddressString(input) {
	  return input.startsWith("[") && input.endsWith("]") && isValidIPv6AddressString(input.substring(1, input.length - 1));
	}
	function isValidIPv6AddressString(input) {
	  return getIPv6PiecesStringEffectiveLength(input) === 8 || getIPv6PiecesAndIPv4StringEffectiveLength(input) === 8 || isValidCompressedIPv6AddressString(input);
	}
	function isValidCompressedIPv6AddressString(input) {
	  var compressionIndex = input.indexOf("::");
	  if (compressionIndex === -1 || compressionIndex !== input.lastIndexOf("::")) {
	    return false;
	  }
	  var preceding = input.substring(0, compressionIndex);
	  var following = input.substring(compressionIndex + 2);
	  var precedingLength = getOptionalIPv6PiecesStringEffectiveLength(preceding);
	  var followingLength = getOptionalIPv6PiecesOrPiecesAndIPv4StringEffectiveLength(following);
	  if (precedingLength === failure || followingLength === failure) {
	    return false;
	  }
	  return precedingLength + followingLength <= 7;
	}
	function getOptionalIPv6PiecesStringEffectiveLength(input) {
	  return input === "" ? 0 : getIPv6PiecesStringEffectiveLength(input);
	}
	function getOptionalIPv6PiecesOrPiecesAndIPv4StringEffectiveLength(input) {
	  return input === "" ? 0 : getIPv6PiecesOrPiecesAndIPv4StringEffectiveLength(input);
	}
	function getIPv6PiecesOrPiecesAndIPv4StringEffectiveLength(input) {
	  if (isValidIPv6PiecesString(input)) {
	    return getIPv6PiecesStringEffectiveLength(input);
	  }
	  if (isValidIPv6PiecesAndIPv4String(input)) {
	    return getIPv6PiecesAndIPv4StringEffectiveLength(input);
	  }
	  return failure;
	}
	function isValidIPv6PiecesAndIPv4String(input) {
	  if (isValidIPv4AddressString(input)) {
	    return true;
	  }
	  var ipv4SeparatorIndex = input.lastIndexOf(":");
	  if (ipv4SeparatorIndex === -1) {
	    return false;
	  }
	  return isValidIPv6PiecesString(input.substring(0, ipv4SeparatorIndex)) && isValidIPv4AddressString(input.substring(ipv4SeparatorIndex + 1));
	}
	function getIPv6PiecesAndIPv4StringEffectiveLength(input) {
	  if (!isValidIPv6PiecesAndIPv4String(input)) {
	    return failure;
	  }
	  var ipv4SeparatorIndex = input.lastIndexOf(":");
	  if (ipv4SeparatorIndex === -1) {
	    return 2;
	  }
	  var piecesLength = getIPv6PiecesStringEffectiveLength(input.substring(0, ipv4SeparatorIndex));
	  return piecesLength + 2;
	}
	function isValidIPv6PiecesString(input) {
	  if (input === "") {
	    return false;
	  }
	  var pieces = input.split(":");
	  return pieces.every(isValidIPv6PieceString);
	}
	function getIPv6PiecesStringEffectiveLength(input) {
	  return isValidIPv6PiecesString(input) ? input.split(":").length : failure;
	}
	function isValidIPv6PieceString(input) {
	  if (input === "" || input.length > 4) {
	    return false;
	  }
	  for (var i = 0; i < input.length; ++i) {
	    if (!infra.isASCIIHex(input.codePointAt(i))) {
	      return false;
	    }
	  }
	  var value = parseInt(input, 16);
	  return value <= 0xffff && (input.length === 1 || input[0] !== "0");
	}
	function isValidOpaqueHostString(input) {
	  return isValidBracketedIPv6AddressString(input) || input !== "" && isValidURLUnits(input, forbiddenHostCodePoints);
	}
	function isValidURLPortString(input) {
	  if (input === "") {
	    return true;
	  }
	  if (!/^[0-9]+$/.test(input)) {
	    return false;
	  }
	  return Number(input) <= 65535;
	}
	function isValidPathAbsoluteURLString(input) {
	  return input.startsWith("/") && input.substring(1).split("/").every(isValidURLPathSegmentString);
	}
	function isValidPathAbsoluteNonAuthorityURLString(input) {
	  return isValidPathAbsoluteURLString(input) && !input.startsWith("//");
	}
	function isValidPathRelativeURLString(input) {
	  return !input.startsWith("/") && input.split("/").every(isValidURLPathSegmentString);
	}
	function isValidURLPathSegmentString(input) {
	  return isValidURLUnits(input, pathSegmentExcludedCodePoints);
	}
	function isValidPathRelativeSchemeLessURLString(input) {
	  return isValidPathRelativeURLString(input) && !/^[A-Za-z][\+\x2D\.0-9A-Za-z]*:/.test(input);
	}
	function isValidOpaquePathURLString(input) {
	  return (input === "" || input[0] !== "/") && isValidURLUnits(input, opaquePathExcludedCodePoints);
	}
	function isValidURLQueryString(input) {
	  return isValidURLUnits(input);
	}
	function isValidURLFragmentString(input) {
	  return isValidURLUnits(input);
	}
	function isValidURLUnits(input) {
	  var excludedCodePoints = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : new Set();
	  for (var i = 0; i < input.length;) {
	    if (input[i] === "%") {
	      if (!isPercentEncodedByteAt(input, i)) {
	        return false;
	      }
	      i += 3;
	      continue;
	    }
	    var codePoint = input.codePointAt(i);
	    if (!isURLCodePoint(codePoint) || excludedCodePoints.has(codePoint)) {
	      return false;
	    }
	    i += codePoint > 0xffff ? 2 : 1;
	  }
	  return true;
	}
	urlStringValidator = {
	  isValidURLString: isValidURLString
	};
	return urlStringValidator;
}

var hasRequiredWhatwgUrl;

function requireWhatwgUrl () {
	if (hasRequiredWhatwgUrl) return whatwgUrl;
	hasRequiredWhatwgUrl = 1;

	var _require = requireWebidl2jsWrapper(),
	  URL = _require.URL,
	  URLSearchParams = _require.URLSearchParams;
	var urlStateMachine = require$$1$1;
	var percentEncoding = require$$2;
	var urlStringValidator = requireUrlStringValidator();
	var sharedGlobalObject = {
	  Array: Array,
	  Object: Object,
	  Promise: Promise,
	  String: String,
	  TypeError: TypeError
	};
	URL.install(sharedGlobalObject, ["Window"]);
	URLSearchParams.install(sharedGlobalObject, ["Window"]);
	whatwgUrl.URL = sharedGlobalObject.URL;
	whatwgUrl.URLSearchParams = sharedGlobalObject.URLSearchParams;
	whatwgUrl.parseURL = urlStateMachine.parseURL;
	whatwgUrl.parseURLWithValidationErrors = urlStateMachine.parseURLWithValidationErrors;
	whatwgUrl.isValidURLString = urlStringValidator.isValidURLString;
	whatwgUrl.basicURLParse = urlStateMachine.basicURLParse;
	whatwgUrl.serializeURL = urlStateMachine.serializeURL;
	whatwgUrl.serializePath = urlStateMachine.serializePath;
	whatwgUrl.serializeHost = urlStateMachine.serializeHost;
	whatwgUrl.serializeInteger = urlStateMachine.serializeInteger;
	whatwgUrl.serializeURLOrigin = urlStateMachine.serializeURLOrigin;
	whatwgUrl.setTheUsername = urlStateMachine.setTheUsername;
	whatwgUrl.setThePassword = urlStateMachine.setThePassword;
	whatwgUrl.cannotHaveAUsernamePasswordPort = urlStateMachine.cannotHaveAUsernamePasswordPort;
	whatwgUrl.hasAnOpaquePath = urlStateMachine.hasAnOpaquePath;
	whatwgUrl.percentDecodeString = percentEncoding.percentDecodeString;
	whatwgUrl.percentDecodeBytes = percentEncoding.percentDecodeBytes;
	return whatwgUrl;
}

var whatwgUrlExports = requireWhatwgUrl();
var whatwgURL = /*@__PURE__*/getDefaultExportFromCjs(whatwgUrlExports);

/**
 * @todo We could use `import generateUUID from 'uuid/v4';` (but it needs
 *   crypto library, etc.; `rollup-plugin-node-builtins` doesn't recommend
 *   using its own version and though there is <https://www.npmjs.com/package/crypto-browserify>,
 *   it may be troublesome to bundle and not strongly needed)
 * @returns {string}
 */
function generateUUID() {
  //  Adapted from original: public domain/MIT: https://stackoverflow.com/a/8809472/271577
  var d = Date.now();
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replaceAll(/[xy]/g, function (c) {
    /* eslint-disable no-bitwise, sonarjs/pseudo-random -- Convenient */
    var r = Math.trunc((d + Math.random() * 16) % 16);
    d = Math.floor(d / 16);
    return (c === 'x' ? r : r & 0x3 | 0x8).toString(16);
    /* eslint-enable no-bitwise, sonarjs/pseudo-random -- Convenient */
  });
}

// @ts-nocheck -- Uses `Buffer`, which has no types without `@types/node`
//   (matches `URL.js`'s own `@ts-nocheck`, also Node-runtime-specific)
// Node's native `Blob`/`File` only expose their bytes asynchronously
//   (`.arrayBuffer()`/`.text()`/`.stream()`), with no standard synchronous
//   accessor. `xmlHttpRequestOverrideMimeType` (see `URL.js`) needs
//   synchronous access to back the `blob`/`file` types' synchronous
//   `replace()`. For jsdom's own `Blob`/`File`, it gets this via jsdom's
//   internal wrapper-unwrapping; for any other environment (e.g. Node
//   without jsdom, as in a worker thread with no DOM), these
//   `SyncBlob`/`SyncFile` subclasses provide the same synchronous access by
//   capturing a copy of the content as a `Buffer`, at construction time,
//   before handing the same `parts` off to the real, native constructor.
//
// The copy is kept in a module-private `WeakMap`, not as a property on the
//   instance: a plain (even non-enumerable) property would let any code
//   holding a reference to the `Blob`/`File` read its full raw content
//   synchronously, bypassing the normal, async-only `Blob`/`File` API --
//   and would risk leaking into `Object.keys()`/`JSON.stringify()`/etc. of
//   an object that's supposed to look like an ordinary `Blob`/`File`. Only
//   code that imports `getSyncBytes` from this same module can read it.

/**
 * @type {WeakMap<Blob, Buffer>}
 */
var syncBytesMap = new WeakMap();

/**
 * @param {Blob} blob A `SyncBlob`/`SyncFile` (or any `Blob`/`File` this
 *   module has otherwise recorded bytes for).
 * @returns {Buffer|undefined} `undefined` if `blob` isn't one this module
 *   has a synchronous copy for.
 */
function getSyncBytes(blob) {
  return syncBytesMap.get(blob);
}

/**
 * @param {(string|ArrayBuffer|ArrayBufferView|Blob)[]} parts
 * @returns {Buffer}
 */
function partsToBuffer(parts) {
  return Buffer.concat(parts.map(function (part) {
    if (typeof part === 'string') {
      return Buffer.from(part, 'utf8');
    }
    if (Object.prototype.toString.call(part) === '[object ArrayBuffer]') {
      return Buffer.from(/** @type {ArrayBuffer} */part);
    }
    if (ArrayBuffer.isView(part)) {
      return Buffer.from(part.buffer, part.byteOffset, part.byteLength);
    }
    var partBytes = part && syncBytesMap.get(/** @type {Blob} */part);
    return partBytes || Buffer.from(String(part), 'utf8');
  }));
}

/**
 * A `Blob` subclass which also keeps a synchronously-readable copy of its
 *   content (accessible only via `getSyncBytes`, not as a property of the
 *   instance itself), for environments (e.g. Node without jsdom) where
 *   `Blob` alone offers no synchronous way to read it back.
 */
var SyncBlob = /*#__PURE__*/function (_Blob) {
  /**
   * @param {(string|ArrayBuffer|ArrayBufferView|Blob)[]} [parts]
   * @param {BlobPropertyBag} [options]
   */
  // eslint-disable-next-line @stylistic/max-len -- Long
  // eslint-disable-next-line default-param-last -- Must match native `Blob` positionally
  function SyncBlob() {
    var _this;
    var parts = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
    var options = arguments.length > 1 ? arguments[1] : undefined;
    _classCallCheck(this, SyncBlob);
    _this = _callSuper(this, SyncBlob, [parts, options]);
    syncBytesMap.set(_this, partsToBuffer(parts));
    return _this;
  }
  _inherits(SyncBlob, _Blob);
  return _createClass(SyncBlob);
}(/*#__PURE__*/_wrapNativeSuper(Blob));
/**
 * `File` counterpart to `SyncBlob` -- see its documentation for why this
 *   exists.
 */
var SyncFile = /*#__PURE__*/function (_File) {
  /**
   * @param {(string|ArrayBuffer|ArrayBufferView|Blob)[]} parts
   * @param {string} name
   * @param {FilePropertyBag} [options]
   */
  function SyncFile(parts, name, options) {
    var _this2;
    _classCallCheck(this, SyncFile);
    _this2 = _callSuper(this, SyncFile, [parts, name, options]);
    syncBytesMap.set(_this2, partsToBuffer(parts));
    return _this2;
  }
  _inherits(SyncFile, _File);
  return _createClass(SyncFile);
}(/*#__PURE__*/_wrapNativeSuper(File));

/* eslint-disable unicorn/no-this-outside-of-class -- Monkey-patching */
// @ts-nocheck -- jsdom has no types for the file we need
/* globals location, XMLHttpRequest -- Polyfills */

var require$1 = node_module.createRequire((_isNode ? require('u' + 'rl').pathToFileURL(__filename).href : (_documentCurrentScript && _documentCurrentScript.tagName.toUpperCase() === 'SCRIPT' && _documentCurrentScript.src || new URL('index.cjs', document.baseURI).href)));
var _require = require$1('jsdom/lib/generated/idl/webidl2js-internals.js'),
  implForWrapper = _require.implForWrapper;
var _whatwgURL = whatwgURL,
  serializeURLOrigin = _whatwgURL.serializeURLOrigin,
  parseURL = _whatwgURL.parseURL;

/**
 * @type {{[key: string]: Blob}}
 */
var blobURLs = {};

/**
 * @param {Blob} blob
 * @returns {string}
 */
var createObjectURL = function createObjectURL(blob) {
  var parsedURL = parseURL(location.href);
  // https://github.com/jsdom/jsdom/issues/1721#issuecomment-282465529
  var blobURL = 'blob:' + (parsedURL ? serializeURLOrigin(parsedURL)
  // While `parseURL` can return `null`, `location.href`
  //  tends not to allow
  /* c8 ignore next -- See comment above */ : 'null') + '/' + generateUUID();
  blobURLs[blobURL] = blob;
  return blobURL;
};

/**
 * @param {string} blobURL
 * @returns {void}
 */
var revokeObjectURL = function revokeObjectURL(blobURL) {
  delete blobURLs[blobURL];
};

/**
 * Synchronously reads the content of a `Blob`/`File` previously registered
 *   via `createObjectURL`. `SyncBlob`/`SyncFile` (see `SyncBlobFile.js`)
 *   keep their own synchronously-readable copy of the content for
 *   environments without jsdom (e.g. Node on its own); prefer that if
 *   present, falling back to jsdom's internal wrapper-unwrapping otherwise.
 * @param {Blob} blob
 * @returns {Buffer|undefined}
 */
var getBlobBytesSync = function getBlobBytesSync(blob) {
  var _implForWrapper;
  return getSyncBytes(blob) || ((_implForWrapper = implForWrapper(blob)) === null || _implForWrapper === void 0 ? void 0 : _implForWrapper._bytes);
};

/**
 * Resolves a `blob:` URL (previously registered via `createObjectURL`) back
 *   to its content, synchronously -- for use by any XHR/`fetch` polyfill
 *   that needs to serve `blob:` URLs itself (mirroring how browsers read
 *   `blob:` URLs without going over the network).
 * @param {string} blobURL
 * @returns {{type: string, bytes: Buffer}|undefined} `undefined` if
 *   `blobURL` is not (or is no longer) a registered `blob:` URL.
 */
var resolveObjectURL = function resolveObjectURL(blobURL) {
  var blob = blobURLs[blobURL];
  if (!blob) {
    return undefined;
  }
  // eslint-disable-next-line n/no-sync -- Deliberate
  var bytes = getBlobBytesSync(blob);
  return !bytes ? undefined : {
    type: blob.type,
    bytes: bytes
  };
};

// We only handle the case of binary, so no need to override `open`
//   in all cases; but this only works if override is called first

/**
 * @callback XMLHttpRequestMimeOverrider
 * @param {string} mimeType
 * @returns {void}
 */

/**
 * @param {object} [cfg]
 * @param {boolean} [cfg.polyfillDataURLs]
 * @returns {XMLHttpRequestMimeOverrider}
 */
var xmlHttpRequestOverrideMimeType = function xmlHttpRequestOverrideMimeType() {
  var _ref = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    polyfillDataURLs = _ref.polyfillDataURLs;
  // Set these references late in case global `XMLHttpRequest` has since
  //  been changed/set
  var _xhropen = XMLHttpRequest.prototype.open;
  var _xhrOverrideMimeType = XMLHttpRequest.prototype.overrideMimeType;
  return function (mimeType) {
    if (mimeType === 'text/plain; charset=x-user-defined') {
      /**
       * @param {string} method
       * @param {string} url
       * @param {boolean} async
       * @returns {void}
       */
      this.open = function (method, url, async) {
        if (url.startsWith('blob:')) {
          var blob = blobURLs[url];
          if (!blob) {
            this.send = function () {
              throw new DOMException("Failed to execute 'send' on " + "'XMLHttpRequest': Failed to " + "load '".concat(url, "'"), 'NetworkError');
            };
            return undefined;
          }
          var responseType = 'text/plain'; // blob.type;
          // utf16le and base64 both convert lone surrogates

          // eslint-disable-next-line n/no-sync -- Deliberate
          var syncBytes = getBlobBytesSync(blob);
          // jsdom changed Blob internals from `_buffer`
          // to `_bytes`; support both.
          var encoded = Buffer.from(syncBytes).toString('binary');

          // Not usable in jsdom which makes properties readonly,
          //   but local-xmlhttprequest can use (and jsdom can
          //   handle data URLs anyways)
          if (polyfillDataURLs) {
            this.status = 200;
            this.send = function () {
              // Empty
            };
            this.responseType = responseType;
            this.responseText = encoded;
            return undefined;
          }
          url = 'data:' + responseType + ',' + encodeURIComponent(encoded);
        }
        return _xhropen.call(this, method, url, async);
      };

      // As of jsdom 22.0.0, this is needed as the code below will
      //    have its own effects in overriding `responseText`
      return undefined;
    }
    // The presence of `XMLHttpRequest.prototype.overrideMimeType`
    //   is not really needed here, so making optional
    for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      args[_key - 1] = arguments[_key];
    }
    return _xhrOverrideMimeType && _xhrOverrideMimeType.call.apply(_xhrOverrideMimeType, [this, mimeType].concat(args));
  };
};

/* eslint-disable no-shadow -- Polyfill */
/**
 * QuotaExceededError polyfill (not yet available in Node/jsdom).
 */
var QuotaExceededError = /*#__PURE__*/function (_DOMException) {
  /* eslint-enable no-shadow -- Polyfill */
  /**
   * @param {string} [message]
   * @param {{quota?: number, requested?: number}} [options]
   */
  function QuotaExceededError() {
    var _this;
    var message = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
    var _ref = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
      quota = _ref.quota,
      requested = _ref.requested;
    _classCallCheck(this, QuotaExceededError);
    _this = _callSuper(this, QuotaExceededError, [message, 'QuotaExceededError']);
    _this._quota = quota === undefined ? null : quota;
    _this._requested = requested === undefined ? null : requested;
    if (_this._quota !== null && _this._quota < 0) {
      throw new RangeError('quota must not be negative');
    }
    if (_this._requested !== null && _this._requested < 0) {
      throw new RangeError('requested must not be negative');
    }
    if (_this._quota !== null && _this._requested !== null && _this._requested < _this._quota) {
      throw new RangeError('requested must not be less than quota');
    }
    return _this;
  }

  /**
   * @returns {number|null}
   */
  _inherits(QuotaExceededError, _DOMException);
  return _createClass(QuotaExceededError, [{
    key: "quota",
    get: function get() {
      return this._quota;
    }

    /**
     * @returns {number|null}
     */
  }, {
    key: "requested",
    get: function get() {
      return this._requested;
    }

    /* eslint-disable class-methods-use-this -- Not needed */
    /**
     * @returns {string}
     */
  }, {
    key: Symbol.toStringTag,
    get: function get() {
      /* eslint-enable class-methods-use-this -- Not needed */
      return 'QuotaExceededError';
    }
  }]);
}(/*#__PURE__*/_wrapNativeSuper(DOMException));

/**
 * WebTransportError polyfill (not yet available in Node/jsdom).
 */
var WebTransportError = /*#__PURE__*/function (_DOMException) {
  /**
   * @param {{
   *   message?: string,
   *   source?: "stream"|"session",
   *   streamErrorCode?: number|null
   * }} [init]
   */
  function WebTransportError() {
    var _this;
    var _ref = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
      _ref$message = _ref.message,
      message = _ref$message === void 0 ? '' : _ref$message,
      _ref$source = _ref.source,
      source = _ref$source === void 0 ? 'stream' : _ref$source,
      _ref$streamErrorCode = _ref.streamErrorCode,
      streamErrorCode = _ref$streamErrorCode === void 0 ? null : _ref$streamErrorCode;
    _classCallCheck(this, WebTransportError);
    _this = _callSuper(this, WebTransportError, [message, 'WebTransportError']);
    _this._source = source;
    _this._streamErrorCode = streamErrorCode;
    return _this;
  }

  /**
   * @returns {"stream"|"session"}
   */
  _inherits(WebTransportError, _DOMException);
  return _createClass(WebTransportError, [{
    key: "source",
    get: function get() {
      return this._source;
    }

    /**
     * @returns {number|null}
     */
  }, {
    key: "streamErrorCode",
    get: function get() {
      return this._streamErrorCode;
    }

    /* eslint-disable class-methods-use-this -- Not needed */
    /**
     * @returns {string}
     */
  }, {
    key: Symbol.toStringTag,
    get: function get() {
      /* eslint-enable class-methods-use-this -- Not needed */
      return 'WebTransportError';
    }
  }]);
}(/*#__PURE__*/_wrapNativeSuper(DOMException));

// Map format names to byte sizes and TypedArray constructors
var FORMAT_MAP = {
  u8: {
    bytesPerSample: 1,
    TypedArray: Uint8Array,
    isPlanar: false
  },
  s16: {
    bytesPerSample: 2,
    TypedArray: Int16Array,
    isPlanar: false
  },
  s32: {
    bytesPerSample: 4,
    TypedArray: Int32Array,
    isPlanar: false
  },
  f32: {
    bytesPerSample: 4,
    TypedArray: Float32Array,
    isPlanar: false
  },
  'u8-planar': {
    bytesPerSample: 1,
    TypedArray: Uint8Array,
    isPlanar: true
  },
  's16-planar': {
    bytesPerSample: 2,
    TypedArray: Int16Array,
    isPlanar: true
  },
  's32-planar': {
    bytesPerSample: 4,
    TypedArray: Int32Array,
    isPlanar: true
  },
  'f32-planar': {
    bytesPerSample: 4,
    TypedArray: Float32Array,
    isPlanar: true
  }
};

/**
 * AudioData class.
 */
var AudioData = /*#__PURE__*/function () {
  /**
   * @typedef {"u8"|"s16"|"s32"|"f32"|"u8-planar"|"s16-planar"
   *   |"s32-planar"|"f32-planar"} AudioDataFormat
   */

  /**
   *
   * @param {{
   *   format: AudioDataFormat,
   *   sampleRate: number,
   *   numberOfChannels: number,
   *   numberOfFrames: number,
   *   timestamp: number,
   *   data: ArrayBufferView|ArrayBuffer
   * }} cfg
   */
  function AudioData(_ref) {
    var format = _ref.format,
      sampleRate = _ref.sampleRate,
      numberOfChannels = _ref.numberOfChannels,
      numberOfFrames = _ref.numberOfFrames,
      _ref$timestamp = _ref.timestamp,
      timestamp = _ref$timestamp === void 0 ? 0 : _ref$timestamp,
      data = _ref.data;
    _classCallCheck(this, AudioData);
    if (!Object.hasOwn(FORMAT_MAP, format)) {
      throw new TypeError("Unsupported audio format: ".concat(format));
    }
    this.format = format;
    this.sampleRate = sampleRate;
    this.numberOfChannels = numberOfChannels;
    this.numberOfFrames = numberOfFrames;
    this.timestamp = timestamp;
    // Per the WebCodecs spec, `duration` is an `unsigned long long`
    //   count of microseconds: `(numberOfFrames / sampleRate)`
    //   seconds times 1,000,000, truncated to an integer.
    this.duration = Math.trunc(numberOfFrames / sampleRate * 1000000);
    var meta = FORMAT_MAP[format];
    this._bytesPerSample = meta.bytesPerSample;
    this._TypedArray = meta.TypedArray;
    this._isPlanar = Boolean(meta.isPlanar);

    // Per the AudioData API, `data` is a single buffer; for planar
    //   formats, each channel's plane is stored back-to-back within it.
    this._data = ArrayBuffer.isView(data) ? new Uint8Array(data.buffer, data.byteOffset, data.byteLength) : new Uint8Array(data);
  }

  /* eslint-disable class-methods-use-this -- Not needed */
  /**
   * @returns {string}
   */
  return _createClass(AudioData, [{
    key: Symbol.toStringTag,
    get: function get() {
      /* eslint-enable class-methods-use-this -- Not needed */
      return 'AudioData';
    }

    /**
     *
     * @param {{
     *   planeIndex?: number,
     *   frameCount?: number
     * }} [options]
     * @returns {number}
     */
  }, {
    key: "allocationSize",
    value: function allocationSize() {
      var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      var planeIndex = options.planeIndex || 0;
      var frameCount = options.frameCount !== undefined ? options.frameCount : this.numberOfFrames;
      if (this._isPlanar) {
        if (planeIndex >= this.numberOfChannels) {
          throw new RangeError("planeIndex ".concat(planeIndex, " out of bounds for channel count ").concat(this.numberOfChannels));
        }
        // Planar: One independent buffer per channel
        return frameCount * this._bytesPerSample;
      }
      if (planeIndex !== 0) {
        throw new RangeError("Interleaved formats only have 1 plane (planeIndex 0)");
      }
      // Interleaved: Channels multiplexed in one buffer
      return frameCount * this.numberOfChannels * this._bytesPerSample;
    }

    /**
     *
     * @param {ArrayBufferView|ArrayBuffer} destination
     * @param {{
     *   planeIndex?: number,
     *   frameOffset?: number,
     *   frameCount?: number
     * }} [options]
     * @returns {void}
     */
  }, {
    key: "copyTo",
    value: function copyTo(destination) {
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var planeIndex = options.planeIndex || 0;
      var frameOffset = options.frameOffset || 0;
      var frameCount = options.frameCount !== undefined ? options.frameCount : this.numberOfFrames - frameOffset;
      if (frameOffset + frameCount > this.numberOfFrames) {
        throw new RangeError('Requested frame offset or count exceeds ' + 'total available frames.');
      }

      // Explicitly target the ArrayBuffer underlying the incoming View
      //   (e.g. Node Buffer, Float32Array)
      var destIsView = ArrayBuffer.isView(destination);
      var targetBuffer = /** @type {ArrayBuffer} */
      destIsView ? destination.buffer : destination;
      var targetByteOffset = destIsView ? destination.byteOffset : 0;
      var targetByteLength = destination.byteLength;

      // Check size requirements matching standard layout sizes
      var requiredSize = this.allocationSize({
        planeIndex: planeIndex,
        frameCount: frameCount
      });
      if (targetByteLength < requiredSize) {
        throw new RangeError("Destination buffer is too small. Need ".concat(requiredSize, " bytes, got ").concat(targetByteLength, "."));
      }

      // Map a TypedArray overlay precisely onto the target buffer location
      var destElements = requiredSize / this._bytesPerSample;
      var destView = new this._TypedArray(targetBuffer, targetByteOffset, destElements);

      // Planar formats store each channel's plane back-to-back within
      //   `_data`; interleaved formats store one plane with samples
      //   multiplexed across channels.
      var chCount = this._isPlanar ? 1 : this.numberOfChannels;
      var planeByteOffset = this._isPlanar ? planeIndex * this.numberOfFrames * this._bytesPerSample : 0;
      var startElement = frameOffset * chCount;
      var elementCount = frameCount * chCount;
      var sourceByteOffset = planeByteOffset + startElement * this._bytesPerSample;
      var sourceView = new this._TypedArray(/** @type {ArrayBuffer} */this._data.buffer, this._data.byteOffset + sourceByteOffset, elementCount);
      destView.set(sourceView);
    }
  }]);
}();

/**
 * EncodedAudioChunk class.
 */
var EncodedAudioChunk = /*#__PURE__*/function () {
  /**
   * @typedef {"key"|"delta"} EncodedAudioChunkType
   */

  /**
   * @param {{
   *   type: EncodedAudioChunkType,
   *   timestamp: number,
   *   duration?: number,
   *   data: ArrayBufferView|ArrayBuffer
   * }} init
   */
  function EncodedAudioChunk(_ref) {
    var type = _ref.type,
      timestamp = _ref.timestamp,
      duration = _ref.duration,
      data = _ref.data;
    _classCallCheck(this, EncodedAudioChunk);
    if (type !== 'key' && type !== 'delta') {
      throw new TypeError("Unsupported EncodedAudioChunk type: ".concat(type));
    }
    this.type = type;
    this.timestamp = timestamp;
    this.duration = duration !== null && duration !== void 0 ? duration : null;
    this._data = ArrayBuffer.isView(data) ? new Uint8Array(data.buffer, data.byteOffset, data.byteLength) : new Uint8Array(data);
  }

  /**
   * @returns {number}
   */
  return _createClass(EncodedAudioChunk, [{
    key: "byteLength",
    get: function get() {
      return this._data.byteLength;
    }

    /**
     * @param {ArrayBufferView|ArrayBuffer} destination
     * @returns {void}
     */
  }, {
    key: "copyTo",
    value: function copyTo(destination) {
      var destIsView = ArrayBuffer.isView(destination);
      var targetBuffer = /** @type {ArrayBuffer} */
      destIsView ? destination.buffer : destination;
      var targetByteOffset = destIsView ? destination.byteOffset : 0;
      var targetByteLength = destination.byteLength;
      if (targetByteLength < this._data.byteLength) {
        // Browsers throw a `TypeError` (not a `RangeError`) here.
        throw new TypeError("Destination buffer is too small. Need ".concat(this._data.byteLength, " bytes, got ").concat(targetByteLength, "."));
      }
      var destView = new Uint8Array(targetBuffer, targetByteOffset, this._data.byteLength);
      destView.set(this._data);
    }

    /* eslint-disable class-methods-use-this -- Not needed */
    /**
     * @returns {string}
     */
  }, {
    key: Symbol.toStringTag,
    get: function get() {
      /* eslint-enable class-methods-use-this -- Not needed */
      return 'EncodedAudioChunk';
    }
  }]);
}();

/**
 * EncodedVideoChunk class.
 */
var EncodedVideoChunk = /*#__PURE__*/function () {
  /**
   * @typedef {"key"|"delta"} EncodedVideoChunkType
   */

  /**
   * @param {{
   *   type: EncodedVideoChunkType,
   *   timestamp: number,
   *   duration?: number,
   *   data: ArrayBufferView|ArrayBuffer
   * }} init
   */
  function EncodedVideoChunk(_ref) {
    var type = _ref.type,
      timestamp = _ref.timestamp,
      duration = _ref.duration,
      data = _ref.data;
    _classCallCheck(this, EncodedVideoChunk);
    if (type !== 'key' && type !== 'delta') {
      throw new TypeError("Unsupported EncodedVideoChunk type: ".concat(type));
    }
    this.type = type;
    this.timestamp = timestamp;
    this.duration = duration !== null && duration !== void 0 ? duration : null;
    this._data = ArrayBuffer.isView(data) ? new Uint8Array(data.buffer, data.byteOffset, data.byteLength) : new Uint8Array(data);
  }

  /**
   * @returns {number}
   */
  return _createClass(EncodedVideoChunk, [{
    key: "byteLength",
    get: function get() {
      return this._data.byteLength;
    }

    /**
     * @param {ArrayBufferView|ArrayBuffer} destination
     * @returns {void}
     */
  }, {
    key: "copyTo",
    value: function copyTo(destination) {
      var destIsView = ArrayBuffer.isView(destination);
      var targetBuffer = /** @type {ArrayBuffer} */
      destIsView ? destination.buffer : destination;
      var targetByteOffset = destIsView ? destination.byteOffset : 0;
      var targetByteLength = destination.byteLength;
      if (targetByteLength < this._data.byteLength) {
        // Browsers throw a `TypeError` (not a `RangeError`) here.
        throw new TypeError("Destination buffer is too small. Need ".concat(this._data.byteLength, " bytes, got ").concat(targetByteLength, "."));
      }
      var destView = new Uint8Array(targetBuffer, targetByteOffset, this._data.byteLength);
      destView.set(this._data);
    }

    /* eslint-disable class-methods-use-this -- Not needed */
    /**
     * @returns {string}
     */
  }, {
    key: Symbol.toStringTag,
    get: function get() {
      /* eslint-enable class-methods-use-this -- Not needed */
      return 'EncodedVideoChunk';
    }
  }]);
}();

// Per-plane subsampling factors (relative to `codedWidth`/`codedHeight`)
//   and bytes per sample, keyed by `VideoPixelFormat`. Planes are assumed
//   to be stored tightly packed and back-to-back within a single buffer,
//   in the order listed here.
var PIXEL_FORMATS = {
  I420: [{
    xSub: 1,
    ySub: 1,
    bytesPerSample: 1
  },
  // Y
  {
    xSub: 2,
    ySub: 2,
    bytesPerSample: 1
  },
  // U
  {
    xSub: 2,
    ySub: 2,
    bytesPerSample: 1
  } // V
  ],
  I420A: [{
    xSub: 1,
    ySub: 1,
    bytesPerSample: 1
  },
  // Y
  {
    xSub: 2,
    ySub: 2,
    bytesPerSample: 1
  },
  // U
  {
    xSub: 2,
    ySub: 2,
    bytesPerSample: 1
  },
  // V
  {
    xSub: 1,
    ySub: 1,
    bytesPerSample: 1
  } // A
  ],
  I422: [{
    xSub: 1,
    ySub: 1,
    bytesPerSample: 1
  },
  // Y
  {
    xSub: 2,
    ySub: 1,
    bytesPerSample: 1
  },
  // U
  {
    xSub: 2,
    ySub: 1,
    bytesPerSample: 1
  } // V
  ],
  I444: [{
    xSub: 1,
    ySub: 1,
    bytesPerSample: 1
  },
  // Y
  {
    xSub: 1,
    ySub: 1,
    bytesPerSample: 1
  },
  // U
  {
    xSub: 1,
    ySub: 1,
    bytesPerSample: 1
  } // V
  ],
  NV12: [{
    xSub: 1,
    ySub: 1,
    bytesPerSample: 1
  },
  // Y
  {
    xSub: 2,
    ySub: 2,
    bytesPerSample: 2
  } // Interleaved UV
  ],
  RGBA: [{
    xSub: 1,
    ySub: 1,
    bytesPerSample: 4
  }],
  RGBX: [{
    xSub: 1,
    ySub: 1,
    bytesPerSample: 4
  }],
  BGRA: [{
    xSub: 1,
    ySub: 1,
    bytesPerSample: 4
  }],
  BGRX: [{
    xSub: 1,
    ySub: 1,
    bytesPerSample: 4
  }]
};

// `VideoPixelFormat`s that carry red/green/blue channels (an "RGB
//   format" per the WebCodecs spec). Used to pick the default
//   `colorSpace` when the caller does not supply one.
var RGB_FORMATS = new Set(['RGBA', 'RGBX', 'BGRA', 'BGRX']);

/**
 * VideoFrame class.
 *
 * Note: Unlike the spec, this polyfill only supports construction from
 *   a raw pixel buffer (`VideoFrameBufferInit`); constructing from a
 *   `CanvasImageSource` is not supported as there is no such source of
 *   pixels available by default in Node. `copyTo`/`allocationSize` also
 *   always treat the source data as tightly packed at `codedWidth` x
 *   `codedHeight` (i.e. a custom `layout` is not supported).
 */
var _data = /*#__PURE__*/new WeakMap();
var _closed = /*#__PURE__*/new WeakMap();
var _VideoFrame_brand = /*#__PURE__*/new WeakSet();
var VideoFrame = /*#__PURE__*/function () {
  /**
   * @param {ArrayBufferView|ArrayBuffer} data
   * @param {{
   *   format: VideoPixelFormat,
   *   codedWidth: number,
   *   codedHeight: number,
   *   timestamp: number,
   *   duration?: number|null,
   *   visibleRect?: VideoFrameRect,
   *   displayWidth?: number,
   *   displayHeight?: number,
   *   colorSpace?: {
   *     primaries: string|null,
   *     transfer: string|null,
   *     matrix: string|null,
   *     fullRange: boolean|null
   *   }
   * }} init
   */
  function VideoFrame(data, _ref) {
    var _format = _ref.format,
      codedWidth = _ref.codedWidth,
      codedHeight = _ref.codedHeight,
      timestamp = _ref.timestamp,
      duration = _ref.duration,
      visibleRect = _ref.visibleRect,
      displayWidth = _ref.displayWidth,
      displayHeight = _ref.displayHeight,
      colorSpace = _ref.colorSpace;
    _classCallCheck(this, VideoFrame);
    /**
     * @returns {void}
     */
    _classPrivateMethodInitSpec(this, _VideoFrame_brand);
    /**
     * @typedef {"BGRA"|"BGRX"|"I420"|"I420A"|"I422"|"I444"|"NV12"|"RGBA"
     *   |"RGBX"} VideoPixelFormat
     */

    /**
     * @typedef {{
     *   x: number, y: number, width: number, height: number
     * }} VideoFrameRect
     */

    /** @type {Uint8Array|undefined} */
    _classPrivateFieldInitSpec(this, _data, void 0);
    /** @type {boolean} */
    _classPrivateFieldInitSpec(this, _closed, void 0);
    /** @type {VideoPixelFormat|null} */
    _defineProperty(this, "format", void 0);
    /** @type {number} */
    _defineProperty(this, "codedWidth", void 0);
    /** @type {number} */
    _defineProperty(this, "codedHeight", void 0);
    /** @type {VideoFrameRect|null} */
    _defineProperty(this, "codedRect", void 0);
    /** @type {number} */
    _defineProperty(this, "timestamp", void 0);
    /** @type {number|null} */
    _defineProperty(this, "duration", void 0);
    /** @type {VideoFrameRect|null} */
    _defineProperty(this, "visibleRect", void 0);
    /** @type {number} */
    _defineProperty(this, "displayWidth", void 0);
    /** @type {number} */
    _defineProperty(this, "displayHeight", void 0);
    /**
     * @type {{
     *   primaries: string|null, transfer: string|null,
     *   matrix: string|null, fullRange: boolean|null
     * }}
     */
    _defineProperty(this, "colorSpace", void 0);
    if (!Object.hasOwn(PIXEL_FORMATS, _format)) {
      throw new TypeError("Unsupported video pixel format: ".concat(_format));
    }
    this.format = _format;
    this.codedWidth = codedWidth;
    this.codedHeight = codedHeight;
    this.codedRect = {
      x: 0,
      y: 0,
      width: codedWidth,
      height: codedHeight
    };
    this.timestamp = timestamp;
    this.duration = duration !== null && duration !== void 0 ? duration : null;
    this.visibleRect = visibleRect ? {
      x: visibleRect.x,
      y: visibleRect.y,
      width: visibleRect.width,
      height: visibleRect.height
    } : {
      x: 0,
      y: 0,
      width: codedWidth,
      height: codedHeight
    };
    this.displayWidth = displayWidth !== null && displayWidth !== void 0 ? displayWidth : this.visibleRect.width;
    this.displayHeight = displayHeight !== null && displayHeight !== void 0 ? displayHeight : this.visibleRect.height;

    // Per the spec's "Pick Color Space" algorithm: an explicit
    //   `colorSpace` is used as given; otherwise the frame defaults
    //   to the sRGB color space for RGB pixel formats and to REC709
    //   for all others.
    if (colorSpace) {
      this.colorSpace = {
        primaries: colorSpace.primaries,
        transfer: colorSpace.transfer,
        matrix: colorSpace.matrix,
        fullRange: colorSpace.fullRange
      };
    } else if (RGB_FORMATS.has(_format)) {
      this.colorSpace = {
        primaries: 'bt709',
        transfer: 'iec61966-2-1',
        matrix: 'rgb',
        fullRange: true
      };
    } else {
      this.colorSpace = {
        primaries: 'bt709',
        transfer: 'bt709',
        matrix: 'bt709',
        fullRange: false
      };
    }
    _classPrivateFieldSet2(_data, this, ArrayBuffer.isView(data) ? new Uint8Array(data.buffer, data.byteOffset, data.byteLength) : new Uint8Array(data));
    _classPrivateFieldSet2(_closed, this, false);
  }
  return _createClass(VideoFrame, [{
    key: "allocationSize",
    value:
    /**
     * @param {{
     *   rect?: {x: number, y: number, width: number, height: number},
     *   format?: VideoPixelFormat
     * }} [options]
     * @returns {number}
     */
    function allocationSize() {
      var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      _assertClassBrand(_VideoFrame_brand, this, _checkNotClosed).call(this);
      return _assertClassBrand(_VideoFrame_brand, this, _layout).call(this, options).totalSize;
    }

    /**
     * @param {ArrayBufferView|ArrayBuffer} destination
     * @param {{
     *   rect?: {x: number, y: number, width: number, height: number},
     *   format?: VideoPixelFormat
     * }} [options]
     * @returns {Promise<{offset: number, stride: number}[]>}
     */
  }, {
    key: "copyTo",
    value: function copyTo(destination) {
      var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      _assertClassBrand(_VideoFrame_brand, this, _checkNotClosed).call(this);
      var _assertClassBrand$cal = _assertClassBrand(_VideoFrame_brand, this, _layout).call(this, options),
        planes = _assertClassBrand$cal.planes,
        layout = _assertClassBrand$cal.layout,
        totalSize = _assertClassBrand$cal.totalSize;
      var data = /** @type {Uint8Array} */_classPrivateFieldGet2(_data, this);
      var destIsView = ArrayBuffer.isView(destination);
      var targetBuffer = /** @type {ArrayBuffer} */
      destIsView ? destination.buffer : destination;
      var targetByteOffset = destIsView ? destination.byteOffset : 0;
      var targetByteLength = destination.byteLength;
      if (targetByteLength < totalSize) {
        // Browsers reject with a `TypeError` (not a `RangeError`) here.
        throw new TypeError("Destination buffer is too small. Need ".concat(totalSize, " bytes, got ").concat(targetByteLength, "."));
      }
      var destBytes = new Uint8Array(targetBuffer, targetByteOffset, totalSize);
      var _iterator = _createForOfIteratorHelper(planes),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var plane = _step.value;
          var srcPlaneOffset = plane.srcPlaneOffset,
            srcStride = plane.srcStride,
            srcRowStart = plane.srcRowStart,
            srcRowStartY = plane.srcRowStartY,
            planeWidth = plane.planeWidth,
            planeHeight = plane.planeHeight,
            bytesPerSample = plane.bytesPerSample,
            stride = plane.stride,
            offset = plane.offset;
          var rowBytes = planeWidth * bytesPerSample;
          for (var row = 0; row < planeHeight; row++) {
            var srcStart = srcPlaneOffset + (srcRowStartY + row) * srcStride + srcRowStart;
            destBytes.set(data.subarray(srcStart, srcStart + rowBytes), offset + row * stride);
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return Promise.resolve(layout);
    }

    /**
     * @returns {VideoFrame}
     */
  }, {
    key: "clone",
    value: function clone() {
      _assertClassBrand(_VideoFrame_brand, this, _checkNotClosed).call(this);
      var data = /** @type {Uint8Array} */_classPrivateFieldGet2(_data, this);
      return new VideoFrame(data.slice(), {
        format: (/** @type {VideoPixelFormat} */this.format),
        codedWidth: this.codedWidth,
        codedHeight: this.codedHeight,
        timestamp: this.timestamp,
        duration: this.duration,
        visibleRect: (/** @type {VideoFrameRect} */this.visibleRect),
        displayWidth: this.displayWidth,
        displayHeight: this.displayHeight,
        colorSpace: this.colorSpace
      });
    }

    /**
     * @returns {void}
     */
  }, {
    key: "close",
    value: function close() {
      _classPrivateFieldSet2(_closed, this, true);
      _classPrivateFieldSet2(_data, this, undefined);
      this.format = null;
      this.codedWidth = 0;
      this.codedHeight = 0;
      this.codedRect = null;
      this.visibleRect = null;
      this.displayWidth = 0;
      this.displayHeight = 0;
      this.duration = null;
      this.timestamp = 0;
      this.colorSpace = {
        primaries: null,
        transfer: null,
        matrix: null,
        fullRange: null
      };
    }

    /* eslint-disable class-methods-use-this -- Not needed */
    /**
     * @returns {string}
     */
  }, {
    key: Symbol.toStringTag,
    get: function get() {
      /* eslint-enable class-methods-use-this -- Not needed */
      return 'VideoFrame';
    }
  }]);
}();
function _checkNotClosed() {
  if (_classPrivateFieldGet2(_closed, this)) {
    throw new DOMException('VideoFrame is closed', 'InvalidStateError');
  }
}
/**
 * Computes, for the (cropped) region of interest, the byte layout of
 *   each plane both within our tightly packed source data and within
 *   a tightly packed destination buffer.
 * @param {{
 *   rect?: {x: number, y: number, width: number, height: number},
 *   format?: VideoPixelFormat
 * }} options
 * @returns {{
 *   planes: {
 *     srcPlaneOffset: number, srcStride: number,
 *     srcRowStart: number, srcRowStartY: number,
 *     planeWidth: number, planeHeight: number, bytesPerSample: number,
 *     stride: number, offset: number
 *   }[],
 *   layout: {offset: number, stride: number}[],
 *   totalSize: number
 * }}
 */
function _layout(options) {
  var _this = this;
  if (options.format && options.format !== this.format) {
    // Browsers reject an unsupported pixel-format conversion with
    //   a `NotSupportedError` `DOMException`.
    throw new DOMException('VideoFrame polyfill does not support pixel format conversion', 'NotSupportedError');
  }

  // Only reached while open (callers always call `#checkNotClosed`
  //   first), so `format`/`visibleRect` are known non-null here.
  var rawFormat = this.format,
    rawVisibleRect = this.visibleRect;
  var format = /** @type {VideoPixelFormat} */rawFormat;
  var rect = options.rect || (/** @type {VideoFrameRect} */rawVisibleRect);
  var specs = PIXEL_FORMATS[format];
  var srcOffset = 0;
  var srcPlaneOffsets = specs.map(function (_ref2) {
    var xSub = _ref2.xSub,
      ySub = _ref2.ySub,
      bytesPerSample = _ref2.bytesPerSample;
    var planeOffset = srcOffset;
    srcOffset += Math.ceil(_this.codedWidth / xSub) * Math.ceil(_this.codedHeight / ySub) * bytesPerSample;
    return planeOffset;
  });
  var destOffset = 0;
  var planes = specs.map(function (_ref3, i) {
    var xSub = _ref3.xSub,
      ySub = _ref3.ySub,
      bytesPerSample = _ref3.bytesPerSample;
    var planeWidth = Math.ceil(rect.width / xSub);
    var planeHeight = Math.ceil(rect.height / ySub);
    var stride = planeWidth * bytesPerSample;
    var offset = destOffset;
    destOffset += stride * planeHeight;
    return {
      srcPlaneOffset: srcPlaneOffsets[i],
      srcStride: Math.ceil(_this.codedWidth / xSub) * bytesPerSample,
      srcRowStart: Math.floor(rect.x / xSub) * bytesPerSample,
      srcRowStartY: Math.floor(rect.y / ySub),
      planeWidth: planeWidth,
      planeHeight: planeHeight,
      bytesPerSample: bytesPerSample,
      stride: stride,
      offset: offset
    };
  });
  return {
    planes: planes,
    layout: planes.map(function (_ref4) {
      var offset = _ref4.offset,
        stride = _ref4.stride;
      return {
        offset: offset,
        stride: stride
      };
    }),
    totalSize: destOffset
  };
}

// No constructor in JSDom
// globalThis.DOMRect = window.DOMRect;
/**
 * DOMRect class.
 */
var DOMRect = /*#__PURE__*/function () {
  /**
   * @param {number} x
   * @param {number} y
   * @param {number} width
   * @param {number} height
   */
  function DOMRect(x, y, width, height) {
    _classCallCheck(this, DOMRect);
    this.x = this.left = x;
    this.y = this.top = y;
    this.width = width;
    this.height = height;
    this.bottom = y + height;
    this.right = x + width;
  }
  /* eslint-disable class-methods-use-this -- Not needed */
  /**
   * @returns {string}
   */
  return _createClass(DOMRect, [{
    key: Symbol.toStringTag,
    get: function get() {
      /* eslint-enable class-methods-use-this -- Not needed */
      return 'DOMRect';
    }
  }]);
}();

// No constructor in JSDom
// globalThis.DOMRectReadOnly = window.DOMRectReadOnly;
/**
 * DOMRectReadOnly class.
 */
var DOMRectReadOnly = /*#__PURE__*/function () {
  /**
   * @param {number} x
   * @param {number} y
   * @param {number} width
   * @param {number} height
   */
  function DOMRectReadOnly(x, y, width, height) {
    _classCallCheck(this, DOMRectReadOnly);
    this.x = this.left = x;
    this.y = this.top = y;
    this.width = width;
    this.height = height;
    this.bottom = y + height;
    this.right = x + width;
  }
  /* eslint-disable class-methods-use-this -- Not needed */
  /**
   * @returns {string}
   */
  return _createClass(DOMRectReadOnly, [{
    key: Symbol.toStringTag,
    get: function get() {
      /* eslint-enable class-methods-use-this -- Not needed */
      return 'DOMRectReadOnly';
    }
  }]);
}();

// No constructor in JSDom
// globalThis.DOMPoint = window.DOMPoint;
/**
 * DOMPoint class.
 */
var DOMPoint = /*#__PURE__*/function () {
  /**
   * @param {number} x
   * @param {number} y
   * @param {number} z
   * @param {number} w
   */
  function DOMPoint(x, y, z, w) {
    _classCallCheck(this, DOMPoint);
    this.x = x !== null && x !== void 0 ? x : 0;
    this.y = y !== null && y !== void 0 ? y : 0;
    this.z = z !== null && z !== void 0 ? z : 0;
    this.w = w !== null && w !== void 0 ? w : 1;
  }
  /* eslint-disable class-methods-use-this -- Not needed */
  /**
   * @returns {string}
   */
  return _createClass(DOMPoint, [{
    key: Symbol.toStringTag,
    get: function get() {
      /* eslint-enable class-methods-use-this -- Not needed */
      return 'DOMPoint';
    }
  }]);
}();

// No constructor in JSDom
// globalThis.DOMPointReadOnly = window.DOMPointReadOnly;
/**
 * DOMPointReadOnly class.
 */
var DOMPointReadOnly = /*#__PURE__*/function () {
  /**
   * @param {number} x
   * @param {number} y
   * @param {number} z
   * @param {number} w
   */
  function DOMPointReadOnly(x, y, z, w) {
    _classCallCheck(this, DOMPointReadOnly);
    this.x = x !== null && x !== void 0 ? x : 0;
    this.y = y !== null && y !== void 0 ? y : 0;
    this.z = z !== null && z !== void 0 ? z : 0;
    this.w = w !== null && w !== void 0 ? w : 1;
  }

  /* eslint-disable class-methods-use-this -- Not needed */
  /**
   * @returns {string}
   */
  return _createClass(DOMPointReadOnly, [{
    key: Symbol.toStringTag,
    get: function get() {
      /* eslint-enable class-methods-use-this -- Not needed */
      return 'DOMPointReadOnly';
    }
  }]);
}();

// No constructor in JSDom
// globalThis.DOMQuad = window.DOMQuad;
/**
 * DOMQuad class.
 */
var DOMQuad = /*#__PURE__*/function () {
  /**
   * @param {DOMPoint} p1
   * @param {DOMPoint} p2
   * @param {DOMPoint} p3
   * @param {DOMPoint} p4
   */
  function DOMQuad(p1, p2, p3, p4) {
    _classCallCheck(this, DOMQuad);
    this.p1 = p1 !== null && p1 !== void 0 ? p1 : new DOMPoint(0, 0, 0, 1);
    this.p2 = p2 !== null && p2 !== void 0 ? p2 : new DOMPoint(0, 0, 0, 1);
    this.p3 = p3 !== null && p3 !== void 0 ? p3 : new DOMPoint(0, 0, 0, 1);
    this.p4 = p4 !== null && p4 !== void 0 ? p4 : new DOMPoint(0, 0, 0, 1);
  }
  /* eslint-disable class-methods-use-this -- Not needed */
  /**
   * @returns {string}
   */
  return _createClass(DOMQuad, [{
    key: Symbol.toStringTag,
    get: function get() {
      /* eslint-enable class-methods-use-this -- Not needed */
      return 'DOMQuad';
    }
  }]);
}();

// No constructor in JSDom
// globalThis.DOMMatrix = window.DOMMatrix;
/**
 * DOMMatrix class.
 */
var DOMMatrix = /*#__PURE__*/function () {
  /**
   * @param {[number, number, number, number, number, number]|
   *   [
   *     number, number, number, number,
   *     number, number, number, number,
   *     number, number, number, number,
   *     number, number, number, number
   * ]} [init] Per spec, omitting this initializes the 2D identity matrix.
   */
  function DOMMatrix() {
    var init = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [1, 0, 0, 1, 0, 0];
    _classCallCheck(this, DOMMatrix);
    if (typeof init[6] !== 'number') {
      this.is2D = true;
      this.a = init[0];
      this.b = init[1];
      this.c = init[2];
      this.d = init[3];
      this.e = init[4];
      this.f = init[5];
      return;
    }
    this.is2D = false;
    this.m11 = init[0];
    this.m12 = init[1];
    this.m13 = init[2];
    this.m14 = init[3];
    this.m21 = init[4];
    this.m22 = init[5];
    this.m23 = init[6];
    this.m24 = init[7];
    this.m31 = init[8];
    this.m32 = init[9];
    this.m33 = init[10];
    this.m34 = init[11];
    this.m41 = init[12];
    this.m42 = init[13];
    this.m43 = init[14];
    this.m44 = init[15];
  }
  /* eslint-disable class-methods-use-this -- Not needed */
  /**
   * @returns {string}
   */
  return _createClass(DOMMatrix, [{
    key: Symbol.toStringTag,
    get: function get() {
      /* eslint-enable class-methods-use-this -- Not needed */
      return 'DOMMatrix';
    }
  }]);
}();

// No constructor in JSDom
// globalThis.DOMMatrixReadOnly = window.DOMMatrixReadOnly;
/**
 * DOMMatrixReadOnly class.
 */
var DOMMatrixReadOnly = /*#__PURE__*/function () {
  /**
   * @param {[number, number, number, number, number, number]|
   *   [
   *     number, number, number, number,
   *     number, number, number, number,
   *     number, number, number, number,
   *     number, number, number, number
   * ]} [init] Per spec, omitting this initializes the 2D identity matrix.
   */
  function DOMMatrixReadOnly() {
    var init = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [1, 0, 0, 1, 0, 0];
    _classCallCheck(this, DOMMatrixReadOnly);
    if (typeof init[6] !== 'number') {
      this.is2D = true;
      this.a = init[0];
      this.b = init[1];
      this.c = init[2];
      this.d = init[3];
      this.e = init[4];
      this.f = init[5];
      return;
    }
    this.is2D = false;
    this.m11 = init[0];
    this.m12 = init[1];
    this.m13 = init[2];
    this.m14 = init[3];
    this.m21 = init[4];
    this.m22 = init[5];
    this.m23 = init[6];
    this.m24 = init[7];
    this.m31 = init[8];
    this.m32 = init[9];
    this.m33 = init[10];
    this.m34 = init[11];
    this.m41 = init[12];
    this.m42 = init[13];
    this.m43 = init[14];
    this.m44 = init[15];
  }
  /* eslint-disable class-methods-use-this -- Not needed */
  /**
   * @returns {string}
   */
  return _createClass(DOMMatrixReadOnly, [{
    key: Symbol.toStringTag,
    get: function get() {
      /* eslint-enable class-methods-use-this -- Not needed */
      return 'DOMMatrixReadOnly';
    }
  }]);
}();

/**
 * @typedef {{reason: "internal"|"validation"}} GPUPipelineErrorInit
 */
/**
 * GPUPipelineError polyfill (not yet available in Node/jsdom).
 */
var GPUPipelineError = /*#__PURE__*/function (_DOMException) {
  /**
   * @param {string} message
   * @param {GPUPipelineErrorInit} init
   */
  function GPUPipelineError(message, _ref) {
    var _this;
    var reason = _ref.reason;
    _classCallCheck(this, GPUPipelineError);
    _this = _callSuper(this, GPUPipelineError, [message, 'GPUPipelineError']);
    if (reason !== 'internal' && reason !== 'validation') {
      throw new TypeError('`reason` must be either "internal" or "validation".');
    }
    _this._reason = reason;
    return _this;
  }

  /**
   * @returns {"internal"|"validation"}
   */
  _inherits(GPUPipelineError, _DOMException);
  return _createClass(GPUPipelineError, [{
    key: "reason",
    get: function get() {
      return this._reason;
    }

    /* eslint-disable class-methods-use-this -- Not needed */
    /**
     * @returns {string}
     */
  }, {
    key: Symbol.toStringTag,
    get: function get() {
      /* eslint-enable class-methods-use-this -- Not needed */
      return 'GPUPipelineError';
    }
  }]);
}(/*#__PURE__*/_wrapNativeSuper(DOMException));

// @ts-nocheck -- Uses `Buffer`, which has no types without `@types/node`
/**
 * Builds Node `@napi-rs/canvas`-backed `ImageBitmap`, `OffscreenCanvas`, and
 *   `createImageBitmap` polyfills.
 *
 * The `@napi-rs/canvas` package (https://github.com/Brooooooklyn/canvas) is a
 *   native module, so rather than this file depending on it directly (and
 *   forcing that dependency -- or a specific version of it -- onto every
 *   consumer of these polyfills), the caller supplies its own `@napi-rs/canvas`
 *   module instance here.
 * @param {{
 *   Image: new () => import('@napi-rs/canvas').Image,
 *   Canvas: new (
 *     width: number, height: number
 *   ) => import('@napi-rs/canvas').Canvas
 * }} canvasModule The `@napi-rs/canvas` package (or an equivalent), as imported
 *   by the caller, e.g., `import * as canvas from '@napi-rs/canvas';`.
 * @returns {{
 *   ImageBitmap: ReturnType<typeof buildImageBitmap>,
 *   OffscreenCanvas: ReturnType<typeof buildOffscreenCanvas>,
 *   createImageBitmap: (
 *     source: ImageBitmapSource
 *   ) => Promise<InstanceType<ReturnType<typeof buildImageBitmap>>>
 * }}
 */
function buildCanvasPolyfills(canvasModule) {
  var ImageBitmap = buildImageBitmap(canvasModule);
  var OffscreenCanvas = buildOffscreenCanvas(canvasModule, ImageBitmap);

  /**
   * Loads a source directly into an `ImageBitmap` instance (rather than a
   *   plain `canvas.Image`) so the result stays a real, drawable canvas
   *   image -- a plain object merely duck-typing `ImageBitmap`'s shape is
   *   rejected by jsdom's `CanvasRenderingContext2D#drawImage` ("Image or
   *   Canvas expected").
   * @param {string|Buffer} src
   * @returns {Promise<InstanceType<typeof ImageBitmap>>}
   */
  // eslint-disable-next-line promise/avoid-new -- Own API
  var loadAsImageBitmap = function loadAsImageBitmap(src) {
    return new Promise(function (resolve, reject) {
      var bitmap = new ImageBitmap();
      // The canvas `Image` is not a DOM `EventTarget`, so it has no
      //   `addEventListener` -- only the classic `onload`/`onerror`
      //   callback properties.
      // eslint-disable-next-line unicorn/prefer-add-event-listener -- N/A
      bitmap.onload = function () {
        return resolve(bitmap);
      };
      // eslint-disable-next-line unicorn/prefer-add-event-listener -- N/A
      bitmap.onerror = reject;
      bitmap.src = src;
    });
  };

  /**
   * @param {ImageBitmapSource} source
   * @returns {Promise<InstanceType<typeof ImageBitmap>>}
   */
  function createImageBitmap(_x) {
    return _createImageBitmap.apply(this, arguments);
  }
  function _createImageBitmap() {
    _createImageBitmap = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(source) {
      var blobLike, ab, canvasLike, _canvasLike;
      return _regenerator().w(function (_context) {
        while (1) switch (_context.n) {
          case 0:
            if (!(Object.prototype.toString.call(source) === '[object Blob]' || _typeof(source) === 'object' && source !== null && 'arrayBuffer' in source)) {
              _context.n = 3;
              break;
            }
            blobLike = /** @type {Blob} */source;
            _context.n = 1;
            return blobLike.arrayBuffer();
          case 1:
            ab = _context.v;
            _context.n = 2;
            return loadAsImageBitmap(Buffer.from(ab));
          case 2:
            return _context.a(2, _context.v);
          case 3:
            if (!(typeof source === 'string' || Buffer.isBuffer(source))) {
              _context.n = 5;
              break;
            }
            _context.n = 4;
            return loadAsImageBitmap(/** @type {string|Buffer} */ /** @type {unknown} */source);
          case 4:
            return _context.a(2, _context.v);
          case 5:
            if (!(_typeof(source) === 'object' && source !== null && 'toBuffer' in source)) {
              _context.n = 7;
              break;
            }
            canvasLike = /** @type {{toBuffer: (mime: string) => Buffer}} */
            source;
            _context.n = 6;
            return loadAsImageBitmap(canvasLike.toBuffer('image/png'));
          case 6:
            return _context.a(2, _context.v);
          case 7:
            if (!(_typeof(source) === 'object' && source !== null && 'toDataURL' in source)) {
              _context.n = 9;
              break;
            }
            _canvasLike = /** @type {{toDataURL: () => string}} */
            source;
            _context.n = 8;
            return loadAsImageBitmap(_canvasLike.toDataURL());
          case 8:
            return _context.a(2, _context.v);
          case 9:
            throw new Error('Unsupported source type for createImageBitmap polyfill');
          case 10:
            return _context.a(2);
        }
      }, _callee);
    }));
    return _createImageBitmap.apply(this, arguments);
  }
  return {
    ImageBitmap: ImageBitmap,
    OffscreenCanvas: OffscreenCanvas,
    createImageBitmap: createImageBitmap
  };
}

/* eslint-disable jsdoc/valid-types --
    Constructor-type-returning-object-literal not parseable by jsdoc's
    type parser, though valid TypeScript */
/**
 * @param {{Image: new () => import('@napi-rs/canvas').Image}} canvasModule
 * @returns {new () => import('@napi-rs/canvas').Image & {
 *   [Symbol.toStringTag]: string,
 *   close: () => void
 * }}
 */
function buildImageBitmap(canvasModule) {
  /* eslint-enable jsdoc/valid-types -- See above */
  /**
   * `ImageBitmap` polyfill.
   */
  var ImageBitmap = /*#__PURE__*/function (_canvasModule$Image) {
    function ImageBitmap() {
      var _this;
      _classCallCheck(this, ImageBitmap);
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      _this = _callSuper(this, ImageBitmap, [].concat(args));
      _defineProperty(_this, Symbol.toStringTag, 'ImageBitmap');
      return _this;
    }
    _inherits(ImageBitmap, _canvasModule$Image);
    return _createClass(ImageBitmap, [{
      key: "close",
      value:
      /**
       * @returns {void}
       */
      function close() {
        this.src = '';
        this.width = 0;
        this.height = 0;
      }
    }]);
  }(canvasModule.Image);
  return ImageBitmap;
}

/* eslint-disable jsdoc/valid-types --
    Constructor-type-returning-object-literal not parseable by jsdoc's
    type parser, though valid TypeScript */
/**
 * @param {{
 *   Canvas: new (
 *     width: number, height: number
 *   ) => import('@napi-rs/canvas').Canvas
 * }} canvasModule
 * @param {ReturnType<typeof buildImageBitmap>} ImageBitmap
 * @returns {new (width: number, height: number) => {
 *   [Symbol.toStringTag]: string,
 *   width: number,
 *   height: number,
 *   getContext: (
 *     contextType: "2d"|"3d",
 *     contextAttributes?: CanvasRenderingContext2DSettings
 *   ) => import('@napi-rs/canvas').SKRSContext2D,
 *   transferToImageBitmap: () => InstanceType<typeof ImageBitmap>,
 *   convertToBlob: (options?: {type?: string}) => Promise<Blob>
 * }}
 */
function buildOffscreenCanvas(canvasModule, ImageBitmap) {
  /* eslint-enable jsdoc/valid-types -- See above */
  /**
   * `OffscreenCanvas` polyfill.
   */
  var OffscreenCanvas = /*#__PURE__*/function () {
    /**
     * @param {number} width
     * @param {number} height
     */
    function OffscreenCanvas(width, height) {
      _classCallCheck(this, OffscreenCanvas);
      _defineProperty(this, Symbol.toStringTag, 'OffscreenCanvas');
      // Use the canvas package's headless Canvas instance
      this._canvas = new canvasModule.Canvas(width, height);
    }

    // Proxy the size properties
    /**
     * @returns {number}
     */
    return _createClass(OffscreenCanvas, [{
      key: "width",
      get: function get() {
        return this._canvas.width;
      }
      // eslint-disable-next-line jsdoc/require-jsdoc -- Not allowed in TS
      ,
      set: function set(val) {
        this._canvas.width = val;
      }
      /**
       * @returns {number}
       */
    }, {
      key: "height",
      get: function get() {
        return this._canvas.height;
      }
      // eslint-disable-next-line jsdoc/require-jsdoc -- Not allowed in TS
      ,
      set: function set(val) {
        this._canvas.height = val;
      }

      // Mirror the standard getContext interface
      /**
       * @param {"2d"|"3d"} contextType
       * @param {import('@napi-rs/canvas').
       *   NodeCanvasRenderingContext2DSettings} [contextAttributes]
       * @returns {import('@napi-rs/canvas').SKRSContext2D}
       */
    }, {
      key: "getContext",
      value: function getContext(contextType, contextAttributes) {
        if (contextType === '2d') {
          return this._canvas.getContext('2d', contextAttributes);
        }
        throw new Error("Context type \"".concat(contextType, "\" is not polyfilled in Node.js."));
      }

      /**
       * @returns {InstanceType<typeof ImageBitmap>}
       */
    }, {
      key: "transferToImageBitmap",
      value: function transferToImageBitmap() {
        var bitmap = new ImageBitmap();

        // Convert the current canvas state to a synchronous buffer snapshot
        // and feed it directly to the ImageBitmap's source
        bitmap.src = this._canvas.toBuffer('image/png');

        // Mirror the explicit width/height dimensions
        bitmap.width = this.width;
        bitmap.height = this.height;
        return bitmap;
      }

      // Convert to standard Blob if needed by your frontend libraries
      /**
       * @param {{type?: string}} [options]
       * @returns {Promise<Blob>}
       */
    }, {
      key: "convertToBlob",
      value: function convertToBlob(options) {
        var type = (options === null || options === void 0 ? void 0 : options.type) || 'image/png';
        // Synchronous `toBuffer(mime)` avoids
        //   node-canvas's callback form
        var buffer = this._canvas.toBuffer(type === 'image/jpeg' ? 'image/jpeg' : 'image/png');
        // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS6/7
        // @ts-ignore Ok
        return Promise.resolve(new Blob([buffer], {
          type: type
        }));
      }
    }]);
  }();
  return OffscreenCanvas;
}

// No means to set a `FileList` currently in jsdom so we
//   make our own `FileList`; Todo: jsdom should really support this:
//   https://github.com/jsdom/jsdom/issues/1272

/* eslint-disable jsdoc/valid-types --
    Constructor-type-returning-object-literal not parseable by jsdoc's
    type parser, though valid TypeScript */
/**
 * Builds a `FileList` polyfill class and installs a `files` getter/setter
 *   on the given `HTMLInputElement`'s prototype, so that assigning to
 *   `input.files` works (jsdom does not support this natively). The
 *   `HTMLInputElement` constructor is supplied by the caller (e.g.,
 *   `window.HTMLInputElement` from a `jsdom` instance) rather than read
 *   off a global, since it may not yet be set at the time this module is
 *   imported.
 * @param {typeof HTMLInputElement} HTMLInputElementCtor
 * @returns {new (files: ArrayLike<File>) => {
 *   [Symbol.toStringTag]: string,
 *   length: number,
 *   item: (index: import('typeson').Integer) => File
 * }}
 */
function buildFileList(HTMLInputElementCtor) {
  /* eslint-enable jsdoc/valid-types -- See above */
  /**
   * `FileList` polyfill.
   */
  var FileListPolyfill = /*#__PURE__*/function () {
    /**
     * @param {ArrayLike<File>} files
     */
    function FileListPolyfill(files) {
      _classCallCheck(this, FileListPolyfill);
      /** @type {ArrayLike<File>} */
      this._files = files;
      this.length = files.length;
    }

    /**
     * @param {import('typeson').Integer} index
     * @returns {File}
     */
    return _createClass(FileListPolyfill, [{
      key: "item",
      value: function item(index) {
        return this._files[index];
      }

      /* eslint-disable class-methods-use-this -- Not needed */
      /**
       * @returns {"FileList"}
       */
    }, {
      key: Symbol.toStringTag,
      get: function get() {
        /* eslint-enable class-methods-use-this -- Not needed */
        return 'FileList';
      }
    }]);
  }();
  Object.defineProperty(HTMLInputElementCtor.prototype, 'files', {
    get: function get() {
      // eslint-disable-next-line jsdoc/ts-ban-ts-comment -- TS6/7
      // @ts-ignore -- Private API
      // eslint-disable-next-line @stylistic/max-len -- Long
      // eslint-disable-next-line unicorn/no-this-outside-of-class -- Monkeypatching
      return new FileListPolyfill(this._files);
    },
    set: function set(val) {
      // eslint-disable-next-line @stylistic/max-len -- Long
      // eslint-disable-next-line unicorn/no-this-outside-of-class -- Monkeypatching
      this._files = val;
    }
  });
  return FileListPolyfill;
}

/* eslint-disable n/no-unsupported-features/node-builtins -- Polyfilling */
/**
 * @param {{
 *   create: (options: string[]) => GPU,
 *   globals: object
 * }} cfg
 * @returns {void}
 */
function buildWebgpu(_ref) {
  var create = _ref.create,
    globals = _ref.globals;
  // Mix in WebGPU globals globally if required
  Object.assign(globalThis, globals);

  // Initialize the native GPU instance
  if (typeof navigator !== 'undefined' && !navigator.gpu) {
    // @ts-expect-error Not existing on NOde
    navigator.gpu = create([]);
  }
}

/**
 * For a full polyfill, use the likes of `indexeddbshim`
 */
var IDBKeyRange = /*#__PURE__*/function () {
  /**
   * Not the actual signature.
   * @param {IDBValidKey} lower
   * @param {IDBValidKey} upper
   * @param {boolean} lowerOpen
   * @param {boolean} upperOpen
   */
  function IDBKeyRange(lower, upper, lowerOpen, upperOpen) {
    _classCallCheck(this, IDBKeyRange);
    this.lower = lower;
    this.upper = upper;
    this.lowerOpen = lowerOpen;
    this.upperOpen = upperOpen;
  }

  /**
   * @returns {"IDBKeyRange"}
   */
  return _createClass(IDBKeyRange, [{
    key: Symbol.toStringTag,
    get: function get() {
      /* eslint-enable class-methods-use-this -- Not needed */
      return 'IDBKeyRange';
    }
  }], [{
    key: "bound",
    value: /* eslint-disable class-methods-use-this -- Not needed */
    /**
     * @param {IDBValidKey} lower
     * @param {IDBValidKey} upper
     * @param {boolean} lowerOpen
     * @param {boolean} upperOpen
     * @returns {IDBKeyRange}
     */
    function bound(lower, upper, lowerOpen, upperOpen) {
      return new IDBKeyRange(lower, upper, lowerOpen, upperOpen);
    }
  }]);
}();

exports.AudioData = AudioData;
exports.DOMMatrix = DOMMatrix;
exports.DOMMatrixReadOnly = DOMMatrixReadOnly;
exports.DOMPoint = DOMPoint;
exports.DOMPointReadOnly = DOMPointReadOnly;
exports.DOMQuad = DOMQuad;
exports.DOMRect = DOMRect;
exports.DOMRectReadOnly = DOMRectReadOnly;
exports.EncodedAudioChunk = EncodedAudioChunk;
exports.EncodedVideoChunk = EncodedVideoChunk;
exports.GPUPipelineError = GPUPipelineError;
exports.IDBKeyRange = IDBKeyRange;
exports.QuotaExceededError = QuotaExceededError;
exports.SyncBlob = SyncBlob;
exports.SyncFile = SyncFile;
exports.VideoFrame = VideoFrame;
exports.WebTransportError = WebTransportError;
exports.buildCanvasPolyfills = buildCanvasPolyfills;
exports.buildFileList = buildFileList;
exports.buildWebgpu = buildWebgpu;
exports.createObjectURL = createObjectURL;
exports.getBlobBytesSync = getBlobBytesSync;
exports.getSyncBytes = getSyncBytes;
exports.resolveObjectURL = resolveObjectURL;
exports.revokeObjectURL = revokeObjectURL;
exports.xmlHttpRequestOverrideMimeType = xmlHttpRequestOverrideMimeType;
//# sourceMappingURL=index.cjs.map
