(function () {
  const e = document.createElement("link").relList;
  if (e && e.supports && e.supports("modulepreload")) return;
  for (const s of document.querySelectorAll('link[rel="modulepreload"]')) r(s);
  new MutationObserver((s) => {
    for (const i of s)
      if (i.type === "childList")
        for (const o of i.addedNodes)
          o.tagName === "LINK" && o.rel === "modulepreload" && r(o);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(s) {
    const i = {};
    return (
      s.integrity && (i.integrity = s.integrity),
      s.referrerPolicy && (i.referrerPolicy = s.referrerPolicy),
      s.crossOrigin === "use-credentials"
        ? (i.credentials = "include")
        : s.crossOrigin === "anonymous"
          ? (i.credentials = "omit")
          : (i.credentials = "same-origin"),
      i
    );
  }
  function r(s) {
    if (s.ep) return;
    s.ep = !0;
    const i = n(s);
    fetch(s.href, i);
  }
})();
var Eh = { exports: {} },
  Oa = {},
  Nh = { exports: {} },
  V = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Ys = Symbol.for("react.element"),
  Km = Symbol.for("react.portal"),
  qm = Symbol.for("react.fragment"),
  Gm = Symbol.for("react.strict_mode"),
  Jm = Symbol.for("react.profiler"),
  Qm = Symbol.for("react.provider"),
  Ym = Symbol.for("react.context"),
  Zm = Symbol.for("react.forward_ref"),
  Xm = Symbol.for("react.suspense"),
  eg = Symbol.for("react.memo"),
  tg = Symbol.for("react.lazy"),
  hu = Symbol.iterator;
function ng(t) {
  return t === null || typeof t != "object"
    ? null
    : ((t = (hu && t[hu]) || t["@@iterator"]),
      typeof t == "function" ? t : null);
}
var Ch = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  Th = Object.assign,
  Rh = {};
function Wr(t, e, n) {
  ((this.props = t),
    (this.context = e),
    (this.refs = Rh),
    (this.updater = n || Ch));
}
Wr.prototype.isReactComponent = {};
Wr.prototype.setState = function (t, e) {
  if (typeof t != "object" && typeof t != "function" && t != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
    );
  this.updater.enqueueSetState(this, t, e, "setState");
};
Wr.prototype.forceUpdate = function (t) {
  this.updater.enqueueForceUpdate(this, t, "forceUpdate");
};
function Ah() {}
Ah.prototype = Wr.prototype;
function tc(t, e, n) {
  ((this.props = t),
    (this.context = e),
    (this.refs = Rh),
    (this.updater = n || Ch));
}
var nc = (tc.prototype = new Ah());
nc.constructor = tc;
Th(nc, Wr.prototype);
nc.isPureReactComponent = !0;
var fu = Array.isArray,
  Ph = Object.prototype.hasOwnProperty,
  rc = { current: null },
  Ih = { key: !0, ref: !0, __self: !0, __source: !0 };
function Oh(t, e, n) {
  var r,
    s = {},
    i = null,
    o = null;
  if (e != null)
    for (r in (e.ref !== void 0 && (o = e.ref),
    e.key !== void 0 && (i = "" + e.key),
    e))
      Ph.call(e, r) && !Ih.hasOwnProperty(r) && (s[r] = e[r]);
  var l = arguments.length - 2;
  if (l === 1) s.children = n;
  else if (1 < l) {
    for (var c = Array(l), u = 0; u < l; u++) c[u] = arguments[u + 2];
    s.children = c;
  }
  if (t && t.defaultProps)
    for (r in ((l = t.defaultProps), l)) s[r] === void 0 && (s[r] = l[r]);
  return {
    $$typeof: Ys,
    type: t,
    key: i,
    ref: o,
    props: s,
    _owner: rc.current,
  };
}
function rg(t, e) {
  return {
    $$typeof: Ys,
    type: t.type,
    key: e,
    ref: t.ref,
    props: t.props,
    _owner: t._owner,
  };
}
function sc(t) {
  return typeof t == "object" && t !== null && t.$$typeof === Ys;
}
function sg(t) {
  var e = { "=": "=0", ":": "=2" };
  return (
    "$" +
    t.replace(/[=:]/g, function (n) {
      return e[n];
    })
  );
}
var pu = /\/+/g;
function io(t, e) {
  return typeof t == "object" && t !== null && t.key != null
    ? sg("" + t.key)
    : e.toString(36);
}
function Li(t, e, n, r, s) {
  var i = typeof t;
  (i === "undefined" || i === "boolean") && (t = null);
  var o = !1;
  if (t === null) o = !0;
  else
    switch (i) {
      case "string":
      case "number":
        o = !0;
        break;
      case "object":
        switch (t.$$typeof) {
          case Ys:
          case Km:
            o = !0;
        }
    }
  if (o)
    return (
      (o = t),
      (s = s(o)),
      (t = r === "" ? "." + io(o, 0) : r),
      fu(s)
        ? ((n = ""),
          t != null && (n = t.replace(pu, "$&/") + "/"),
          Li(s, e, n, "", function (u) {
            return u;
          }))
        : s != null &&
          (sc(s) &&
            (s = rg(
              s,
              n +
                (!s.key || (o && o.key === s.key)
                  ? ""
                  : ("" + s.key).replace(pu, "$&/") + "/") +
                t,
            )),
          e.push(s)),
      1
    );
  if (((o = 0), (r = r === "" ? "." : r + ":"), fu(t)))
    for (var l = 0; l < t.length; l++) {
      i = t[l];
      var c = r + io(i, l);
      o += Li(i, e, n, c, s);
    }
  else if (((c = ng(t)), typeof c == "function"))
    for (t = c.call(t), l = 0; !(i = t.next()).done;)
      ((i = i.value), (c = r + io(i, l++)), (o += Li(i, e, n, c, s)));
  else if (i === "object")
    throw (
      (e = String(t)),
      Error(
        "Objects are not valid as a React child (found: " +
          (e === "[object Object]"
            ? "object with keys {" + Object.keys(t).join(", ") + "}"
            : e) +
          "). If you meant to render a collection of children, use an array instead.",
      )
    );
  return o;
}
function ci(t, e, n) {
  if (t == null) return t;
  var r = [],
    s = 0;
  return (
    Li(t, r, "", "", function (i) {
      return e.call(n, i, s++);
    }),
    r
  );
}
function ig(t) {
  if (t._status === -1) {
    var e = t._result;
    ((e = e()),
      e.then(
        function (n) {
          (t._status === 0 || t._status === -1) &&
            ((t._status = 1), (t._result = n));
        },
        function (n) {
          (t._status === 0 || t._status === -1) &&
            ((t._status = 2), (t._result = n));
        },
      ),
      t._status === -1 && ((t._status = 0), (t._result = e)));
  }
  if (t._status === 1) return t._result.default;
  throw t._result;
}
var Le = { current: null },
  Ui = { transition: null },
  ag = {
    ReactCurrentDispatcher: Le,
    ReactCurrentBatchConfig: Ui,
    ReactCurrentOwner: rc,
  };
function $h() {
  throw Error("act(...) is not supported in production builds of React.");
}
V.Children = {
  map: ci,
  forEach: function (t, e, n) {
    ci(
      t,
      function () {
        e.apply(this, arguments);
      },
      n,
    );
  },
  count: function (t) {
    var e = 0;
    return (
      ci(t, function () {
        e++;
      }),
      e
    );
  },
  toArray: function (t) {
    return (
      ci(t, function (e) {
        return e;
      }) || []
    );
  },
  only: function (t) {
    if (!sc(t))
      throw Error(
        "React.Children.only expected to receive a single React element child.",
      );
    return t;
  },
};
V.Component = Wr;
V.Fragment = qm;
V.Profiler = Jm;
V.PureComponent = tc;
V.StrictMode = Gm;
V.Suspense = Xm;
V.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ag;
V.act = $h;
V.cloneElement = function (t, e, n) {
  if (t == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        t +
        ".",
    );
  var r = Th({}, t.props),
    s = t.key,
    i = t.ref,
    o = t._owner;
  if (e != null) {
    if (
      (e.ref !== void 0 && ((i = e.ref), (o = rc.current)),
      e.key !== void 0 && (s = "" + e.key),
      t.type && t.type.defaultProps)
    )
      var l = t.type.defaultProps;
    for (c in e)
      Ph.call(e, c) &&
        !Ih.hasOwnProperty(c) &&
        (r[c] = e[c] === void 0 && l !== void 0 ? l[c] : e[c]);
  }
  var c = arguments.length - 2;
  if (c === 1) r.children = n;
  else if (1 < c) {
    l = Array(c);
    for (var u = 0; u < c; u++) l[u] = arguments[u + 2];
    r.children = l;
  }
  return { $$typeof: Ys, type: t.type, key: s, ref: i, props: r, _owner: o };
};
V.createContext = function (t) {
  return (
    (t = {
      $$typeof: Ym,
      _currentValue: t,
      _currentValue2: t,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (t.Provider = { $$typeof: Qm, _context: t }),
    (t.Consumer = t)
  );
};
V.createElement = Oh;
V.createFactory = function (t) {
  var e = Oh.bind(null, t);
  return ((e.type = t), e);
};
V.createRef = function () {
  return { current: null };
};
V.forwardRef = function (t) {
  return { $$typeof: Zm, render: t };
};
V.isValidElement = sc;
V.lazy = function (t) {
  return { $$typeof: tg, _payload: { _status: -1, _result: t }, _init: ig };
};
V.memo = function (t, e) {
  return { $$typeof: eg, type: t, compare: e === void 0 ? null : e };
};
V.startTransition = function (t) {
  var e = Ui.transition;
  Ui.transition = {};
  try {
    t();
  } finally {
    Ui.transition = e;
  }
};
V.unstable_act = $h;
V.useCallback = function (t, e) {
  return Le.current.useCallback(t, e);
};
V.useContext = function (t) {
  return Le.current.useContext(t);
};
V.useDebugValue = function () {};
V.useDeferredValue = function (t) {
  return Le.current.useDeferredValue(t);
};
V.useEffect = function (t, e) {
  return Le.current.useEffect(t, e);
};
V.useId = function () {
  return Le.current.useId();
};
V.useImperativeHandle = function (t, e, n) {
  return Le.current.useImperativeHandle(t, e, n);
};
V.useInsertionEffect = function (t, e) {
  return Le.current.useInsertionEffect(t, e);
};
V.useLayoutEffect = function (t, e) {
  return Le.current.useLayoutEffect(t, e);
};
V.useMemo = function (t, e) {
  return Le.current.useMemo(t, e);
};
V.useReducer = function (t, e, n) {
  return Le.current.useReducer(t, e, n);
};
V.useRef = function (t) {
  return Le.current.useRef(t);
};
V.useState = function (t) {
  return Le.current.useState(t);
};
V.useSyncExternalStore = function (t, e, n) {
  return Le.current.useSyncExternalStore(t, e, n);
};
V.useTransition = function () {
  return Le.current.useTransition();
};
V.version = "18.3.1";
Nh.exports = V;
var j = Nh.exports;
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var og = j,
  lg = Symbol.for("react.element"),
  cg = Symbol.for("react.fragment"),
  ug = Object.prototype.hasOwnProperty,
  dg = og.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  hg = { key: !0, ref: !0, __self: !0, __source: !0 };
function Dh(t, e, n) {
  var r,
    s = {},
    i = null,
    o = null;
  (n !== void 0 && (i = "" + n),
    e.key !== void 0 && (i = "" + e.key),
    e.ref !== void 0 && (o = e.ref));
  for (r in e) ug.call(e, r) && !hg.hasOwnProperty(r) && (s[r] = e[r]);
  if (t && t.defaultProps)
    for (r in ((e = t.defaultProps), e)) s[r] === void 0 && (s[r] = e[r]);
  return {
    $$typeof: lg,
    type: t,
    key: i,
    ref: o,
    props: s,
    _owner: dg.current,
  };
}
Oa.Fragment = cg;
Oa.jsx = Dh;
Oa.jsxs = Dh;
Eh.exports = Oa;
var a = Eh.exports,
  Lh = { exports: {} },
  rt = {},
  Uh = { exports: {} },
  Mh = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (t) {
  function e(O, U) {
    var H = O.length;
    O.push(U);
    e: for (; 0 < H;) {
      var ie = (H - 1) >>> 1,
        fe = O[ie];
      if (0 < s(fe, U)) ((O[ie] = U), (O[H] = fe), (H = ie));
      else break e;
    }
  }
  function n(O) {
    return O.length === 0 ? null : O[0];
  }
  function r(O) {
    if (O.length === 0) return null;
    var U = O[0],
      H = O.pop();
    if (H !== U) {
      O[0] = H;
      e: for (var ie = 0, fe = O.length, M = fe >>> 1; ie < M;) {
        var X = 2 * (ie + 1) - 1,
          Ot = O[X],
          Te = X + 1,
          ft = O[Te];
        if (0 > s(Ot, H))
          Te < fe && 0 > s(ft, Ot)
            ? ((O[ie] = ft), (O[Te] = H), (ie = Te))
            : ((O[ie] = Ot), (O[X] = H), (ie = X));
        else if (Te < fe && 0 > s(ft, H))
          ((O[ie] = ft), (O[Te] = H), (ie = Te));
        else break e;
      }
    }
    return U;
  }
  function s(O, U) {
    var H = O.sortIndex - U.sortIndex;
    return H !== 0 ? H : O.id - U.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var i = performance;
    t.unstable_now = function () {
      return i.now();
    };
  } else {
    var o = Date,
      l = o.now();
    t.unstable_now = function () {
      return o.now() - l;
    };
  }
  var c = [],
    u = [],
    d = 1,
    f = null,
    m = 3,
    g = !1,
    y = !1,
    w = !1,
    x = typeof setTimeout == "function" ? setTimeout : null,
    h = typeof clearTimeout == "function" ? clearTimeout : null,
    p = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function v(O) {
    for (var U = n(u); U !== null;) {
      if (U.callback === null) r(u);
      else if (U.startTime <= O)
        (r(u), (U.sortIndex = U.expirationTime), e(c, U));
      else break;
      U = n(u);
    }
  }
  function b(O) {
    if (((w = !1), v(O), !y))
      if (n(c) !== null) ((y = !0), q(_));
      else {
        var U = n(u);
        U !== null && Y(b, U.startTime - O);
      }
  }
  function _(O, U) {
    ((y = !1), w && ((w = !1), h(E), (E = -1)), (g = !0));
    var H = m;
    try {
      for (
        v(U), f = n(c);
        f !== null && (!(f.expirationTime > U) || (O && !N()));
      ) {
        var ie = f.callback;
        if (typeof ie == "function") {
          ((f.callback = null), (m = f.priorityLevel));
          var fe = ie(f.expirationTime <= U);
          ((U = t.unstable_now()),
            typeof fe == "function" ? (f.callback = fe) : f === n(c) && r(c),
            v(U));
        } else r(c);
        f = n(c);
      }
      if (f !== null) var M = !0;
      else {
        var X = n(u);
        (X !== null && Y(b, X.startTime - U), (M = !1));
      }
      return M;
    } finally {
      ((f = null), (m = H), (g = !1));
    }
  }
  var k = !1,
    S = null,
    E = -1,
    R = 5,
    A = -1;
  function N() {
    return !(t.unstable_now() - A < R);
  }
  function D() {
    if (S !== null) {
      var O = t.unstable_now();
      A = O;
      var U = !0;
      try {
        U = S(!0, O);
      } finally {
        U ? B() : ((k = !1), (S = null));
      }
    } else k = !1;
  }
  var B;
  if (typeof p == "function")
    B = function () {
      p(D);
    };
  else if (typeof MessageChannel < "u") {
    var le = new MessageChannel(),
      W = le.port2;
    ((le.port1.onmessage = D),
      (B = function () {
        W.postMessage(null);
      }));
  } else
    B = function () {
      x(D, 0);
    };
  function q(O) {
    ((S = O), k || ((k = !0), B()));
  }
  function Y(O, U) {
    E = x(function () {
      O(t.unstable_now());
    }, U);
  }
  ((t.unstable_IdlePriority = 5),
    (t.unstable_ImmediatePriority = 1),
    (t.unstable_LowPriority = 4),
    (t.unstable_NormalPriority = 3),
    (t.unstable_Profiling = null),
    (t.unstable_UserBlockingPriority = 2),
    (t.unstable_cancelCallback = function (O) {
      O.callback = null;
    }),
    (t.unstable_continueExecution = function () {
      y || g || ((y = !0), q(_));
    }),
    (t.unstable_forceFrameRate = function (O) {
      0 > O || 125 < O
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (R = 0 < O ? Math.floor(1e3 / O) : 5);
    }),
    (t.unstable_getCurrentPriorityLevel = function () {
      return m;
    }),
    (t.unstable_getFirstCallbackNode = function () {
      return n(c);
    }),
    (t.unstable_next = function (O) {
      switch (m) {
        case 1:
        case 2:
        case 3:
          var U = 3;
          break;
        default:
          U = m;
      }
      var H = m;
      m = U;
      try {
        return O();
      } finally {
        m = H;
      }
    }),
    (t.unstable_pauseExecution = function () {}),
    (t.unstable_requestPaint = function () {}),
    (t.unstable_runWithPriority = function (O, U) {
      switch (O) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          O = 3;
      }
      var H = m;
      m = O;
      try {
        return U();
      } finally {
        m = H;
      }
    }),
    (t.unstable_scheduleCallback = function (O, U, H) {
      var ie = t.unstable_now();
      switch (
        (typeof H == "object" && H !== null
          ? ((H = H.delay), (H = typeof H == "number" && 0 < H ? ie + H : ie))
          : (H = ie),
        O)
      ) {
        case 1:
          var fe = -1;
          break;
        case 2:
          fe = 250;
          break;
        case 5:
          fe = 1073741823;
          break;
        case 4:
          fe = 1e4;
          break;
        default:
          fe = 5e3;
      }
      return (
        (fe = H + fe),
        (O = {
          id: d++,
          callback: U,
          priorityLevel: O,
          startTime: H,
          expirationTime: fe,
          sortIndex: -1,
        }),
        H > ie
          ? ((O.sortIndex = H),
            e(u, O),
            n(c) === null &&
              O === n(u) &&
              (w ? (h(E), (E = -1)) : (w = !0), Y(b, H - ie)))
          : ((O.sortIndex = fe), e(c, O), y || g || ((y = !0), q(_))),
        O
      );
    }),
    (t.unstable_shouldYield = N),
    (t.unstable_wrapCallback = function (O) {
      var U = m;
      return function () {
        var H = m;
        m = U;
        try {
          return O.apply(this, arguments);
        } finally {
          m = H;
        }
      };
    }));
})(Mh);
Uh.exports = Mh;
var fg = Uh.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var pg = j,
  nt = fg;
function T(t) {
  for (
    var e = "https://reactjs.org/docs/error-decoder.html?invariant=" + t, n = 1;
    n < arguments.length;
    n++
  )
    e += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    t +
    "; visit " +
    e +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var Bh = new Set(),
  js = {};
function Vn(t, e) {
  (Tr(t, e), Tr(t + "Capture", e));
}
function Tr(t, e) {
  for (js[t] = e, t = 0; t < e.length; t++) Bh.add(e[t]);
}
var Gt = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  Wo = Object.prototype.hasOwnProperty,
  mg =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  mu = {},
  gu = {};
function gg(t) {
  return Wo.call(gu, t)
    ? !0
    : Wo.call(mu, t)
      ? !1
      : mg.test(t)
        ? (gu[t] = !0)
        : ((mu[t] = !0), !1);
}
function yg(t, e, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof e) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
          ? !n.acceptsBooleans
          : ((t = t.toLowerCase().slice(0, 5)), t !== "data-" && t !== "aria-");
    default:
      return !1;
  }
}
function vg(t, e, n, r) {
  if (e === null || typeof e > "u" || yg(t, e, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !e;
      case 4:
        return e === !1;
      case 5:
        return isNaN(e);
      case 6:
        return isNaN(e) || 1 > e;
    }
  return !1;
}
function Ue(t, e, n, r, s, i, o) {
  ((this.acceptsBooleans = e === 2 || e === 3 || e === 4),
    (this.attributeName = r),
    (this.attributeNamespace = s),
    (this.mustUseProperty = n),
    (this.propertyName = t),
    (this.type = e),
    (this.sanitizeURL = i),
    (this.removeEmptyString = o));
}
var Ce = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (t) {
    Ce[t] = new Ue(t, 0, !1, t, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (t) {
  var e = t[0];
  Ce[e] = new Ue(e, 1, !1, t[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (t) {
  Ce[t] = new Ue(t, 2, !1, t.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (t) {
  Ce[t] = new Ue(t, 2, !1, t, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (t) {
    Ce[t] = new Ue(t, 3, !1, t.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (t) {
  Ce[t] = new Ue(t, 3, !0, t, null, !1, !1);
});
["capture", "download"].forEach(function (t) {
  Ce[t] = new Ue(t, 4, !1, t, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (t) {
  Ce[t] = new Ue(t, 6, !1, t, null, !1, !1);
});
["rowSpan", "start"].forEach(function (t) {
  Ce[t] = new Ue(t, 5, !1, t.toLowerCase(), null, !1, !1);
});
var ic = /[\-:]([a-z])/g;
function ac(t) {
  return t[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (t) {
    var e = t.replace(ic, ac);
    Ce[e] = new Ue(e, 1, !1, t, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (t) {
    var e = t.replace(ic, ac);
    Ce[e] = new Ue(e, 1, !1, t, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (t) {
  var e = t.replace(ic, ac);
  Ce[e] = new Ue(e, 1, !1, t, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (t) {
  Ce[t] = new Ue(t, 1, !1, t.toLowerCase(), null, !1, !1);
});
Ce.xlinkHref = new Ue(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1,
);
["src", "href", "action", "formAction"].forEach(function (t) {
  Ce[t] = new Ue(t, 1, !1, t.toLowerCase(), null, !0, !0);
});
function oc(t, e, n, r) {
  var s = Ce.hasOwnProperty(e) ? Ce[e] : null;
  (s !== null
    ? s.type !== 0
    : r ||
      !(2 < e.length) ||
      (e[0] !== "o" && e[0] !== "O") ||
      (e[1] !== "n" && e[1] !== "N")) &&
    (vg(e, n, s, r) && (n = null),
    r || s === null
      ? gg(e) && (n === null ? t.removeAttribute(e) : t.setAttribute(e, "" + n))
      : s.mustUseProperty
        ? (t[s.propertyName] = n === null ? (s.type === 3 ? !1 : "") : n)
        : ((e = s.attributeName),
          (r = s.attributeNamespace),
          n === null
            ? t.removeAttribute(e)
            : ((s = s.type),
              (n = s === 3 || (s === 4 && n === !0) ? "" : "" + n),
              r ? t.setAttributeNS(r, e, n) : t.setAttribute(e, n))));
}
var Xt = pg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  ui = Symbol.for("react.element"),
  ir = Symbol.for("react.portal"),
  ar = Symbol.for("react.fragment"),
  lc = Symbol.for("react.strict_mode"),
  Ho = Symbol.for("react.profiler"),
  Fh = Symbol.for("react.provider"),
  zh = Symbol.for("react.context"),
  cc = Symbol.for("react.forward_ref"),
  Vo = Symbol.for("react.suspense"),
  Ko = Symbol.for("react.suspense_list"),
  uc = Symbol.for("react.memo"),
  tn = Symbol.for("react.lazy"),
  Wh = Symbol.for("react.offscreen"),
  yu = Symbol.iterator;
function qr(t) {
  return t === null || typeof t != "object"
    ? null
    : ((t = (yu && t[yu]) || t["@@iterator"]),
      typeof t == "function" ? t : null);
}
var de = Object.assign,
  ao;
function ss(t) {
  if (ao === void 0)
    try {
      throw Error();
    } catch (n) {
      var e = n.stack.trim().match(/\n( *(at )?)/);
      ao = (e && e[1]) || "";
    }
  return (
    `
` +
    ao +
    t
  );
}
var oo = !1;
function lo(t, e) {
  if (!t || oo) return "";
  oo = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (e)
      if (
        ((e = function () {
          throw Error();
        }),
        Object.defineProperty(e.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(e, []);
        } catch (u) {
          var r = u;
        }
        Reflect.construct(t, [], e);
      } else {
        try {
          e.call();
        } catch (u) {
          r = u;
        }
        t.call(e.prototype);
      }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      t();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (
        var s = u.stack.split(`
`),
          i = r.stack.split(`
`),
          o = s.length - 1,
          l = i.length - 1;
        1 <= o && 0 <= l && s[o] !== i[l];
      )
        l--;
      for (; 1 <= o && 0 <= l; o--, l--)
        if (s[o] !== i[l]) {
          if (o !== 1 || l !== 1)
            do
              if ((o--, l--, 0 > l || s[o] !== i[l])) {
                var c =
                  `
` + s[o].replace(" at new ", " at ");
                return (
                  t.displayName &&
                    c.includes("<anonymous>") &&
                    (c = c.replace("<anonymous>", t.displayName)),
                  c
                );
              }
            while (1 <= o && 0 <= l);
          break;
        }
    }
  } finally {
    ((oo = !1), (Error.prepareStackTrace = n));
  }
  return (t = t ? t.displayName || t.name : "") ? ss(t) : "";
}
function wg(t) {
  switch (t.tag) {
    case 5:
      return ss(t.type);
    case 16:
      return ss("Lazy");
    case 13:
      return ss("Suspense");
    case 19:
      return ss("SuspenseList");
    case 0:
    case 2:
    case 15:
      return ((t = lo(t.type, !1)), t);
    case 11:
      return ((t = lo(t.type.render, !1)), t);
    case 1:
      return ((t = lo(t.type, !0)), t);
    default:
      return "";
  }
}
function qo(t) {
  if (t == null) return null;
  if (typeof t == "function") return t.displayName || t.name || null;
  if (typeof t == "string") return t;
  switch (t) {
    case ar:
      return "Fragment";
    case ir:
      return "Portal";
    case Ho:
      return "Profiler";
    case lc:
      return "StrictMode";
    case Vo:
      return "Suspense";
    case Ko:
      return "SuspenseList";
  }
  if (typeof t == "object")
    switch (t.$$typeof) {
      case zh:
        return (t.displayName || "Context") + ".Consumer";
      case Fh:
        return (t._context.displayName || "Context") + ".Provider";
      case cc:
        var e = t.render;
        return (
          (t = t.displayName),
          t ||
            ((t = e.displayName || e.name || ""),
            (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
          t
        );
      case uc:
        return (
          (e = t.displayName || null),
          e !== null ? e : qo(t.type) || "Memo"
        );
      case tn:
        ((e = t._payload), (t = t._init));
        try {
          return qo(t(e));
        } catch {}
    }
  return null;
}
function _g(t) {
  var e = t.type;
  switch (t.tag) {
    case 24:
      return "Cache";
    case 9:
      return (e.displayName || "Context") + ".Consumer";
    case 10:
      return (e._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (t = e.render),
        (t = t.displayName || t.name || ""),
        e.displayName || (t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return e;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return qo(e);
    case 8:
      return e === lc ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof e == "function") return e.displayName || e.name || null;
      if (typeof e == "string") return e;
  }
  return null;
}
function vn(t) {
  switch (typeof t) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return t;
    case "object":
      return t;
    default:
      return "";
  }
}
function Hh(t) {
  var e = t.type;
  return (
    (t = t.nodeName) &&
    t.toLowerCase() === "input" &&
    (e === "checkbox" || e === "radio")
  );
}
function xg(t) {
  var e = Hh(t) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(t.constructor.prototype, e),
    r = "" + t[e];
  if (
    !t.hasOwnProperty(e) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var s = n.get,
      i = n.set;
    return (
      Object.defineProperty(t, e, {
        configurable: !0,
        get: function () {
          return s.call(this);
        },
        set: function (o) {
          ((r = "" + o), i.call(this, o));
        },
      }),
      Object.defineProperty(t, e, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (o) {
          r = "" + o;
        },
        stopTracking: function () {
          ((t._valueTracker = null), delete t[e]);
        },
      }
    );
  }
}
function di(t) {
  t._valueTracker || (t._valueTracker = xg(t));
}
function Vh(t) {
  if (!t) return !1;
  var e = t._valueTracker;
  if (!e) return !0;
  var n = e.getValue(),
    r = "";
  return (
    t && (r = Hh(t) ? (t.checked ? "true" : "false") : t.value),
    (t = r),
    t !== n ? (e.setValue(t), !0) : !1
  );
}
function Xi(t) {
  if (((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u"))
    return null;
  try {
    return t.activeElement || t.body;
  } catch {
    return t.body;
  }
}
function Go(t, e) {
  var n = e.checked;
  return de({}, e, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? t._wrapperState.initialChecked,
  });
}
function vu(t, e) {
  var n = e.defaultValue == null ? "" : e.defaultValue,
    r = e.checked != null ? e.checked : e.defaultChecked;
  ((n = vn(e.value != null ? e.value : n)),
    (t._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled:
        e.type === "checkbox" || e.type === "radio"
          ? e.checked != null
          : e.value != null,
    }));
}
function Kh(t, e) {
  ((e = e.checked), e != null && oc(t, "checked", e, !1));
}
function Jo(t, e) {
  Kh(t, e);
  var n = vn(e.value),
    r = e.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && t.value === "") || t.value != n) && (t.value = "" + n)
      : t.value !== "" + n && (t.value = "" + n);
  else if (r === "submit" || r === "reset") {
    t.removeAttribute("value");
    return;
  }
  (e.hasOwnProperty("value")
    ? Qo(t, e.type, n)
    : e.hasOwnProperty("defaultValue") && Qo(t, e.type, vn(e.defaultValue)),
    e.checked == null &&
      e.defaultChecked != null &&
      (t.defaultChecked = !!e.defaultChecked));
}
function wu(t, e, n) {
  if (e.hasOwnProperty("value") || e.hasOwnProperty("defaultValue")) {
    var r = e.type;
    if (!(
      (r !== "submit" && r !== "reset") ||
      (e.value !== void 0 && e.value !== null)
    ))
      return;
    ((e = "" + t._wrapperState.initialValue),
      n || e === t.value || (t.value = e),
      (t.defaultValue = e));
  }
  ((n = t.name),
    n !== "" && (t.name = ""),
    (t.defaultChecked = !!t._wrapperState.initialChecked),
    n !== "" && (t.name = n));
}
function Qo(t, e, n) {
  (e !== "number" || Xi(t.ownerDocument) !== t) &&
    (n == null
      ? (t.defaultValue = "" + t._wrapperState.initialValue)
      : t.defaultValue !== "" + n && (t.defaultValue = "" + n));
}
var is = Array.isArray;
function yr(t, e, n, r) {
  if (((t = t.options), e)) {
    e = {};
    for (var s = 0; s < n.length; s++) e["$" + n[s]] = !0;
    for (n = 0; n < t.length; n++)
      ((s = e.hasOwnProperty("$" + t[n].value)),
        t[n].selected !== s && (t[n].selected = s),
        s && r && (t[n].defaultSelected = !0));
  } else {
    for (n = "" + vn(n), e = null, s = 0; s < t.length; s++) {
      if (t[s].value === n) {
        ((t[s].selected = !0), r && (t[s].defaultSelected = !0));
        return;
      }
      e !== null || t[s].disabled || (e = t[s]);
    }
    e !== null && (e.selected = !0);
  }
}
function Yo(t, e) {
  if (e.dangerouslySetInnerHTML != null) throw Error(T(91));
  return de({}, e, {
    value: void 0,
    defaultValue: void 0,
    children: "" + t._wrapperState.initialValue,
  });
}
function _u(t, e) {
  var n = e.value;
  if (n == null) {
    if (((n = e.children), (e = e.defaultValue), n != null)) {
      if (e != null) throw Error(T(92));
      if (is(n)) {
        if (1 < n.length) throw Error(T(93));
        n = n[0];
      }
      e = n;
    }
    (e == null && (e = ""), (n = e));
  }
  t._wrapperState = { initialValue: vn(n) };
}
function qh(t, e) {
  var n = vn(e.value),
    r = vn(e.defaultValue);
  (n != null &&
    ((n = "" + n),
    n !== t.value && (t.value = n),
    e.defaultValue == null && t.defaultValue !== n && (t.defaultValue = n)),
    r != null && (t.defaultValue = "" + r));
}
function xu(t) {
  var e = t.textContent;
  e === t._wrapperState.initialValue && e !== "" && e !== null && (t.value = e);
}
function Gh(t) {
  switch (t) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Zo(t, e) {
  return t == null || t === "http://www.w3.org/1999/xhtml"
    ? Gh(e)
    : t === "http://www.w3.org/2000/svg" && e === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : t;
}
var hi,
  Jh = (function (t) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (e, n, r, s) {
          MSApp.execUnsafeLocalFunction(function () {
            return t(e, n, r, s);
          });
        }
      : t;
  })(function (t, e) {
    if (t.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in t)
      t.innerHTML = e;
    else {
      for (
        hi = hi || document.createElement("div"),
          hi.innerHTML = "<svg>" + e.valueOf().toString() + "</svg>",
          e = hi.firstChild;
        t.firstChild;
      )
        t.removeChild(t.firstChild);
      for (; e.firstChild;) t.appendChild(e.firstChild);
    }
  });
function ks(t, e) {
  if (e) {
    var n = t.firstChild;
    if (n && n === t.lastChild && n.nodeType === 3) {
      n.nodeValue = e;
      return;
    }
  }
  t.textContent = e;
}
var hs = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  bg = ["Webkit", "ms", "Moz", "O"];
Object.keys(hs).forEach(function (t) {
  bg.forEach(function (e) {
    ((e = e + t.charAt(0).toUpperCase() + t.substring(1)), (hs[e] = hs[t]));
  });
});
function Qh(t, e, n) {
  return e == null || typeof e == "boolean" || e === ""
    ? ""
    : n || typeof e != "number" || e === 0 || (hs.hasOwnProperty(t) && hs[t])
      ? ("" + e).trim()
      : e + "px";
}
function Yh(t, e) {
  t = t.style;
  for (var n in e)
    if (e.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        s = Qh(n, e[n], r);
      (n === "float" && (n = "cssFloat"), r ? t.setProperty(n, s) : (t[n] = s));
    }
}
var jg = de(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  },
);
function Xo(t, e) {
  if (e) {
    if (jg[t] && (e.children != null || e.dangerouslySetInnerHTML != null))
      throw Error(T(137, t));
    if (e.dangerouslySetInnerHTML != null) {
      if (e.children != null) throw Error(T(60));
      if (
        typeof e.dangerouslySetInnerHTML != "object" ||
        !("__html" in e.dangerouslySetInnerHTML)
      )
        throw Error(T(61));
    }
    if (e.style != null && typeof e.style != "object") throw Error(T(62));
  }
}
function el(t, e) {
  if (t.indexOf("-") === -1) return typeof e.is == "string";
  switch (t) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var tl = null;
function dc(t) {
  return (
    (t = t.target || t.srcElement || window),
    t.correspondingUseElement && (t = t.correspondingUseElement),
    t.nodeType === 3 ? t.parentNode : t
  );
}
var nl = null,
  vr = null,
  wr = null;
function bu(t) {
  if ((t = ei(t))) {
    if (typeof nl != "function") throw Error(T(280));
    var e = t.stateNode;
    e && ((e = Ma(e)), nl(t.stateNode, t.type, e));
  }
}
function Zh(t) {
  vr ? (wr ? wr.push(t) : (wr = [t])) : (vr = t);
}
function Xh() {
  if (vr) {
    var t = vr,
      e = wr;
    if (((wr = vr = null), bu(t), e)) for (t = 0; t < e.length; t++) bu(e[t]);
  }
}
function ef(t, e) {
  return t(e);
}
function tf() {}
var co = !1;
function nf(t, e, n) {
  if (co) return t(e, n);
  co = !0;
  try {
    return ef(t, e, n);
  } finally {
    ((co = !1), (vr !== null || wr !== null) && (tf(), Xh()));
  }
}
function Ss(t, e) {
  var n = t.stateNode;
  if (n === null) return null;
  var r = Ma(n);
  if (r === null) return null;
  n = r[e];
  e: switch (e) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      ((r = !r.disabled) ||
        ((t = t.type),
        (r = !(
          t === "button" ||
          t === "input" ||
          t === "select" ||
          t === "textarea"
        ))),
        (t = !r));
      break e;
    default:
      t = !1;
  }
  if (t) return null;
  if (n && typeof n != "function") throw Error(T(231, e, typeof n));
  return n;
}
var rl = !1;
if (Gt)
  try {
    var Gr = {};
    (Object.defineProperty(Gr, "passive", {
      get: function () {
        rl = !0;
      },
    }),
      window.addEventListener("test", Gr, Gr),
      window.removeEventListener("test", Gr, Gr));
  } catch {
    rl = !1;
  }
function kg(t, e, n, r, s, i, o, l, c) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    e.apply(n, u);
  } catch (d) {
    this.onError(d);
  }
}
var fs = !1,
  ea = null,
  ta = !1,
  sl = null,
  Sg = {
    onError: function (t) {
      ((fs = !0), (ea = t));
    },
  };
function Eg(t, e, n, r, s, i, o, l, c) {
  ((fs = !1), (ea = null), kg.apply(Sg, arguments));
}
function Ng(t, e, n, r, s, i, o, l, c) {
  if ((Eg.apply(this, arguments), fs)) {
    if (fs) {
      var u = ea;
      ((fs = !1), (ea = null));
    } else throw Error(T(198));
    ta || ((ta = !0), (sl = u));
  }
}
function Kn(t) {
  var e = t,
    n = t;
  if (t.alternate) for (; e.return;) e = e.return;
  else {
    t = e;
    do ((e = t), e.flags & 4098 && (n = e.return), (t = e.return));
    while (t);
  }
  return e.tag === 3 ? n : null;
}
function rf(t) {
  if (t.tag === 13) {
    var e = t.memoizedState;
    if (
      (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
      e !== null)
    )
      return e.dehydrated;
  }
  return null;
}
function ju(t) {
  if (Kn(t) !== t) throw Error(T(188));
}
function Cg(t) {
  var e = t.alternate;
  if (!e) {
    if (((e = Kn(t)), e === null)) throw Error(T(188));
    return e !== t ? null : t;
  }
  for (var n = t, r = e; ;) {
    var s = n.return;
    if (s === null) break;
    var i = s.alternate;
    if (i === null) {
      if (((r = s.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (s.child === i.child) {
      for (i = s.child; i;) {
        if (i === n) return (ju(s), t);
        if (i === r) return (ju(s), e);
        i = i.sibling;
      }
      throw Error(T(188));
    }
    if (n.return !== r.return) ((n = s), (r = i));
    else {
      for (var o = !1, l = s.child; l;) {
        if (l === n) {
          ((o = !0), (n = s), (r = i));
          break;
        }
        if (l === r) {
          ((o = !0), (r = s), (n = i));
          break;
        }
        l = l.sibling;
      }
      if (!o) {
        for (l = i.child; l;) {
          if (l === n) {
            ((o = !0), (n = i), (r = s));
            break;
          }
          if (l === r) {
            ((o = !0), (r = i), (n = s));
            break;
          }
          l = l.sibling;
        }
        if (!o) throw Error(T(189));
      }
    }
    if (n.alternate !== r) throw Error(T(190));
  }
  if (n.tag !== 3) throw Error(T(188));
  return n.stateNode.current === n ? t : e;
}
function sf(t) {
  return ((t = Cg(t)), t !== null ? af(t) : null);
}
function af(t) {
  if (t.tag === 5 || t.tag === 6) return t;
  for (t = t.child; t !== null;) {
    var e = af(t);
    if (e !== null) return e;
    t = t.sibling;
  }
  return null;
}
var of = nt.unstable_scheduleCallback,
  ku = nt.unstable_cancelCallback,
  Tg = nt.unstable_shouldYield,
  Rg = nt.unstable_requestPaint,
  pe = nt.unstable_now,
  Ag = nt.unstable_getCurrentPriorityLevel,
  hc = nt.unstable_ImmediatePriority,
  lf = nt.unstable_UserBlockingPriority,
  na = nt.unstable_NormalPriority,
  Pg = nt.unstable_LowPriority,
  cf = nt.unstable_IdlePriority,
  $a = null,
  Rt = null;
function Ig(t) {
  if (Rt && typeof Rt.onCommitFiberRoot == "function")
    try {
      Rt.onCommitFiberRoot($a, t, void 0, (t.current.flags & 128) === 128);
    } catch {}
}
var xt = Math.clz32 ? Math.clz32 : Dg,
  Og = Math.log,
  $g = Math.LN2;
function Dg(t) {
  return ((t >>>= 0), t === 0 ? 32 : (31 - ((Og(t) / $g) | 0)) | 0);
}
var fi = 64,
  pi = 4194304;
function as(t) {
  switch (t & -t) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return t & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return t;
  }
}
function ra(t, e) {
  var n = t.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    s = t.suspendedLanes,
    i = t.pingedLanes,
    o = n & 268435455;
  if (o !== 0) {
    var l = o & ~s;
    l !== 0 ? (r = as(l)) : ((i &= o), i !== 0 && (r = as(i)));
  } else ((o = n & ~s), o !== 0 ? (r = as(o)) : i !== 0 && (r = as(i)));
  if (r === 0) return 0;
  if (
    e !== 0 &&
    e !== r &&
    !(e & s) &&
    ((s = r & -r), (i = e & -e), s >= i || (s === 16 && (i & 4194240) !== 0))
  )
    return e;
  if ((r & 4 && (r |= n & 16), (e = t.entangledLanes), e !== 0))
    for (t = t.entanglements, e &= r; 0 < e;)
      ((n = 31 - xt(e)), (s = 1 << n), (r |= t[n]), (e &= ~s));
  return r;
}
function Lg(t, e) {
  switch (t) {
    case 1:
    case 2:
    case 4:
      return e + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function Ug(t, e) {
  for (
    var n = t.suspendedLanes,
      r = t.pingedLanes,
      s = t.expirationTimes,
      i = t.pendingLanes;
    0 < i;
  ) {
    var o = 31 - xt(i),
      l = 1 << o,
      c = s[o];
    (c === -1
      ? (!(l & n) || l & r) && (s[o] = Lg(l, e))
      : c <= e && (t.expiredLanes |= l),
      (i &= ~l));
  }
}
function il(t) {
  return (
    (t = t.pendingLanes & -1073741825),
    t !== 0 ? t : t & 1073741824 ? 1073741824 : 0
  );
}
function uf() {
  var t = fi;
  return ((fi <<= 1), !(fi & 4194240) && (fi = 64), t);
}
function uo(t) {
  for (var e = [], n = 0; 31 > n; n++) e.push(t);
  return e;
}
function Zs(t, e, n) {
  ((t.pendingLanes |= e),
    e !== 536870912 && ((t.suspendedLanes = 0), (t.pingedLanes = 0)),
    (t = t.eventTimes),
    (e = 31 - xt(e)),
    (t[e] = n));
}
function Mg(t, e) {
  var n = t.pendingLanes & ~e;
  ((t.pendingLanes = e),
    (t.suspendedLanes = 0),
    (t.pingedLanes = 0),
    (t.expiredLanes &= e),
    (t.mutableReadLanes &= e),
    (t.entangledLanes &= e),
    (e = t.entanglements));
  var r = t.eventTimes;
  for (t = t.expirationTimes; 0 < n;) {
    var s = 31 - xt(n),
      i = 1 << s;
    ((e[s] = 0), (r[s] = -1), (t[s] = -1), (n &= ~i));
  }
}
function fc(t, e) {
  var n = (t.entangledLanes |= e);
  for (t = t.entanglements; n;) {
    var r = 31 - xt(n),
      s = 1 << r;
    ((s & e) | (t[r] & e) && (t[r] |= e), (n &= ~s));
  }
}
var Z = 0;
function df(t) {
  return (
    (t &= -t),
    1 < t ? (4 < t ? (t & 268435455 ? 16 : 536870912) : 4) : 1
  );
}
var hf,
  pc,
  ff,
  pf,
  mf,
  al = !1,
  mi = [],
  un = null,
  dn = null,
  hn = null,
  Es = new Map(),
  Ns = new Map(),
  rn = [],
  Bg =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " ",
    );
function Su(t, e) {
  switch (t) {
    case "focusin":
    case "focusout":
      un = null;
      break;
    case "dragenter":
    case "dragleave":
      dn = null;
      break;
    case "mouseover":
    case "mouseout":
      hn = null;
      break;
    case "pointerover":
    case "pointerout":
      Es.delete(e.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Ns.delete(e.pointerId);
  }
}
function Jr(t, e, n, r, s, i) {
  return t === null || t.nativeEvent !== i
    ? ((t = {
        blockedOn: e,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [s],
      }),
      e !== null && ((e = ei(e)), e !== null && pc(e)),
      t)
    : ((t.eventSystemFlags |= r),
      (e = t.targetContainers),
      s !== null && e.indexOf(s) === -1 && e.push(s),
      t);
}
function Fg(t, e, n, r, s) {
  switch (e) {
    case "focusin":
      return ((un = Jr(un, t, e, n, r, s)), !0);
    case "dragenter":
      return ((dn = Jr(dn, t, e, n, r, s)), !0);
    case "mouseover":
      return ((hn = Jr(hn, t, e, n, r, s)), !0);
    case "pointerover":
      var i = s.pointerId;
      return (Es.set(i, Jr(Es.get(i) || null, t, e, n, r, s)), !0);
    case "gotpointercapture":
      return (
        (i = s.pointerId),
        Ns.set(i, Jr(Ns.get(i) || null, t, e, n, r, s)),
        !0
      );
  }
  return !1;
}
function gf(t) {
  var e = Rn(t.target);
  if (e !== null) {
    var n = Kn(e);
    if (n !== null) {
      if (((e = n.tag), e === 13)) {
        if (((e = rf(n)), e !== null)) {
          ((t.blockedOn = e),
            mf(t.priority, function () {
              ff(n);
            }));
          return;
        }
      } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  t.blockedOn = null;
}
function Mi(t) {
  if (t.blockedOn !== null) return !1;
  for (var e = t.targetContainers; 0 < e.length;) {
    var n = ol(t.domEventName, t.eventSystemFlags, e[0], t.nativeEvent);
    if (n === null) {
      n = t.nativeEvent;
      var r = new n.constructor(n.type, n);
      ((tl = r), n.target.dispatchEvent(r), (tl = null));
    } else return ((e = ei(n)), e !== null && pc(e), (t.blockedOn = n), !1);
    e.shift();
  }
  return !0;
}
function Eu(t, e, n) {
  Mi(t) && n.delete(e);
}
function zg() {
  ((al = !1),
    un !== null && Mi(un) && (un = null),
    dn !== null && Mi(dn) && (dn = null),
    hn !== null && Mi(hn) && (hn = null),
    Es.forEach(Eu),
    Ns.forEach(Eu));
}
function Qr(t, e) {
  t.blockedOn === e &&
    ((t.blockedOn = null),
    al ||
      ((al = !0),
      nt.unstable_scheduleCallback(nt.unstable_NormalPriority, zg)));
}
function Cs(t) {
  function e(s) {
    return Qr(s, t);
  }
  if (0 < mi.length) {
    Qr(mi[0], t);
    for (var n = 1; n < mi.length; n++) {
      var r = mi[n];
      r.blockedOn === t && (r.blockedOn = null);
    }
  }
  for (
    un !== null && Qr(un, t),
      dn !== null && Qr(dn, t),
      hn !== null && Qr(hn, t),
      Es.forEach(e),
      Ns.forEach(e),
      n = 0;
    n < rn.length;
    n++
  )
    ((r = rn[n]), r.blockedOn === t && (r.blockedOn = null));
  for (; 0 < rn.length && ((n = rn[0]), n.blockedOn === null);)
    (gf(n), n.blockedOn === null && rn.shift());
}
var _r = Xt.ReactCurrentBatchConfig,
  sa = !0;
function Wg(t, e, n, r) {
  var s = Z,
    i = _r.transition;
  _r.transition = null;
  try {
    ((Z = 1), mc(t, e, n, r));
  } finally {
    ((Z = s), (_r.transition = i));
  }
}
function Hg(t, e, n, r) {
  var s = Z,
    i = _r.transition;
  _r.transition = null;
  try {
    ((Z = 4), mc(t, e, n, r));
  } finally {
    ((Z = s), (_r.transition = i));
  }
}
function mc(t, e, n, r) {
  if (sa) {
    var s = ol(t, e, n, r);
    if (s === null) (xo(t, e, r, ia, n), Su(t, r));
    else if (Fg(s, t, e, n, r)) r.stopPropagation();
    else if ((Su(t, r), e & 4 && -1 < Bg.indexOf(t))) {
      for (; s !== null;) {
        var i = ei(s);
        if (
          (i !== null && hf(i),
          (i = ol(t, e, n, r)),
          i === null && xo(t, e, r, ia, n),
          i === s)
        )
          break;
        s = i;
      }
      s !== null && r.stopPropagation();
    } else xo(t, e, r, null, n);
  }
}
var ia = null;
function ol(t, e, n, r) {
  if (((ia = null), (t = dc(r)), (t = Rn(t)), t !== null))
    if (((e = Kn(t)), e === null)) t = null;
    else if (((n = e.tag), n === 13)) {
      if (((t = rf(e)), t !== null)) return t;
      t = null;
    } else if (n === 3) {
      if (e.stateNode.current.memoizedState.isDehydrated)
        return e.tag === 3 ? e.stateNode.containerInfo : null;
      t = null;
    } else e !== t && (t = null);
  return ((ia = t), null);
}
function yf(t) {
  switch (t) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (Ag()) {
        case hc:
          return 1;
        case lf:
          return 4;
        case na:
        case Pg:
          return 16;
        case cf:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var on = null,
  gc = null,
  Bi = null;
function vf() {
  if (Bi) return Bi;
  var t,
    e = gc,
    n = e.length,
    r,
    s = "value" in on ? on.value : on.textContent,
    i = s.length;
  for (t = 0; t < n && e[t] === s[t]; t++);
  var o = n - t;
  for (r = 1; r <= o && e[n - r] === s[i - r]; r++);
  return (Bi = s.slice(t, 1 < r ? 1 - r : void 0));
}
function Fi(t) {
  var e = t.keyCode;
  return (
    "charCode" in t
      ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
      : (t = e),
    t === 10 && (t = 13),
    32 <= t || t === 13 ? t : 0
  );
}
function gi() {
  return !0;
}
function Nu() {
  return !1;
}
function st(t) {
  function e(n, r, s, i, o) {
    ((this._reactName = n),
      (this._targetInst = s),
      (this.type = r),
      (this.nativeEvent = i),
      (this.target = o),
      (this.currentTarget = null));
    for (var l in t)
      t.hasOwnProperty(l) && ((n = t[l]), (this[l] = n ? n(i) : i[l]));
    return (
      (this.isDefaultPrevented = (
        i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
      )
        ? gi
        : Nu),
      (this.isPropagationStopped = Nu),
      this
    );
  }
  return (
    de(e.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = gi));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = gi));
      },
      persist: function () {},
      isPersistent: gi,
    }),
    e
  );
}
var Hr = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (t) {
      return t.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  yc = st(Hr),
  Xs = de({}, Hr, { view: 0, detail: 0 }),
  Vg = st(Xs),
  ho,
  fo,
  Yr,
  Da = de({}, Xs, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: vc,
    button: 0,
    buttons: 0,
    relatedTarget: function (t) {
      return t.relatedTarget === void 0
        ? t.fromElement === t.srcElement
          ? t.toElement
          : t.fromElement
        : t.relatedTarget;
    },
    movementX: function (t) {
      return "movementX" in t
        ? t.movementX
        : (t !== Yr &&
            (Yr && t.type === "mousemove"
              ? ((ho = t.screenX - Yr.screenX), (fo = t.screenY - Yr.screenY))
              : (fo = ho = 0),
            (Yr = t)),
          ho);
    },
    movementY: function (t) {
      return "movementY" in t ? t.movementY : fo;
    },
  }),
  Cu = st(Da),
  Kg = de({}, Da, { dataTransfer: 0 }),
  qg = st(Kg),
  Gg = de({}, Xs, { relatedTarget: 0 }),
  po = st(Gg),
  Jg = de({}, Hr, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Qg = st(Jg),
  Yg = de({}, Hr, {
    clipboardData: function (t) {
      return "clipboardData" in t ? t.clipboardData : window.clipboardData;
    },
  }),
  Zg = st(Yg),
  Xg = de({}, Hr, { data: 0 }),
  Tu = st(Xg),
  ey = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified",
  },
  ty = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta",
  },
  ny = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function ry(t) {
  var e = this.nativeEvent;
  return e.getModifierState ? e.getModifierState(t) : (t = ny[t]) ? !!e[t] : !1;
}
function vc() {
  return ry;
}
var sy = de({}, Xs, {
    key: function (t) {
      if (t.key) {
        var e = ey[t.key] || t.key;
        if (e !== "Unidentified") return e;
      }
      return t.type === "keypress"
        ? ((t = Fi(t)), t === 13 ? "Enter" : String.fromCharCode(t))
        : t.type === "keydown" || t.type === "keyup"
          ? ty[t.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: vc,
    charCode: function (t) {
      return t.type === "keypress" ? Fi(t) : 0;
    },
    keyCode: function (t) {
      return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
    },
    which: function (t) {
      return t.type === "keypress"
        ? Fi(t)
        : t.type === "keydown" || t.type === "keyup"
          ? t.keyCode
          : 0;
    },
  }),
  iy = st(sy),
  ay = de({}, Da, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  Ru = st(ay),
  oy = de({}, Xs, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: vc,
  }),
  ly = st(oy),
  cy = de({}, Hr, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  uy = st(cy),
  dy = de({}, Da, {
    deltaX: function (t) {
      return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0;
    },
    deltaY: function (t) {
      return "deltaY" in t
        ? t.deltaY
        : "wheelDeltaY" in t
          ? -t.wheelDeltaY
          : "wheelDelta" in t
            ? -t.wheelDelta
            : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  hy = st(dy),
  fy = [9, 13, 27, 32],
  wc = Gt && "CompositionEvent" in window,
  ps = null;
Gt && "documentMode" in document && (ps = document.documentMode);
var py = Gt && "TextEvent" in window && !ps,
  wf = Gt && (!wc || (ps && 8 < ps && 11 >= ps)),
  Au = " ",
  Pu = !1;
function _f(t, e) {
  switch (t) {
    case "keyup":
      return fy.indexOf(e.keyCode) !== -1;
    case "keydown":
      return e.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function xf(t) {
  return ((t = t.detail), typeof t == "object" && "data" in t ? t.data : null);
}
var or = !1;
function my(t, e) {
  switch (t) {
    case "compositionend":
      return xf(e);
    case "keypress":
      return e.which !== 32 ? null : ((Pu = !0), Au);
    case "textInput":
      return ((t = e.data), t === Au && Pu ? null : t);
    default:
      return null;
  }
}
function gy(t, e) {
  if (or)
    return t === "compositionend" || (!wc && _f(t, e))
      ? ((t = vf()), (Bi = gc = on = null), (or = !1), t)
      : null;
  switch (t) {
    case "paste":
      return null;
    case "keypress":
      if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
        if (e.char && 1 < e.char.length) return e.char;
        if (e.which) return String.fromCharCode(e.which);
      }
      return null;
    case "compositionend":
      return wf && e.locale !== "ko" ? null : e.data;
    default:
      return null;
  }
}
var yy = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function Iu(t) {
  var e = t && t.nodeName && t.nodeName.toLowerCase();
  return e === "input" ? !!yy[t.type] : e === "textarea";
}
function bf(t, e, n, r) {
  (Zh(r),
    (e = aa(e, "onChange")),
    0 < e.length &&
      ((n = new yc("onChange", "change", null, n, r)),
      t.push({ event: n, listeners: e })));
}
var ms = null,
  Ts = null;
function vy(t) {
  If(t, 0);
}
function La(t) {
  var e = ur(t);
  if (Vh(e)) return t;
}
function wy(t, e) {
  if (t === "change") return e;
}
var jf = !1;
if (Gt) {
  var mo;
  if (Gt) {
    var go = "oninput" in document;
    if (!go) {
      var Ou = document.createElement("div");
      (Ou.setAttribute("oninput", "return;"),
        (go = typeof Ou.oninput == "function"));
    }
    mo = go;
  } else mo = !1;
  jf = mo && (!document.documentMode || 9 < document.documentMode);
}
function $u() {
  ms && (ms.detachEvent("onpropertychange", kf), (Ts = ms = null));
}
function kf(t) {
  if (t.propertyName === "value" && La(Ts)) {
    var e = [];
    (bf(e, Ts, t, dc(t)), nf(vy, e));
  }
}
function _y(t, e, n) {
  t === "focusin"
    ? ($u(), (ms = e), (Ts = n), ms.attachEvent("onpropertychange", kf))
    : t === "focusout" && $u();
}
function xy(t) {
  if (t === "selectionchange" || t === "keyup" || t === "keydown")
    return La(Ts);
}
function by(t, e) {
  if (t === "click") return La(e);
}
function jy(t, e) {
  if (t === "input" || t === "change") return La(e);
}
function ky(t, e) {
  return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
}
var kt = typeof Object.is == "function" ? Object.is : ky;
function Rs(t, e) {
  if (kt(t, e)) return !0;
  if (typeof t != "object" || t === null || typeof e != "object" || e === null)
    return !1;
  var n = Object.keys(t),
    r = Object.keys(e);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var s = n[r];
    if (!Wo.call(e, s) || !kt(t[s], e[s])) return !1;
  }
  return !0;
}
function Du(t) {
  for (; t && t.firstChild;) t = t.firstChild;
  return t;
}
function Lu(t, e) {
  var n = Du(t);
  t = 0;
  for (var r; n;) {
    if (n.nodeType === 3) {
      if (((r = t + n.textContent.length), t <= e && r >= e))
        return { node: n, offset: e - t };
      t = r;
    }
    e: {
      for (; n;) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = Du(n);
  }
}
function Sf(t, e) {
  return t && e
    ? t === e
      ? !0
      : t && t.nodeType === 3
        ? !1
        : e && e.nodeType === 3
          ? Sf(t, e.parentNode)
          : "contains" in t
            ? t.contains(e)
            : t.compareDocumentPosition
              ? !!(t.compareDocumentPosition(e) & 16)
              : !1
    : !1;
}
function Ef() {
  for (var t = window, e = Xi(); e instanceof t.HTMLIFrameElement;) {
    try {
      var n = typeof e.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) t = e.contentWindow;
    else break;
    e = Xi(t.document);
  }
  return e;
}
function _c(t) {
  var e = t && t.nodeName && t.nodeName.toLowerCase();
  return (
    e &&
    ((e === "input" &&
      (t.type === "text" ||
        t.type === "search" ||
        t.type === "tel" ||
        t.type === "url" ||
        t.type === "password")) ||
      e === "textarea" ||
      t.contentEditable === "true")
  );
}
function Sy(t) {
  var e = Ef(),
    n = t.focusedElem,
    r = t.selectionRange;
  if (
    e !== n &&
    n &&
    n.ownerDocument &&
    Sf(n.ownerDocument.documentElement, n)
  ) {
    if (r !== null && _c(n)) {
      if (
        ((e = r.start),
        (t = r.end),
        t === void 0 && (t = e),
        "selectionStart" in n)
      )
        ((n.selectionStart = e),
          (n.selectionEnd = Math.min(t, n.value.length)));
      else if (
        ((t = ((e = n.ownerDocument || document) && e.defaultView) || window),
        t.getSelection)
      ) {
        t = t.getSelection();
        var s = n.textContent.length,
          i = Math.min(r.start, s);
        ((r = r.end === void 0 ? i : Math.min(r.end, s)),
          !t.extend && i > r && ((s = r), (r = i), (i = s)),
          (s = Lu(n, i)));
        var o = Lu(n, r);
        s &&
          o &&
          (t.rangeCount !== 1 ||
            t.anchorNode !== s.node ||
            t.anchorOffset !== s.offset ||
            t.focusNode !== o.node ||
            t.focusOffset !== o.offset) &&
          ((e = e.createRange()),
          e.setStart(s.node, s.offset),
          t.removeAllRanges(),
          i > r
            ? (t.addRange(e), t.extend(o.node, o.offset))
            : (e.setEnd(o.node, o.offset), t.addRange(e)));
      }
    }
    for (e = [], t = n; (t = t.parentNode);)
      t.nodeType === 1 &&
        e.push({ element: t, left: t.scrollLeft, top: t.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < e.length; n++)
      ((t = e[n]),
        (t.element.scrollLeft = t.left),
        (t.element.scrollTop = t.top));
  }
}
var Ey = Gt && "documentMode" in document && 11 >= document.documentMode,
  lr = null,
  ll = null,
  gs = null,
  cl = !1;
function Uu(t, e, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  cl ||
    lr == null ||
    lr !== Xi(r) ||
    ((r = lr),
    "selectionStart" in r && _c(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    (gs && Rs(gs, r)) ||
      ((gs = r),
      (r = aa(ll, "onSelect")),
      0 < r.length &&
        ((e = new yc("onSelect", "select", null, e, n)),
        t.push({ event: e, listeners: r }),
        (e.target = lr))));
}
function yi(t, e) {
  var n = {};
  return (
    (n[t.toLowerCase()] = e.toLowerCase()),
    (n["Webkit" + t] = "webkit" + e),
    (n["Moz" + t] = "moz" + e),
    n
  );
}
var cr = {
    animationend: yi("Animation", "AnimationEnd"),
    animationiteration: yi("Animation", "AnimationIteration"),
    animationstart: yi("Animation", "AnimationStart"),
    transitionend: yi("Transition", "TransitionEnd"),
  },
  yo = {},
  Nf = {};
Gt &&
  ((Nf = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete cr.animationend.animation,
    delete cr.animationiteration.animation,
    delete cr.animationstart.animation),
  "TransitionEvent" in window || delete cr.transitionend.transition);
function Ua(t) {
  if (yo[t]) return yo[t];
  if (!cr[t]) return t;
  var e = cr[t],
    n;
  for (n in e) if (e.hasOwnProperty(n) && n in Nf) return (yo[t] = e[n]);
  return t;
}
var Cf = Ua("animationend"),
  Tf = Ua("animationiteration"),
  Rf = Ua("animationstart"),
  Af = Ua("transitionend"),
  Pf = new Map(),
  Mu =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " ",
    );
function _n(t, e) {
  (Pf.set(t, e), Vn(e, [t]));
}
for (var vo = 0; vo < Mu.length; vo++) {
  var wo = Mu[vo],
    Ny = wo.toLowerCase(),
    Cy = wo[0].toUpperCase() + wo.slice(1);
  _n(Ny, "on" + Cy);
}
_n(Cf, "onAnimationEnd");
_n(Tf, "onAnimationIteration");
_n(Rf, "onAnimationStart");
_n("dblclick", "onDoubleClick");
_n("focusin", "onFocus");
_n("focusout", "onBlur");
_n(Af, "onTransitionEnd");
Tr("onMouseEnter", ["mouseout", "mouseover"]);
Tr("onMouseLeave", ["mouseout", "mouseover"]);
Tr("onPointerEnter", ["pointerout", "pointerover"]);
Tr("onPointerLeave", ["pointerout", "pointerover"]);
Vn(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(
    " ",
  ),
);
Vn(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " ",
  ),
);
Vn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Vn(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" "),
);
Vn(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" "),
);
Vn(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
);
var os =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " ",
    ),
  Ty = new Set("cancel close invalid load scroll toggle".split(" ").concat(os));
function Bu(t, e, n) {
  var r = t.type || "unknown-event";
  ((t.currentTarget = n), Ng(r, e, void 0, t), (t.currentTarget = null));
}
function If(t, e) {
  e = (e & 4) !== 0;
  for (var n = 0; n < t.length; n++) {
    var r = t[n],
      s = r.event;
    r = r.listeners;
    e: {
      var i = void 0;
      if (e)
        for (var o = r.length - 1; 0 <= o; o--) {
          var l = r[o],
            c = l.instance,
            u = l.currentTarget;
          if (((l = l.listener), c !== i && s.isPropagationStopped())) break e;
          (Bu(s, l, u), (i = c));
        }
      else
        for (o = 0; o < r.length; o++) {
          if (
            ((l = r[o]),
            (c = l.instance),
            (u = l.currentTarget),
            (l = l.listener),
            c !== i && s.isPropagationStopped())
          )
            break e;
          (Bu(s, l, u), (i = c));
        }
    }
  }
  if (ta) throw ((t = sl), (ta = !1), (sl = null), t);
}
function re(t, e) {
  var n = e[pl];
  n === void 0 && (n = e[pl] = new Set());
  var r = t + "__bubble";
  n.has(r) || (Of(e, t, 2, !1), n.add(r));
}
function _o(t, e, n) {
  var r = 0;
  (e && (r |= 4), Of(n, t, r, e));
}
var vi = "_reactListening" + Math.random().toString(36).slice(2);
function As(t) {
  if (!t[vi]) {
    ((t[vi] = !0),
      Bh.forEach(function (n) {
        n !== "selectionchange" && (Ty.has(n) || _o(n, !1, t), _o(n, !0, t));
      }));
    var e = t.nodeType === 9 ? t : t.ownerDocument;
    e === null || e[vi] || ((e[vi] = !0), _o("selectionchange", !1, e));
  }
}
function Of(t, e, n, r) {
  switch (yf(e)) {
    case 1:
      var s = Wg;
      break;
    case 4:
      s = Hg;
      break;
    default:
      s = mc;
  }
  ((n = s.bind(null, e, n, t)),
    (s = void 0),
    !rl ||
      (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
      (s = !0),
    r
      ? s !== void 0
        ? t.addEventListener(e, n, { capture: !0, passive: s })
        : t.addEventListener(e, n, !0)
      : s !== void 0
        ? t.addEventListener(e, n, { passive: s })
        : t.addEventListener(e, n, !1));
}
function xo(t, e, n, r, s) {
  var i = r;
  if (!(e & 1) && !(e & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var o = r.tag;
      if (o === 3 || o === 4) {
        var l = r.stateNode.containerInfo;
        if (l === s || (l.nodeType === 8 && l.parentNode === s)) break;
        if (o === 4)
          for (o = r.return; o !== null;) {
            var c = o.tag;
            if (
              (c === 3 || c === 4) &&
              ((c = o.stateNode.containerInfo),
              c === s || (c.nodeType === 8 && c.parentNode === s))
            )
              return;
            o = o.return;
          }
        for (; l !== null;) {
          if (((o = Rn(l)), o === null)) return;
          if (((c = o.tag), c === 5 || c === 6)) {
            r = i = o;
            continue e;
          }
          l = l.parentNode;
        }
      }
      r = r.return;
    }
  nf(function () {
    var u = i,
      d = dc(n),
      f = [];
    e: {
      var m = Pf.get(t);
      if (m !== void 0) {
        var g = yc,
          y = t;
        switch (t) {
          case "keypress":
            if (Fi(n) === 0) break e;
          case "keydown":
          case "keyup":
            g = iy;
            break;
          case "focusin":
            ((y = "focus"), (g = po));
            break;
          case "focusout":
            ((y = "blur"), (g = po));
            break;
          case "beforeblur":
          case "afterblur":
            g = po;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            g = Cu;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            g = qg;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            g = ly;
            break;
          case Cf:
          case Tf:
          case Rf:
            g = Qg;
            break;
          case Af:
            g = uy;
            break;
          case "scroll":
            g = Vg;
            break;
          case "wheel":
            g = hy;
            break;
          case "copy":
          case "cut":
          case "paste":
            g = Zg;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            g = Ru;
        }
        var w = (e & 4) !== 0,
          x = !w && t === "scroll",
          h = w ? (m !== null ? m + "Capture" : null) : m;
        w = [];
        for (var p = u, v; p !== null;) {
          v = p;
          var b = v.stateNode;
          if (
            (v.tag === 5 &&
              b !== null &&
              ((v = b),
              h !== null && ((b = Ss(p, h)), b != null && w.push(Ps(p, b, v)))),
            x)
          )
            break;
          p = p.return;
        }
        0 < w.length &&
          ((m = new g(m, y, null, n, d)), f.push({ event: m, listeners: w }));
      }
    }
    if (!(e & 7)) {
      e: {
        if (
          ((m = t === "mouseover" || t === "pointerover"),
          (g = t === "mouseout" || t === "pointerout"),
          m &&
            n !== tl &&
            (y = n.relatedTarget || n.fromElement) &&
            (Rn(y) || y[Jt]))
        )
          break e;
        if (
          (g || m) &&
          ((m =
            d.window === d
              ? d
              : (m = d.ownerDocument)
                ? m.defaultView || m.parentWindow
                : window),
          g
            ? ((y = n.relatedTarget || n.toElement),
              (g = u),
              (y = y ? Rn(y) : null),
              y !== null &&
                ((x = Kn(y)), y !== x || (y.tag !== 5 && y.tag !== 6)) &&
                (y = null))
            : ((g = null), (y = u)),
          g !== y)
        ) {
          if (
            ((w = Cu),
            (b = "onMouseLeave"),
            (h = "onMouseEnter"),
            (p = "mouse"),
            (t === "pointerout" || t === "pointerover") &&
              ((w = Ru),
              (b = "onPointerLeave"),
              (h = "onPointerEnter"),
              (p = "pointer")),
            (x = g == null ? m : ur(g)),
            (v = y == null ? m : ur(y)),
            (m = new w(b, p + "leave", g, n, d)),
            (m.target = x),
            (m.relatedTarget = v),
            (b = null),
            Rn(d) === u &&
              ((w = new w(h, p + "enter", y, n, d)),
              (w.target = v),
              (w.relatedTarget = x),
              (b = w)),
            (x = b),
            g && y)
          )
            t: {
              for (w = g, h = y, p = 0, v = w; v; v = Jn(v)) p++;
              for (v = 0, b = h; b; b = Jn(b)) v++;
              for (; 0 < p - v;) ((w = Jn(w)), p--);
              for (; 0 < v - p;) ((h = Jn(h)), v--);
              for (; p--;) {
                if (w === h || (h !== null && w === h.alternate)) break t;
                ((w = Jn(w)), (h = Jn(h)));
              }
              w = null;
            }
          else w = null;
          (g !== null && Fu(f, m, g, w, !1),
            y !== null && x !== null && Fu(f, x, y, w, !0));
        }
      }
      e: {
        if (
          ((m = u ? ur(u) : window),
          (g = m.nodeName && m.nodeName.toLowerCase()),
          g === "select" || (g === "input" && m.type === "file"))
        )
          var _ = wy;
        else if (Iu(m))
          if (jf) _ = jy;
          else {
            _ = xy;
            var k = _y;
          }
        else
          (g = m.nodeName) &&
            g.toLowerCase() === "input" &&
            (m.type === "checkbox" || m.type === "radio") &&
            (_ = by);
        if (_ && (_ = _(t, u))) {
          bf(f, _, n, d);
          break e;
        }
        (k && k(t, m, u),
          t === "focusout" &&
            (k = m._wrapperState) &&
            k.controlled &&
            m.type === "number" &&
            Qo(m, "number", m.value));
      }
      switch (((k = u ? ur(u) : window), t)) {
        case "focusin":
          (Iu(k) || k.contentEditable === "true") &&
            ((lr = k), (ll = u), (gs = null));
          break;
        case "focusout":
          gs = ll = lr = null;
          break;
        case "mousedown":
          cl = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          ((cl = !1), Uu(f, n, d));
          break;
        case "selectionchange":
          if (Ey) break;
        case "keydown":
        case "keyup":
          Uu(f, n, d);
      }
      var S;
      if (wc)
        e: {
          switch (t) {
            case "compositionstart":
              var E = "onCompositionStart";
              break e;
            case "compositionend":
              E = "onCompositionEnd";
              break e;
            case "compositionupdate":
              E = "onCompositionUpdate";
              break e;
          }
          E = void 0;
        }
      else
        or
          ? _f(t, n) && (E = "onCompositionEnd")
          : t === "keydown" && n.keyCode === 229 && (E = "onCompositionStart");
      (E &&
        (wf &&
          n.locale !== "ko" &&
          (or || E !== "onCompositionStart"
            ? E === "onCompositionEnd" && or && (S = vf())
            : ((on = d),
              (gc = "value" in on ? on.value : on.textContent),
              (or = !0))),
        (k = aa(u, E)),
        0 < k.length &&
          ((E = new Tu(E, t, null, n, d)),
          f.push({ event: E, listeners: k }),
          S ? (E.data = S) : ((S = xf(n)), S !== null && (E.data = S)))),
        (S = py ? my(t, n) : gy(t, n)) &&
          ((u = aa(u, "onBeforeInput")),
          0 < u.length &&
            ((d = new Tu("onBeforeInput", "beforeinput", null, n, d)),
            f.push({ event: d, listeners: u }),
            (d.data = S))));
    }
    If(f, e);
  });
}
function Ps(t, e, n) {
  return { instance: t, listener: e, currentTarget: n };
}
function aa(t, e) {
  for (var n = e + "Capture", r = []; t !== null;) {
    var s = t,
      i = s.stateNode;
    (s.tag === 5 &&
      i !== null &&
      ((s = i),
      (i = Ss(t, n)),
      i != null && r.unshift(Ps(t, i, s)),
      (i = Ss(t, e)),
      i != null && r.push(Ps(t, i, s))),
      (t = t.return));
  }
  return r;
}
function Jn(t) {
  if (t === null) return null;
  do t = t.return;
  while (t && t.tag !== 5);
  return t || null;
}
function Fu(t, e, n, r, s) {
  for (var i = e._reactName, o = []; n !== null && n !== r;) {
    var l = n,
      c = l.alternate,
      u = l.stateNode;
    if (c !== null && c === r) break;
    (l.tag === 5 &&
      u !== null &&
      ((l = u),
      s
        ? ((c = Ss(n, i)), c != null && o.unshift(Ps(n, c, l)))
        : s || ((c = Ss(n, i)), c != null && o.push(Ps(n, c, l)))),
      (n = n.return));
  }
  o.length !== 0 && t.push({ event: e, listeners: o });
}
var Ry = /\r\n?/g,
  Ay = /\u0000|\uFFFD/g;
function zu(t) {
  return (typeof t == "string" ? t : "" + t)
    .replace(
      Ry,
      `
`,
    )
    .replace(Ay, "");
}
function wi(t, e, n) {
  if (((e = zu(e)), zu(t) !== e && n)) throw Error(T(425));
}
function oa() {}
var ul = null,
  dl = null;
function hl(t, e) {
  return (
    t === "textarea" ||
    t === "noscript" ||
    typeof e.children == "string" ||
    typeof e.children == "number" ||
    (typeof e.dangerouslySetInnerHTML == "object" &&
      e.dangerouslySetInnerHTML !== null &&
      e.dangerouslySetInnerHTML.__html != null)
  );
}
var fl = typeof setTimeout == "function" ? setTimeout : void 0,
  Py = typeof clearTimeout == "function" ? clearTimeout : void 0,
  Wu = typeof Promise == "function" ? Promise : void 0,
  Iy =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof Wu < "u"
        ? function (t) {
            return Wu.resolve(null).then(t).catch(Oy);
          }
        : fl;
function Oy(t) {
  setTimeout(function () {
    throw t;
  });
}
function bo(t, e) {
  var n = e,
    r = 0;
  do {
    var s = n.nextSibling;
    if ((t.removeChild(n), s && s.nodeType === 8))
      if (((n = s.data), n === "/$")) {
        if (r === 0) {
          (t.removeChild(s), Cs(e));
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = s;
  } while (n);
  Cs(e);
}
function fn(t) {
  for (; t != null; t = t.nextSibling) {
    var e = t.nodeType;
    if (e === 1 || e === 3) break;
    if (e === 8) {
      if (((e = t.data), e === "$" || e === "$!" || e === "$?")) break;
      if (e === "/$") return null;
    }
  }
  return t;
}
function Hu(t) {
  t = t.previousSibling;
  for (var e = 0; t;) {
    if (t.nodeType === 8) {
      var n = t.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (e === 0) return t;
        e--;
      } else n === "/$" && e++;
    }
    t = t.previousSibling;
  }
  return null;
}
var Vr = Math.random().toString(36).slice(2),
  Tt = "__reactFiber$" + Vr,
  Is = "__reactProps$" + Vr,
  Jt = "__reactContainer$" + Vr,
  pl = "__reactEvents$" + Vr,
  $y = "__reactListeners$" + Vr,
  Dy = "__reactHandles$" + Vr;
function Rn(t) {
  var e = t[Tt];
  if (e) return e;
  for (var n = t.parentNode; n;) {
    if ((e = n[Jt] || n[Tt])) {
      if (
        ((n = e.alternate),
        e.child !== null || (n !== null && n.child !== null))
      )
        for (t = Hu(t); t !== null;) {
          if ((n = t[Tt])) return n;
          t = Hu(t);
        }
      return e;
    }
    ((t = n), (n = t.parentNode));
  }
  return null;
}
function ei(t) {
  return (
    (t = t[Tt] || t[Jt]),
    !t || (t.tag !== 5 && t.tag !== 6 && t.tag !== 13 && t.tag !== 3) ? null : t
  );
}
function ur(t) {
  if (t.tag === 5 || t.tag === 6) return t.stateNode;
  throw Error(T(33));
}
function Ma(t) {
  return t[Is] || null;
}
var ml = [],
  dr = -1;
function xn(t) {
  return { current: t };
}
function se(t) {
  0 > dr || ((t.current = ml[dr]), (ml[dr] = null), dr--);
}
function ne(t, e) {
  (dr++, (ml[dr] = t.current), (t.current = e));
}
var wn = {},
  Oe = xn(wn),
  qe = xn(!1),
  Bn = wn;
function Rr(t, e) {
  var n = t.type.contextTypes;
  if (!n) return wn;
  var r = t.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === e)
    return r.__reactInternalMemoizedMaskedChildContext;
  var s = {},
    i;
  for (i in n) s[i] = e[i];
  return (
    r &&
      ((t = t.stateNode),
      (t.__reactInternalMemoizedUnmaskedChildContext = e),
      (t.__reactInternalMemoizedMaskedChildContext = s)),
    s
  );
}
function Ge(t) {
  return ((t = t.childContextTypes), t != null);
}
function la() {
  (se(qe), se(Oe));
}
function Vu(t, e, n) {
  if (Oe.current !== wn) throw Error(T(168));
  (ne(Oe, e), ne(qe, n));
}
function $f(t, e, n) {
  var r = t.stateNode;
  if (((e = e.childContextTypes), typeof r.getChildContext != "function"))
    return n;
  r = r.getChildContext();
  for (var s in r) if (!(s in e)) throw Error(T(108, _g(t) || "Unknown", s));
  return de({}, n, r);
}
function ca(t) {
  return (
    (t =
      ((t = t.stateNode) && t.__reactInternalMemoizedMergedChildContext) || wn),
    (Bn = Oe.current),
    ne(Oe, t),
    ne(qe, qe.current),
    !0
  );
}
function Ku(t, e, n) {
  var r = t.stateNode;
  if (!r) throw Error(T(169));
  (n
    ? ((t = $f(t, e, Bn)),
      (r.__reactInternalMemoizedMergedChildContext = t),
      se(qe),
      se(Oe),
      ne(Oe, t))
    : se(qe),
    ne(qe, n));
}
var Ft = null,
  Ba = !1,
  jo = !1;
function Df(t) {
  Ft === null ? (Ft = [t]) : Ft.push(t);
}
function Ly(t) {
  ((Ba = !0), Df(t));
}
function bn() {
  if (!jo && Ft !== null) {
    jo = !0;
    var t = 0,
      e = Z;
    try {
      var n = Ft;
      for (Z = 1; t < n.length; t++) {
        var r = n[t];
        do r = r(!0);
        while (r !== null);
      }
      ((Ft = null), (Ba = !1));
    } catch (s) {
      throw (Ft !== null && (Ft = Ft.slice(t + 1)), of(hc, bn), s);
    } finally {
      ((Z = e), (jo = !1));
    }
  }
  return null;
}
var hr = [],
  fr = 0,
  ua = null,
  da = 0,
  ot = [],
  lt = 0,
  Fn = null,
  Wt = 1,
  Ht = "";
function En(t, e) {
  ((hr[fr++] = da), (hr[fr++] = ua), (ua = t), (da = e));
}
function Lf(t, e, n) {
  ((ot[lt++] = Wt), (ot[lt++] = Ht), (ot[lt++] = Fn), (Fn = t));
  var r = Wt;
  t = Ht;
  var s = 32 - xt(r) - 1;
  ((r &= ~(1 << s)), (n += 1));
  var i = 32 - xt(e) + s;
  if (30 < i) {
    var o = s - (s % 5);
    ((i = (r & ((1 << o) - 1)).toString(32)),
      (r >>= o),
      (s -= o),
      (Wt = (1 << (32 - xt(e) + s)) | (n << s) | r),
      (Ht = i + t));
  } else ((Wt = (1 << i) | (n << s) | r), (Ht = t));
}
function xc(t) {
  t.return !== null && (En(t, 1), Lf(t, 1, 0));
}
function bc(t) {
  for (; t === ua;)
    ((ua = hr[--fr]), (hr[fr] = null), (da = hr[--fr]), (hr[fr] = null));
  for (; t === Fn;)
    ((Fn = ot[--lt]),
      (ot[lt] = null),
      (Ht = ot[--lt]),
      (ot[lt] = null),
      (Wt = ot[--lt]),
      (ot[lt] = null));
}
var tt = null,
  et = null,
  ae = !1,
  wt = null;
function Uf(t, e) {
  var n = ct(5, null, null, 0);
  ((n.elementType = "DELETED"),
    (n.stateNode = e),
    (n.return = t),
    (e = t.deletions),
    e === null ? ((t.deletions = [n]), (t.flags |= 16)) : e.push(n));
}
function qu(t, e) {
  switch (t.tag) {
    case 5:
      var n = t.type;
      return (
        (e =
          e.nodeType !== 1 || n.toLowerCase() !== e.nodeName.toLowerCase()
            ? null
            : e),
        e !== null
          ? ((t.stateNode = e), (tt = t), (et = fn(e.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (e = t.pendingProps === "" || e.nodeType !== 3 ? null : e),
        e !== null ? ((t.stateNode = e), (tt = t), (et = null), !0) : !1
      );
    case 13:
      return (
        (e = e.nodeType !== 8 ? null : e),
        e !== null
          ? ((n = Fn !== null ? { id: Wt, overflow: Ht } : null),
            (t.memoizedState = {
              dehydrated: e,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = ct(18, null, null, 0)),
            (n.stateNode = e),
            (n.return = t),
            (t.child = n),
            (tt = t),
            (et = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function gl(t) {
  return (t.mode & 1) !== 0 && (t.flags & 128) === 0;
}
function yl(t) {
  if (ae) {
    var e = et;
    if (e) {
      var n = e;
      if (!qu(t, e)) {
        if (gl(t)) throw Error(T(418));
        e = fn(n.nextSibling);
        var r = tt;
        e && qu(t, e)
          ? Uf(r, n)
          : ((t.flags = (t.flags & -4097) | 2), (ae = !1), (tt = t));
      }
    } else {
      if (gl(t)) throw Error(T(418));
      ((t.flags = (t.flags & -4097) | 2), (ae = !1), (tt = t));
    }
  }
}
function Gu(t) {
  for (t = t.return; t !== null && t.tag !== 5 && t.tag !== 3 && t.tag !== 13;)
    t = t.return;
  tt = t;
}
function _i(t) {
  if (t !== tt) return !1;
  if (!ae) return (Gu(t), (ae = !0), !1);
  var e;
  if (
    ((e = t.tag !== 3) &&
      !(e = t.tag !== 5) &&
      ((e = t.type),
      (e = e !== "head" && e !== "body" && !hl(t.type, t.memoizedProps))),
    e && (e = et))
  ) {
    if (gl(t)) throw (Mf(), Error(T(418)));
    for (; e;) (Uf(t, e), (e = fn(e.nextSibling)));
  }
  if ((Gu(t), t.tag === 13)) {
    if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
      throw Error(T(317));
    e: {
      for (t = t.nextSibling, e = 0; t;) {
        if (t.nodeType === 8) {
          var n = t.data;
          if (n === "/$") {
            if (e === 0) {
              et = fn(t.nextSibling);
              break e;
            }
            e--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || e++;
        }
        t = t.nextSibling;
      }
      et = null;
    }
  } else et = tt ? fn(t.stateNode.nextSibling) : null;
  return !0;
}
function Mf() {
  for (var t = et; t;) t = fn(t.nextSibling);
}
function Ar() {
  ((et = tt = null), (ae = !1));
}
function jc(t) {
  wt === null ? (wt = [t]) : wt.push(t);
}
var Uy = Xt.ReactCurrentBatchConfig;
function Zr(t, e, n) {
  if (
    ((t = n.ref), t !== null && typeof t != "function" && typeof t != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(T(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(T(147, t));
      var s = r,
        i = "" + t;
      return e !== null &&
        e.ref !== null &&
        typeof e.ref == "function" &&
        e.ref._stringRef === i
        ? e.ref
        : ((e = function (o) {
            var l = s.refs;
            o === null ? delete l[i] : (l[i] = o);
          }),
          (e._stringRef = i),
          e);
    }
    if (typeof t != "string") throw Error(T(284));
    if (!n._owner) throw Error(T(290, t));
  }
  return t;
}
function xi(t, e) {
  throw (
    (t = Object.prototype.toString.call(e)),
    Error(
      T(
        31,
        t === "[object Object]"
          ? "object with keys {" + Object.keys(e).join(", ") + "}"
          : t,
      ),
    )
  );
}
function Ju(t) {
  var e = t._init;
  return e(t._payload);
}
function Bf(t) {
  function e(h, p) {
    if (t) {
      var v = h.deletions;
      v === null ? ((h.deletions = [p]), (h.flags |= 16)) : v.push(p);
    }
  }
  function n(h, p) {
    if (!t) return null;
    for (; p !== null;) (e(h, p), (p = p.sibling));
    return null;
  }
  function r(h, p) {
    for (h = new Map(); p !== null;)
      (p.key !== null ? h.set(p.key, p) : h.set(p.index, p), (p = p.sibling));
    return h;
  }
  function s(h, p) {
    return ((h = yn(h, p)), (h.index = 0), (h.sibling = null), h);
  }
  function i(h, p, v) {
    return (
      (h.index = v),
      t
        ? ((v = h.alternate),
          v !== null
            ? ((v = v.index), v < p ? ((h.flags |= 2), p) : v)
            : ((h.flags |= 2), p))
        : ((h.flags |= 1048576), p)
    );
  }
  function o(h) {
    return (t && h.alternate === null && (h.flags |= 2), h);
  }
  function l(h, p, v, b) {
    return p === null || p.tag !== 6
      ? ((p = Ro(v, h.mode, b)), (p.return = h), p)
      : ((p = s(p, v)), (p.return = h), p);
  }
  function c(h, p, v, b) {
    var _ = v.type;
    return _ === ar
      ? d(h, p, v.props.children, b, v.key)
      : p !== null &&
          (p.elementType === _ ||
            (typeof _ == "object" &&
              _ !== null &&
              _.$$typeof === tn &&
              Ju(_) === p.type))
        ? ((b = s(p, v.props)), (b.ref = Zr(h, p, v)), (b.return = h), b)
        : ((b = Gi(v.type, v.key, v.props, null, h.mode, b)),
          (b.ref = Zr(h, p, v)),
          (b.return = h),
          b);
  }
  function u(h, p, v, b) {
    return p === null ||
      p.tag !== 4 ||
      p.stateNode.containerInfo !== v.containerInfo ||
      p.stateNode.implementation !== v.implementation
      ? ((p = Ao(v, h.mode, b)), (p.return = h), p)
      : ((p = s(p, v.children || [])), (p.return = h), p);
  }
  function d(h, p, v, b, _) {
    return p === null || p.tag !== 7
      ? ((p = Un(v, h.mode, b, _)), (p.return = h), p)
      : ((p = s(p, v)), (p.return = h), p);
  }
  function f(h, p, v) {
    if ((typeof p == "string" && p !== "") || typeof p == "number")
      return ((p = Ro("" + p, h.mode, v)), (p.return = h), p);
    if (typeof p == "object" && p !== null) {
      switch (p.$$typeof) {
        case ui:
          return (
            (v = Gi(p.type, p.key, p.props, null, h.mode, v)),
            (v.ref = Zr(h, null, p)),
            (v.return = h),
            v
          );
        case ir:
          return ((p = Ao(p, h.mode, v)), (p.return = h), p);
        case tn:
          var b = p._init;
          return f(h, b(p._payload), v);
      }
      if (is(p) || qr(p))
        return ((p = Un(p, h.mode, v, null)), (p.return = h), p);
      xi(h, p);
    }
    return null;
  }
  function m(h, p, v, b) {
    var _ = p !== null ? p.key : null;
    if ((typeof v == "string" && v !== "") || typeof v == "number")
      return _ !== null ? null : l(h, p, "" + v, b);
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case ui:
          return v.key === _ ? c(h, p, v, b) : null;
        case ir:
          return v.key === _ ? u(h, p, v, b) : null;
        case tn:
          return ((_ = v._init), m(h, p, _(v._payload), b));
      }
      if (is(v) || qr(v)) return _ !== null ? null : d(h, p, v, b, null);
      xi(h, v);
    }
    return null;
  }
  function g(h, p, v, b, _) {
    if ((typeof b == "string" && b !== "") || typeof b == "number")
      return ((h = h.get(v) || null), l(p, h, "" + b, _));
    if (typeof b == "object" && b !== null) {
      switch (b.$$typeof) {
        case ui:
          return (
            (h = h.get(b.key === null ? v : b.key) || null),
            c(p, h, b, _)
          );
        case ir:
          return (
            (h = h.get(b.key === null ? v : b.key) || null),
            u(p, h, b, _)
          );
        case tn:
          var k = b._init;
          return g(h, p, v, k(b._payload), _);
      }
      if (is(b) || qr(b)) return ((h = h.get(v) || null), d(p, h, b, _, null));
      xi(p, b);
    }
    return null;
  }
  function y(h, p, v, b) {
    for (
      var _ = null, k = null, S = p, E = (p = 0), R = null;
      S !== null && E < v.length;
      E++
    ) {
      S.index > E ? ((R = S), (S = null)) : (R = S.sibling);
      var A = m(h, S, v[E], b);
      if (A === null) {
        S === null && (S = R);
        break;
      }
      (t && S && A.alternate === null && e(h, S),
        (p = i(A, p, E)),
        k === null ? (_ = A) : (k.sibling = A),
        (k = A),
        (S = R));
    }
    if (E === v.length) return (n(h, S), ae && En(h, E), _);
    if (S === null) {
      for (; E < v.length; E++)
        ((S = f(h, v[E], b)),
          S !== null &&
            ((p = i(S, p, E)),
            k === null ? (_ = S) : (k.sibling = S),
            (k = S)));
      return (ae && En(h, E), _);
    }
    for (S = r(h, S); E < v.length; E++)
      ((R = g(S, h, E, v[E], b)),
        R !== null &&
          (t && R.alternate !== null && S.delete(R.key === null ? E : R.key),
          (p = i(R, p, E)),
          k === null ? (_ = R) : (k.sibling = R),
          (k = R)));
    return (
      t &&
        S.forEach(function (N) {
          return e(h, N);
        }),
      ae && En(h, E),
      _
    );
  }
  function w(h, p, v, b) {
    var _ = qr(v);
    if (typeof _ != "function") throw Error(T(150));
    if (((v = _.call(v)), v == null)) throw Error(T(151));
    for (
      var k = (_ = null), S = p, E = (p = 0), R = null, A = v.next();
      S !== null && !A.done;
      E++, A = v.next()
    ) {
      S.index > E ? ((R = S), (S = null)) : (R = S.sibling);
      var N = m(h, S, A.value, b);
      if (N === null) {
        S === null && (S = R);
        break;
      }
      (t && S && N.alternate === null && e(h, S),
        (p = i(N, p, E)),
        k === null ? (_ = N) : (k.sibling = N),
        (k = N),
        (S = R));
    }
    if (A.done) return (n(h, S), ae && En(h, E), _);
    if (S === null) {
      for (; !A.done; E++, A = v.next())
        ((A = f(h, A.value, b)),
          A !== null &&
            ((p = i(A, p, E)),
            k === null ? (_ = A) : (k.sibling = A),
            (k = A)));
      return (ae && En(h, E), _);
    }
    for (S = r(h, S); !A.done; E++, A = v.next())
      ((A = g(S, h, E, A.value, b)),
        A !== null &&
          (t && A.alternate !== null && S.delete(A.key === null ? E : A.key),
          (p = i(A, p, E)),
          k === null ? (_ = A) : (k.sibling = A),
          (k = A)));
    return (
      t &&
        S.forEach(function (D) {
          return e(h, D);
        }),
      ae && En(h, E),
      _
    );
  }
  function x(h, p, v, b) {
    if (
      (typeof v == "object" &&
        v !== null &&
        v.type === ar &&
        v.key === null &&
        (v = v.props.children),
      typeof v == "object" && v !== null)
    ) {
      switch (v.$$typeof) {
        case ui:
          e: {
            for (var _ = v.key, k = p; k !== null;) {
              if (k.key === _) {
                if (((_ = v.type), _ === ar)) {
                  if (k.tag === 7) {
                    (n(h, k.sibling),
                      (p = s(k, v.props.children)),
                      (p.return = h),
                      (h = p));
                    break e;
                  }
                } else if (
                  k.elementType === _ ||
                  (typeof _ == "object" &&
                    _ !== null &&
                    _.$$typeof === tn &&
                    Ju(_) === k.type)
                ) {
                  (n(h, k.sibling),
                    (p = s(k, v.props)),
                    (p.ref = Zr(h, k, v)),
                    (p.return = h),
                    (h = p));
                  break e;
                }
                n(h, k);
                break;
              } else e(h, k);
              k = k.sibling;
            }
            v.type === ar
              ? ((p = Un(v.props.children, h.mode, b, v.key)),
                (p.return = h),
                (h = p))
              : ((b = Gi(v.type, v.key, v.props, null, h.mode, b)),
                (b.ref = Zr(h, p, v)),
                (b.return = h),
                (h = b));
          }
          return o(h);
        case ir:
          e: {
            for (k = v.key; p !== null;) {
              if (p.key === k)
                if (
                  p.tag === 4 &&
                  p.stateNode.containerInfo === v.containerInfo &&
                  p.stateNode.implementation === v.implementation
                ) {
                  (n(h, p.sibling),
                    (p = s(p, v.children || [])),
                    (p.return = h),
                    (h = p));
                  break e;
                } else {
                  n(h, p);
                  break;
                }
              else e(h, p);
              p = p.sibling;
            }
            ((p = Ao(v, h.mode, b)), (p.return = h), (h = p));
          }
          return o(h);
        case tn:
          return ((k = v._init), x(h, p, k(v._payload), b));
      }
      if (is(v)) return y(h, p, v, b);
      if (qr(v)) return w(h, p, v, b);
      xi(h, v);
    }
    return (typeof v == "string" && v !== "") || typeof v == "number"
      ? ((v = "" + v),
        p !== null && p.tag === 6
          ? (n(h, p.sibling), (p = s(p, v)), (p.return = h), (h = p))
          : (n(h, p), (p = Ro(v, h.mode, b)), (p.return = h), (h = p)),
        o(h))
      : n(h, p);
  }
  return x;
}
var Pr = Bf(!0),
  Ff = Bf(!1),
  ha = xn(null),
  fa = null,
  pr = null,
  kc = null;
function Sc() {
  kc = pr = fa = null;
}
function Ec(t) {
  var e = ha.current;
  (se(ha), (t._currentValue = e));
}
function vl(t, e, n) {
  for (; t !== null;) {
    var r = t.alternate;
    if (
      ((t.childLanes & e) !== e
        ? ((t.childLanes |= e), r !== null && (r.childLanes |= e))
        : r !== null && (r.childLanes & e) !== e && (r.childLanes |= e),
      t === n)
    )
      break;
    t = t.return;
  }
}
function xr(t, e) {
  ((fa = t),
    (kc = pr = null),
    (t = t.dependencies),
    t !== null &&
      t.firstContext !== null &&
      (t.lanes & e && (Ve = !0), (t.firstContext = null)));
}
function dt(t) {
  var e = t._currentValue;
  if (kc !== t)
    if (((t = { context: t, memoizedValue: e, next: null }), pr === null)) {
      if (fa === null) throw Error(T(308));
      ((pr = t), (fa.dependencies = { lanes: 0, firstContext: t }));
    } else pr = pr.next = t;
  return e;
}
var An = null;
function Nc(t) {
  An === null ? (An = [t]) : An.push(t);
}
function zf(t, e, n, r) {
  var s = e.interleaved;
  return (
    s === null ? ((n.next = n), Nc(e)) : ((n.next = s.next), (s.next = n)),
    (e.interleaved = n),
    Qt(t, r)
  );
}
function Qt(t, e) {
  t.lanes |= e;
  var n = t.alternate;
  for (n !== null && (n.lanes |= e), n = t, t = t.return; t !== null;)
    ((t.childLanes |= e),
      (n = t.alternate),
      n !== null && (n.childLanes |= e),
      (n = t),
      (t = t.return));
  return n.tag === 3 ? n.stateNode : null;
}
var nn = !1;
function Cc(t) {
  t.updateQueue = {
    baseState: t.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function Wf(t, e) {
  ((t = t.updateQueue),
    e.updateQueue === t &&
      (e.updateQueue = {
        baseState: t.baseState,
        firstBaseUpdate: t.firstBaseUpdate,
        lastBaseUpdate: t.lastBaseUpdate,
        shared: t.shared,
        effects: t.effects,
      }));
}
function qt(t, e) {
  return {
    eventTime: t,
    lane: e,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function pn(t, e, n) {
  var r = t.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), G & 2)) {
    var s = r.pending;
    return (
      s === null ? (e.next = e) : ((e.next = s.next), (s.next = e)),
      (r.pending = e),
      Qt(t, n)
    );
  }
  return (
    (s = r.interleaved),
    s === null ? ((e.next = e), Nc(r)) : ((e.next = s.next), (s.next = e)),
    (r.interleaved = e),
    Qt(t, n)
  );
}
function zi(t, e, n) {
  if (
    ((e = e.updateQueue), e !== null && ((e = e.shared), (n & 4194240) !== 0))
  ) {
    var r = e.lanes;
    ((r &= t.pendingLanes), (n |= r), (e.lanes = n), fc(t, n));
  }
}
function Qu(t, e) {
  var n = t.updateQueue,
    r = t.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var s = null,
      i = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var o = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        (i === null ? (s = i = o) : (i = i.next = o), (n = n.next));
      } while (n !== null);
      i === null ? (s = i = e) : (i = i.next = e);
    } else s = i = e;
    ((n = {
      baseState: r.baseState,
      firstBaseUpdate: s,
      lastBaseUpdate: i,
      shared: r.shared,
      effects: r.effects,
    }),
      (t.updateQueue = n));
    return;
  }
  ((t = n.lastBaseUpdate),
    t === null ? (n.firstBaseUpdate = e) : (t.next = e),
    (n.lastBaseUpdate = e));
}
function pa(t, e, n, r) {
  var s = t.updateQueue;
  nn = !1;
  var i = s.firstBaseUpdate,
    o = s.lastBaseUpdate,
    l = s.shared.pending;
  if (l !== null) {
    s.shared.pending = null;
    var c = l,
      u = c.next;
    ((c.next = null), o === null ? (i = u) : (o.next = u), (o = c));
    var d = t.alternate;
    d !== null &&
      ((d = d.updateQueue),
      (l = d.lastBaseUpdate),
      l !== o &&
        (l === null ? (d.firstBaseUpdate = u) : (l.next = u),
        (d.lastBaseUpdate = c)));
  }
  if (i !== null) {
    var f = s.baseState;
    ((o = 0), (d = u = c = null), (l = i));
    do {
      var m = l.lane,
        g = l.eventTime;
      if ((r & m) === m) {
        d !== null &&
          (d = d.next =
            {
              eventTime: g,
              lane: 0,
              tag: l.tag,
              payload: l.payload,
              callback: l.callback,
              next: null,
            });
        e: {
          var y = t,
            w = l;
          switch (((m = e), (g = n), w.tag)) {
            case 1:
              if (((y = w.payload), typeof y == "function")) {
                f = y.call(g, f, m);
                break e;
              }
              f = y;
              break e;
            case 3:
              y.flags = (y.flags & -65537) | 128;
            case 0:
              if (
                ((y = w.payload),
                (m = typeof y == "function" ? y.call(g, f, m) : y),
                m == null)
              )
                break e;
              f = de({}, f, m);
              break e;
            case 2:
              nn = !0;
          }
        }
        l.callback !== null &&
          l.lane !== 0 &&
          ((t.flags |= 64),
          (m = s.effects),
          m === null ? (s.effects = [l]) : m.push(l));
      } else
        ((g = {
          eventTime: g,
          lane: m,
          tag: l.tag,
          payload: l.payload,
          callback: l.callback,
          next: null,
        }),
          d === null ? ((u = d = g), (c = f)) : (d = d.next = g),
          (o |= m));
      if (((l = l.next), l === null)) {
        if (((l = s.shared.pending), l === null)) break;
        ((m = l),
          (l = m.next),
          (m.next = null),
          (s.lastBaseUpdate = m),
          (s.shared.pending = null));
      }
    } while (!0);
    if (
      (d === null && (c = f),
      (s.baseState = c),
      (s.firstBaseUpdate = u),
      (s.lastBaseUpdate = d),
      (e = s.shared.interleaved),
      e !== null)
    ) {
      s = e;
      do ((o |= s.lane), (s = s.next));
      while (s !== e);
    } else i === null && (s.shared.lanes = 0);
    ((Wn |= o), (t.lanes = o), (t.memoizedState = f));
  }
}
function Yu(t, e, n) {
  if (((t = e.effects), (e.effects = null), t !== null))
    for (e = 0; e < t.length; e++) {
      var r = t[e],
        s = r.callback;
      if (s !== null) {
        if (((r.callback = null), (r = n), typeof s != "function"))
          throw Error(T(191, s));
        s.call(r);
      }
    }
}
var ti = {},
  At = xn(ti),
  Os = xn(ti),
  $s = xn(ti);
function Pn(t) {
  if (t === ti) throw Error(T(174));
  return t;
}
function Tc(t, e) {
  switch ((ne($s, e), ne(Os, t), ne(At, ti), (t = e.nodeType), t)) {
    case 9:
    case 11:
      e = (e = e.documentElement) ? e.namespaceURI : Zo(null, "");
      break;
    default:
      ((t = t === 8 ? e.parentNode : e),
        (e = t.namespaceURI || null),
        (t = t.tagName),
        (e = Zo(e, t)));
  }
  (se(At), ne(At, e));
}
function Ir() {
  (se(At), se(Os), se($s));
}
function Hf(t) {
  Pn($s.current);
  var e = Pn(At.current),
    n = Zo(e, t.type);
  e !== n && (ne(Os, t), ne(At, n));
}
function Rc(t) {
  Os.current === t && (se(At), se(Os));
}
var ce = xn(0);
function ma(t) {
  for (var e = t; e !== null;) {
    if (e.tag === 13) {
      var n = e.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return e;
    } else if (e.tag === 19 && e.memoizedProps.revealOrder !== void 0) {
      if (e.flags & 128) return e;
    } else if (e.child !== null) {
      ((e.child.return = e), (e = e.child));
      continue;
    }
    if (e === t) break;
    for (; e.sibling === null;) {
      if (e.return === null || e.return === t) return null;
      e = e.return;
    }
    ((e.sibling.return = e.return), (e = e.sibling));
  }
  return null;
}
var ko = [];
function Ac() {
  for (var t = 0; t < ko.length; t++)
    ko[t]._workInProgressVersionPrimary = null;
  ko.length = 0;
}
var Wi = Xt.ReactCurrentDispatcher,
  So = Xt.ReactCurrentBatchConfig,
  zn = 0,
  ue = null,
  we = null,
  be = null,
  ga = !1,
  ys = !1,
  Ds = 0,
  My = 0;
function Re() {
  throw Error(T(321));
}
function Pc(t, e) {
  if (e === null) return !1;
  for (var n = 0; n < e.length && n < t.length; n++)
    if (!kt(t[n], e[n])) return !1;
  return !0;
}
function Ic(t, e, n, r, s, i) {
  if (
    ((zn = i),
    (ue = e),
    (e.memoizedState = null),
    (e.updateQueue = null),
    (e.lanes = 0),
    (Wi.current = t === null || t.memoizedState === null ? Wy : Hy),
    (t = n(r, s)),
    ys)
  ) {
    i = 0;
    do {
      if (((ys = !1), (Ds = 0), 25 <= i)) throw Error(T(301));
      ((i += 1),
        (be = we = null),
        (e.updateQueue = null),
        (Wi.current = Vy),
        (t = n(r, s)));
    } while (ys);
  }
  if (
    ((Wi.current = ya),
    (e = we !== null && we.next !== null),
    (zn = 0),
    (be = we = ue = null),
    (ga = !1),
    e)
  )
    throw Error(T(300));
  return t;
}
function Oc() {
  var t = Ds !== 0;
  return ((Ds = 0), t);
}
function Et() {
  var t = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return (be === null ? (ue.memoizedState = be = t) : (be = be.next = t), be);
}
function ht() {
  if (we === null) {
    var t = ue.alternate;
    t = t !== null ? t.memoizedState : null;
  } else t = we.next;
  var e = be === null ? ue.memoizedState : be.next;
  if (e !== null) ((be = e), (we = t));
  else {
    if (t === null) throw Error(T(310));
    ((we = t),
      (t = {
        memoizedState: we.memoizedState,
        baseState: we.baseState,
        baseQueue: we.baseQueue,
        queue: we.queue,
        next: null,
      }),
      be === null ? (ue.memoizedState = be = t) : (be = be.next = t));
  }
  return be;
}
function Ls(t, e) {
  return typeof e == "function" ? e(t) : e;
}
function Eo(t) {
  var e = ht(),
    n = e.queue;
  if (n === null) throw Error(T(311));
  n.lastRenderedReducer = t;
  var r = we,
    s = r.baseQueue,
    i = n.pending;
  if (i !== null) {
    if (s !== null) {
      var o = s.next;
      ((s.next = i.next), (i.next = o));
    }
    ((r.baseQueue = s = i), (n.pending = null));
  }
  if (s !== null) {
    ((i = s.next), (r = r.baseState));
    var l = (o = null),
      c = null,
      u = i;
    do {
      var d = u.lane;
      if ((zn & d) === d)
        (c !== null &&
          (c = c.next =
            {
              lane: 0,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
          (r = u.hasEagerState ? u.eagerState : t(r, u.action)));
      else {
        var f = {
          lane: d,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null,
        };
        (c === null ? ((l = c = f), (o = r)) : (c = c.next = f),
          (ue.lanes |= d),
          (Wn |= d));
      }
      u = u.next;
    } while (u !== null && u !== i);
    (c === null ? (o = r) : (c.next = l),
      kt(r, e.memoizedState) || (Ve = !0),
      (e.memoizedState = r),
      (e.baseState = o),
      (e.baseQueue = c),
      (n.lastRenderedState = r));
  }
  if (((t = n.interleaved), t !== null)) {
    s = t;
    do ((i = s.lane), (ue.lanes |= i), (Wn |= i), (s = s.next));
    while (s !== t);
  } else s === null && (n.lanes = 0);
  return [e.memoizedState, n.dispatch];
}
function No(t) {
  var e = ht(),
    n = e.queue;
  if (n === null) throw Error(T(311));
  n.lastRenderedReducer = t;
  var r = n.dispatch,
    s = n.pending,
    i = e.memoizedState;
  if (s !== null) {
    n.pending = null;
    var o = (s = s.next);
    do ((i = t(i, o.action)), (o = o.next));
    while (o !== s);
    (kt(i, e.memoizedState) || (Ve = !0),
      (e.memoizedState = i),
      e.baseQueue === null && (e.baseState = i),
      (n.lastRenderedState = i));
  }
  return [i, r];
}
function Vf() {}
function Kf(t, e) {
  var n = ue,
    r = ht(),
    s = e(),
    i = !kt(r.memoizedState, s);
  if (
    (i && ((r.memoizedState = s), (Ve = !0)),
    (r = r.queue),
    $c(Jf.bind(null, n, r, t), [t]),
    r.getSnapshot !== e || i || (be !== null && be.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      Us(9, Gf.bind(null, n, r, s, e), void 0, null),
      je === null)
    )
      throw Error(T(349));
    zn & 30 || qf(n, e, s);
  }
  return s;
}
function qf(t, e, n) {
  ((t.flags |= 16384),
    (t = { getSnapshot: e, value: n }),
    (e = ue.updateQueue),
    e === null
      ? ((e = { lastEffect: null, stores: null }),
        (ue.updateQueue = e),
        (e.stores = [t]))
      : ((n = e.stores), n === null ? (e.stores = [t]) : n.push(t)));
}
function Gf(t, e, n, r) {
  ((e.value = n), (e.getSnapshot = r), Qf(e) && Yf(t));
}
function Jf(t, e, n) {
  return n(function () {
    Qf(e) && Yf(t);
  });
}
function Qf(t) {
  var e = t.getSnapshot;
  t = t.value;
  try {
    var n = e();
    return !kt(t, n);
  } catch {
    return !0;
  }
}
function Yf(t) {
  var e = Qt(t, 1);
  e !== null && bt(e, t, 1, -1);
}
function Zu(t) {
  var e = Et();
  return (
    typeof t == "function" && (t = t()),
    (e.memoizedState = e.baseState = t),
    (t = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Ls,
      lastRenderedState: t,
    }),
    (e.queue = t),
    (t = t.dispatch = zy.bind(null, ue, t)),
    [e.memoizedState, t]
  );
}
function Us(t, e, n, r) {
  return (
    (t = { tag: t, create: e, destroy: n, deps: r, next: null }),
    (e = ue.updateQueue),
    e === null
      ? ((e = { lastEffect: null, stores: null }),
        (ue.updateQueue = e),
        (e.lastEffect = t.next = t))
      : ((n = e.lastEffect),
        n === null
          ? (e.lastEffect = t.next = t)
          : ((r = n.next), (n.next = t), (t.next = r), (e.lastEffect = t))),
    t
  );
}
function Zf() {
  return ht().memoizedState;
}
function Hi(t, e, n, r) {
  var s = Et();
  ((ue.flags |= t),
    (s.memoizedState = Us(1 | e, n, void 0, r === void 0 ? null : r)));
}
function Fa(t, e, n, r) {
  var s = ht();
  r = r === void 0 ? null : r;
  var i = void 0;
  if (we !== null) {
    var o = we.memoizedState;
    if (((i = o.destroy), r !== null && Pc(r, o.deps))) {
      s.memoizedState = Us(e, n, i, r);
      return;
    }
  }
  ((ue.flags |= t), (s.memoizedState = Us(1 | e, n, i, r)));
}
function Xu(t, e) {
  return Hi(8390656, 8, t, e);
}
function $c(t, e) {
  return Fa(2048, 8, t, e);
}
function Xf(t, e) {
  return Fa(4, 2, t, e);
}
function ep(t, e) {
  return Fa(4, 4, t, e);
}
function tp(t, e) {
  if (typeof e == "function")
    return (
      (t = t()),
      e(t),
      function () {
        e(null);
      }
    );
  if (e != null)
    return (
      (t = t()),
      (e.current = t),
      function () {
        e.current = null;
      }
    );
}
function np(t, e, n) {
  return (
    (n = n != null ? n.concat([t]) : null),
    Fa(4, 4, tp.bind(null, e, t), n)
  );
}
function Dc() {}
function rp(t, e) {
  var n = ht();
  e = e === void 0 ? null : e;
  var r = n.memoizedState;
  return r !== null && e !== null && Pc(e, r[1])
    ? r[0]
    : ((n.memoizedState = [t, e]), t);
}
function sp(t, e) {
  var n = ht();
  e = e === void 0 ? null : e;
  var r = n.memoizedState;
  return r !== null && e !== null && Pc(e, r[1])
    ? r[0]
    : ((t = t()), (n.memoizedState = [t, e]), t);
}
function ip(t, e, n) {
  return zn & 21
    ? (kt(n, e) || ((n = uf()), (ue.lanes |= n), (Wn |= n), (t.baseState = !0)),
      e)
    : (t.baseState && ((t.baseState = !1), (Ve = !0)), (t.memoizedState = n));
}
function By(t, e) {
  var n = Z;
  ((Z = n !== 0 && 4 > n ? n : 4), t(!0));
  var r = So.transition;
  So.transition = {};
  try {
    (t(!1), e());
  } finally {
    ((Z = n), (So.transition = r));
  }
}
function ap() {
  return ht().memoizedState;
}
function Fy(t, e, n) {
  var r = gn(t);
  if (
    ((n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    op(t))
  )
    lp(e, n);
  else if (((n = zf(t, e, n, r)), n !== null)) {
    var s = De();
    (bt(n, t, r, s), cp(n, e, r));
  }
}
function zy(t, e, n) {
  var r = gn(t),
    s = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (op(t)) lp(e, s);
  else {
    var i = t.alternate;
    if (
      t.lanes === 0 &&
      (i === null || i.lanes === 0) &&
      ((i = e.lastRenderedReducer), i !== null)
    )
      try {
        var o = e.lastRenderedState,
          l = i(o, n);
        if (((s.hasEagerState = !0), (s.eagerState = l), kt(l, o))) {
          var c = e.interleaved;
          (c === null
            ? ((s.next = s), Nc(e))
            : ((s.next = c.next), (c.next = s)),
            (e.interleaved = s));
          return;
        }
      } catch {
      } finally {
      }
    ((n = zf(t, e, s, r)),
      n !== null && ((s = De()), bt(n, t, r, s), cp(n, e, r)));
  }
}
function op(t) {
  var e = t.alternate;
  return t === ue || (e !== null && e === ue);
}
function lp(t, e) {
  ys = ga = !0;
  var n = t.pending;
  (n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
    (t.pending = e));
}
function cp(t, e, n) {
  if (n & 4194240) {
    var r = e.lanes;
    ((r &= t.pendingLanes), (n |= r), (e.lanes = n), fc(t, n));
  }
}
var ya = {
    readContext: dt,
    useCallback: Re,
    useContext: Re,
    useEffect: Re,
    useImperativeHandle: Re,
    useInsertionEffect: Re,
    useLayoutEffect: Re,
    useMemo: Re,
    useReducer: Re,
    useRef: Re,
    useState: Re,
    useDebugValue: Re,
    useDeferredValue: Re,
    useTransition: Re,
    useMutableSource: Re,
    useSyncExternalStore: Re,
    useId: Re,
    unstable_isNewReconciler: !1,
  },
  Wy = {
    readContext: dt,
    useCallback: function (t, e) {
      return ((Et().memoizedState = [t, e === void 0 ? null : e]), t);
    },
    useContext: dt,
    useEffect: Xu,
    useImperativeHandle: function (t, e, n) {
      return (
        (n = n != null ? n.concat([t]) : null),
        Hi(4194308, 4, tp.bind(null, e, t), n)
      );
    },
    useLayoutEffect: function (t, e) {
      return Hi(4194308, 4, t, e);
    },
    useInsertionEffect: function (t, e) {
      return Hi(4, 2, t, e);
    },
    useMemo: function (t, e) {
      var n = Et();
      return (
        (e = e === void 0 ? null : e),
        (t = t()),
        (n.memoizedState = [t, e]),
        t
      );
    },
    useReducer: function (t, e, n) {
      var r = Et();
      return (
        (e = n !== void 0 ? n(e) : e),
        (r.memoizedState = r.baseState = e),
        (t = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: t,
          lastRenderedState: e,
        }),
        (r.queue = t),
        (t = t.dispatch = Fy.bind(null, ue, t)),
        [r.memoizedState, t]
      );
    },
    useRef: function (t) {
      var e = Et();
      return ((t = { current: t }), (e.memoizedState = t));
    },
    useState: Zu,
    useDebugValue: Dc,
    useDeferredValue: function (t) {
      return (Et().memoizedState = t);
    },
    useTransition: function () {
      var t = Zu(!1),
        e = t[0];
      return ((t = By.bind(null, t[1])), (Et().memoizedState = t), [e, t]);
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (t, e, n) {
      var r = ue,
        s = Et();
      if (ae) {
        if (n === void 0) throw Error(T(407));
        n = n();
      } else {
        if (((n = e()), je === null)) throw Error(T(349));
        zn & 30 || qf(r, e, n);
      }
      s.memoizedState = n;
      var i = { value: n, getSnapshot: e };
      return (
        (s.queue = i),
        Xu(Jf.bind(null, r, i, t), [t]),
        (r.flags |= 2048),
        Us(9, Gf.bind(null, r, i, n, e), void 0, null),
        n
      );
    },
    useId: function () {
      var t = Et(),
        e = je.identifierPrefix;
      if (ae) {
        var n = Ht,
          r = Wt;
        ((n = (r & ~(1 << (32 - xt(r) - 1))).toString(32) + n),
          (e = ":" + e + "R" + n),
          (n = Ds++),
          0 < n && (e += "H" + n.toString(32)),
          (e += ":"));
      } else ((n = My++), (e = ":" + e + "r" + n.toString(32) + ":"));
      return (t.memoizedState = e);
    },
    unstable_isNewReconciler: !1,
  },
  Hy = {
    readContext: dt,
    useCallback: rp,
    useContext: dt,
    useEffect: $c,
    useImperativeHandle: np,
    useInsertionEffect: Xf,
    useLayoutEffect: ep,
    useMemo: sp,
    useReducer: Eo,
    useRef: Zf,
    useState: function () {
      return Eo(Ls);
    },
    useDebugValue: Dc,
    useDeferredValue: function (t) {
      var e = ht();
      return ip(e, we.memoizedState, t);
    },
    useTransition: function () {
      var t = Eo(Ls)[0],
        e = ht().memoizedState;
      return [t, e];
    },
    useMutableSource: Vf,
    useSyncExternalStore: Kf,
    useId: ap,
    unstable_isNewReconciler: !1,
  },
  Vy = {
    readContext: dt,
    useCallback: rp,
    useContext: dt,
    useEffect: $c,
    useImperativeHandle: np,
    useInsertionEffect: Xf,
    useLayoutEffect: ep,
    useMemo: sp,
    useReducer: No,
    useRef: Zf,
    useState: function () {
      return No(Ls);
    },
    useDebugValue: Dc,
    useDeferredValue: function (t) {
      var e = ht();
      return we === null ? (e.memoizedState = t) : ip(e, we.memoizedState, t);
    },
    useTransition: function () {
      var t = No(Ls)[0],
        e = ht().memoizedState;
      return [t, e];
    },
    useMutableSource: Vf,
    useSyncExternalStore: Kf,
    useId: ap,
    unstable_isNewReconciler: !1,
  };
function gt(t, e) {
  if (t && t.defaultProps) {
    ((e = de({}, e)), (t = t.defaultProps));
    for (var n in t) e[n] === void 0 && (e[n] = t[n]);
    return e;
  }
  return e;
}
function wl(t, e, n, r) {
  ((e = t.memoizedState),
    (n = n(r, e)),
    (n = n == null ? e : de({}, e, n)),
    (t.memoizedState = n),
    t.lanes === 0 && (t.updateQueue.baseState = n));
}
var za = {
  isMounted: function (t) {
    return (t = t._reactInternals) ? Kn(t) === t : !1;
  },
  enqueueSetState: function (t, e, n) {
    t = t._reactInternals;
    var r = De(),
      s = gn(t),
      i = qt(r, s);
    ((i.payload = e),
      n != null && (i.callback = n),
      (e = pn(t, i, s)),
      e !== null && (bt(e, t, s, r), zi(e, t, s)));
  },
  enqueueReplaceState: function (t, e, n) {
    t = t._reactInternals;
    var r = De(),
      s = gn(t),
      i = qt(r, s);
    ((i.tag = 1),
      (i.payload = e),
      n != null && (i.callback = n),
      (e = pn(t, i, s)),
      e !== null && (bt(e, t, s, r), zi(e, t, s)));
  },
  enqueueForceUpdate: function (t, e) {
    t = t._reactInternals;
    var n = De(),
      r = gn(t),
      s = qt(n, r);
    ((s.tag = 2),
      e != null && (s.callback = e),
      (e = pn(t, s, r)),
      e !== null && (bt(e, t, r, n), zi(e, t, r)));
  },
};
function ed(t, e, n, r, s, i, o) {
  return (
    (t = t.stateNode),
    typeof t.shouldComponentUpdate == "function"
      ? t.shouldComponentUpdate(r, i, o)
      : e.prototype && e.prototype.isPureReactComponent
        ? !Rs(n, r) || !Rs(s, i)
        : !0
  );
}
function up(t, e, n) {
  var r = !1,
    s = wn,
    i = e.contextType;
  return (
    typeof i == "object" && i !== null
      ? (i = dt(i))
      : ((s = Ge(e) ? Bn : Oe.current),
        (r = e.contextTypes),
        (i = (r = r != null) ? Rr(t, s) : wn)),
    (e = new e(n, i)),
    (t.memoizedState = e.state !== null && e.state !== void 0 ? e.state : null),
    (e.updater = za),
    (t.stateNode = e),
    (e._reactInternals = t),
    r &&
      ((t = t.stateNode),
      (t.__reactInternalMemoizedUnmaskedChildContext = s),
      (t.__reactInternalMemoizedMaskedChildContext = i)),
    e
  );
}
function td(t, e, n, r) {
  ((t = e.state),
    typeof e.componentWillReceiveProps == "function" &&
      e.componentWillReceiveProps(n, r),
    typeof e.UNSAFE_componentWillReceiveProps == "function" &&
      e.UNSAFE_componentWillReceiveProps(n, r),
    e.state !== t && za.enqueueReplaceState(e, e.state, null));
}
function _l(t, e, n, r) {
  var s = t.stateNode;
  ((s.props = n), (s.state = t.memoizedState), (s.refs = {}), Cc(t));
  var i = e.contextType;
  (typeof i == "object" && i !== null
    ? (s.context = dt(i))
    : ((i = Ge(e) ? Bn : Oe.current), (s.context = Rr(t, i))),
    (s.state = t.memoizedState),
    (i = e.getDerivedStateFromProps),
    typeof i == "function" && (wl(t, e, i, n), (s.state = t.memoizedState)),
    typeof e.getDerivedStateFromProps == "function" ||
      typeof s.getSnapshotBeforeUpdate == "function" ||
      (typeof s.UNSAFE_componentWillMount != "function" &&
        typeof s.componentWillMount != "function") ||
      ((e = s.state),
      typeof s.componentWillMount == "function" && s.componentWillMount(),
      typeof s.UNSAFE_componentWillMount == "function" &&
        s.UNSAFE_componentWillMount(),
      e !== s.state && za.enqueueReplaceState(s, s.state, null),
      pa(t, n, s, r),
      (s.state = t.memoizedState)),
    typeof s.componentDidMount == "function" && (t.flags |= 4194308));
}
function Or(t, e) {
  try {
    var n = "",
      r = e;
    do ((n += wg(r)), (r = r.return));
    while (r);
    var s = n;
  } catch (i) {
    s =
      `
Error generating stack: ` +
      i.message +
      `
` +
      i.stack;
  }
  return { value: t, source: e, stack: s, digest: null };
}
function Co(t, e, n) {
  return { value: t, source: null, stack: n ?? null, digest: e ?? null };
}
function xl(t, e) {
  try {
    console.error(e.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var Ky = typeof WeakMap == "function" ? WeakMap : Map;
function dp(t, e, n) {
  ((n = qt(-1, n)), (n.tag = 3), (n.payload = { element: null }));
  var r = e.value;
  return (
    (n.callback = function () {
      (wa || ((wa = !0), (Al = r)), xl(t, e));
    }),
    n
  );
}
function hp(t, e, n) {
  ((n = qt(-1, n)), (n.tag = 3));
  var r = t.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var s = e.value;
    ((n.payload = function () {
      return r(s);
    }),
      (n.callback = function () {
        xl(t, e);
      }));
  }
  var i = t.stateNode;
  return (
    i !== null &&
      typeof i.componentDidCatch == "function" &&
      (n.callback = function () {
        (xl(t, e),
          typeof r != "function" &&
            (mn === null ? (mn = new Set([this])) : mn.add(this)));
        var o = e.stack;
        this.componentDidCatch(e.value, {
          componentStack: o !== null ? o : "",
        });
      }),
    n
  );
}
function nd(t, e, n) {
  var r = t.pingCache;
  if (r === null) {
    r = t.pingCache = new Ky();
    var s = new Set();
    r.set(e, s);
  } else ((s = r.get(e)), s === void 0 && ((s = new Set()), r.set(e, s)));
  s.has(n) || (s.add(n), (t = av.bind(null, t, e, n)), e.then(t, t));
}
function rd(t) {
  do {
    var e;
    if (
      ((e = t.tag === 13) &&
        ((e = t.memoizedState), (e = e !== null ? e.dehydrated !== null : !0)),
      e)
    )
      return t;
    t = t.return;
  } while (t !== null);
  return null;
}
function sd(t, e, n, r, s) {
  return t.mode & 1
    ? ((t.flags |= 65536), (t.lanes = s), t)
    : (t === e
        ? (t.flags |= 65536)
        : ((t.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((e = qt(-1, 1)), (e.tag = 2), pn(n, e, 1))),
          (n.lanes |= 1)),
      t);
}
var qy = Xt.ReactCurrentOwner,
  Ve = !1;
function $e(t, e, n, r) {
  e.child = t === null ? Ff(e, null, n, r) : Pr(e, t.child, n, r);
}
function id(t, e, n, r, s) {
  n = n.render;
  var i = e.ref;
  return (
    xr(e, s),
    (r = Ic(t, e, n, r, i, s)),
    (n = Oc()),
    t !== null && !Ve
      ? ((e.updateQueue = t.updateQueue),
        (e.flags &= -2053),
        (t.lanes &= ~s),
        Yt(t, e, s))
      : (ae && n && xc(e), (e.flags |= 1), $e(t, e, r, s), e.child)
  );
}
function ad(t, e, n, r, s) {
  if (t === null) {
    var i = n.type;
    return typeof i == "function" &&
      !Hc(i) &&
      i.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((e.tag = 15), (e.type = i), fp(t, e, i, r, s))
      : ((t = Gi(n.type, null, r, e, e.mode, s)),
        (t.ref = e.ref),
        (t.return = e),
        (e.child = t));
  }
  if (((i = t.child), !(t.lanes & s))) {
    var o = i.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : Rs), n(o, r) && t.ref === e.ref)
    )
      return Yt(t, e, s);
  }
  return (
    (e.flags |= 1),
    (t = yn(i, r)),
    (t.ref = e.ref),
    (t.return = e),
    (e.child = t)
  );
}
function fp(t, e, n, r, s) {
  if (t !== null) {
    var i = t.memoizedProps;
    if (Rs(i, r) && t.ref === e.ref)
      if (((Ve = !1), (e.pendingProps = r = i), (t.lanes & s) !== 0))
        t.flags & 131072 && (Ve = !0);
      else return ((e.lanes = t.lanes), Yt(t, e, s));
  }
  return bl(t, e, n, r, s);
}
function pp(t, e, n) {
  var r = e.pendingProps,
    s = r.children,
    i = t !== null ? t.memoizedState : null;
  if (r.mode === "hidden")
    if (!(e.mode & 1))
      ((e.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        ne(gr, Ze),
        (Ze |= n));
    else {
      if (!(n & 1073741824))
        return (
          (t = i !== null ? i.baseLanes | n : n),
          (e.lanes = e.childLanes = 1073741824),
          (e.memoizedState = {
            baseLanes: t,
            cachePool: null,
            transitions: null,
          }),
          (e.updateQueue = null),
          ne(gr, Ze),
          (Ze |= t),
          null
        );
      ((e.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = i !== null ? i.baseLanes : n),
        ne(gr, Ze),
        (Ze |= r));
    }
  else
    (i !== null ? ((r = i.baseLanes | n), (e.memoizedState = null)) : (r = n),
      ne(gr, Ze),
      (Ze |= r));
  return ($e(t, e, s, n), e.child);
}
function mp(t, e) {
  var n = e.ref;
  ((t === null && n !== null) || (t !== null && t.ref !== n)) &&
    ((e.flags |= 512), (e.flags |= 2097152));
}
function bl(t, e, n, r, s) {
  var i = Ge(n) ? Bn : Oe.current;
  return (
    (i = Rr(e, i)),
    xr(e, s),
    (n = Ic(t, e, n, r, i, s)),
    (r = Oc()),
    t !== null && !Ve
      ? ((e.updateQueue = t.updateQueue),
        (e.flags &= -2053),
        (t.lanes &= ~s),
        Yt(t, e, s))
      : (ae && r && xc(e), (e.flags |= 1), $e(t, e, n, s), e.child)
  );
}
function od(t, e, n, r, s) {
  if (Ge(n)) {
    var i = !0;
    ca(e);
  } else i = !1;
  if ((xr(e, s), e.stateNode === null))
    (Vi(t, e), up(e, n, r), _l(e, n, r, s), (r = !0));
  else if (t === null) {
    var o = e.stateNode,
      l = e.memoizedProps;
    o.props = l;
    var c = o.context,
      u = n.contextType;
    typeof u == "object" && u !== null
      ? (u = dt(u))
      : ((u = Ge(n) ? Bn : Oe.current), (u = Rr(e, u)));
    var d = n.getDerivedStateFromProps,
      f =
        typeof d == "function" ||
        typeof o.getSnapshotBeforeUpdate == "function";
    (f ||
      (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
        typeof o.componentWillReceiveProps != "function") ||
      ((l !== r || c !== u) && td(e, o, r, u)),
      (nn = !1));
    var m = e.memoizedState;
    ((o.state = m),
      pa(e, r, o, s),
      (c = e.memoizedState),
      l !== r || m !== c || qe.current || nn
        ? (typeof d == "function" && (wl(e, n, d, r), (c = e.memoizedState)),
          (l = nn || ed(e, n, l, r, m, c, u))
            ? (f ||
                (typeof o.UNSAFE_componentWillMount != "function" &&
                  typeof o.componentWillMount != "function") ||
                (typeof o.componentWillMount == "function" &&
                  o.componentWillMount(),
                typeof o.UNSAFE_componentWillMount == "function" &&
                  o.UNSAFE_componentWillMount()),
              typeof o.componentDidMount == "function" && (e.flags |= 4194308))
            : (typeof o.componentDidMount == "function" && (e.flags |= 4194308),
              (e.memoizedProps = r),
              (e.memoizedState = c)),
          (o.props = r),
          (o.state = c),
          (o.context = u),
          (r = l))
        : (typeof o.componentDidMount == "function" && (e.flags |= 4194308),
          (r = !1)));
  } else {
    ((o = e.stateNode),
      Wf(t, e),
      (l = e.memoizedProps),
      (u = e.type === e.elementType ? l : gt(e.type, l)),
      (o.props = u),
      (f = e.pendingProps),
      (m = o.context),
      (c = n.contextType),
      typeof c == "object" && c !== null
        ? (c = dt(c))
        : ((c = Ge(n) ? Bn : Oe.current), (c = Rr(e, c))));
    var g = n.getDerivedStateFromProps;
    ((d =
      typeof g == "function" ||
      typeof o.getSnapshotBeforeUpdate == "function") ||
      (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
        typeof o.componentWillReceiveProps != "function") ||
      ((l !== f || m !== c) && td(e, o, r, c)),
      (nn = !1),
      (m = e.memoizedState),
      (o.state = m),
      pa(e, r, o, s));
    var y = e.memoizedState;
    l !== f || m !== y || qe.current || nn
      ? (typeof g == "function" && (wl(e, n, g, r), (y = e.memoizedState)),
        (u = nn || ed(e, n, u, r, m, y, c) || !1)
          ? (d ||
              (typeof o.UNSAFE_componentWillUpdate != "function" &&
                typeof o.componentWillUpdate != "function") ||
              (typeof o.componentWillUpdate == "function" &&
                o.componentWillUpdate(r, y, c),
              typeof o.UNSAFE_componentWillUpdate == "function" &&
                o.UNSAFE_componentWillUpdate(r, y, c)),
            typeof o.componentDidUpdate == "function" && (e.flags |= 4),
            typeof o.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024))
          : (typeof o.componentDidUpdate != "function" ||
              (l === t.memoizedProps && m === t.memoizedState) ||
              (e.flags |= 4),
            typeof o.getSnapshotBeforeUpdate != "function" ||
              (l === t.memoizedProps && m === t.memoizedState) ||
              (e.flags |= 1024),
            (e.memoizedProps = r),
            (e.memoizedState = y)),
        (o.props = r),
        (o.state = y),
        (o.context = c),
        (r = u))
      : (typeof o.componentDidUpdate != "function" ||
          (l === t.memoizedProps && m === t.memoizedState) ||
          (e.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" ||
          (l === t.memoizedProps && m === t.memoizedState) ||
          (e.flags |= 1024),
        (r = !1));
  }
  return jl(t, e, n, r, i, s);
}
function jl(t, e, n, r, s, i) {
  mp(t, e);
  var o = (e.flags & 128) !== 0;
  if (!r && !o) return (s && Ku(e, n, !1), Yt(t, e, i));
  ((r = e.stateNode), (qy.current = e));
  var l =
    o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (e.flags |= 1),
    t !== null && o
      ? ((e.child = Pr(e, t.child, null, i)), (e.child = Pr(e, null, l, i)))
      : $e(t, e, l, i),
    (e.memoizedState = r.state),
    s && Ku(e, n, !0),
    e.child
  );
}
function gp(t) {
  var e = t.stateNode;
  (e.pendingContext
    ? Vu(t, e.pendingContext, e.pendingContext !== e.context)
    : e.context && Vu(t, e.context, !1),
    Tc(t, e.containerInfo));
}
function ld(t, e, n, r, s) {
  return (Ar(), jc(s), (e.flags |= 256), $e(t, e, n, r), e.child);
}
var kl = { dehydrated: null, treeContext: null, retryLane: 0 };
function Sl(t) {
  return { baseLanes: t, cachePool: null, transitions: null };
}
function yp(t, e, n) {
  var r = e.pendingProps,
    s = ce.current,
    i = !1,
    o = (e.flags & 128) !== 0,
    l;
  if (
    ((l = o) ||
      (l = t !== null && t.memoizedState === null ? !1 : (s & 2) !== 0),
    l
      ? ((i = !0), (e.flags &= -129))
      : (t === null || t.memoizedState !== null) && (s |= 1),
    ne(ce, s & 1),
    t === null)
  )
    return (
      yl(e),
      (t = e.memoizedState),
      t !== null && ((t = t.dehydrated), t !== null)
        ? (e.mode & 1
            ? t.data === "$!"
              ? (e.lanes = 8)
              : (e.lanes = 1073741824)
            : (e.lanes = 1),
          null)
        : ((o = r.children),
          (t = r.fallback),
          i
            ? ((r = e.mode),
              (i = e.child),
              (o = { mode: "hidden", children: o }),
              !(r & 1) && i !== null
                ? ((i.childLanes = 0), (i.pendingProps = o))
                : (i = Va(o, r, 0, null)),
              (t = Un(t, r, n, null)),
              (i.return = e),
              (t.return = e),
              (i.sibling = t),
              (e.child = i),
              (e.child.memoizedState = Sl(n)),
              (e.memoizedState = kl),
              t)
            : Lc(e, o))
    );
  if (((s = t.memoizedState), s !== null && ((l = s.dehydrated), l !== null)))
    return Gy(t, e, o, r, l, s, n);
  if (i) {
    ((i = r.fallback), (o = e.mode), (s = t.child), (l = s.sibling));
    var c = { mode: "hidden", children: r.children };
    return (
      !(o & 1) && e.child !== s
        ? ((r = e.child),
          (r.childLanes = 0),
          (r.pendingProps = c),
          (e.deletions = null))
        : ((r = yn(s, c)), (r.subtreeFlags = s.subtreeFlags & 14680064)),
      l !== null ? (i = yn(l, i)) : ((i = Un(i, o, n, null)), (i.flags |= 2)),
      (i.return = e),
      (r.return = e),
      (r.sibling = i),
      (e.child = r),
      (r = i),
      (i = e.child),
      (o = t.child.memoizedState),
      (o =
        o === null
          ? Sl(n)
          : {
              baseLanes: o.baseLanes | n,
              cachePool: null,
              transitions: o.transitions,
            }),
      (i.memoizedState = o),
      (i.childLanes = t.childLanes & ~n),
      (e.memoizedState = kl),
      r
    );
  }
  return (
    (i = t.child),
    (t = i.sibling),
    (r = yn(i, { mode: "visible", children: r.children })),
    !(e.mode & 1) && (r.lanes = n),
    (r.return = e),
    (r.sibling = null),
    t !== null &&
      ((n = e.deletions),
      n === null ? ((e.deletions = [t]), (e.flags |= 16)) : n.push(t)),
    (e.child = r),
    (e.memoizedState = null),
    r
  );
}
function Lc(t, e) {
  return (
    (e = Va({ mode: "visible", children: e }, t.mode, 0, null)),
    (e.return = t),
    (t.child = e)
  );
}
function bi(t, e, n, r) {
  return (
    r !== null && jc(r),
    Pr(e, t.child, null, n),
    (t = Lc(e, e.pendingProps.children)),
    (t.flags |= 2),
    (e.memoizedState = null),
    t
  );
}
function Gy(t, e, n, r, s, i, o) {
  if (n)
    return e.flags & 256
      ? ((e.flags &= -257), (r = Co(Error(T(422)))), bi(t, e, o, r))
      : e.memoizedState !== null
        ? ((e.child = t.child), (e.flags |= 128), null)
        : ((i = r.fallback),
          (s = e.mode),
          (r = Va({ mode: "visible", children: r.children }, s, 0, null)),
          (i = Un(i, s, o, null)),
          (i.flags |= 2),
          (r.return = e),
          (i.return = e),
          (r.sibling = i),
          (e.child = r),
          e.mode & 1 && Pr(e, t.child, null, o),
          (e.child.memoizedState = Sl(o)),
          (e.memoizedState = kl),
          i);
  if (!(e.mode & 1)) return bi(t, e, o, null);
  if (s.data === "$!") {
    if (((r = s.nextSibling && s.nextSibling.dataset), r)) var l = r.dgst;
    return (
      (r = l),
      (i = Error(T(419))),
      (r = Co(i, r, void 0)),
      bi(t, e, o, r)
    );
  }
  if (((l = (o & t.childLanes) !== 0), Ve || l)) {
    if (((r = je), r !== null)) {
      switch (o & -o) {
        case 4:
          s = 2;
          break;
        case 16:
          s = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          s = 32;
          break;
        case 536870912:
          s = 268435456;
          break;
        default:
          s = 0;
      }
      ((s = s & (r.suspendedLanes | o) ? 0 : s),
        s !== 0 &&
          s !== i.retryLane &&
          ((i.retryLane = s), Qt(t, s), bt(r, t, s, -1)));
    }
    return (Wc(), (r = Co(Error(T(421)))), bi(t, e, o, r));
  }
  return s.data === "$?"
    ? ((e.flags |= 128),
      (e.child = t.child),
      (e = ov.bind(null, t)),
      (s._reactRetry = e),
      null)
    : ((t = i.treeContext),
      (et = fn(s.nextSibling)),
      (tt = e),
      (ae = !0),
      (wt = null),
      t !== null &&
        ((ot[lt++] = Wt),
        (ot[lt++] = Ht),
        (ot[lt++] = Fn),
        (Wt = t.id),
        (Ht = t.overflow),
        (Fn = e)),
      (e = Lc(e, r.children)),
      (e.flags |= 4096),
      e);
}
function cd(t, e, n) {
  t.lanes |= e;
  var r = t.alternate;
  (r !== null && (r.lanes |= e), vl(t.return, e, n));
}
function To(t, e, n, r, s) {
  var i = t.memoizedState;
  i === null
    ? (t.memoizedState = {
        isBackwards: e,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: s,
      })
    : ((i.isBackwards = e),
      (i.rendering = null),
      (i.renderingStartTime = 0),
      (i.last = r),
      (i.tail = n),
      (i.tailMode = s));
}
function vp(t, e, n) {
  var r = e.pendingProps,
    s = r.revealOrder,
    i = r.tail;
  if (($e(t, e, r.children, n), (r = ce.current), r & 2))
    ((r = (r & 1) | 2), (e.flags |= 128));
  else {
    if (t !== null && t.flags & 128)
      e: for (t = e.child; t !== null;) {
        if (t.tag === 13) t.memoizedState !== null && cd(t, n, e);
        else if (t.tag === 19) cd(t, n, e);
        else if (t.child !== null) {
          ((t.child.return = t), (t = t.child));
          continue;
        }
        if (t === e) break e;
        for (; t.sibling === null;) {
          if (t.return === null || t.return === e) break e;
          t = t.return;
        }
        ((t.sibling.return = t.return), (t = t.sibling));
      }
    r &= 1;
  }
  if ((ne(ce, r), !(e.mode & 1))) e.memoizedState = null;
  else
    switch (s) {
      case "forwards":
        for (n = e.child, s = null; n !== null;)
          ((t = n.alternate),
            t !== null && ma(t) === null && (s = n),
            (n = n.sibling));
        ((n = s),
          n === null
            ? ((s = e.child), (e.child = null))
            : ((s = n.sibling), (n.sibling = null)),
          To(e, !1, s, n, i));
        break;
      case "backwards":
        for (n = null, s = e.child, e.child = null; s !== null;) {
          if (((t = s.alternate), t !== null && ma(t) === null)) {
            e.child = s;
            break;
          }
          ((t = s.sibling), (s.sibling = n), (n = s), (s = t));
        }
        To(e, !0, n, null, i);
        break;
      case "together":
        To(e, !1, null, null, void 0);
        break;
      default:
        e.memoizedState = null;
    }
  return e.child;
}
function Vi(t, e) {
  !(e.mode & 1) &&
    t !== null &&
    ((t.alternate = null), (e.alternate = null), (e.flags |= 2));
}
function Yt(t, e, n) {
  if (
    (t !== null && (e.dependencies = t.dependencies),
    (Wn |= e.lanes),
    !(n & e.childLanes))
  )
    return null;
  if (t !== null && e.child !== t.child) throw Error(T(153));
  if (e.child !== null) {
    for (
      t = e.child, n = yn(t, t.pendingProps), e.child = n, n.return = e;
      t.sibling !== null;
    )
      ((t = t.sibling),
        (n = n.sibling = yn(t, t.pendingProps)),
        (n.return = e));
    n.sibling = null;
  }
  return e.child;
}
function Jy(t, e, n) {
  switch (e.tag) {
    case 3:
      (gp(e), Ar());
      break;
    case 5:
      Hf(e);
      break;
    case 1:
      Ge(e.type) && ca(e);
      break;
    case 4:
      Tc(e, e.stateNode.containerInfo);
      break;
    case 10:
      var r = e.type._context,
        s = e.memoizedProps.value;
      (ne(ha, r._currentValue), (r._currentValue = s));
      break;
    case 13:
      if (((r = e.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (ne(ce, ce.current & 1), (e.flags |= 128), null)
          : n & e.child.childLanes
            ? yp(t, e, n)
            : (ne(ce, ce.current & 1),
              (t = Yt(t, e, n)),
              t !== null ? t.sibling : null);
      ne(ce, ce.current & 1);
      break;
    case 19:
      if (((r = (n & e.childLanes) !== 0), t.flags & 128)) {
        if (r) return vp(t, e, n);
        e.flags |= 128;
      }
      if (
        ((s = e.memoizedState),
        s !== null &&
          ((s.rendering = null), (s.tail = null), (s.lastEffect = null)),
        ne(ce, ce.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return ((e.lanes = 0), pp(t, e, n));
  }
  return Yt(t, e, n);
}
var wp, El, _p, xp;
wp = function (t, e) {
  for (var n = e.child; n !== null;) {
    if (n.tag === 5 || n.tag === 6) t.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      ((n.child.return = n), (n = n.child));
      continue;
    }
    if (n === e) break;
    for (; n.sibling === null;) {
      if (n.return === null || n.return === e) return;
      n = n.return;
    }
    ((n.sibling.return = n.return), (n = n.sibling));
  }
};
El = function () {};
_p = function (t, e, n, r) {
  var s = t.memoizedProps;
  if (s !== r) {
    ((t = e.stateNode), Pn(At.current));
    var i = null;
    switch (n) {
      case "input":
        ((s = Go(t, s)), (r = Go(t, r)), (i = []));
        break;
      case "select":
        ((s = de({}, s, { value: void 0 })),
          (r = de({}, r, { value: void 0 })),
          (i = []));
        break;
      case "textarea":
        ((s = Yo(t, s)), (r = Yo(t, r)), (i = []));
        break;
      default:
        typeof s.onClick != "function" &&
          typeof r.onClick == "function" &&
          (t.onclick = oa);
    }
    Xo(n, r);
    var o;
    n = null;
    for (u in s)
      if (!r.hasOwnProperty(u) && s.hasOwnProperty(u) && s[u] != null)
        if (u === "style") {
          var l = s[u];
          for (o in l) l.hasOwnProperty(o) && (n || (n = {}), (n[o] = ""));
        } else
          u !== "dangerouslySetInnerHTML" &&
            u !== "children" &&
            u !== "suppressContentEditableWarning" &&
            u !== "suppressHydrationWarning" &&
            u !== "autoFocus" &&
            (js.hasOwnProperty(u)
              ? i || (i = [])
              : (i = i || []).push(u, null));
    for (u in r) {
      var c = r[u];
      if (
        ((l = s != null ? s[u] : void 0),
        r.hasOwnProperty(u) && c !== l && (c != null || l != null))
      )
        if (u === "style")
          if (l) {
            for (o in l)
              !l.hasOwnProperty(o) ||
                (c && c.hasOwnProperty(o)) ||
                (n || (n = {}), (n[o] = ""));
            for (o in c)
              c.hasOwnProperty(o) &&
                l[o] !== c[o] &&
                (n || (n = {}), (n[o] = c[o]));
          } else (n || (i || (i = []), i.push(u, n)), (n = c));
        else
          u === "dangerouslySetInnerHTML"
            ? ((c = c ? c.__html : void 0),
              (l = l ? l.__html : void 0),
              c != null && l !== c && (i = i || []).push(u, c))
            : u === "children"
              ? (typeof c != "string" && typeof c != "number") ||
                (i = i || []).push(u, "" + c)
              : u !== "suppressContentEditableWarning" &&
                u !== "suppressHydrationWarning" &&
                (js.hasOwnProperty(u)
                  ? (c != null && u === "onScroll" && re("scroll", t),
                    i || l === c || (i = []))
                  : (i = i || []).push(u, c));
    }
    n && (i = i || []).push("style", n);
    var u = i;
    (e.updateQueue = u) && (e.flags |= 4);
  }
};
xp = function (t, e, n, r) {
  n !== r && (e.flags |= 4);
};
function Xr(t, e) {
  if (!ae)
    switch (t.tailMode) {
      case "hidden":
        e = t.tail;
        for (var n = null; e !== null;)
          (e.alternate !== null && (n = e), (e = e.sibling));
        n === null ? (t.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = t.tail;
        for (var r = null; n !== null;)
          (n.alternate !== null && (r = n), (n = n.sibling));
        r === null
          ? e || t.tail === null
            ? (t.tail = null)
            : (t.tail.sibling = null)
          : (r.sibling = null);
    }
}
function Ae(t) {
  var e = t.alternate !== null && t.alternate.child === t.child,
    n = 0,
    r = 0;
  if (e)
    for (var s = t.child; s !== null;)
      ((n |= s.lanes | s.childLanes),
        (r |= s.subtreeFlags & 14680064),
        (r |= s.flags & 14680064),
        (s.return = t),
        (s = s.sibling));
  else
    for (s = t.child; s !== null;)
      ((n |= s.lanes | s.childLanes),
        (r |= s.subtreeFlags),
        (r |= s.flags),
        (s.return = t),
        (s = s.sibling));
  return ((t.subtreeFlags |= r), (t.childLanes = n), e);
}
function Qy(t, e, n) {
  var r = e.pendingProps;
  switch ((bc(e), e.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return (Ae(e), null);
    case 1:
      return (Ge(e.type) && la(), Ae(e), null);
    case 3:
      return (
        (r = e.stateNode),
        Ir(),
        se(qe),
        se(Oe),
        Ac(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (t === null || t.child === null) &&
          (_i(e)
            ? (e.flags |= 4)
            : t === null ||
              (t.memoizedState.isDehydrated && !(e.flags & 256)) ||
              ((e.flags |= 1024), wt !== null && (Ol(wt), (wt = null)))),
        El(t, e),
        Ae(e),
        null
      );
    case 5:
      Rc(e);
      var s = Pn($s.current);
      if (((n = e.type), t !== null && e.stateNode != null))
        (_p(t, e, n, r, s),
          t.ref !== e.ref && ((e.flags |= 512), (e.flags |= 2097152)));
      else {
        if (!r) {
          if (e.stateNode === null) throw Error(T(166));
          return (Ae(e), null);
        }
        if (((t = Pn(At.current)), _i(e))) {
          ((r = e.stateNode), (n = e.type));
          var i = e.memoizedProps;
          switch (((r[Tt] = e), (r[Is] = i), (t = (e.mode & 1) !== 0), n)) {
            case "dialog":
              (re("cancel", r), re("close", r));
              break;
            case "iframe":
            case "object":
            case "embed":
              re("load", r);
              break;
            case "video":
            case "audio":
              for (s = 0; s < os.length; s++) re(os[s], r);
              break;
            case "source":
              re("error", r);
              break;
            case "img":
            case "image":
            case "link":
              (re("error", r), re("load", r));
              break;
            case "details":
              re("toggle", r);
              break;
            case "input":
              (vu(r, i), re("invalid", r));
              break;
            case "select":
              ((r._wrapperState = { wasMultiple: !!i.multiple }),
                re("invalid", r));
              break;
            case "textarea":
              (_u(r, i), re("invalid", r));
          }
          (Xo(n, i), (s = null));
          for (var o in i)
            if (i.hasOwnProperty(o)) {
              var l = i[o];
              o === "children"
                ? typeof l == "string"
                  ? r.textContent !== l &&
                    (i.suppressHydrationWarning !== !0 &&
                      wi(r.textContent, l, t),
                    (s = ["children", l]))
                  : typeof l == "number" &&
                    r.textContent !== "" + l &&
                    (i.suppressHydrationWarning !== !0 &&
                      wi(r.textContent, l, t),
                    (s = ["children", "" + l]))
                : js.hasOwnProperty(o) &&
                  l != null &&
                  o === "onScroll" &&
                  re("scroll", r);
            }
          switch (n) {
            case "input":
              (di(r), wu(r, i, !0));
              break;
            case "textarea":
              (di(r), xu(r));
              break;
            case "select":
            case "option":
              break;
            default:
              typeof i.onClick == "function" && (r.onclick = oa);
          }
          ((r = s), (e.updateQueue = r), r !== null && (e.flags |= 4));
        } else {
          ((o = s.nodeType === 9 ? s : s.ownerDocument),
            t === "http://www.w3.org/1999/xhtml" && (t = Gh(n)),
            t === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((t = o.createElement("div")),
                  (t.innerHTML = "<script><\/script>"),
                  (t = t.removeChild(t.firstChild)))
                : typeof r.is == "string"
                  ? (t = o.createElement(n, { is: r.is }))
                  : ((t = o.createElement(n)),
                    n === "select" &&
                      ((o = t),
                      r.multiple
                        ? (o.multiple = !0)
                        : r.size && (o.size = r.size)))
              : (t = o.createElementNS(t, n)),
            (t[Tt] = e),
            (t[Is] = r),
            wp(t, e, !1, !1),
            (e.stateNode = t));
          e: {
            switch (((o = el(n, r)), n)) {
              case "dialog":
                (re("cancel", t), re("close", t), (s = r));
                break;
              case "iframe":
              case "object":
              case "embed":
                (re("load", t), (s = r));
                break;
              case "video":
              case "audio":
                for (s = 0; s < os.length; s++) re(os[s], t);
                s = r;
                break;
              case "source":
                (re("error", t), (s = r));
                break;
              case "img":
              case "image":
              case "link":
                (re("error", t), re("load", t), (s = r));
                break;
              case "details":
                (re("toggle", t), (s = r));
                break;
              case "input":
                (vu(t, r), (s = Go(t, r)), re("invalid", t));
                break;
              case "option":
                s = r;
                break;
              case "select":
                ((t._wrapperState = { wasMultiple: !!r.multiple }),
                  (s = de({}, r, { value: void 0 })),
                  re("invalid", t));
                break;
              case "textarea":
                (_u(t, r), (s = Yo(t, r)), re("invalid", t));
                break;
              default:
                s = r;
            }
            (Xo(n, s), (l = s));
            for (i in l)
              if (l.hasOwnProperty(i)) {
                var c = l[i];
                i === "style"
                  ? Yh(t, c)
                  : i === "dangerouslySetInnerHTML"
                    ? ((c = c ? c.__html : void 0), c != null && Jh(t, c))
                    : i === "children"
                      ? typeof c == "string"
                        ? (n !== "textarea" || c !== "") && ks(t, c)
                        : typeof c == "number" && ks(t, "" + c)
                      : i !== "suppressContentEditableWarning" &&
                        i !== "suppressHydrationWarning" &&
                        i !== "autoFocus" &&
                        (js.hasOwnProperty(i)
                          ? c != null && i === "onScroll" && re("scroll", t)
                          : c != null && oc(t, i, c, o));
              }
            switch (n) {
              case "input":
                (di(t), wu(t, r, !1));
                break;
              case "textarea":
                (di(t), xu(t));
                break;
              case "option":
                r.value != null && t.setAttribute("value", "" + vn(r.value));
                break;
              case "select":
                ((t.multiple = !!r.multiple),
                  (i = r.value),
                  i != null
                    ? yr(t, !!r.multiple, i, !1)
                    : r.defaultValue != null &&
                      yr(t, !!r.multiple, r.defaultValue, !0));
                break;
              default:
                typeof s.onClick == "function" && (t.onclick = oa);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (e.flags |= 4);
        }
        e.ref !== null && ((e.flags |= 512), (e.flags |= 2097152));
      }
      return (Ae(e), null);
    case 6:
      if (t && e.stateNode != null) xp(t, e, t.memoizedProps, r);
      else {
        if (typeof r != "string" && e.stateNode === null) throw Error(T(166));
        if (((n = Pn($s.current)), Pn(At.current), _i(e))) {
          if (
            ((r = e.stateNode),
            (n = e.memoizedProps),
            (r[Tt] = e),
            (i = r.nodeValue !== n) && ((t = tt), t !== null))
          )
            switch (t.tag) {
              case 3:
                wi(r.nodeValue, n, (t.mode & 1) !== 0);
                break;
              case 5:
                t.memoizedProps.suppressHydrationWarning !== !0 &&
                  wi(r.nodeValue, n, (t.mode & 1) !== 0);
            }
          i && (e.flags |= 4);
        } else
          ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[Tt] = e),
            (e.stateNode = r));
      }
      return (Ae(e), null);
    case 13:
      if (
        (se(ce),
        (r = e.memoizedState),
        t === null ||
          (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
      ) {
        if (ae && et !== null && e.mode & 1 && !(e.flags & 128))
          (Mf(), Ar(), (e.flags |= 98560), (i = !1));
        else if (((i = _i(e)), r !== null && r.dehydrated !== null)) {
          if (t === null) {
            if (!i) throw Error(T(318));
            if (
              ((i = e.memoizedState),
              (i = i !== null ? i.dehydrated : null),
              !i)
            )
              throw Error(T(317));
            i[Tt] = e;
          } else
            (Ar(),
              !(e.flags & 128) && (e.memoizedState = null),
              (e.flags |= 4));
          (Ae(e), (i = !1));
        } else (wt !== null && (Ol(wt), (wt = null)), (i = !0));
        if (!i) return e.flags & 65536 ? e : null;
      }
      return e.flags & 128
        ? ((e.lanes = n), e)
        : ((r = r !== null),
          r !== (t !== null && t.memoizedState !== null) &&
            r &&
            ((e.child.flags |= 8192),
            e.mode & 1 &&
              (t === null || ce.current & 1 ? _e === 0 && (_e = 3) : Wc())),
          e.updateQueue !== null && (e.flags |= 4),
          Ae(e),
          null);
    case 4:
      return (
        Ir(),
        El(t, e),
        t === null && As(e.stateNode.containerInfo),
        Ae(e),
        null
      );
    case 10:
      return (Ec(e.type._context), Ae(e), null);
    case 17:
      return (Ge(e.type) && la(), Ae(e), null);
    case 19:
      if ((se(ce), (i = e.memoizedState), i === null)) return (Ae(e), null);
      if (((r = (e.flags & 128) !== 0), (o = i.rendering), o === null))
        if (r) Xr(i, !1);
        else {
          if (_e !== 0 || (t !== null && t.flags & 128))
            for (t = e.child; t !== null;) {
              if (((o = ma(t)), o !== null)) {
                for (
                  e.flags |= 128,
                    Xr(i, !1),
                    r = o.updateQueue,
                    r !== null && ((e.updateQueue = r), (e.flags |= 4)),
                    e.subtreeFlags = 0,
                    r = n,
                    n = e.child;
                  n !== null;
                )
                  ((i = n),
                    (t = r),
                    (i.flags &= 14680066),
                    (o = i.alternate),
                    o === null
                      ? ((i.childLanes = 0),
                        (i.lanes = t),
                        (i.child = null),
                        (i.subtreeFlags = 0),
                        (i.memoizedProps = null),
                        (i.memoizedState = null),
                        (i.updateQueue = null),
                        (i.dependencies = null),
                        (i.stateNode = null))
                      : ((i.childLanes = o.childLanes),
                        (i.lanes = o.lanes),
                        (i.child = o.child),
                        (i.subtreeFlags = 0),
                        (i.deletions = null),
                        (i.memoizedProps = o.memoizedProps),
                        (i.memoizedState = o.memoizedState),
                        (i.updateQueue = o.updateQueue),
                        (i.type = o.type),
                        (t = o.dependencies),
                        (i.dependencies =
                          t === null
                            ? null
                            : {
                                lanes: t.lanes,
                                firstContext: t.firstContext,
                              })),
                    (n = n.sibling));
                return (ne(ce, (ce.current & 1) | 2), e.child);
              }
              t = t.sibling;
            }
          i.tail !== null &&
            pe() > $r &&
            ((e.flags |= 128), (r = !0), Xr(i, !1), (e.lanes = 4194304));
        }
      else {
        if (!r)
          if (((t = ma(o)), t !== null)) {
            if (
              ((e.flags |= 128),
              (r = !0),
              (n = t.updateQueue),
              n !== null && ((e.updateQueue = n), (e.flags |= 4)),
              Xr(i, !0),
              i.tail === null && i.tailMode === "hidden" && !o.alternate && !ae)
            )
              return (Ae(e), null);
          } else
            2 * pe() - i.renderingStartTime > $r &&
              n !== 1073741824 &&
              ((e.flags |= 128), (r = !0), Xr(i, !1), (e.lanes = 4194304));
        i.isBackwards
          ? ((o.sibling = e.child), (e.child = o))
          : ((n = i.last),
            n !== null ? (n.sibling = o) : (e.child = o),
            (i.last = o));
      }
      return i.tail !== null
        ? ((e = i.tail),
          (i.rendering = e),
          (i.tail = e.sibling),
          (i.renderingStartTime = pe()),
          (e.sibling = null),
          (n = ce.current),
          ne(ce, r ? (n & 1) | 2 : n & 1),
          e)
        : (Ae(e), null);
    case 22:
    case 23:
      return (
        zc(),
        (r = e.memoizedState !== null),
        t !== null && (t.memoizedState !== null) !== r && (e.flags |= 8192),
        r && e.mode & 1
          ? Ze & 1073741824 && (Ae(e), e.subtreeFlags & 6 && (e.flags |= 8192))
          : Ae(e),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(T(156, e.tag));
}
function Yy(t, e) {
  switch ((bc(e), e.tag)) {
    case 1:
      return (
        Ge(e.type) && la(),
        (t = e.flags),
        t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
      );
    case 3:
      return (
        Ir(),
        se(qe),
        se(Oe),
        Ac(),
        (t = e.flags),
        t & 65536 && !(t & 128) ? ((e.flags = (t & -65537) | 128), e) : null
      );
    case 5:
      return (Rc(e), null);
    case 13:
      if (
        (se(ce), (t = e.memoizedState), t !== null && t.dehydrated !== null)
      ) {
        if (e.alternate === null) throw Error(T(340));
        Ar();
      }
      return (
        (t = e.flags),
        t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
      );
    case 19:
      return (se(ce), null);
    case 4:
      return (Ir(), null);
    case 10:
      return (Ec(e.type._context), null);
    case 22:
    case 23:
      return (zc(), null);
    case 24:
      return null;
    default:
      return null;
  }
}
var ji = !1,
  Ie = !1,
  Zy = typeof WeakSet == "function" ? WeakSet : Set,
  L = null;
function mr(t, e) {
  var n = t.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        he(t, e, r);
      }
    else n.current = null;
}
function Nl(t, e, n) {
  try {
    n();
  } catch (r) {
    he(t, e, r);
  }
}
var ud = !1;
function Xy(t, e) {
  if (((ul = sa), (t = Ef()), _c(t))) {
    if ("selectionStart" in t)
      var n = { start: t.selectionStart, end: t.selectionEnd };
    else
      e: {
        n = ((n = t.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var s = r.anchorOffset,
            i = r.focusNode;
          r = r.focusOffset;
          try {
            (n.nodeType, i.nodeType);
          } catch {
            n = null;
            break e;
          }
          var o = 0,
            l = -1,
            c = -1,
            u = 0,
            d = 0,
            f = t,
            m = null;
          t: for (;;) {
            for (
              var g;
              f !== n || (s !== 0 && f.nodeType !== 3) || (l = o + s),
                f !== i || (r !== 0 && f.nodeType !== 3) || (c = o + r),
                f.nodeType === 3 && (o += f.nodeValue.length),
                (g = f.firstChild) !== null;
            )
              ((m = f), (f = g));
            for (;;) {
              if (f === t) break t;
              if (
                (m === n && ++u === s && (l = o),
                m === i && ++d === r && (c = o),
                (g = f.nextSibling) !== null)
              )
                break;
              ((f = m), (m = f.parentNode));
            }
            f = g;
          }
          n = l === -1 || c === -1 ? null : { start: l, end: c };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (dl = { focusedElem: t, selectionRange: n }, sa = !1, L = e; L !== null;)
    if (((e = L), (t = e.child), (e.subtreeFlags & 1028) !== 0 && t !== null))
      ((t.return = e), (L = t));
    else
      for (; L !== null;) {
        e = L;
        try {
          var y = e.alternate;
          if (e.flags & 1024)
            switch (e.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (y !== null) {
                  var w = y.memoizedProps,
                    x = y.memoizedState,
                    h = e.stateNode,
                    p = h.getSnapshotBeforeUpdate(
                      e.elementType === e.type ? w : gt(e.type, w),
                      x,
                    );
                  h.__reactInternalSnapshotBeforeUpdate = p;
                }
                break;
              case 3:
                var v = e.stateNode.containerInfo;
                v.nodeType === 1
                  ? (v.textContent = "")
                  : v.nodeType === 9 &&
                    v.documentElement &&
                    v.removeChild(v.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(T(163));
            }
        } catch (b) {
          he(e, e.return, b);
        }
        if (((t = e.sibling), t !== null)) {
          ((t.return = e.return), (L = t));
          break;
        }
        L = e.return;
      }
  return ((y = ud), (ud = !1), y);
}
function vs(t, e, n) {
  var r = e.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var s = (r = r.next);
    do {
      if ((s.tag & t) === t) {
        var i = s.destroy;
        ((s.destroy = void 0), i !== void 0 && Nl(e, n, i));
      }
      s = s.next;
    } while (s !== r);
  }
}
function Wa(t, e) {
  if (
    ((e = e.updateQueue), (e = e !== null ? e.lastEffect : null), e !== null)
  ) {
    var n = (e = e.next);
    do {
      if ((n.tag & t) === t) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== e);
  }
}
function Cl(t) {
  var e = t.ref;
  if (e !== null) {
    var n = t.stateNode;
    switch (t.tag) {
      case 5:
        t = n;
        break;
      default:
        t = n;
    }
    typeof e == "function" ? e(t) : (e.current = t);
  }
}
function bp(t) {
  var e = t.alternate;
  (e !== null && ((t.alternate = null), bp(e)),
    (t.child = null),
    (t.deletions = null),
    (t.sibling = null),
    t.tag === 5 &&
      ((e = t.stateNode),
      e !== null &&
        (delete e[Tt], delete e[Is], delete e[pl], delete e[$y], delete e[Dy])),
    (t.stateNode = null),
    (t.return = null),
    (t.dependencies = null),
    (t.memoizedProps = null),
    (t.memoizedState = null),
    (t.pendingProps = null),
    (t.stateNode = null),
    (t.updateQueue = null));
}
function jp(t) {
  return t.tag === 5 || t.tag === 3 || t.tag === 4;
}
function dd(t) {
  e: for (;;) {
    for (; t.sibling === null;) {
      if (t.return === null || jp(t.return)) return null;
      t = t.return;
    }
    for (
      t.sibling.return = t.return, t = t.sibling;
      t.tag !== 5 && t.tag !== 6 && t.tag !== 18;
    ) {
      if (t.flags & 2 || t.child === null || t.tag === 4) continue e;
      ((t.child.return = t), (t = t.child));
    }
    if (!(t.flags & 2)) return t.stateNode;
  }
}
function Tl(t, e, n) {
  var r = t.tag;
  if (r === 5 || r === 6)
    ((t = t.stateNode),
      e
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(t, e)
          : n.insertBefore(t, e)
        : (n.nodeType === 8
            ? ((e = n.parentNode), e.insertBefore(t, n))
            : ((e = n), e.appendChild(t)),
          (n = n._reactRootContainer),
          n != null || e.onclick !== null || (e.onclick = oa)));
  else if (r !== 4 && ((t = t.child), t !== null))
    for (Tl(t, e, n), t = t.sibling; t !== null;)
      (Tl(t, e, n), (t = t.sibling));
}
function Rl(t, e, n) {
  var r = t.tag;
  if (r === 5 || r === 6)
    ((t = t.stateNode), e ? n.insertBefore(t, e) : n.appendChild(t));
  else if (r !== 4 && ((t = t.child), t !== null))
    for (Rl(t, e, n), t = t.sibling; t !== null;)
      (Rl(t, e, n), (t = t.sibling));
}
var Ee = null,
  vt = !1;
function en(t, e, n) {
  for (n = n.child; n !== null;) (kp(t, e, n), (n = n.sibling));
}
function kp(t, e, n) {
  if (Rt && typeof Rt.onCommitFiberUnmount == "function")
    try {
      Rt.onCommitFiberUnmount($a, n);
    } catch {}
  switch (n.tag) {
    case 5:
      Ie || mr(n, e);
    case 6:
      var r = Ee,
        s = vt;
      ((Ee = null),
        en(t, e, n),
        (Ee = r),
        (vt = s),
        Ee !== null &&
          (vt
            ? ((t = Ee),
              (n = n.stateNode),
              t.nodeType === 8 ? t.parentNode.removeChild(n) : t.removeChild(n))
            : Ee.removeChild(n.stateNode)));
      break;
    case 18:
      Ee !== null &&
        (vt
          ? ((t = Ee),
            (n = n.stateNode),
            t.nodeType === 8
              ? bo(t.parentNode, n)
              : t.nodeType === 1 && bo(t, n),
            Cs(t))
          : bo(Ee, n.stateNode));
      break;
    case 4:
      ((r = Ee),
        (s = vt),
        (Ee = n.stateNode.containerInfo),
        (vt = !0),
        en(t, e, n),
        (Ee = r),
        (vt = s));
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !Ie &&
        ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        s = r = r.next;
        do {
          var i = s,
            o = i.destroy;
          ((i = i.tag),
            o !== void 0 && (i & 2 || i & 4) && Nl(n, e, o),
            (s = s.next));
        } while (s !== r);
      }
      en(t, e, n);
      break;
    case 1:
      if (
        !Ie &&
        (mr(n, e),
        (r = n.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          ((r.props = n.memoizedProps),
            (r.state = n.memoizedState),
            r.componentWillUnmount());
        } catch (l) {
          he(n, e, l);
        }
      en(t, e, n);
      break;
    case 21:
      en(t, e, n);
      break;
    case 22:
      n.mode & 1
        ? ((Ie = (r = Ie) || n.memoizedState !== null), en(t, e, n), (Ie = r))
        : en(t, e, n);
      break;
    default:
      en(t, e, n);
  }
}
function hd(t) {
  var e = t.updateQueue;
  if (e !== null) {
    t.updateQueue = null;
    var n = t.stateNode;
    (n === null && (n = t.stateNode = new Zy()),
      e.forEach(function (r) {
        var s = lv.bind(null, t, r);
        n.has(r) || (n.add(r), r.then(s, s));
      }));
  }
}
function pt(t, e) {
  var n = e.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var s = n[r];
      try {
        var i = t,
          o = e,
          l = o;
        e: for (; l !== null;) {
          switch (l.tag) {
            case 5:
              ((Ee = l.stateNode), (vt = !1));
              break e;
            case 3:
              ((Ee = l.stateNode.containerInfo), (vt = !0));
              break e;
            case 4:
              ((Ee = l.stateNode.containerInfo), (vt = !0));
              break e;
          }
          l = l.return;
        }
        if (Ee === null) throw Error(T(160));
        (kp(i, o, s), (Ee = null), (vt = !1));
        var c = s.alternate;
        (c !== null && (c.return = null), (s.return = null));
      } catch (u) {
        he(s, e, u);
      }
    }
  if (e.subtreeFlags & 12854)
    for (e = e.child; e !== null;) (Sp(e, t), (e = e.sibling));
}
function Sp(t, e) {
  var n = t.alternate,
    r = t.flags;
  switch (t.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((pt(e, t), St(t), r & 4)) {
        try {
          (vs(3, t, t.return), Wa(3, t));
        } catch (w) {
          he(t, t.return, w);
        }
        try {
          vs(5, t, t.return);
        } catch (w) {
          he(t, t.return, w);
        }
      }
      break;
    case 1:
      (pt(e, t), St(t), r & 512 && n !== null && mr(n, n.return));
      break;
    case 5:
      if (
        (pt(e, t),
        St(t),
        r & 512 && n !== null && mr(n, n.return),
        t.flags & 32)
      ) {
        var s = t.stateNode;
        try {
          ks(s, "");
        } catch (w) {
          he(t, t.return, w);
        }
      }
      if (r & 4 && ((s = t.stateNode), s != null)) {
        var i = t.memoizedProps,
          o = n !== null ? n.memoizedProps : i,
          l = t.type,
          c = t.updateQueue;
        if (((t.updateQueue = null), c !== null))
          try {
            (l === "input" && i.type === "radio" && i.name != null && Kh(s, i),
              el(l, o));
            var u = el(l, i);
            for (o = 0; o < c.length; o += 2) {
              var d = c[o],
                f = c[o + 1];
              d === "style"
                ? Yh(s, f)
                : d === "dangerouslySetInnerHTML"
                  ? Jh(s, f)
                  : d === "children"
                    ? ks(s, f)
                    : oc(s, d, f, u);
            }
            switch (l) {
              case "input":
                Jo(s, i);
                break;
              case "textarea":
                qh(s, i);
                break;
              case "select":
                var m = s._wrapperState.wasMultiple;
                s._wrapperState.wasMultiple = !!i.multiple;
                var g = i.value;
                g != null
                  ? yr(s, !!i.multiple, g, !1)
                  : m !== !!i.multiple &&
                    (i.defaultValue != null
                      ? yr(s, !!i.multiple, i.defaultValue, !0)
                      : yr(s, !!i.multiple, i.multiple ? [] : "", !1));
            }
            s[Is] = i;
          } catch (w) {
            he(t, t.return, w);
          }
      }
      break;
    case 6:
      if ((pt(e, t), St(t), r & 4)) {
        if (t.stateNode === null) throw Error(T(162));
        ((s = t.stateNode), (i = t.memoizedProps));
        try {
          s.nodeValue = i;
        } catch (w) {
          he(t, t.return, w);
        }
      }
      break;
    case 3:
      if (
        (pt(e, t), St(t), r & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          Cs(e.containerInfo);
        } catch (w) {
          he(t, t.return, w);
        }
      break;
    case 4:
      (pt(e, t), St(t));
      break;
    case 13:
      (pt(e, t),
        St(t),
        (s = t.child),
        s.flags & 8192 &&
          ((i = s.memoizedState !== null),
          (s.stateNode.isHidden = i),
          !i ||
            (s.alternate !== null && s.alternate.memoizedState !== null) ||
            (Bc = pe())),
        r & 4 && hd(t));
      break;
    case 22:
      if (
        ((d = n !== null && n.memoizedState !== null),
        t.mode & 1 ? ((Ie = (u = Ie) || d), pt(e, t), (Ie = u)) : pt(e, t),
        St(t),
        r & 8192)
      ) {
        if (
          ((u = t.memoizedState !== null),
          (t.stateNode.isHidden = u) && !d && t.mode & 1)
        )
          for (L = t, d = t.child; d !== null;) {
            for (f = L = d; L !== null;) {
              switch (((m = L), (g = m.child), m.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  vs(4, m, m.return);
                  break;
                case 1:
                  mr(m, m.return);
                  var y = m.stateNode;
                  if (typeof y.componentWillUnmount == "function") {
                    ((r = m), (n = m.return));
                    try {
                      ((e = r),
                        (y.props = e.memoizedProps),
                        (y.state = e.memoizedState),
                        y.componentWillUnmount());
                    } catch (w) {
                      he(r, n, w);
                    }
                  }
                  break;
                case 5:
                  mr(m, m.return);
                  break;
                case 22:
                  if (m.memoizedState !== null) {
                    pd(f);
                    continue;
                  }
              }
              g !== null ? ((g.return = m), (L = g)) : pd(f);
            }
            d = d.sibling;
          }
        e: for (d = null, f = t; ;) {
          if (f.tag === 5) {
            if (d === null) {
              d = f;
              try {
                ((s = f.stateNode),
                  u
                    ? ((i = s.style),
                      typeof i.setProperty == "function"
                        ? i.setProperty("display", "none", "important")
                        : (i.display = "none"))
                    : ((l = f.stateNode),
                      (c = f.memoizedProps.style),
                      (o =
                        c != null && c.hasOwnProperty("display")
                          ? c.display
                          : null),
                      (l.style.display = Qh("display", o))));
              } catch (w) {
                he(t, t.return, w);
              }
            }
          } else if (f.tag === 6) {
            if (d === null)
              try {
                f.stateNode.nodeValue = u ? "" : f.memoizedProps;
              } catch (w) {
                he(t, t.return, w);
              }
          } else if (
            ((f.tag !== 22 && f.tag !== 23) ||
              f.memoizedState === null ||
              f === t) &&
            f.child !== null
          ) {
            ((f.child.return = f), (f = f.child));
            continue;
          }
          if (f === t) break e;
          for (; f.sibling === null;) {
            if (f.return === null || f.return === t) break e;
            (d === f && (d = null), (f = f.return));
          }
          (d === f && (d = null),
            (f.sibling.return = f.return),
            (f = f.sibling));
        }
      }
      break;
    case 19:
      (pt(e, t), St(t), r & 4 && hd(t));
      break;
    case 21:
      break;
    default:
      (pt(e, t), St(t));
  }
}
function St(t) {
  var e = t.flags;
  if (e & 2) {
    try {
      e: {
        for (var n = t.return; n !== null;) {
          if (jp(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(T(160));
      }
      switch (r.tag) {
        case 5:
          var s = r.stateNode;
          r.flags & 32 && (ks(s, ""), (r.flags &= -33));
          var i = dd(t);
          Rl(t, i, s);
          break;
        case 3:
        case 4:
          var o = r.stateNode.containerInfo,
            l = dd(t);
          Tl(t, l, o);
          break;
        default:
          throw Error(T(161));
      }
    } catch (c) {
      he(t, t.return, c);
    }
    t.flags &= -3;
  }
  e & 4096 && (t.flags &= -4097);
}
function ev(t, e, n) {
  ((L = t), Ep(t));
}
function Ep(t, e, n) {
  for (var r = (t.mode & 1) !== 0; L !== null;) {
    var s = L,
      i = s.child;
    if (s.tag === 22 && r) {
      var o = s.memoizedState !== null || ji;
      if (!o) {
        var l = s.alternate,
          c = (l !== null && l.memoizedState !== null) || Ie;
        l = ji;
        var u = Ie;
        if (((ji = o), (Ie = c) && !u))
          for (L = s; L !== null;)
            ((o = L),
              (c = o.child),
              o.tag === 22 && o.memoizedState !== null
                ? md(s)
                : c !== null
                  ? ((c.return = o), (L = c))
                  : md(s));
        for (; i !== null;) ((L = i), Ep(i), (i = i.sibling));
        ((L = s), (ji = l), (Ie = u));
      }
      fd(t);
    } else
      s.subtreeFlags & 8772 && i !== null ? ((i.return = s), (L = i)) : fd(t);
  }
}
function fd(t) {
  for (; L !== null;) {
    var e = L;
    if (e.flags & 8772) {
      var n = e.alternate;
      try {
        if (e.flags & 8772)
          switch (e.tag) {
            case 0:
            case 11:
            case 15:
              Ie || Wa(5, e);
              break;
            case 1:
              var r = e.stateNode;
              if (e.flags & 4 && !Ie)
                if (n === null) r.componentDidMount();
                else {
                  var s =
                    e.elementType === e.type
                      ? n.memoizedProps
                      : gt(e.type, n.memoizedProps);
                  r.componentDidUpdate(
                    s,
                    n.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate,
                  );
                }
              var i = e.updateQueue;
              i !== null && Yu(e, i, r);
              break;
            case 3:
              var o = e.updateQueue;
              if (o !== null) {
                if (((n = null), e.child !== null))
                  switch (e.child.tag) {
                    case 5:
                      n = e.child.stateNode;
                      break;
                    case 1:
                      n = e.child.stateNode;
                  }
                Yu(e, o, n);
              }
              break;
            case 5:
              var l = e.stateNode;
              if (n === null && e.flags & 4) {
                n = l;
                var c = e.memoizedProps;
                switch (e.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    c.autoFocus && n.focus();
                    break;
                  case "img":
                    c.src && (n.src = c.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (e.memoizedState === null) {
                var u = e.alternate;
                if (u !== null) {
                  var d = u.memoizedState;
                  if (d !== null) {
                    var f = d.dehydrated;
                    f !== null && Cs(f);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(T(163));
          }
        Ie || (e.flags & 512 && Cl(e));
      } catch (m) {
        he(e, e.return, m);
      }
    }
    if (e === t) {
      L = null;
      break;
    }
    if (((n = e.sibling), n !== null)) {
      ((n.return = e.return), (L = n));
      break;
    }
    L = e.return;
  }
}
function pd(t) {
  for (; L !== null;) {
    var e = L;
    if (e === t) {
      L = null;
      break;
    }
    var n = e.sibling;
    if (n !== null) {
      ((n.return = e.return), (L = n));
      break;
    }
    L = e.return;
  }
}
function md(t) {
  for (; L !== null;) {
    var e = L;
    try {
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          var n = e.return;
          try {
            Wa(4, e);
          } catch (c) {
            he(e, n, c);
          }
          break;
        case 1:
          var r = e.stateNode;
          if (typeof r.componentDidMount == "function") {
            var s = e.return;
            try {
              r.componentDidMount();
            } catch (c) {
              he(e, s, c);
            }
          }
          var i = e.return;
          try {
            Cl(e);
          } catch (c) {
            he(e, i, c);
          }
          break;
        case 5:
          var o = e.return;
          try {
            Cl(e);
          } catch (c) {
            he(e, o, c);
          }
      }
    } catch (c) {
      he(e, e.return, c);
    }
    if (e === t) {
      L = null;
      break;
    }
    var l = e.sibling;
    if (l !== null) {
      ((l.return = e.return), (L = l));
      break;
    }
    L = e.return;
  }
}
var tv = Math.ceil,
  va = Xt.ReactCurrentDispatcher,
  Uc = Xt.ReactCurrentOwner,
  ut = Xt.ReactCurrentBatchConfig,
  G = 0,
  je = null,
  ge = null,
  Ne = 0,
  Ze = 0,
  gr = xn(0),
  _e = 0,
  Ms = null,
  Wn = 0,
  Ha = 0,
  Mc = 0,
  ws = null,
  Fe = null,
  Bc = 0,
  $r = 1 / 0,
  Dt = null,
  wa = !1,
  Al = null,
  mn = null,
  ki = !1,
  ln = null,
  _a = 0,
  _s = 0,
  Pl = null,
  Ki = -1,
  qi = 0;
function De() {
  return G & 6 ? pe() : Ki !== -1 ? Ki : (Ki = pe());
}
function gn(t) {
  return t.mode & 1
    ? G & 2 && Ne !== 0
      ? Ne & -Ne
      : Uy.transition !== null
        ? (qi === 0 && (qi = uf()), qi)
        : ((t = Z),
          t !== 0 || ((t = window.event), (t = t === void 0 ? 16 : yf(t.type))),
          t)
    : 1;
}
function bt(t, e, n, r) {
  if (50 < _s) throw ((_s = 0), (Pl = null), Error(T(185)));
  (Zs(t, n, r),
    (!(G & 2) || t !== je) &&
      (t === je && (!(G & 2) && (Ha |= n), _e === 4 && sn(t, Ne)),
      Je(t, r),
      n === 1 && G === 0 && !(e.mode & 1) && (($r = pe() + 500), Ba && bn())));
}
function Je(t, e) {
  var n = t.callbackNode;
  Ug(t, e);
  var r = ra(t, t === je ? Ne : 0);
  if (r === 0)
    (n !== null && ku(n), (t.callbackNode = null), (t.callbackPriority = 0));
  else if (((e = r & -r), t.callbackPriority !== e)) {
    if ((n != null && ku(n), e === 1))
      (t.tag === 0 ? Ly(gd.bind(null, t)) : Df(gd.bind(null, t)),
        Iy(function () {
          !(G & 6) && bn();
        }),
        (n = null));
    else {
      switch (df(r)) {
        case 1:
          n = hc;
          break;
        case 4:
          n = lf;
          break;
        case 16:
          n = na;
          break;
        case 536870912:
          n = cf;
          break;
        default:
          n = na;
      }
      n = Op(n, Np.bind(null, t));
    }
    ((t.callbackPriority = e), (t.callbackNode = n));
  }
}
function Np(t, e) {
  if (((Ki = -1), (qi = 0), G & 6)) throw Error(T(327));
  var n = t.callbackNode;
  if (br() && t.callbackNode !== n) return null;
  var r = ra(t, t === je ? Ne : 0);
  if (r === 0) return null;
  if (r & 30 || r & t.expiredLanes || e) e = xa(t, r);
  else {
    e = r;
    var s = G;
    G |= 2;
    var i = Tp();
    (je !== t || Ne !== e) && ((Dt = null), ($r = pe() + 500), Ln(t, e));
    do
      try {
        sv();
        break;
      } catch (l) {
        Cp(t, l);
      }
    while (!0);
    (Sc(),
      (va.current = i),
      (G = s),
      ge !== null ? (e = 0) : ((je = null), (Ne = 0), (e = _e)));
  }
  if (e !== 0) {
    if (
      (e === 2 && ((s = il(t)), s !== 0 && ((r = s), (e = Il(t, s)))), e === 1)
    )
      throw ((n = Ms), Ln(t, 0), sn(t, r), Je(t, pe()), n);
    if (e === 6) sn(t, r);
    else {
      if (
        ((s = t.current.alternate),
        !(r & 30) &&
          !nv(s) &&
          ((e = xa(t, r)),
          e === 2 && ((i = il(t)), i !== 0 && ((r = i), (e = Il(t, i)))),
          e === 1))
      )
        throw ((n = Ms), Ln(t, 0), sn(t, r), Je(t, pe()), n);
      switch (((t.finishedWork = s), (t.finishedLanes = r), e)) {
        case 0:
        case 1:
          throw Error(T(345));
        case 2:
          Nn(t, Fe, Dt);
          break;
        case 3:
          if (
            (sn(t, r), (r & 130023424) === r && ((e = Bc + 500 - pe()), 10 < e))
          ) {
            if (ra(t, 0) !== 0) break;
            if (((s = t.suspendedLanes), (s & r) !== r)) {
              (De(), (t.pingedLanes |= t.suspendedLanes & s));
              break;
            }
            t.timeoutHandle = fl(Nn.bind(null, t, Fe, Dt), e);
            break;
          }
          Nn(t, Fe, Dt);
          break;
        case 4:
          if ((sn(t, r), (r & 4194240) === r)) break;
          for (e = t.eventTimes, s = -1; 0 < r;) {
            var o = 31 - xt(r);
            ((i = 1 << o), (o = e[o]), o > s && (s = o), (r &= ~i));
          }
          if (
            ((r = s),
            (r = pe() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                  ? 480
                  : 1080 > r
                    ? 1080
                    : 1920 > r
                      ? 1920
                      : 3e3 > r
                        ? 3e3
                        : 4320 > r
                          ? 4320
                          : 1960 * tv(r / 1960)) - r),
            10 < r)
          ) {
            t.timeoutHandle = fl(Nn.bind(null, t, Fe, Dt), r);
            break;
          }
          Nn(t, Fe, Dt);
          break;
        case 5:
          Nn(t, Fe, Dt);
          break;
        default:
          throw Error(T(329));
      }
    }
  }
  return (Je(t, pe()), t.callbackNode === n ? Np.bind(null, t) : null);
}
function Il(t, e) {
  var n = ws;
  return (
    t.current.memoizedState.isDehydrated && (Ln(t, e).flags |= 256),
    (t = xa(t, e)),
    t !== 2 && ((e = Fe), (Fe = n), e !== null && Ol(e)),
    t
  );
}
function Ol(t) {
  Fe === null ? (Fe = t) : Fe.push.apply(Fe, t);
}
function nv(t) {
  for (var e = t; ;) {
    if (e.flags & 16384) {
      var n = e.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var s = n[r],
            i = s.getSnapshot;
          s = s.value;
          try {
            if (!kt(i(), s)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = e.child), e.subtreeFlags & 16384 && n !== null))
      ((n.return = e), (e = n));
    else {
      if (e === t) break;
      for (; e.sibling === null;) {
        if (e.return === null || e.return === t) return !0;
        e = e.return;
      }
      ((e.sibling.return = e.return), (e = e.sibling));
    }
  }
  return !0;
}
function sn(t, e) {
  for (
    e &= ~Mc,
      e &= ~Ha,
      t.suspendedLanes |= e,
      t.pingedLanes &= ~e,
      t = t.expirationTimes;
    0 < e;
  ) {
    var n = 31 - xt(e),
      r = 1 << n;
    ((t[n] = -1), (e &= ~r));
  }
}
function gd(t) {
  if (G & 6) throw Error(T(327));
  br();
  var e = ra(t, 0);
  if (!(e & 1)) return (Je(t, pe()), null);
  var n = xa(t, e);
  if (t.tag !== 0 && n === 2) {
    var r = il(t);
    r !== 0 && ((e = r), (n = Il(t, r)));
  }
  if (n === 1) throw ((n = Ms), Ln(t, 0), sn(t, e), Je(t, pe()), n);
  if (n === 6) throw Error(T(345));
  return (
    (t.finishedWork = t.current.alternate),
    (t.finishedLanes = e),
    Nn(t, Fe, Dt),
    Je(t, pe()),
    null
  );
}
function Fc(t, e) {
  var n = G;
  G |= 1;
  try {
    return t(e);
  } finally {
    ((G = n), G === 0 && (($r = pe() + 500), Ba && bn()));
  }
}
function Hn(t) {
  ln !== null && ln.tag === 0 && !(G & 6) && br();
  var e = G;
  G |= 1;
  var n = ut.transition,
    r = Z;
  try {
    if (((ut.transition = null), (Z = 1), t)) return t();
  } finally {
    ((Z = r), (ut.transition = n), (G = e), !(G & 6) && bn());
  }
}
function zc() {
  ((Ze = gr.current), se(gr));
}
function Ln(t, e) {
  ((t.finishedWork = null), (t.finishedLanes = 0));
  var n = t.timeoutHandle;
  if ((n !== -1 && ((t.timeoutHandle = -1), Py(n)), ge !== null))
    for (n = ge.return; n !== null;) {
      var r = n;
      switch ((bc(r), r.tag)) {
        case 1:
          ((r = r.type.childContextTypes), r != null && la());
          break;
        case 3:
          (Ir(), se(qe), se(Oe), Ac());
          break;
        case 5:
          Rc(r);
          break;
        case 4:
          Ir();
          break;
        case 13:
          se(ce);
          break;
        case 19:
          se(ce);
          break;
        case 10:
          Ec(r.type._context);
          break;
        case 22:
        case 23:
          zc();
      }
      n = n.return;
    }
  if (
    ((je = t),
    (ge = t = yn(t.current, null)),
    (Ne = Ze = e),
    (_e = 0),
    (Ms = null),
    (Mc = Ha = Wn = 0),
    (Fe = ws = null),
    An !== null)
  ) {
    for (e = 0; e < An.length; e++)
      if (((n = An[e]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var s = r.next,
          i = n.pending;
        if (i !== null) {
          var o = i.next;
          ((i.next = s), (r.next = o));
        }
        n.pending = r;
      }
    An = null;
  }
  return t;
}
function Cp(t, e) {
  do {
    var n = ge;
    try {
      if ((Sc(), (Wi.current = ya), ga)) {
        for (var r = ue.memoizedState; r !== null;) {
          var s = r.queue;
          (s !== null && (s.pending = null), (r = r.next));
        }
        ga = !1;
      }
      if (
        ((zn = 0),
        (be = we = ue = null),
        (ys = !1),
        (Ds = 0),
        (Uc.current = null),
        n === null || n.return === null)
      ) {
        ((_e = 1), (Ms = e), (ge = null));
        break;
      }
      e: {
        var i = t,
          o = n.return,
          l = n,
          c = e;
        if (
          ((e = Ne),
          (l.flags |= 32768),
          c !== null && typeof c == "object" && typeof c.then == "function")
        ) {
          var u = c,
            d = l,
            f = d.tag;
          if (!(d.mode & 1) && (f === 0 || f === 11 || f === 15)) {
            var m = d.alternate;
            m
              ? ((d.updateQueue = m.updateQueue),
                (d.memoizedState = m.memoizedState),
                (d.lanes = m.lanes))
              : ((d.updateQueue = null), (d.memoizedState = null));
          }
          var g = rd(o);
          if (g !== null) {
            ((g.flags &= -257),
              sd(g, o, l, i, e),
              g.mode & 1 && nd(i, u, e),
              (e = g),
              (c = u));
            var y = e.updateQueue;
            if (y === null) {
              var w = new Set();
              (w.add(c), (e.updateQueue = w));
            } else y.add(c);
            break e;
          } else {
            if (!(e & 1)) {
              (nd(i, u, e), Wc());
              break e;
            }
            c = Error(T(426));
          }
        } else if (ae && l.mode & 1) {
          var x = rd(o);
          if (x !== null) {
            (!(x.flags & 65536) && (x.flags |= 256),
              sd(x, o, l, i, e),
              jc(Or(c, l)));
            break e;
          }
        }
        ((i = c = Or(c, l)),
          _e !== 4 && (_e = 2),
          ws === null ? (ws = [i]) : ws.push(i),
          (i = o));
        do {
          switch (i.tag) {
            case 3:
              ((i.flags |= 65536), (e &= -e), (i.lanes |= e));
              var h = dp(i, c, e);
              Qu(i, h);
              break e;
            case 1:
              l = c;
              var p = i.type,
                v = i.stateNode;
              if (
                !(i.flags & 128) &&
                (typeof p.getDerivedStateFromError == "function" ||
                  (v !== null &&
                    typeof v.componentDidCatch == "function" &&
                    (mn === null || !mn.has(v))))
              ) {
                ((i.flags |= 65536), (e &= -e), (i.lanes |= e));
                var b = hp(i, l, e);
                Qu(i, b);
                break e;
              }
          }
          i = i.return;
        } while (i !== null);
      }
      Ap(n);
    } catch (_) {
      ((e = _), ge === n && n !== null && (ge = n = n.return));
      continue;
    }
    break;
  } while (!0);
}
function Tp() {
  var t = va.current;
  return ((va.current = ya), t === null ? ya : t);
}
function Wc() {
  ((_e === 0 || _e === 3 || _e === 2) && (_e = 4),
    je === null || (!(Wn & 268435455) && !(Ha & 268435455)) || sn(je, Ne));
}
function xa(t, e) {
  var n = G;
  G |= 2;
  var r = Tp();
  (je !== t || Ne !== e) && ((Dt = null), Ln(t, e));
  do
    try {
      rv();
      break;
    } catch (s) {
      Cp(t, s);
    }
  while (!0);
  if ((Sc(), (G = n), (va.current = r), ge !== null)) throw Error(T(261));
  return ((je = null), (Ne = 0), _e);
}
function rv() {
  for (; ge !== null;) Rp(ge);
}
function sv() {
  for (; ge !== null && !Tg();) Rp(ge);
}
function Rp(t) {
  var e = Ip(t.alternate, t, Ze);
  ((t.memoizedProps = t.pendingProps),
    e === null ? Ap(t) : (ge = e),
    (Uc.current = null));
}
function Ap(t) {
  var e = t;
  do {
    var n = e.alternate;
    if (((t = e.return), e.flags & 32768)) {
      if (((n = Yy(n, e)), n !== null)) {
        ((n.flags &= 32767), (ge = n));
        return;
      }
      if (t !== null)
        ((t.flags |= 32768), (t.subtreeFlags = 0), (t.deletions = null));
      else {
        ((_e = 6), (ge = null));
        return;
      }
    } else if (((n = Qy(n, e, Ze)), n !== null)) {
      ge = n;
      return;
    }
    if (((e = e.sibling), e !== null)) {
      ge = e;
      return;
    }
    ge = e = t;
  } while (e !== null);
  _e === 0 && (_e = 5);
}
function Nn(t, e, n) {
  var r = Z,
    s = ut.transition;
  try {
    ((ut.transition = null), (Z = 1), iv(t, e, n, r));
  } finally {
    ((ut.transition = s), (Z = r));
  }
  return null;
}
function iv(t, e, n, r) {
  do br();
  while (ln !== null);
  if (G & 6) throw Error(T(327));
  n = t.finishedWork;
  var s = t.finishedLanes;
  if (n === null) return null;
  if (((t.finishedWork = null), (t.finishedLanes = 0), n === t.current))
    throw Error(T(177));
  ((t.callbackNode = null), (t.callbackPriority = 0));
  var i = n.lanes | n.childLanes;
  if (
    (Mg(t, i),
    t === je && ((ge = je = null), (Ne = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      ki ||
      ((ki = !0),
      Op(na, function () {
        return (br(), null);
      })),
    (i = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || i)
  ) {
    ((i = ut.transition), (ut.transition = null));
    var o = Z;
    Z = 1;
    var l = G;
    ((G |= 4),
      (Uc.current = null),
      Xy(t, n),
      Sp(n, t),
      Sy(dl),
      (sa = !!ul),
      (dl = ul = null),
      (t.current = n),
      ev(n),
      Rg(),
      (G = l),
      (Z = o),
      (ut.transition = i));
  } else t.current = n;
  if (
    (ki && ((ki = !1), (ln = t), (_a = s)),
    (i = t.pendingLanes),
    i === 0 && (mn = null),
    Ig(n.stateNode),
    Je(t, pe()),
    e !== null)
  )
    for (r = t.onRecoverableError, n = 0; n < e.length; n++)
      ((s = e[n]), r(s.value, { componentStack: s.stack, digest: s.digest }));
  if (wa) throw ((wa = !1), (t = Al), (Al = null), t);
  return (
    _a & 1 && t.tag !== 0 && br(),
    (i = t.pendingLanes),
    i & 1 ? (t === Pl ? _s++ : ((_s = 0), (Pl = t))) : (_s = 0),
    bn(),
    null
  );
}
function br() {
  if (ln !== null) {
    var t = df(_a),
      e = ut.transition,
      n = Z;
    try {
      if (((ut.transition = null), (Z = 16 > t ? 16 : t), ln === null))
        var r = !1;
      else {
        if (((t = ln), (ln = null), (_a = 0), G & 6)) throw Error(T(331));
        var s = G;
        for (G |= 4, L = t.current; L !== null;) {
          var i = L,
            o = i.child;
          if (L.flags & 16) {
            var l = i.deletions;
            if (l !== null) {
              for (var c = 0; c < l.length; c++) {
                var u = l[c];
                for (L = u; L !== null;) {
                  var d = L;
                  switch (d.tag) {
                    case 0:
                    case 11:
                    case 15:
                      vs(8, d, i);
                  }
                  var f = d.child;
                  if (f !== null) ((f.return = d), (L = f));
                  else
                    for (; L !== null;) {
                      d = L;
                      var m = d.sibling,
                        g = d.return;
                      if ((bp(d), d === u)) {
                        L = null;
                        break;
                      }
                      if (m !== null) {
                        ((m.return = g), (L = m));
                        break;
                      }
                      L = g;
                    }
                }
              }
              var y = i.alternate;
              if (y !== null) {
                var w = y.child;
                if (w !== null) {
                  y.child = null;
                  do {
                    var x = w.sibling;
                    ((w.sibling = null), (w = x));
                  } while (w !== null);
                }
              }
              L = i;
            }
          }
          if (i.subtreeFlags & 2064 && o !== null) ((o.return = i), (L = o));
          else
            e: for (; L !== null;) {
              if (((i = L), i.flags & 2048))
                switch (i.tag) {
                  case 0:
                  case 11:
                  case 15:
                    vs(9, i, i.return);
                }
              var h = i.sibling;
              if (h !== null) {
                ((h.return = i.return), (L = h));
                break e;
              }
              L = i.return;
            }
        }
        var p = t.current;
        for (L = p; L !== null;) {
          o = L;
          var v = o.child;
          if (o.subtreeFlags & 2064 && v !== null) ((v.return = o), (L = v));
          else
            e: for (o = p; L !== null;) {
              if (((l = L), l.flags & 2048))
                try {
                  switch (l.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Wa(9, l);
                  }
                } catch (_) {
                  he(l, l.return, _);
                }
              if (l === o) {
                L = null;
                break e;
              }
              var b = l.sibling;
              if (b !== null) {
                ((b.return = l.return), (L = b));
                break e;
              }
              L = l.return;
            }
        }
        if (
          ((G = s), bn(), Rt && typeof Rt.onPostCommitFiberRoot == "function")
        )
          try {
            Rt.onPostCommitFiberRoot($a, t);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      ((Z = n), (ut.transition = e));
    }
  }
  return !1;
}
function yd(t, e, n) {
  ((e = Or(n, e)),
    (e = dp(t, e, 1)),
    (t = pn(t, e, 1)),
    (e = De()),
    t !== null && (Zs(t, 1, e), Je(t, e)));
}
function he(t, e, n) {
  if (t.tag === 3) yd(t, t, n);
  else
    for (; e !== null;) {
      if (e.tag === 3) {
        yd(e, t, n);
        break;
      } else if (e.tag === 1) {
        var r = e.stateNode;
        if (
          typeof e.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (mn === null || !mn.has(r)))
        ) {
          ((t = Or(n, t)),
            (t = hp(e, t, 1)),
            (e = pn(e, t, 1)),
            (t = De()),
            e !== null && (Zs(e, 1, t), Je(e, t)));
          break;
        }
      }
      e = e.return;
    }
}
function av(t, e, n) {
  var r = t.pingCache;
  (r !== null && r.delete(e),
    (e = De()),
    (t.pingedLanes |= t.suspendedLanes & n),
    je === t &&
      (Ne & n) === n &&
      (_e === 4 || (_e === 3 && (Ne & 130023424) === Ne && 500 > pe() - Bc)
        ? Ln(t, 0)
        : (Mc |= n)),
    Je(t, e));
}
function Pp(t, e) {
  e === 0 &&
    (t.mode & 1
      ? ((e = pi), (pi <<= 1), !(pi & 130023424) && (pi = 4194304))
      : (e = 1));
  var n = De();
  ((t = Qt(t, e)), t !== null && (Zs(t, e, n), Je(t, n)));
}
function ov(t) {
  var e = t.memoizedState,
    n = 0;
  (e !== null && (n = e.retryLane), Pp(t, n));
}
function lv(t, e) {
  var n = 0;
  switch (t.tag) {
    case 13:
      var r = t.stateNode,
        s = t.memoizedState;
      s !== null && (n = s.retryLane);
      break;
    case 19:
      r = t.stateNode;
      break;
    default:
      throw Error(T(314));
  }
  (r !== null && r.delete(e), Pp(t, n));
}
var Ip;
Ip = function (t, e, n) {
  if (t !== null)
    if (t.memoizedProps !== e.pendingProps || qe.current) Ve = !0;
    else {
      if (!(t.lanes & n) && !(e.flags & 128)) return ((Ve = !1), Jy(t, e, n));
      Ve = !!(t.flags & 131072);
    }
  else ((Ve = !1), ae && e.flags & 1048576 && Lf(e, da, e.index));
  switch (((e.lanes = 0), e.tag)) {
    case 2:
      var r = e.type;
      (Vi(t, e), (t = e.pendingProps));
      var s = Rr(e, Oe.current);
      (xr(e, n), (s = Ic(null, e, r, t, s, n)));
      var i = Oc();
      return (
        (e.flags |= 1),
        typeof s == "object" &&
        s !== null &&
        typeof s.render == "function" &&
        s.$$typeof === void 0
          ? ((e.tag = 1),
            (e.memoizedState = null),
            (e.updateQueue = null),
            Ge(r) ? ((i = !0), ca(e)) : (i = !1),
            (e.memoizedState =
              s.state !== null && s.state !== void 0 ? s.state : null),
            Cc(e),
            (s.updater = za),
            (e.stateNode = s),
            (s._reactInternals = e),
            _l(e, r, t, n),
            (e = jl(null, e, r, !0, i, n)))
          : ((e.tag = 0), ae && i && xc(e), $e(null, e, s, n), (e = e.child)),
        e
      );
    case 16:
      r = e.elementType;
      e: {
        switch (
          (Vi(t, e),
          (t = e.pendingProps),
          (s = r._init),
          (r = s(r._payload)),
          (e.type = r),
          (s = e.tag = uv(r)),
          (t = gt(r, t)),
          s)
        ) {
          case 0:
            e = bl(null, e, r, t, n);
            break e;
          case 1:
            e = od(null, e, r, t, n);
            break e;
          case 11:
            e = id(null, e, r, t, n);
            break e;
          case 14:
            e = ad(null, e, r, gt(r.type, t), n);
            break e;
        }
        throw Error(T(306, r, ""));
      }
      return e;
    case 0:
      return (
        (r = e.type),
        (s = e.pendingProps),
        (s = e.elementType === r ? s : gt(r, s)),
        bl(t, e, r, s, n)
      );
    case 1:
      return (
        (r = e.type),
        (s = e.pendingProps),
        (s = e.elementType === r ? s : gt(r, s)),
        od(t, e, r, s, n)
      );
    case 3:
      e: {
        if ((gp(e), t === null)) throw Error(T(387));
        ((r = e.pendingProps),
          (i = e.memoizedState),
          (s = i.element),
          Wf(t, e),
          pa(e, r, null, n));
        var o = e.memoizedState;
        if (((r = o.element), i.isDehydrated))
          if (
            ((i = {
              element: r,
              isDehydrated: !1,
              cache: o.cache,
              pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
              transitions: o.transitions,
            }),
            (e.updateQueue.baseState = i),
            (e.memoizedState = i),
            e.flags & 256)
          ) {
            ((s = Or(Error(T(423)), e)), (e = ld(t, e, r, n, s)));
            break e;
          } else if (r !== s) {
            ((s = Or(Error(T(424)), e)), (e = ld(t, e, r, n, s)));
            break e;
          } else
            for (
              et = fn(e.stateNode.containerInfo.firstChild),
                tt = e,
                ae = !0,
                wt = null,
                n = Ff(e, null, r, n),
                e.child = n;
              n;
            )
              ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
        else {
          if ((Ar(), r === s)) {
            e = Yt(t, e, n);
            break e;
          }
          $e(t, e, r, n);
        }
        e = e.child;
      }
      return e;
    case 5:
      return (
        Hf(e),
        t === null && yl(e),
        (r = e.type),
        (s = e.pendingProps),
        (i = t !== null ? t.memoizedProps : null),
        (o = s.children),
        hl(r, s) ? (o = null) : i !== null && hl(r, i) && (e.flags |= 32),
        mp(t, e),
        $e(t, e, o, n),
        e.child
      );
    case 6:
      return (t === null && yl(e), null);
    case 13:
      return yp(t, e, n);
    case 4:
      return (
        Tc(e, e.stateNode.containerInfo),
        (r = e.pendingProps),
        t === null ? (e.child = Pr(e, null, r, n)) : $e(t, e, r, n),
        e.child
      );
    case 11:
      return (
        (r = e.type),
        (s = e.pendingProps),
        (s = e.elementType === r ? s : gt(r, s)),
        id(t, e, r, s, n)
      );
    case 7:
      return ($e(t, e, e.pendingProps, n), e.child);
    case 8:
      return ($e(t, e, e.pendingProps.children, n), e.child);
    case 12:
      return ($e(t, e, e.pendingProps.children, n), e.child);
    case 10:
      e: {
        if (
          ((r = e.type._context),
          (s = e.pendingProps),
          (i = e.memoizedProps),
          (o = s.value),
          ne(ha, r._currentValue),
          (r._currentValue = o),
          i !== null)
        )
          if (kt(i.value, o)) {
            if (i.children === s.children && !qe.current) {
              e = Yt(t, e, n);
              break e;
            }
          } else
            for (i = e.child, i !== null && (i.return = e); i !== null;) {
              var l = i.dependencies;
              if (l !== null) {
                o = i.child;
                for (var c = l.firstContext; c !== null;) {
                  if (c.context === r) {
                    if (i.tag === 1) {
                      ((c = qt(-1, n & -n)), (c.tag = 2));
                      var u = i.updateQueue;
                      if (u !== null) {
                        u = u.shared;
                        var d = u.pending;
                        (d === null
                          ? (c.next = c)
                          : ((c.next = d.next), (d.next = c)),
                          (u.pending = c));
                      }
                    }
                    ((i.lanes |= n),
                      (c = i.alternate),
                      c !== null && (c.lanes |= n),
                      vl(i.return, n, e),
                      (l.lanes |= n));
                    break;
                  }
                  c = c.next;
                }
              } else if (i.tag === 10) o = i.type === e.type ? null : i.child;
              else if (i.tag === 18) {
                if (((o = i.return), o === null)) throw Error(T(341));
                ((o.lanes |= n),
                  (l = o.alternate),
                  l !== null && (l.lanes |= n),
                  vl(o, n, e),
                  (o = i.sibling));
              } else o = i.child;
              if (o !== null) o.return = i;
              else
                for (o = i; o !== null;) {
                  if (o === e) {
                    o = null;
                    break;
                  }
                  if (((i = o.sibling), i !== null)) {
                    ((i.return = o.return), (o = i));
                    break;
                  }
                  o = o.return;
                }
              i = o;
            }
        ($e(t, e, s.children, n), (e = e.child));
      }
      return e;
    case 9:
      return (
        (s = e.type),
        (r = e.pendingProps.children),
        xr(e, n),
        (s = dt(s)),
        (r = r(s)),
        (e.flags |= 1),
        $e(t, e, r, n),
        e.child
      );
    case 14:
      return (
        (r = e.type),
        (s = gt(r, e.pendingProps)),
        (s = gt(r.type, s)),
        ad(t, e, r, s, n)
      );
    case 15:
      return fp(t, e, e.type, e.pendingProps, n);
    case 17:
      return (
        (r = e.type),
        (s = e.pendingProps),
        (s = e.elementType === r ? s : gt(r, s)),
        Vi(t, e),
        (e.tag = 1),
        Ge(r) ? ((t = !0), ca(e)) : (t = !1),
        xr(e, n),
        up(e, r, s),
        _l(e, r, s, n),
        jl(null, e, r, !0, t, n)
      );
    case 19:
      return vp(t, e, n);
    case 22:
      return pp(t, e, n);
  }
  throw Error(T(156, e.tag));
};
function Op(t, e) {
  return of(t, e);
}
function cv(t, e, n, r) {
  ((this.tag = t),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = e),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null));
}
function ct(t, e, n, r) {
  return new cv(t, e, n, r);
}
function Hc(t) {
  return ((t = t.prototype), !(!t || !t.isReactComponent));
}
function uv(t) {
  if (typeof t == "function") return Hc(t) ? 1 : 0;
  if (t != null) {
    if (((t = t.$$typeof), t === cc)) return 11;
    if (t === uc) return 14;
  }
  return 2;
}
function yn(t, e) {
  var n = t.alternate;
  return (
    n === null
      ? ((n = ct(t.tag, e, t.key, t.mode)),
        (n.elementType = t.elementType),
        (n.type = t.type),
        (n.stateNode = t.stateNode),
        (n.alternate = t),
        (t.alternate = n))
      : ((n.pendingProps = e),
        (n.type = t.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = t.flags & 14680064),
    (n.childLanes = t.childLanes),
    (n.lanes = t.lanes),
    (n.child = t.child),
    (n.memoizedProps = t.memoizedProps),
    (n.memoizedState = t.memoizedState),
    (n.updateQueue = t.updateQueue),
    (e = t.dependencies),
    (n.dependencies =
      e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
    (n.sibling = t.sibling),
    (n.index = t.index),
    (n.ref = t.ref),
    n
  );
}
function Gi(t, e, n, r, s, i) {
  var o = 2;
  if (((r = t), typeof t == "function")) Hc(t) && (o = 1);
  else if (typeof t == "string") o = 5;
  else
    e: switch (t) {
      case ar:
        return Un(n.children, s, i, e);
      case lc:
        ((o = 8), (s |= 8));
        break;
      case Ho:
        return (
          (t = ct(12, n, e, s | 2)),
          (t.elementType = Ho),
          (t.lanes = i),
          t
        );
      case Vo:
        return ((t = ct(13, n, e, s)), (t.elementType = Vo), (t.lanes = i), t);
      case Ko:
        return ((t = ct(19, n, e, s)), (t.elementType = Ko), (t.lanes = i), t);
      case Wh:
        return Va(n, s, i, e);
      default:
        if (typeof t == "object" && t !== null)
          switch (t.$$typeof) {
            case Fh:
              o = 10;
              break e;
            case zh:
              o = 9;
              break e;
            case cc:
              o = 11;
              break e;
            case uc:
              o = 14;
              break e;
            case tn:
              ((o = 16), (r = null));
              break e;
          }
        throw Error(T(130, t == null ? t : typeof t, ""));
    }
  return (
    (e = ct(o, n, e, s)),
    (e.elementType = t),
    (e.type = r),
    (e.lanes = i),
    e
  );
}
function Un(t, e, n, r) {
  return ((t = ct(7, t, r, e)), (t.lanes = n), t);
}
function Va(t, e, n, r) {
  return (
    (t = ct(22, t, r, e)),
    (t.elementType = Wh),
    (t.lanes = n),
    (t.stateNode = { isHidden: !1 }),
    t
  );
}
function Ro(t, e, n) {
  return ((t = ct(6, t, null, e)), (t.lanes = n), t);
}
function Ao(t, e, n) {
  return (
    (e = ct(4, t.children !== null ? t.children : [], t.key, e)),
    (e.lanes = n),
    (e.stateNode = {
      containerInfo: t.containerInfo,
      pendingChildren: null,
      implementation: t.implementation,
    }),
    e
  );
}
function dv(t, e, n, r, s) {
  ((this.tag = e),
    (this.containerInfo = t),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = uo(0)),
    (this.expirationTimes = uo(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = uo(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = s),
    (this.mutableSourceEagerHydrationData = null));
}
function Vc(t, e, n, r, s, i, o, l, c) {
  return (
    (t = new dv(t, e, n, l, c)),
    e === 1 ? ((e = 1), i === !0 && (e |= 8)) : (e = 0),
    (i = ct(3, null, null, e)),
    (t.current = i),
    (i.stateNode = t),
    (i.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    Cc(i),
    t
  );
}
function hv(t, e, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: ir,
    key: r == null ? null : "" + r,
    children: t,
    containerInfo: e,
    implementation: n,
  };
}
function $p(t) {
  if (!t) return wn;
  t = t._reactInternals;
  e: {
    if (Kn(t) !== t || t.tag !== 1) throw Error(T(170));
    var e = t;
    do {
      switch (e.tag) {
        case 3:
          e = e.stateNode.context;
          break e;
        case 1:
          if (Ge(e.type)) {
            e = e.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      e = e.return;
    } while (e !== null);
    throw Error(T(171));
  }
  if (t.tag === 1) {
    var n = t.type;
    if (Ge(n)) return $f(t, n, e);
  }
  return e;
}
function Dp(t, e, n, r, s, i, o, l, c) {
  return (
    (t = Vc(n, r, !0, t, s, i, o, l, c)),
    (t.context = $p(null)),
    (n = t.current),
    (r = De()),
    (s = gn(n)),
    (i = qt(r, s)),
    (i.callback = e ?? null),
    pn(n, i, s),
    (t.current.lanes = s),
    Zs(t, s, r),
    Je(t, r),
    t
  );
}
function Ka(t, e, n, r) {
  var s = e.current,
    i = De(),
    o = gn(s);
  return (
    (n = $p(n)),
    e.context === null ? (e.context = n) : (e.pendingContext = n),
    (e = qt(i, o)),
    (e.payload = { element: t }),
    (r = r === void 0 ? null : r),
    r !== null && (e.callback = r),
    (t = pn(s, e, o)),
    t !== null && (bt(t, s, o, i), zi(t, s, o)),
    o
  );
}
function ba(t) {
  if (((t = t.current), !t.child)) return null;
  switch (t.child.tag) {
    case 5:
      return t.child.stateNode;
    default:
      return t.child.stateNode;
  }
}
function vd(t, e) {
  if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
    var n = t.retryLane;
    t.retryLane = n !== 0 && n < e ? n : e;
  }
}
function Kc(t, e) {
  (vd(t, e), (t = t.alternate) && vd(t, e));
}
function fv() {
  return null;
}
var Lp =
  typeof reportError == "function"
    ? reportError
    : function (t) {
        console.error(t);
      };
function qc(t) {
  this._internalRoot = t;
}
qa.prototype.render = qc.prototype.render = function (t) {
  var e = this._internalRoot;
  if (e === null) throw Error(T(409));
  Ka(t, e, null, null);
};
qa.prototype.unmount = qc.prototype.unmount = function () {
  var t = this._internalRoot;
  if (t !== null) {
    this._internalRoot = null;
    var e = t.containerInfo;
    (Hn(function () {
      Ka(null, t, null, null);
    }),
      (e[Jt] = null));
  }
};
function qa(t) {
  this._internalRoot = t;
}
qa.prototype.unstable_scheduleHydration = function (t) {
  if (t) {
    var e = pf();
    t = { blockedOn: null, target: t, priority: e };
    for (var n = 0; n < rn.length && e !== 0 && e < rn[n].priority; n++);
    (rn.splice(n, 0, t), n === 0 && gf(t));
  }
};
function Gc(t) {
  return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
}
function Ga(t) {
  return !(
    !t ||
    (t.nodeType !== 1 &&
      t.nodeType !== 9 &&
      t.nodeType !== 11 &&
      (t.nodeType !== 8 || t.nodeValue !== " react-mount-point-unstable "))
  );
}
function wd() {}
function pv(t, e, n, r, s) {
  if (s) {
    if (typeof r == "function") {
      var i = r;
      r = function () {
        var u = ba(o);
        i.call(u);
      };
    }
    var o = Dp(e, r, t, 0, null, !1, !1, "", wd);
    return (
      (t._reactRootContainer = o),
      (t[Jt] = o.current),
      As(t.nodeType === 8 ? t.parentNode : t),
      Hn(),
      o
    );
  }
  for (; (s = t.lastChild);) t.removeChild(s);
  if (typeof r == "function") {
    var l = r;
    r = function () {
      var u = ba(c);
      l.call(u);
    };
  }
  var c = Vc(t, 0, !1, null, null, !1, !1, "", wd);
  return (
    (t._reactRootContainer = c),
    (t[Jt] = c.current),
    As(t.nodeType === 8 ? t.parentNode : t),
    Hn(function () {
      Ka(e, c, n, r);
    }),
    c
  );
}
function Ja(t, e, n, r, s) {
  var i = n._reactRootContainer;
  if (i) {
    var o = i;
    if (typeof s == "function") {
      var l = s;
      s = function () {
        var c = ba(o);
        l.call(c);
      };
    }
    Ka(e, o, t, s);
  } else o = pv(n, e, t, s, r);
  return ba(o);
}
hf = function (t) {
  switch (t.tag) {
    case 3:
      var e = t.stateNode;
      if (e.current.memoizedState.isDehydrated) {
        var n = as(e.pendingLanes);
        n !== 0 &&
          (fc(e, n | 1), Je(e, pe()), !(G & 6) && (($r = pe() + 500), bn()));
      }
      break;
    case 13:
      (Hn(function () {
        var r = Qt(t, 1);
        if (r !== null) {
          var s = De();
          bt(r, t, 1, s);
        }
      }),
        Kc(t, 1));
  }
};
pc = function (t) {
  if (t.tag === 13) {
    var e = Qt(t, 134217728);
    if (e !== null) {
      var n = De();
      bt(e, t, 134217728, n);
    }
    Kc(t, 134217728);
  }
};
ff = function (t) {
  if (t.tag === 13) {
    var e = gn(t),
      n = Qt(t, e);
    if (n !== null) {
      var r = De();
      bt(n, t, e, r);
    }
    Kc(t, e);
  }
};
pf = function () {
  return Z;
};
mf = function (t, e) {
  var n = Z;
  try {
    return ((Z = t), e());
  } finally {
    Z = n;
  }
};
nl = function (t, e, n) {
  switch (e) {
    case "input":
      if ((Jo(t, n), (e = n.name), n.type === "radio" && e != null)) {
        for (n = t; n.parentNode;) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + e) + '][type="radio"]',
          ),
            e = 0;
          e < n.length;
          e++
        ) {
          var r = n[e];
          if (r !== t && r.form === t.form) {
            var s = Ma(r);
            if (!s) throw Error(T(90));
            (Vh(r), Jo(r, s));
          }
        }
      }
      break;
    case "textarea":
      qh(t, n);
      break;
    case "select":
      ((e = n.value), e != null && yr(t, !!n.multiple, e, !1));
  }
};
ef = Fc;
tf = Hn;
var mv = { usingClientEntryPoint: !1, Events: [ei, ur, Ma, Zh, Xh, Fc] },
  es = {
    findFiberByHostInstance: Rn,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  gv = {
    bundleType: es.bundleType,
    version: es.version,
    rendererPackageName: es.rendererPackageName,
    rendererConfig: es.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: Xt.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (t) {
      return ((t = sf(t)), t === null ? null : t.stateNode);
    },
    findFiberByHostInstance: es.findFiberByHostInstance || fv,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Si = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Si.isDisabled && Si.supportsFiber)
    try {
      (($a = Si.inject(gv)), (Rt = Si));
    } catch {}
}
rt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = mv;
rt.createPortal = function (t, e) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!Gc(e)) throw Error(T(200));
  return hv(t, e, null, n);
};
rt.createRoot = function (t, e) {
  if (!Gc(t)) throw Error(T(299));
  var n = !1,
    r = "",
    s = Lp;
  return (
    e != null &&
      (e.unstable_strictMode === !0 && (n = !0),
      e.identifierPrefix !== void 0 && (r = e.identifierPrefix),
      e.onRecoverableError !== void 0 && (s = e.onRecoverableError)),
    (e = Vc(t, 1, !1, null, null, n, !1, r, s)),
    (t[Jt] = e.current),
    As(t.nodeType === 8 ? t.parentNode : t),
    new qc(e)
  );
};
rt.findDOMNode = function (t) {
  if (t == null) return null;
  if (t.nodeType === 1) return t;
  var e = t._reactInternals;
  if (e === void 0)
    throw typeof t.render == "function"
      ? Error(T(188))
      : ((t = Object.keys(t).join(",")), Error(T(268, t)));
  return ((t = sf(e)), (t = t === null ? null : t.stateNode), t);
};
rt.flushSync = function (t) {
  return Hn(t);
};
rt.hydrate = function (t, e, n) {
  if (!Ga(e)) throw Error(T(200));
  return Ja(null, t, e, !0, n);
};
rt.hydrateRoot = function (t, e, n) {
  if (!Gc(t)) throw Error(T(405));
  var r = (n != null && n.hydratedSources) || null,
    s = !1,
    i = "",
    o = Lp;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (s = !0),
      n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (o = n.onRecoverableError)),
    (e = Dp(e, null, t, 1, n ?? null, s, !1, i, o)),
    (t[Jt] = e.current),
    As(t),
    r)
  )
    for (t = 0; t < r.length; t++)
      ((n = r[t]),
        (s = n._getVersion),
        (s = s(n._source)),
        e.mutableSourceEagerHydrationData == null
          ? (e.mutableSourceEagerHydrationData = [n, s])
          : e.mutableSourceEagerHydrationData.push(n, s));
  return new qa(e);
};
rt.render = function (t, e, n) {
  if (!Ga(e)) throw Error(T(200));
  return Ja(null, t, e, !1, n);
};
rt.unmountComponentAtNode = function (t) {
  if (!Ga(t)) throw Error(T(40));
  return t._reactRootContainer
    ? (Hn(function () {
        Ja(null, null, t, !1, function () {
          ((t._reactRootContainer = null), (t[Jt] = null));
        });
      }),
      !0)
    : !1;
};
rt.unstable_batchedUpdates = Fc;
rt.unstable_renderSubtreeIntoContainer = function (t, e, n, r) {
  if (!Ga(n)) throw Error(T(200));
  if (t == null || t._reactInternals === void 0) throw Error(T(38));
  return Ja(t, e, n, !1, r);
};
rt.version = "18.3.1-next-f1338f8080-20240426";
function Up() {
  if (!(
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
  ))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Up);
    } catch (t) {
      console.error(t);
    }
}
(Up(), (Lh.exports = rt));
var yv = Lh.exports,
  Mp,
  _d = yv;
((Mp = _d.createRoot), _d.hydrateRoot);
const vv = "modulepreload",
  wv = function (t) {
    return "/" + t;
  },
  xd = {},
  Bp = function (e, n, r) {
    let s = Promise.resolve();
    if (n && n.length > 0) {
      document.getElementsByTagName("link");
      const o = document.querySelector("meta[property=csp-nonce]"),
        l =
          (o == null ? void 0 : o.nonce) ||
          (o == null ? void 0 : o.getAttribute("nonce"));
      s = Promise.allSettled(
        n.map((c) => {
          if (((c = wv(c)), c in xd)) return;
          xd[c] = !0;
          const u = c.endsWith(".css"),
            d = u ? '[rel="stylesheet"]' : "";
          if (document.querySelector(`link[href="${c}"]${d}`)) return;
          const f = document.createElement("link");
          if (
            ((f.rel = u ? "stylesheet" : vv),
            u || (f.as = "script"),
            (f.crossOrigin = ""),
            (f.href = c),
            l && f.setAttribute("nonce", l),
            document.head.appendChild(f),
            u)
          )
            return new Promise((m, g) => {
              (f.addEventListener("load", m),
                f.addEventListener("error", () =>
                  g(new Error(`Unable to preload CSS for ${c}`)),
                ));
            });
        }),
      );
    }
    function i(o) {
      const l = new Event("vite:preloadError", { cancelable: !0 });
      if (((l.payload = o), window.dispatchEvent(l), !l.defaultPrevented))
        throw o;
    }
    return s.then((o) => {
      for (const l of o || []) l.status === "rejected" && i(l.reason);
      return e().catch(i);
    });
  };
function _v(t = {}) {
  const {
    immediate: e = !1,
    onNeedRefresh: n,
    onOfflineReady: r,
    onRegistered: s,
    onRegisteredSW: i,
    onRegisterError: o,
  } = t;
  let l, c;
  const u = async (f = !0) => {
    await c;
  };
  async function d() {
    if ("serviceWorker" in navigator) {
      if (
        ((l = await Bp(async () => {
          const { Workbox: f } =
            await import("./workbox-window.prod.es5-BqEJf4Xk.js");
          return { Workbox: f };
        }, [])
          .then(
            ({ Workbox: f }) =>
              new f("/sw.js", { scope: "/", type: "classic" }),
          )
          .catch((f) => {
            o == null || o(f);
          })),
        !l)
      )
        return;
      (l.addEventListener("activated", (f) => {
        (f.isUpdate || f.isExternal) && window.location.reload();
      }),
        l.addEventListener("installed", (f) => {
          f.isUpdate || r == null || r();
        }),
        l
          .register({ immediate: e })
          .then((f) => {
            i ? i("/sw.js", f) : s == null || s(f);
          })
          .catch((f) => {
            o == null || o(f);
          }));
    }
  }
  return ((c = d()), u);
}
const xv = Symbol.for("@supabase/supabase-js.traceContextExtractor");
function bv() {
  return globalThis[xv];
}
function Qa(t, e) {
  var n = {};
  for (var r in t)
    Object.prototype.hasOwnProperty.call(t, r) &&
      e.indexOf(r) < 0 &&
      (n[r] = t[r]);
  if (t != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, r = Object.getOwnPropertySymbols(t); s < r.length; s++)
      e.indexOf(r[s]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(t, r[s]) &&
        (n[r[s]] = t[r[s]]);
  return n;
}
function jv(t, e, n, r) {
  function s(i) {
    return i instanceof n
      ? i
      : new n(function (o) {
          o(i);
        });
  }
  return new (n || (n = Promise))(function (i, o) {
    function l(d) {
      try {
        u(r.next(d));
      } catch (f) {
        o(f);
      }
    }
    function c(d) {
      try {
        u(r.throw(d));
      } catch (f) {
        o(f);
      }
    }
    function u(d) {
      d.done ? i(d.value) : s(d.value).then(l, c);
    }
    u((r = r.apply(t, e || [])).next());
  });
}
const kv = (t) => (t ? (...e) => t(...e) : (...e) => fetch(...e));
class Jc extends Error {
  constructor(e, n = "FunctionsError", r) {
    (super(e), (this.name = n), (this.context = r));
  }
  toJSON() {
    return { name: this.name, message: this.message, context: this.context };
  }
}
class Sv extends Jc {
  constructor(e) {
    super(
      "Failed to send a request to the Edge Function",
      "FunctionsFetchError",
      e,
    );
  }
}
class bd extends Jc {
  constructor(e) {
    super("Relay Error invoking the Edge Function", "FunctionsRelayError", e);
  }
}
class jd extends Jc {
  constructor(e) {
    super(
      "Edge Function returned a non-2xx status code",
      "FunctionsHttpError",
      e,
    );
  }
}
var $l;
(function (t) {
  ((t.Any = "any"),
    (t.ApNortheast1 = "ap-northeast-1"),
    (t.ApNortheast2 = "ap-northeast-2"),
    (t.ApSouth1 = "ap-south-1"),
    (t.ApSoutheast1 = "ap-southeast-1"),
    (t.ApSoutheast2 = "ap-southeast-2"),
    (t.CaCentral1 = "ca-central-1"),
    (t.EuCentral1 = "eu-central-1"),
    (t.EuWest1 = "eu-west-1"),
    (t.EuWest2 = "eu-west-2"),
    (t.EuWest3 = "eu-west-3"),
    (t.SaEast1 = "sa-east-1"),
    (t.UsEast1 = "us-east-1"),
    (t.UsWest1 = "us-west-1"),
    (t.UsWest2 = "us-west-2"));
})($l || ($l = {}));
class Ev {
  constructor(e, { headers: n = {}, customFetch: r, region: s = $l.Any } = {}) {
    ((this.url = e),
      (this.headers = n),
      (this.region = s),
      (this.fetch = kv(r)));
  }
  setAuth(e) {
    this.headers.Authorization = `Bearer ${e}`;
  }
  invoke(e) {
    return jv(this, arguments, void 0, function* (n, r = {}) {
      var s, i;
      let o, l, c;
      try {
        const { headers: u, method: d, body: f, signal: m, timeout: g } = r;
        let y = {},
          { region: w } = r;
        w || (w = this.region);
        const x = new URL(`${this.url}/${n}`);
        w &&
          w !== "any" &&
          ((y["x-region"] = w), x.searchParams.set("forceFunctionRegion", w));
        let h;
        const p =
          !!u && Object.keys(u).some((E) => E.toLowerCase() === "content-type");
        f && !p
          ? (typeof Blob < "u" && f instanceof Blob) || f instanceof ArrayBuffer
            ? ((y["Content-Type"] = f.type || "application/octet-stream"),
              (h = f))
            : typeof f == "string"
              ? ((y["Content-Type"] = "text/plain"), (h = f))
              : typeof FormData < "u" && f instanceof FormData
                ? (h = f)
                : ((y["Content-Type"] = "application/json"),
                  (h = JSON.stringify(f)))
          : f &&
              typeof f != "string" &&
              !(typeof Blob < "u" && f instanceof Blob) &&
              !(f instanceof ArrayBuffer) &&
              !(typeof FormData < "u" && f instanceof FormData)
            ? (h = JSON.stringify(f))
            : (h = f);
        let v = m;
        g &&
          ((l = new AbortController()),
          (o = setTimeout(() => l.abort(), g)),
          m
            ? ((v = l.signal),
              (c = () => l.abort()),
              m.addEventListener("abort", c))
            : (v = l.signal));
        const b = yield this.fetch(x.toString(), {
            method: d || "POST",
            headers: Object.assign(
              Object.assign(Object.assign({}, y), this.headers),
              u,
            ),
            body: h,
            signal: v,
          }).catch((E) => {
            throw new Sv(E);
          }),
          _ = b.headers.get("x-relay-error");
        if (_ && _ === "true") throw new bd(b);
        if (!b.ok) throw new jd(b);
        let k = (
            (s = b.headers.get("Content-Type")) !== null && s !== void 0
              ? s
              : "text/plain"
          )
            .split(";")[0]
            .trim()
            .toLowerCase(),
          S;
        return (
          k === "application/json"
            ? (S = yield b.json())
            : k === "application/octet-stream" || k === "application/pdf"
              ? (S = yield b.blob())
              : k === "text/event-stream"
                ? (S = b)
                : k === "multipart/form-data"
                  ? (S = yield b.formData())
                  : (S = yield b.text()),
          { data: S, error: null, response: b }
        );
      } catch (u) {
        return {
          data: null,
          error: u,
          response: u instanceof jd || u instanceof bd ? u.context : void 0,
        };
      } finally {
        (o && clearTimeout(o),
          c &&
            ((i = r.signal) === null ||
              i === void 0 ||
              i.removeEventListener("abort", c)));
      }
    });
  }
}
var jr = class extends Error {
  constructor(t) {
    (super(t.message),
      (this.name = "PostgrestError"),
      (this.details = t.details),
      (this.hint = t.hint),
      (this.code = t.code));
  }
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      details: this.details,
      hint: this.hint,
      code: this.code,
    };
  }
};
const Fp = 3,
  kd = (t) => Math.min(1e3 * 2 ** t, 3e4),
  Nv = [520, 503],
  zp = ["GET", "HEAD", "OPTIONS"];
function Bs(t) {
  "@babel/helpers - typeof";
  return (
    (Bs =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == "function" &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? "symbol"
              : typeof e;
          }),
    Bs(t)
  );
}
function Cv(t, e) {
  if (Bs(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(t, e);
    if (Bs(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function Tv(t) {
  var e = Cv(t, "string");
  return Bs(e) == "symbol" ? e : e + "";
}
function Rv(t, e, n) {
  return (
    (e = Tv(e)) in t
      ? Object.defineProperty(t, e, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (t[e] = n),
    t
  );
}
function Sd(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(t);
    (e &&
      (r = r.filter(function (s) {
        return Object.getOwnPropertyDescriptor(t, s).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function In(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2
      ? Sd(Object(n), !0).forEach(function (r) {
          Rv(t, r, n[r]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n))
        : Sd(Object(n)).forEach(function (r) {
            Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(n, r));
          });
  }
  return t;
}
function Ed(t, e) {
  return new Promise((n) => {
    if (e != null && e.aborted) {
      n();
      return;
    }
    const r = setTimeout(() => {
      (e == null || e.removeEventListener("abort", s), n());
    }, t);
    function s() {
      (clearTimeout(r), n());
    }
    e == null || e.addEventListener("abort", s);
  });
}
function Av(t, e, n, r) {
  return !(!r || n >= Fp || !zp.includes(t) || !Nv.includes(e));
}
async function Wp(t, e, n, r) {
  let s = 0;
  for (;;) {
    const c = In({}, n.headers);
    s > 0 && (c["X-Retry-Count"] = String(s));
    let u;
    try {
      u = await t(e, {
        method: n.method,
        headers: c,
        body: n.body,
        signal: n.signal,
      });
    } catch (d) {
      var i;
      if (
        (d == null ? void 0 : d.name) === "AbortError" ||
        (d == null ? void 0 : d.code) === "ABORT_ERR" ||
        ((d == null ? void 0 : d.name) === "TimeoutError" &&
          !((i = n.signal) === null || i === void 0) &&
          i.aborted) ||
        !zp.includes(n.method)
      )
        throw d;
      if (r && s < Fp) {
        const f = kd(s);
        (s++, await Ed(f, n.signal));
        continue;
      }
      throw d;
    }
    if (Av(n.method, u.status, s, r)) {
      var o, l;
      const d =
          (o =
            (l = u.headers) === null || l === void 0
              ? void 0
              : l.get("Retry-After")) !== null && o !== void 0
            ? o
            : null,
        f = d !== null ? Math.max(0, parseInt(d, 10) || 0) * 1e3 : kd(s);
      (await u.text(), s++, await Ed(f, n.signal));
      continue;
    }
    return u;
  }
}
var Pv = class {
    constructor(t) {
      var e, n, r, s, i;
      ((this.shouldThrowOnError = !1),
        (this.retryEnabled = !0),
        (this.method = t.method),
        (this.url = t.url),
        (this.headers = new Headers(t.headers)),
        (this.schema = t.schema),
        (this.body = t.body),
        (this.shouldThrowOnError =
          (e = t.shouldThrowOnError) !== null && e !== void 0 ? e : !1),
        (this.signal = t.signal),
        (this.isMaybeSingle =
          (n = t.isMaybeSingle) !== null && n !== void 0 ? n : !1),
        (this.shouldStripNulls =
          (r = t.shouldStripNulls) !== null && r !== void 0 ? r : !1),
        (this.urlLengthLimit =
          (s = t.urlLengthLimit) !== null && s !== void 0 ? s : 8e3),
        (this.retryEnabled = (i = t.retry) !== null && i !== void 0 ? i : !0),
        t.fetch ? (this.fetch = t.fetch) : (this.fetch = fetch));
    }
    throwOnError() {
      return ((this.shouldThrowOnError = !0), this);
    }
    stripNulls() {
      if (this.headers.get("Accept") === "text/csv")
        throw new Error("stripNulls() cannot be used with csv()");
      return ((this.shouldStripNulls = !0), this);
    }
    setHeader(t, e) {
      return (
        (this.headers = new Headers(this.headers)),
        this.headers.set(t, e),
        this
      );
    }
    retry(t) {
      return ((this.retryEnabled = t), this);
    }
    then(t, e) {
      var n = this;
      if (
        (this.schema === void 0 ||
          (["GET", "HEAD"].includes(this.method)
            ? this.headers.set("Accept-Profile", this.schema)
            : this.headers.set("Content-Profile", this.schema)),
        this.method !== "GET" &&
          this.method !== "HEAD" &&
          this.headers.set("Content-Type", "application/json"),
        this.shouldStripNulls)
      ) {
        const o = this.headers.get("Accept");
        o === "application/vnd.pgrst.object+json"
          ? this.headers.set(
              "Accept",
              "application/vnd.pgrst.object+json;nulls=stripped",
            )
          : (!o || o === "application/json") &&
            this.headers.set(
              "Accept",
              "application/vnd.pgrst.array+json;nulls=stripped",
            );
      }
      const r = this.fetch;
      let i = (async () => {
        const o = {};
        n.headers.forEach((c, u) => {
          o[u] = c;
        });
        const l = await Wp(
          r,
          n.url.toString(),
          {
            method: n.method,
            headers: o,
            body: JSON.stringify(n.body, (c, u) =>
              typeof u == "bigint" ? u.toString() : u,
            ),
            signal: n.signal,
          },
          n.retryEnabled,
        );
        return await n.processResponse(l);
      })();
      return (
        this.shouldThrowOnError ||
          (i = i.catch((o) => {
            var l;
            let c = "",
              u = "",
              d = "";
            const f = o == null ? void 0 : o.cause;
            if (f) {
              var m, g, y, w;
              const p =
                  (m = f == null ? void 0 : f.message) !== null && m !== void 0
                    ? m
                    : "",
                v =
                  (g = f == null ? void 0 : f.code) !== null && g !== void 0
                    ? g
                    : "";
              ((c = `${(y = o == null ? void 0 : o.name) !== null && y !== void 0 ? y : "FetchError"}: ${o == null ? void 0 : o.message}`),
                (c += `

Caused by: ${(w = f == null ? void 0 : f.name) !== null && w !== void 0 ? w : "Error"}: ${p}`),
                v && (c += ` (${v})`),
                f != null &&
                  f.stack &&
                  (c += `
${f.stack}`));
            } else {
              var x;
              c =
                (x = o == null ? void 0 : o.stack) !== null && x !== void 0
                  ? x
                  : "";
            }
            const h = this.url.toString().length;
            return (
              (o == null ? void 0 : o.name) === "AbortError" ||
              (o == null ? void 0 : o.code) === "ABORT_ERR"
                ? ((d = ""),
                  (u = "Request was aborted (timeout or manual cancellation)"),
                  h > this.urlLengthLimit &&
                    (u += `. Note: Your request URL is ${h} characters, which may exceed server limits. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [many IDs])), consider using an RPC function to pass values server-side.`))
                : ((f == null ? void 0 : f.name) === "HeadersOverflowError" ||
                    (f == null ? void 0 : f.code) ===
                      "UND_ERR_HEADERS_OVERFLOW") &&
                  ((d = ""),
                  (u = "HTTP headers exceeded server limits (typically 16KB)"),
                  h > this.urlLengthLimit &&
                    (u += `. Your request URL is ${h} characters. If selecting many fields, consider using views. If filtering with large arrays (e.g., .in('id', [200+ IDs])), consider using an RPC function instead.`)),
              {
                success: !1,
                error: {
                  message: `${(l = o == null ? void 0 : o.name) !== null && l !== void 0 ? l : "FetchError"}: ${o == null ? void 0 : o.message}`,
                  details: c,
                  hint: u,
                  code: d,
                },
                data: null,
                count: null,
                status: 0,
                statusText: "",
              }
            );
          })),
        i.then(t, e)
      );
    }
    async processResponse(t) {
      var e = this;
      let n = null,
        r = null,
        s = null,
        i = t.status,
        o = t.statusText;
      if (t.ok) {
        var l, c;
        if (e.method !== "HEAD") {
          var u;
          const g = await t.text();
          if (g !== "")
            if (e.headers.get("Accept") === "text/csv") r = g;
            else if (
              e.headers.get("Accept") &&
              !((u = e.headers.get("Accept")) === null || u === void 0) &&
              u.includes("application/vnd.pgrst.plan+text")
            )
              r = g;
            else
              try {
                r = JSON.parse(g);
              } catch {
                if (((n = { message: g }), (r = null), e.shouldThrowOnError))
                  throw new jr({ message: g, details: "", hint: "", code: "" });
              }
        }
        const f =
            (l = e.headers.get("Prefer")) === null || l === void 0
              ? void 0
              : l.match(/count=(exact|planned|estimated)/),
          m =
            (c = t.headers.get("content-range")) === null || c === void 0
              ? void 0
              : c.split("/");
        if (
          (f && m && m.length > 1 && (s = parseInt(m[1])),
          e.isMaybeSingle && Array.isArray(r))
        )
          if (r.length > 1) {
            if (
              ((n = {
                code: "PGRST116",
                details: `Results contain ${r.length} rows, application/vnd.pgrst.object+json requires 1 row`,
                hint: null,
                message:
                  "JSON object requested, multiple (or no) rows returned",
              }),
              (r = null),
              (s = null),
              (i = 406),
              (o = "Not Acceptable"),
              e.shouldThrowOnError)
            ) {
              var d;
              throw new jr(
                In(
                  In({}, n),
                  {},
                  { hint: (d = n.hint) !== null && d !== void 0 ? d : "" },
                ),
              );
            }
          } else r.length === 1 ? (r = r[0]) : (r = null);
      } else {
        const f = await t.text();
        try {
          ((n = JSON.parse(f)),
            Array.isArray(n) &&
              t.status === 404 &&
              ((r = []), (n = null), (i = 200), (o = "OK")));
        } catch {
          t.status === 404 && f === ""
            ? ((i = 204), (o = "No Content"))
            : (n = { message: f });
        }
        if (n && e.shouldThrowOnError) throw new jr(n);
      }
      return {
        success: n === null,
        error: n,
        data: r,
        count: s,
        status: i,
        statusText: o,
      };
    }
    returns() {
      return this;
    }
    overrideTypes() {
      return this;
    }
  },
  Iv = class extends Pv {
    throwOnError() {
      return super.throwOnError();
    }
    select(t) {
      let e = !1;
      const n = (t ?? "*")
        .split("")
        .map((r) => (/\s/.test(r) && !e ? "" : (r === '"' && (e = !e), r)))
        .join("");
      return (
        this.url.searchParams.set("select", n),
        this.headers.append("Prefer", "return=representation"),
        this
      );
    }
    order(
      t,
      {
        ascending: e = !0,
        nullsFirst: n,
        foreignTable: r,
        referencedTable: s = r,
      } = {},
    ) {
      const i = s ? `${s}.order` : "order",
        o = this.url.searchParams.get(i);
      return (
        this.url.searchParams.set(
          i,
          `${o ? `${o},` : ""}${t}.${e ? "asc" : "desc"}${n === void 0 ? "" : n ? ".nullsfirst" : ".nullslast"}`,
        ),
        this
      );
    }
    limit(t, { foreignTable: e, referencedTable: n = e } = {}) {
      const r = typeof n > "u" ? "limit" : `${n}.limit`;
      return (this.url.searchParams.set(r, `${t}`), this);
    }
    range(t, e, { foreignTable: n, referencedTable: r = n } = {}) {
      const s = typeof r > "u" ? "offset" : `${r}.offset`,
        i = typeof r > "u" ? "limit" : `${r}.limit`;
      return (
        this.url.searchParams.set(s, `${t}`),
        this.url.searchParams.set(i, `${e - t + 1}`),
        this
      );
    }
    abortSignal(t) {
      return ((this.signal = t), this);
    }
    single() {
      return (
        this.headers.set("Accept", "application/vnd.pgrst.object+json"),
        this
      );
    }
    maybeSingle() {
      return ((this.isMaybeSingle = !0), this);
    }
    csv() {
      return (this.headers.set("Accept", "text/csv"), this);
    }
    geojson() {
      return (this.headers.set("Accept", "application/geo+json"), this);
    }
    explain({
      analyze: t = !1,
      verbose: e = !1,
      settings: n = !1,
      buffers: r = !1,
      wal: s = !1,
      format: i = "text",
    } = {}) {
      var o;
      const l = [
          t ? "analyze" : null,
          e ? "verbose" : null,
          n ? "settings" : null,
          r ? "buffers" : null,
          s ? "wal" : null,
        ]
          .filter(Boolean)
          .join("|"),
        c =
          (o = this.headers.get("Accept")) !== null && o !== void 0
            ? o
            : "application/json";
      return (
        this.headers.set(
          "Accept",
          `application/vnd.pgrst.plan+${i}; for="${c}"; options=${l};`,
        ),
        i === "json" ? this : this
      );
    }
    rollback() {
      return (this.headers.append("Prefer", "tx=rollback"), this);
    }
    returns() {
      return this;
    }
    maxAffected(t) {
      return (
        this.headers.append("Prefer", "handling=strict"),
        this.headers.append("Prefer", `max-affected=${t}`),
        this
      );
    }
  };
const Nd = new RegExp("[,()]");
var tr = class extends Iv {
    throwOnError() {
      return super.throwOnError();
    }
    eq(t, e) {
      return (this.url.searchParams.append(t, `eq.${e}`), this);
    }
    neq(t, e) {
      return (this.url.searchParams.append(t, `neq.${e}`), this);
    }
    gt(t, e) {
      return (this.url.searchParams.append(t, `gt.${e}`), this);
    }
    gte(t, e) {
      return (this.url.searchParams.append(t, `gte.${e}`), this);
    }
    lt(t, e) {
      return (this.url.searchParams.append(t, `lt.${e}`), this);
    }
    lte(t, e) {
      return (this.url.searchParams.append(t, `lte.${e}`), this);
    }
    like(t, e) {
      return (this.url.searchParams.append(t, `like.${e}`), this);
    }
    likeAllOf(t, e) {
      return (
        this.url.searchParams.append(t, `like(all).{${e.join(",")}}`),
        this
      );
    }
    likeAnyOf(t, e) {
      return (
        this.url.searchParams.append(t, `like(any).{${e.join(",")}}`),
        this
      );
    }
    ilike(t, e) {
      return (this.url.searchParams.append(t, `ilike.${e}`), this);
    }
    ilikeAllOf(t, e) {
      return (
        this.url.searchParams.append(t, `ilike(all).{${e.join(",")}}`),
        this
      );
    }
    ilikeAnyOf(t, e) {
      return (
        this.url.searchParams.append(t, `ilike(any).{${e.join(",")}}`),
        this
      );
    }
    regexMatch(t, e) {
      return (this.url.searchParams.append(t, `match.${e}`), this);
    }
    regexIMatch(t, e) {
      return (this.url.searchParams.append(t, `imatch.${e}`), this);
    }
    is(t, e) {
      return (this.url.searchParams.append(t, `is.${e}`), this);
    }
    isDistinct(t, e) {
      return (this.url.searchParams.append(t, `isdistinct.${e}`), this);
    }
    in(t, e) {
      const n = Array.from(new Set(e))
        .map((r) => (typeof r == "string" && Nd.test(r) ? `"${r}"` : `${r}`))
        .join(",");
      return (this.url.searchParams.append(t, `in.(${n})`), this);
    }
    notIn(t, e) {
      const n = Array.from(new Set(e))
        .map((r) => (typeof r == "string" && Nd.test(r) ? `"${r}"` : `${r}`))
        .join(",");
      return (this.url.searchParams.append(t, `not.in.(${n})`), this);
    }
    contains(t, e) {
      return (
        typeof e == "string"
          ? this.url.searchParams.append(t, `cs.${e}`)
          : Array.isArray(e)
            ? this.url.searchParams.append(t, `cs.{${e.join(",")}}`)
            : this.url.searchParams.append(t, `cs.${JSON.stringify(e)}`),
        this
      );
    }
    containedBy(t, e) {
      return (
        typeof e == "string"
          ? this.url.searchParams.append(t, `cd.${e}`)
          : Array.isArray(e)
            ? this.url.searchParams.append(t, `cd.{${e.join(",")}}`)
            : this.url.searchParams.append(t, `cd.${JSON.stringify(e)}`),
        this
      );
    }
    rangeGt(t, e) {
      return (this.url.searchParams.append(t, `sr.${e}`), this);
    }
    rangeGte(t, e) {
      return (this.url.searchParams.append(t, `nxl.${e}`), this);
    }
    rangeLt(t, e) {
      return (this.url.searchParams.append(t, `sl.${e}`), this);
    }
    rangeLte(t, e) {
      return (this.url.searchParams.append(t, `nxr.${e}`), this);
    }
    rangeAdjacent(t, e) {
      return (this.url.searchParams.append(t, `adj.${e}`), this);
    }
    overlaps(t, e) {
      return (
        typeof e == "string"
          ? this.url.searchParams.append(t, `ov.${e}`)
          : this.url.searchParams.append(t, `ov.{${e.join(",")}}`),
        this
      );
    }
    textSearch(t, e, { config: n, type: r } = {}) {
      let s = "";
      r === "plain"
        ? (s = "pl")
        : r === "phrase"
          ? (s = "ph")
          : r === "websearch" && (s = "w");
      const i = n === void 0 ? "" : `(${n})`;
      return (this.url.searchParams.append(t, `${s}fts${i}.${e}`), this);
    }
    match(t) {
      return (
        Object.entries(t)
          .filter(([e, n]) => n !== void 0)
          .forEach(([e, n]) => {
            this.url.searchParams.append(e, `eq.${n}`);
          }),
        this
      );
    }
    not(t, e, n) {
      return (this.url.searchParams.append(t, `not.${e}.${n}`), this);
    }
    or(t, { foreignTable: e, referencedTable: n = e } = {}) {
      const r = n ? `${n}.or` : "or";
      return (this.url.searchParams.append(r, `(${t})`), this);
    }
    filter(t, e, n) {
      return (this.url.searchParams.append(t, `${e}.${n}`), this);
    }
  },
  Ov = class {
    constructor(
      t,
      {
        headers: e = {},
        schema: n,
        fetch: r,
        urlLengthLimit: s = 8e3,
        retry: i,
      },
    ) {
      ((this.url = t),
        (this.headers = new Headers(e)),
        (this.schema = n),
        (this.fetch = r),
        (this.urlLengthLimit = s),
        (this.retry = i));
    }
    cloneRequestState() {
      return {
        url: new URL(this.url.toString()),
        headers: new Headers(this.headers),
      };
    }
    select(t, e) {
      const { head: n = !1, count: r } = e ?? {},
        s = n ? "HEAD" : "GET";
      let i = !1;
      const o = (t ?? "*")
          .split("")
          .map((u) => (/\s/.test(u) && !i ? "" : (u === '"' && (i = !i), u)))
          .join(""),
        { url: l, headers: c } = this.cloneRequestState();
      return (
        l.searchParams.set("select", o),
        r && c.append("Prefer", `count=${r}`),
        new tr({
          method: s,
          url: l,
          headers: c,
          schema: this.schema,
          fetch: this.fetch,
          urlLengthLimit: this.urlLengthLimit,
          retry: this.retry,
        })
      );
    }
    insert(t, { count: e, defaultToNull: n = !0 } = {}) {
      var r;
      const s = "POST",
        { url: i, headers: o } = this.cloneRequestState();
      if (
        (e && o.append("Prefer", `count=${e}`),
        n || o.append("Prefer", "missing=default"),
        Array.isArray(t))
      ) {
        const l = t.reduce((c, u) => c.concat(Object.keys(u)), []);
        if (l.length > 0) {
          const c = [...new Set(l)].map((u) => `"${u}"`);
          i.searchParams.set("columns", c.join(","));
        }
      }
      return new tr({
        method: s,
        url: i,
        headers: o,
        schema: this.schema,
        body: t,
        fetch: (r = this.fetch) !== null && r !== void 0 ? r : fetch,
        urlLengthLimit: this.urlLengthLimit,
        retry: this.retry,
      });
    }
    upsert(
      t,
      {
        onConflict: e,
        ignoreDuplicates: n = !1,
        count: r,
        defaultToNull: s = !0,
      } = {},
    ) {
      var i;
      const o = "POST",
        { url: l, headers: c } = this.cloneRequestState();
      if (
        (c.append("Prefer", `resolution=${n ? "ignore" : "merge"}-duplicates`),
        e !== void 0 && l.searchParams.set("on_conflict", e),
        r && c.append("Prefer", `count=${r}`),
        s || c.append("Prefer", "missing=default"),
        Array.isArray(t))
      ) {
        const u = t.reduce((d, f) => d.concat(Object.keys(f)), []);
        if (u.length > 0) {
          const d = [...new Set(u)].map((f) => `"${f}"`);
          l.searchParams.set("columns", d.join(","));
        }
      }
      return new tr({
        method: o,
        url: l,
        headers: c,
        schema: this.schema,
        body: t,
        fetch: (i = this.fetch) !== null && i !== void 0 ? i : fetch,
        urlLengthLimit: this.urlLengthLimit,
        retry: this.retry,
      });
    }
    update(t, { count: e } = {}) {
      var n;
      const r = "PATCH",
        { url: s, headers: i } = this.cloneRequestState();
      return (
        e && i.append("Prefer", `count=${e}`),
        new tr({
          method: r,
          url: s,
          headers: i,
          schema: this.schema,
          body: t,
          fetch: (n = this.fetch) !== null && n !== void 0 ? n : fetch,
          urlLengthLimit: this.urlLengthLimit,
          retry: this.retry,
        })
      );
    }
    delete({ count: t } = {}) {
      var e;
      const n = "DELETE",
        { url: r, headers: s } = this.cloneRequestState();
      return (
        t && s.append("Prefer", `count=${t}`),
        new tr({
          method: n,
          url: r,
          headers: s,
          schema: this.schema,
          fetch: (e = this.fetch) !== null && e !== void 0 ? e : fetch,
          urlLengthLimit: this.urlLengthLimit,
          retry: this.retry,
        })
      );
    }
  };
function $v(t, e) {
  try {
    const o = JSON.parse(t);
    if (o && typeof o == "object" && !Array.isArray(o)) {
      var n, r, s, i;
      return new jr({
        message: String((n = o.message) !== null && n !== void 0 ? n : t),
        details: (r = o.details) !== null && r !== void 0 ? r : "",
        hint: (s = o.hint) !== null && s !== void 0 ? s : "",
        code: (i = o.code) !== null && i !== void 0 ? i : "",
      });
    }
  } catch {}
  return new jr({ message: t || e, details: "", hint: "", code: "" });
}
function Cd(t, e, n) {
  var r;
  const s = t;
  return {
    success: !1,
    error: new jr({
      message: `${(r = s == null ? void 0 : s.name) !== null && r !== void 0 ? r : "FetchError"}: ${s == null ? void 0 : s.message}`,
      details: "",
      hint: "",
      code: "",
    }),
    data: null,
    count: null,
    status: e,
    statusText: n,
  };
}
function Dv(t, e) {
  return e === void 0 || e <= 0
    ? t
    : (n, r) => {
        const s = new AbortController(),
          i = setTimeout(() => s.abort(), e),
          o = r == null ? void 0 : r.signal;
        if (o) {
          if (o.aborted) return (clearTimeout(i), t(n, r));
          const l = () => {
            (clearTimeout(i), s.abort());
          };
          return (
            o.addEventListener("abort", l, { once: !0 }),
            t(n, In(In({}, r), {}, { signal: s.signal })).finally(() => {
              (clearTimeout(i), o.removeEventListener("abort", l));
            })
          );
        }
        return t(n, In(In({}, r), {}, { signal: s.signal })).finally(() =>
          clearTimeout(i),
        );
      };
}
var Lv = class Hp {
  constructor(
    e,
    {
      headers: n = {},
      schema: r,
      fetch: s,
      timeout: i,
      urlLengthLimit: o = 8e3,
      retry: l,
      wrapFetch: c,
    } = {},
  ) {
    ((this.url = e),
      (this.headers = new Headers(n)),
      (this.schemaName = r),
      (this.urlLengthLimit = o),
      (this.timeout = i),
      (this.wrapFetch = c),
      (this.baseFetch = s ?? globalThis.fetch),
      (this.fetch = this.baseFetch
        ? this.decorateFetch(this.baseFetch)
        : void 0),
      (this.retry = l));
  }
  decorateFetch(e) {
    return Dv(this.wrapFetch ? this.wrapFetch(e) : e, this.timeout);
  }
  from(e, n) {
    var r, s;
    if (!e || typeof e != "string" || e.trim() === "")
      throw new Error(
        "Invalid relation name: relation must be a non-empty string.",
      );
    return new Ov(new URL(`${this.url}/${e}`), {
      headers: new Headers(this.headers),
      schema: this.schemaName,
      fetch: n != null && n.fetch ? this.decorateFetch(n.fetch) : this.fetch,
      urlLengthLimit:
        (r = n == null ? void 0 : n.urlLengthLimit) !== null && r !== void 0
          ? r
          : this.urlLengthLimit,
      retry:
        (s = n == null ? void 0 : n.retry) !== null && s !== void 0
          ? s
          : this.retry,
    });
  }
  schema(e) {
    return new Hp(this.url, {
      headers: this.headers,
      schema: e,
      fetch: this.baseFetch,
      timeout: this.timeout,
      wrapFetch: this.wrapFetch,
      urlLengthLimit: this.urlLengthLimit,
      retry: this.retry,
    });
  }
  async getOpenApiSpec() {
    var e = this,
      n;
    const r = new Headers(e.headers);
    (r.set("Accept", "application/openapi+json"),
      e.schemaName && r.set("Accept-Profile", e.schemaName));
    const s = {};
    r.forEach((u, d) => {
      s[d] = u;
    });
    const i = (n = e.fetch) !== null && n !== void 0 ? n : globalThis.fetch;
    let o;
    try {
      var l;
      o = await Wp(
        i,
        `${e.url}/`,
        { method: "GET", headers: s },
        (l = e.retry) !== null && l !== void 0 ? l : !0,
      );
    } catch (u) {
      return Cd(u, 0, "");
    }
    let c;
    try {
      c = await o.text();
    } catch (u) {
      return Cd(u, o.status, o.statusText);
    }
    if (o.ok)
      try {
        return {
          success: !0,
          error: null,
          data: JSON.parse(c),
          count: null,
          status: o.status,
          statusText: o.statusText,
        };
      } catch {}
    return {
      success: !1,
      error: $v(c, o.statusText),
      data: null,
      count: null,
      status: o.status,
      statusText: o.statusText,
    };
  }
  rpc(e, n = {}, { head: r = !1, get: s = !1, count: i } = {}) {
    var o;
    let l;
    const c = new URL(`${this.url}/rpc/${e}`);
    let u;
    const d = (g) =>
        g !== null && typeof g == "object" && (!Array.isArray(g) || g.some(d)),
      f = r && Object.values(n).some(d);
    f
      ? ((l = "POST"), (u = n))
      : r || s
        ? ((l = r ? "HEAD" : "GET"),
          Object.entries(n)
            .filter(([g, y]) => y !== void 0)
            .map(([g, y]) => [
              g,
              Array.isArray(y) ? `{${y.join(",")}}` : `${y}`,
            ])
            .forEach(([g, y]) => {
              c.searchParams.append(g, y);
            }))
        : ((l = "POST"), (u = n));
    const m = new Headers(this.headers);
    return (
      f
        ? m.set("Prefer", i ? `count=${i},return=minimal` : "return=minimal")
        : i && m.set("Prefer", `count=${i}`),
      new tr({
        method: l,
        url: c,
        headers: m,
        schema: this.schemaName,
        body: u,
        fetch: (o = this.fetch) !== null && o !== void 0 ? o : fetch,
        urlLengthLimit: this.urlLengthLimit,
        retry: this.retry,
      })
    );
  }
};
class Uv {
  constructor() {}
  static detectEnvironment() {
    var e;
    if (typeof WebSocket < "u")
      return { type: "native", wsConstructor: WebSocket };
    const n = globalThis;
    if (typeof globalThis < "u" && typeof n.WebSocket < "u")
      return { type: "native", wsConstructor: n.WebSocket };
    const r = typeof global < "u" ? global : void 0;
    if (r && typeof r.WebSocket < "u")
      return { type: "native", wsConstructor: r.WebSocket };
    if (
      typeof globalThis < "u" &&
      typeof n.WebSocketPair < "u" &&
      typeof globalThis.WebSocket > "u"
    )
      return {
        type: "cloudflare",
        error:
          "Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",
        workaround:
          "Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime.",
      };
    if (
      (typeof globalThis < "u" && n.EdgeRuntime) ||
      (typeof navigator < "u" &&
        !((e = navigator.userAgent) === null || e === void 0) &&
        e.includes("Vercel-Edge"))
    )
      return {
        type: "unsupported",
        error:
          "Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",
        workaround:
          "Use serverless functions or a different deployment target for WebSocket functionality.",
      };
    const s = globalThis.process;
    if (s) {
      const i = s.versions;
      if (i && i.node)
        return {
          type: "unsupported",
          error: "Node.js detected but native WebSocket not found.",
          workaround:
            "Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option.",
        };
    }
    return {
      type: "unsupported",
      error: "Unknown JavaScript runtime without WebSocket support.",
      workaround:
        "Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation.",
    };
  }
  static getWebSocketConstructor() {
    const e = this.detectEnvironment();
    if (e.wsConstructor) return e.wsConstructor;
    let n = e.error || "WebSocket not supported in this environment.";
    throw (
      e.workaround &&
        (n += `

Suggested solution: ${e.workaround}`),
      new Error(n)
    );
  }
  static isWebSocketSupported() {
    try {
      return this.detectEnvironment().type === "native";
    } catch {
      return !1;
    }
  }
}
const Mv = "2.120.0",
  Bv = `realtime-js/${Mv}`,
  Vp = "1.0.0",
  Kp = "2.0.0",
  Fv = Kp,
  zv = 1e4,
  Wv = 15e3,
  Hv = 1e4,
  Vv = 100,
  an = {
    closed: "closed",
    errored: "errored",
    joined: "joined",
    joining: "joining",
    leaving: "leaving",
  },
  qp = {
    close: "phx_close",
    error: "phx_error",
    join: "phx_join",
    leave: "phx_leave",
    access_token: "access_token",
  },
  Dl = { connecting: "connecting", closing: "closing", closed: "closed" };
class Fs {
  constructor(e) {
    ((this.HEADER_LENGTH = 1),
      (this.USER_BROADCAST_PUSH_META_LENGTH = 6),
      (this.KINDS = { userBroadcastPush: 3, userBroadcast: 4 }),
      (this.BINARY_ENCODING = 0),
      (this.JSON_ENCODING = 1),
      (this.BROADCAST_EVENT = "broadcast"),
      (this.allowedMetadataKeys = Fs.DEFAULT_METADATA_KEYS),
      (this.allowedMetadataKeys = e ?? Fs.DEFAULT_METADATA_KEYS));
  }
  encode(e, n) {
    if (
      e.event === this.BROADCAST_EVENT &&
      !(e.payload instanceof ArrayBuffer) &&
      typeof e.payload.event == "string"
    )
      return n(this._binaryEncodeUserBroadcastPush(e));
    let r = [e.join_ref, e.ref, e.topic, e.event, e.payload];
    return n(JSON.stringify(r));
  }
  _binaryEncodeUserBroadcastPush(e) {
    var n;
    return this._isArrayBuffer(
      (n = e.payload) === null || n === void 0 ? void 0 : n.payload,
    )
      ? this._encodeBinaryUserBroadcastPush(e)
      : this._encodeJsonUserBroadcastPush(e);
  }
  _encodeBinaryUserBroadcastPush(e) {
    var n, r;
    const s =
      (r = (n = e.payload) === null || n === void 0 ? void 0 : n.payload) !==
        null && r !== void 0
        ? r
        : new ArrayBuffer(0);
    return this._encodeUserBroadcastPush(e, this.BINARY_ENCODING, s);
  }
  _encodeJsonUserBroadcastPush(e) {
    var n, r;
    const s =
        (r = (n = e.payload) === null || n === void 0 ? void 0 : n.payload) !==
          null && r !== void 0
          ? r
          : {},
      o = new TextEncoder().encode(JSON.stringify(s)).buffer;
    return this._encodeUserBroadcastPush(e, this.JSON_ENCODING, o);
  }
  _encodeUserBroadcastPush(e, n, r) {
    var s, i;
    const o = new TextEncoder(),
      l = o.encode(e.topic),
      c = o.encode((s = e.ref) !== null && s !== void 0 ? s : ""),
      u = o.encode((i = e.join_ref) !== null && i !== void 0 ? i : ""),
      d = o.encode(e.payload.event),
      f = this.allowedMetadataKeys
        ? this._pick(e.payload, this.allowedMetadataKeys)
        : {},
      m = o.encode(Object.keys(f).length === 0 ? "" : JSON.stringify(f));
    if (u.length > 255)
      throw new Error(`joinRef length ${u.length} exceeds maximum of 255`);
    if (c.length > 255)
      throw new Error(`ref length ${c.length} exceeds maximum of 255`);
    if (l.length > 255)
      throw new Error(`topic length ${l.length} exceeds maximum of 255`);
    if (d.length > 255)
      throw new Error(`userEvent length ${d.length} exceeds maximum of 255`);
    if (m.length > 255)
      throw new Error(`metadata length ${m.length} exceeds maximum of 255`);
    const g =
        this.USER_BROADCAST_PUSH_META_LENGTH +
        u.length +
        c.length +
        l.length +
        d.length +
        m.length,
      y = new ArrayBuffer(this.HEADER_LENGTH + g),
      w = new DataView(y),
      x = new Uint8Array(y);
    let h = 0;
    (w.setUint8(h++, this.KINDS.userBroadcastPush),
      w.setUint8(h++, u.length),
      w.setUint8(h++, c.length),
      w.setUint8(h++, l.length),
      w.setUint8(h++, d.length),
      w.setUint8(h++, m.length),
      w.setUint8(h++, n),
      x.set(u, h),
      (h += u.length),
      x.set(c, h),
      (h += c.length),
      x.set(l, h),
      (h += l.length),
      x.set(d, h),
      (h += d.length),
      x.set(m, h),
      (h += m.length));
    var p = new Uint8Array(y.byteLength + r.byteLength);
    return (
      p.set(new Uint8Array(y), 0),
      p.set(new Uint8Array(r), y.byteLength),
      p.buffer
    );
  }
  decode(e, n) {
    if (this._isArrayBuffer(e)) {
      let r = this._binaryDecode(e);
      return n(r);
    }
    if (typeof e == "string") {
      const r = JSON.parse(e),
        [s, i, o, l, c] = r;
      return n({ join_ref: s, ref: i, topic: o, event: l, payload: c });
    }
    return n({});
  }
  _binaryDecode(e) {
    const n = new DataView(e),
      r = n.getUint8(0),
      s = new TextDecoder();
    switch (r) {
      case this.KINDS.userBroadcast:
        return this._decodeUserBroadcast(e, n, s);
    }
  }
  _decodeUserBroadcast(e, n, r) {
    const s = n.getUint8(1),
      i = n.getUint8(2),
      o = n.getUint8(3),
      l = n.getUint8(4);
    let c = this.HEADER_LENGTH + 4;
    const u = r.decode(e.slice(c, c + s));
    c = c + s;
    const d = r.decode(e.slice(c, c + i));
    c = c + i;
    const f = r.decode(e.slice(c, c + o));
    c = c + o;
    const m = e.slice(c, e.byteLength),
      g = l === this.JSON_ENCODING ? JSON.parse(r.decode(m)) : m,
      y = { type: this.BROADCAST_EVENT, event: d, payload: g };
    return (
      o > 0 && (y.meta = JSON.parse(f)),
      {
        join_ref: null,
        ref: null,
        topic: u,
        event: this.BROADCAST_EVENT,
        payload: y,
      }
    );
  }
  _isArrayBuffer(e) {
    var n;
    return (
      e instanceof ArrayBuffer ||
      ((n = e == null ? void 0 : e.constructor) === null || n === void 0
        ? void 0
        : n.name) === "ArrayBuffer"
    );
  }
  _pick(e, n) {
    return !e || typeof e != "object"
      ? {}
      : Object.fromEntries(Object.entries(e).filter(([r]) => n.includes(r)));
  }
}
Fs.DEFAULT_METADATA_KEYS = ["persist"];
var ee;
(function (t) {
  ((t.abstime = "abstime"),
    (t.bool = "bool"),
    (t.date = "date"),
    (t.daterange = "daterange"),
    (t.float4 = "float4"),
    (t.float8 = "float8"),
    (t.int2 = "int2"),
    (t.int4 = "int4"),
    (t.int4range = "int4range"),
    (t.int8 = "int8"),
    (t.int8range = "int8range"),
    (t.json = "json"),
    (t.jsonb = "jsonb"),
    (t.money = "money"),
    (t.numeric = "numeric"),
    (t.oid = "oid"),
    (t.reltime = "reltime"),
    (t.text = "text"),
    (t.time = "time"),
    (t.timestamp = "timestamp"),
    (t.timestamptz = "timestamptz"),
    (t.timetz = "timetz"),
    (t.tsrange = "tsrange"),
    (t.tstzrange = "tstzrange"));
})(ee || (ee = {}));
const Td = (t, e, n = {}) => {
    var r;
    const s = (r = n.skipTypes) !== null && r !== void 0 ? r : [];
    return e
      ? Object.keys(e).reduce((i, o) => ((i[o] = Kv(o, t, e, s)), i), {})
      : {};
  },
  Kv = (t, e, n, r) => {
    const s = e.find((l) => l.name === t),
      i = s == null ? void 0 : s.type,
      o = n[t];
    return i && !r.includes(i) ? Gp(i, o) : Ll(o);
  },
  Gp = (t, e) => {
    if (t.charAt(0) === "_") {
      const n = t.slice(1, t.length);
      return Qv(e, n);
    }
    switch (t) {
      case ee.bool:
        return qv(e);
      case ee.float4:
      case ee.float8:
      case ee.int2:
      case ee.int4:
      case ee.int8:
      case ee.numeric:
      case ee.oid:
        return Gv(e);
      case ee.json:
      case ee.jsonb:
        return Jv(e);
      case ee.timestamp:
        return Yv(e);
      case ee.abstime:
      case ee.date:
      case ee.daterange:
      case ee.int4range:
      case ee.int8range:
      case ee.money:
      case ee.reltime:
      case ee.text:
      case ee.time:
      case ee.timestamptz:
      case ee.timetz:
      case ee.tsrange:
      case ee.tstzrange:
        return Ll(e);
      default:
        return Ll(e);
    }
  },
  Ll = (t) => t,
  qv = (t) => {
    switch (t) {
      case "t":
        return !0;
      case "f":
        return !1;
      default:
        return t;
    }
  },
  Gv = (t) => {
    if (typeof t == "string") {
      const e = parseFloat(t);
      if (!Number.isNaN(e)) return e;
    }
    return t;
  },
  Jv = (t) => {
    if (typeof t == "string")
      try {
        return JSON.parse(t);
      } catch {
        return t;
      }
    return t;
  },
  Qv = (t, e) => {
    if (typeof t != "string") return t;
    const n = t.length - 1,
      r = t[n];
    if (t[0] === "{" && r === "}") {
      let i;
      const o = t.slice(1, n);
      try {
        i = JSON.parse("[" + o + "]");
      } catch {
        i = o ? o.split(",") : [];
      }
      return i.map((l) => Gp(e, l));
    }
    return t;
  },
  Yv = (t) => (typeof t == "string" ? t.replace(" ", "T") : t),
  Jp = (t) => {
    const e = new URL(t);
    return (
      (e.protocol = e.protocol.replace(/^ws/i, "http")),
      (e.pathname = e.pathname
        .replace(/\/+$/, "")
        .replace(/\/socket\/websocket$/i, "")
        .replace(/\/socket$/i, "")
        .replace(/\/websocket$/i, "")),
      e.pathname === "" || e.pathname === "/"
        ? (e.pathname = "/api/broadcast")
        : (e.pathname = e.pathname + "/api/broadcast"),
      e.href
    );
  };
var kr = (t) =>
    typeof t == "function"
      ? t
      : function () {
          return t;
        },
  Zv = typeof self < "u" ? self : null,
  nr = typeof window < "u" ? window : null,
  Nt = Zv || nr || globalThis,
  Xv = "2.0.0",
  e0 = 1e4,
  t0 = 1e3,
  n0 = 100,
  Ct = { connecting: 0, open: 1, closing: 2, closed: 3 },
  Be = {
    closed: "closed",
    errored: "errored",
    joined: "joined",
    joining: "joining",
    leaving: "leaving",
  },
  Lt = {
    close: "phx_close",
    error: "phx_error",
    join: "phx_join",
    reply: "phx_reply",
    leave: "phx_leave",
  },
  Ul = { longpoll: "longpoll", websocket: "websocket" },
  r0 = { complete: 4 },
  Ml = "base64url.bearer.phx.",
  Ei = class {
    constructor(t, e, n, r) {
      ((this.channel = t),
        (this.event = e),
        (this.payload =
          n ||
          function () {
            return {};
          }),
        (this.receivedResp = null),
        (this.timeout = r),
        (this.timeoutTimer = null),
        (this.recHooks = []),
        (this.sent = !1),
        (this.ref = void 0));
    }
    resend(t) {
      ((this.timeout = t), this.reset(), this.send());
    }
    send() {
      this.hasReceived("timeout") ||
        (this.startTimeout(),
        (this.sent = !0),
        this.channel.socket.push({
          topic: this.channel.topic,
          event: this.event,
          payload: this.payload(),
          ref: this.ref,
          join_ref: this.channel.joinRef(),
        }));
    }
    receive(t, e) {
      return (
        this.hasReceived(t) && e(this.receivedResp.response),
        this.recHooks.push({ status: t, callback: e }),
        this
      );
    }
    reset() {
      (this.cancelRefEvent(),
        (this.ref = null),
        (this.refEvent = null),
        (this.receivedResp = null),
        (this.sent = !1));
    }
    destroy() {
      (this.cancelRefEvent(), this.cancelTimeout());
    }
    matchReceive({ status: t, response: e, _ref: n }) {
      this.recHooks.filter((r) => r.status === t).forEach((r) => r.callback(e));
    }
    cancelRefEvent() {
      this.refEvent && this.channel.off(this.refEvent);
    }
    cancelTimeout() {
      (clearTimeout(this.timeoutTimer), (this.timeoutTimer = null));
    }
    startTimeout() {
      (this.timeoutTimer && this.cancelTimeout(),
        (this.ref = this.channel.socket.makeRef()),
        (this.refEvent = this.channel.replyEventName(this.ref)),
        this.channel.on(this.refEvent, (t) => {
          (this.cancelRefEvent(),
            this.cancelTimeout(),
            (this.receivedResp = t),
            this.matchReceive(t));
        }),
        (this.timeoutTimer = setTimeout(() => {
          this.trigger("timeout", {});
        }, this.timeout)));
    }
    hasReceived(t) {
      return this.receivedResp && this.receivedResp.status === t;
    }
    trigger(t, e) {
      this.channel.trigger(this.refEvent, { status: t, response: e });
    }
  },
  Qp = class {
    constructor(t, e) {
      ((this.callback = t),
        (this.timerCalc = e),
        (this.timer = void 0),
        (this.tries = 0));
    }
    reset() {
      ((this.tries = 0), clearTimeout(this.timer));
    }
    scheduleTimeout() {
      (clearTimeout(this.timer),
        (this.timer = setTimeout(
          () => {
            ((this.tries = this.tries + 1), this.callback());
          },
          this.timerCalc(this.tries + 1),
        )));
    }
  },
  s0 = class {
    constructor(t, e, n) {
      ((this.state = Be.closed),
        (this.topic = t),
        (this.params = kr(e || {})),
        (this.socket = n),
        (this.bindings = []),
        (this.bindingRef = 0),
        (this.timeout = this.socket.timeout),
        (this.joinedOnce = !1),
        (this.joinPush = new Ei(this, Lt.join, this.params, this.timeout)),
        (this.pushBuffer = []),
        (this.stateChangeRefs = []),
        (this.rejoinTimer = new Qp(() => {
          this.socket.isConnected() && this.rejoin();
        }, this.socket.rejoinAfterMs)),
        this.stateChangeRefs.push(
          this.socket.onError(() => this.rejoinTimer.reset()),
        ),
        this.stateChangeRefs.push(
          this.socket.onOpen(() => {
            (this.rejoinTimer.reset(), this.isErrored() && this.rejoin());
          }),
        ),
        this.joinPush.receive("ok", () => {
          ((this.state = Be.joined),
            this.rejoinTimer.reset(),
            this.pushBuffer.forEach((r) => r.send()),
            (this.pushBuffer = []));
        }),
        this.joinPush.receive("error", (r) => {
          ((this.state = Be.errored),
            this.socket.hasLogger() &&
              this.socket.log("channel", `error ${this.topic}`, r),
            this.socket.isConnected() && this.rejoinTimer.scheduleTimeout());
        }),
        this.onClose(() => {
          (this.rejoinTimer.reset(),
            this.socket.hasLogger() &&
              this.socket.log("channel", `close ${this.topic}`),
            (this.state = Be.closed),
            this.socket.remove(this));
        }),
        this.onError((r) => {
          (this.socket.hasLogger() &&
            this.socket.log("channel", `error ${this.topic}`, r),
            this.isJoining() && this.joinPush.reset(),
            (this.state = Be.errored),
            this.socket.isConnected() && this.rejoinTimer.scheduleTimeout());
        }),
        this.joinPush.receive("timeout", () => {
          (this.socket.hasLogger() &&
            this.socket.log(
              "channel",
              `timeout ${this.topic}`,
              this.joinPush.timeout,
            ),
            new Ei(this, Lt.leave, kr({}), this.timeout).send(),
            (this.state = Be.errored),
            this.joinPush.reset(),
            this.socket.isConnected() && this.rejoinTimer.scheduleTimeout());
        }),
        this.on(Lt.reply, (r, s) => {
          this.trigger(this.replyEventName(s), r);
        }));
    }
    join(t = this.timeout) {
      if (this.joinedOnce)
        throw new Error(
          "tried to join multiple times. 'join' can only be called a single time per channel instance",
        );
      return (
        (this.timeout = t),
        (this.joinedOnce = !0),
        this.rejoin(),
        this.joinPush
      );
    }
    teardown() {
      (this.pushBuffer.forEach((t) => t.destroy()),
        (this.pushBuffer = []),
        this.rejoinTimer.reset(),
        this.joinPush.destroy(),
        (this.state = Be.closed),
        (this.bindings = []));
    }
    onClose(t) {
      this.on(Lt.close, t);
    }
    onError(t) {
      return this.on(Lt.error, (e) => t(e));
    }
    on(t, e) {
      let n = this.bindingRef++;
      return (this.bindings.push({ event: t, ref: n, callback: e }), n);
    }
    off(t, e) {
      this.bindings = this.bindings.filter(
        (n) => !(n.event === t && (typeof e > "u" || e === n.ref)),
      );
    }
    canPush() {
      return this.socket.isConnected() && this.isJoined();
    }
    push(t, e, n = this.timeout) {
      if (((e = e || {}), !this.joinedOnce))
        throw new Error(
          `tried to push '${t}' to '${this.topic}' before joining. Use channel.join() before pushing events`,
        );
      let r = new Ei(
        this,
        t,
        function () {
          return e;
        },
        n,
      );
      return (
        this.canPush() ? r.send() : (r.startTimeout(), this.pushBuffer.push(r)),
        r
      );
    }
    leave(t = this.timeout) {
      (this.rejoinTimer.reset(),
        this.joinPush.cancelTimeout(),
        (this.state = Be.leaving));
      let e = () => {
          (this.socket.hasLogger() &&
            this.socket.log("channel", `leave ${this.topic}`),
            this.trigger(Lt.close, "leave"));
        },
        n = new Ei(this, Lt.leave, kr({}), t);
      return (
        n.receive("ok", () => e()).receive("timeout", () => e()),
        n.send(),
        this.canPush() || n.trigger("ok", {}),
        n
      );
    }
    onMessage(t, e, n) {
      return e;
    }
    filterBindings(t, e, n) {
      return !0;
    }
    isMember(t, e, n, r) {
      return this.topic !== t
        ? !1
        : r && r !== this.joinRef()
          ? (this.socket.hasLogger() &&
              this.socket.log("channel", "dropping outdated message", {
                topic: t,
                event: e,
                payload: n,
                joinRef: r,
              }),
            !1)
          : !0;
    }
    joinRef() {
      return this.joinPush.ref;
    }
    rejoin(t = this.timeout) {
      this.isLeaving() ||
        (this.socket.leaveOpenTopic(this.topic),
        (this.state = Be.joining),
        this.joinPush.resend(t));
    }
    trigger(t, e, n, r) {
      let s = this.onMessage(t, e, n, r);
      if (e && !s)
        throw new Error(
          "channel onMessage callbacks must return the payload, modified or unmodified",
        );
      let i = this.bindings.filter(
        (o) => o.event === t && this.filterBindings(o, e, n),
      );
      for (let o = 0; o < i.length; o++)
        i[o].callback(s, n, r || this.joinRef());
    }
    replyEventName(t) {
      return `chan_reply_${t}`;
    }
    isClosed() {
      return this.state === Be.closed;
    }
    isErrored() {
      return this.state === Be.errored;
    }
    isJoined() {
      return this.state === Be.joined;
    }
    isJoining() {
      return this.state === Be.joining;
    }
    isLeaving() {
      return this.state === Be.leaving;
    }
  },
  ja = class {
    static request(t, e, n, r, s, i, o) {
      if (Nt.XDomainRequest) {
        let l = new Nt.XDomainRequest();
        return this.xdomainRequest(l, t, e, r, s, i, o);
      } else if (Nt.XMLHttpRequest) {
        let l = new Nt.XMLHttpRequest();
        return this.xhrRequest(l, t, e, n, r, s, i, o);
      } else {
        if (Nt.fetch && Nt.AbortController)
          return this.fetchRequest(t, e, n, r, s, i, o);
        throw new Error("No suitable XMLHttpRequest implementation found");
      }
    }
    static fetchRequest(t, e, n, r, s, i, o) {
      let l = { method: t, headers: n, body: r },
        c = null;
      return (
        s &&
          ((c = new AbortController()),
          setTimeout(() => c.abort(), s),
          (l.signal = c.signal)),
        Nt.fetch(e, l)
          .then((u) => u.text())
          .then((u) => this.parseJSON(u))
          .then((u) => o && o(u))
          .catch((u) => {
            u.name === "AbortError" && i ? i() : o && o(null);
          }),
        c
      );
    }
    static xdomainRequest(t, e, n, r, s, i, o) {
      return (
        (t.timeout = s),
        t.open(e, n),
        (t.onload = () => {
          let l = this.parseJSON(t.responseText);
          o && o(l);
        }),
        i && (t.ontimeout = i),
        (t.onprogress = () => {}),
        t.send(r),
        t
      );
    }
    static xhrRequest(t, e, n, r, s, i, o, l) {
      (t.open(e, n, !0), (t.timeout = i));
      for (let [c, u] of Object.entries(r)) t.setRequestHeader(c, u);
      return (
        (t.onerror = () => l && l(null)),
        (t.onreadystatechange = () => {
          if (t.readyState === r0.complete && l) {
            let c = this.parseJSON(t.responseText);
            l(c);
          }
        }),
        o && (t.ontimeout = o),
        t.send(s),
        t
      );
    }
    static parseJSON(t) {
      if (!t || t === "") return null;
      try {
        return JSON.parse(t);
      } catch {
        return (
          console && console.log("failed to parse JSON response", t),
          null
        );
      }
    }
    static serialize(t, e) {
      let n = [];
      for (var r in t) {
        if (!Object.prototype.hasOwnProperty.call(t, r)) continue;
        let s = e ? `${e}[${r}]` : r,
          i = t[r];
        typeof i == "object"
          ? n.push(this.serialize(i, s))
          : n.push(encodeURIComponent(s) + "=" + encodeURIComponent(i));
      }
      return n.join("&");
    }
    static appendParams(t, e) {
      if (Object.keys(e).length === 0) return t;
      let n = t.match(/\?/) ? "&" : "?";
      return `${t}${n}${this.serialize(e)}`;
    }
  },
  i0 = (t) => {
    let e = "",
      n = new Uint8Array(t),
      r = n.byteLength;
    for (let s = 0; s < r; s++) e += String.fromCharCode(n[s]);
    return btoa(e);
  },
  Qn = class {
    constructor(t, e) {
      (e &&
        e.length === 2 &&
        e[1].startsWith(Ml) &&
        (this.authToken = atob(e[1].slice(Ml.length))),
        (this.endPoint = null),
        (this.token = null),
        (this.skipHeartbeat = !0),
        (this.reqs = new Set()),
        (this.awaitingBatchAck = !1),
        (this.currentBatch = null),
        (this.currentBatchTimer = null),
        (this.batchBuffer = []),
        (this.onopen = function () {}),
        (this.onerror = function () {}),
        (this.onmessage = function () {}),
        (this.onclose = function () {}),
        (this.pollEndpoint = this.normalizeEndpoint(t)),
        (this.readyState = Ct.connecting),
        setTimeout(() => this.poll(), 0));
    }
    normalizeEndpoint(t) {
      return t
        .replace("ws://", "http://")
        .replace("wss://", "https://")
        .replace(new RegExp("(.*)/" + Ul.websocket), "$1/" + Ul.longpoll);
    }
    endpointURL() {
      return ja.appendParams(this.pollEndpoint, { token: this.token });
    }
    closeAndRetry(t, e, n) {
      (this.close(t, e, n), (this.readyState = Ct.connecting));
    }
    ontimeout() {
      (this.onerror("timeout"), this.closeAndRetry(1005, "timeout", !1));
    }
    isActive() {
      return this.readyState === Ct.open || this.readyState === Ct.connecting;
    }
    poll() {
      const t = { Accept: "application/json" };
      (this.authToken && (t["X-Phoenix-AuthToken"] = this.authToken),
        this.ajax(
          "GET",
          t,
          null,
          () => this.ontimeout(),
          (e) => {
            if (e) {
              var { status: n, token: r, messages: s } = e;
              if (n === 410 && this.token !== null) {
                (this.onerror(410),
                  this.closeAndRetry(3410, "session_gone", !1));
                return;
              }
              this.token = r;
            } else n = 0;
            switch (n) {
              case 200:
                (s.forEach((i) => {
                  setTimeout(() => this.onmessage({ data: i }), 0);
                }),
                  this.poll());
                break;
              case 204:
                this.poll();
                break;
              case 410:
                ((this.readyState = Ct.open), this.onopen({}), this.poll());
                break;
              case 403:
                (this.onerror(403), this.close(1008, "forbidden", !1));
                break;
              case 0:
              case 500:
                (this.onerror(500),
                  this.closeAndRetry(1011, "internal server error", 500));
                break;
              default:
                throw new Error(`unhandled poll status ${n}`);
            }
          },
        ));
    }
    send(t) {
      (typeof t != "string" && (t = i0(t)),
        this.currentBatch
          ? this.currentBatch.push(t)
          : this.awaitingBatchAck
            ? this.batchBuffer.push(t)
            : ((this.currentBatch = [t]),
              (this.currentBatchTimer = setTimeout(() => {
                (this.batchSend(this.currentBatch), (this.currentBatch = null));
              }, 0))));
    }
    batchSend(t, e = 0) {
      this.awaitingBatchAck = !0;
      const n = e + n0,
        r = t.slice(e, n);
      this.ajax(
        "POST",
        { "Content-Type": "application/x-ndjson" },
        r.join(`
`),
        () => this.onerror("timeout"),
        (s) => {
          !s || s.status !== 200
            ? ((this.awaitingBatchAck = !1),
              this.onerror(s && s.status),
              this.closeAndRetry(1011, "internal server error", !1))
            : n < t.length
              ? this.batchSend(t, n)
              : this.batchBuffer.length > 0
                ? (this.batchSend(this.batchBuffer), (this.batchBuffer = []))
                : (this.awaitingBatchAck = !1);
        },
      );
    }
    close(t, e, n) {
      for (let s of this.reqs) s.abort();
      this.readyState = Ct.closed;
      let r = Object.assign(
        { code: 1e3, reason: void 0, wasClean: !0 },
        { code: t, reason: e, wasClean: n },
      );
      ((this.batchBuffer = []),
        clearTimeout(this.currentBatchTimer),
        (this.currentBatchTimer = null),
        typeof CloseEvent < "u"
          ? this.onclose(new CloseEvent("close", r))
          : this.onclose(r));
    }
    ajax(t, e, n, r, s) {
      let i,
        o = () => {
          (this.reqs.delete(i), r());
        };
      ((i = ja.request(t, this.endpointURL(), e, n, this.timeout, o, (l) => {
        (this.reqs.delete(i), this.isActive() && s(l));
      })),
        this.reqs.add(i));
    }
  },
  a0 = class ls {
    constructor(e, n = {}) {
      let r = n.events || { state: "presence_state", diff: "presence_diff" };
      ((this.state = Object.create(null)),
        (this.pendingDiffs = []),
        (this.channel = e),
        (this.joinRef = null),
        (this.caller = {
          onJoin: function () {},
          onLeave: function () {},
          onSync: function () {},
        }),
        this.channel.on(r.state, (s) => {
          let { onJoin: i, onLeave: o, onSync: l } = this.caller;
          ((this.joinRef = this.channel.joinRef()),
            (this.state = ls.syncState(this.state, s, i, o)),
            this.pendingDiffs.forEach((c) => {
              this.state = ls.syncDiff(this.state, c, i, o);
            }),
            (this.pendingDiffs = []),
            l());
        }),
        this.channel.on(r.diff, (s) => {
          let { onJoin: i, onLeave: o, onSync: l } = this.caller;
          this.inPendingSyncState()
            ? this.pendingDiffs.push(s)
            : ((this.state = ls.syncDiff(this.state, s, i, o)), l());
        }));
    }
    onJoin(e) {
      this.caller.onJoin = e;
    }
    onLeave(e) {
      this.caller.onLeave = e;
    }
    onSync(e) {
      this.caller.onSync = e;
    }
    list(e) {
      return ls.list(this.state, e);
    }
    inPendingSyncState() {
      return !this.joinRef || this.joinRef !== this.channel.joinRef();
    }
    static syncState(e, n, r, s) {
      let i = this.toNullProtoObj(this.clone(e));
      n = this.toNullProtoObj(n);
      let o = Object.create(null),
        l = Object.create(null);
      return (
        this.map(i, (c, u) => {
          n[c] || (l[c] = u);
        }),
        this.map(n, (c, u) => {
          let d = i[c];
          if (d) {
            let f = u.metas.map((w) => w.phx_ref),
              m = d.metas.map((w) => w.phx_ref),
              g = u.metas.filter((w) => m.indexOf(w.phx_ref) < 0),
              y = d.metas.filter((w) => f.indexOf(w.phx_ref) < 0);
            (g.length > 0 && ((o[c] = u), (o[c].metas = g)),
              y.length > 0 && ((l[c] = this.clone(d)), (l[c].metas = y)));
          } else o[c] = u;
        }),
        this.syncDiff(i, { joins: o, leaves: l }, r, s)
      );
    }
    static syncDiff(e, n, r, s) {
      e = this.toNullProtoObj(e);
      let { joins: i, leaves: o } = this.clone(n);
      return (
        r || (r = function () {}),
        s || (s = function () {}),
        this.map(i, (l, c) => {
          let u = e[l];
          if (((e[l] = this.clone(c)), u)) {
            let d = e[l].metas.map((m) => m.phx_ref),
              f = u.metas.filter((m) => d.indexOf(m.phx_ref) < 0);
            e[l].metas.unshift(...f);
          }
          r(l, u, c);
        }),
        this.map(o, (l, c) => {
          let u = e[l];
          if (!u) return;
          let d = c.metas.map((f) => f.phx_ref);
          ((u.metas = u.metas.filter((f) => d.indexOf(f.phx_ref) < 0)),
            s(l, u, c),
            u.metas.length === 0 && delete e[l]);
        }),
        e
      );
    }
    static list(e, n) {
      return (
        n ||
          (n = function (r, s) {
            return s;
          }),
        this.map(e, (r, s) => n(r, s))
      );
    }
    static map(e, n) {
      return Object.getOwnPropertyNames(e).map((r) => n(r, e[r]));
    }
    static toNullProtoObj(e) {
      if (Object.getPrototypeOf(e) === null) return e;
      let n = Object.create(null);
      return (
        Object.getOwnPropertyNames(e).forEach((r) => {
          n[r] = e[r];
        }),
        n
      );
    }
    static clone(e) {
      return JSON.parse(JSON.stringify(e));
    }
  },
  Ni = {
    HEADER_LENGTH: 1,
    META_LENGTH: 4,
    KINDS: { push: 0, reply: 1, broadcast: 2 },
    encode(t, e) {
      if (t.payload.constructor === ArrayBuffer) return e(this.binaryEncode(t));
      {
        let n = [t.join_ref, t.ref, t.topic, t.event, t.payload];
        return e(JSON.stringify(n));
      }
    },
    decode(t, e) {
      if (t.constructor === ArrayBuffer) return e(this.binaryDecode(t));
      {
        let [n, r, s, i, o] = JSON.parse(t);
        return e({ join_ref: n, ref: r, topic: s, event: i, payload: o });
      }
    },
    binaryEncode(t) {
      let { join_ref: e, ref: n, event: r, topic: s, payload: i } = t,
        o = new TextEncoder(),
        l = o.encode(e),
        c = o.encode(n),
        u = o.encode(s),
        d = o.encode(r);
      (this.assertFieldSize(l.byteLength, "join_ref"),
        this.assertFieldSize(c.byteLength, "ref"),
        this.assertFieldSize(u.byteLength, "topic"),
        this.assertFieldSize(d.byteLength, "event"));
      let f =
          this.META_LENGTH +
          l.byteLength +
          c.byteLength +
          u.byteLength +
          d.byteLength,
        m = new ArrayBuffer(this.HEADER_LENGTH + f),
        g = new Uint8Array(m),
        y = new DataView(m),
        w = 0;
      (y.setUint8(w++, this.KINDS.push),
        y.setUint8(w++, l.byteLength),
        y.setUint8(w++, c.byteLength),
        y.setUint8(w++, u.byteLength),
        y.setUint8(w++, d.byteLength),
        g.set(l, w),
        (w += l.byteLength),
        g.set(c, w),
        (w += c.byteLength),
        g.set(u, w),
        (w += u.byteLength),
        g.set(d, w),
        (w += d.byteLength));
      var x = new Uint8Array(m.byteLength + i.byteLength);
      return (x.set(g, 0), x.set(new Uint8Array(i), m.byteLength), x.buffer);
    },
    assertFieldSize(t, e) {
      if (t > 255)
        throw new Error(
          `unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${t} bytes`,
        );
    },
    binaryDecode(t) {
      let e = new DataView(t),
        n = e.getUint8(0),
        r = new TextDecoder();
      switch (n) {
        case this.KINDS.push:
          return this.decodePush(t, e, r);
        case this.KINDS.reply:
          return this.decodeReply(t, e, r);
        case this.KINDS.broadcast:
          return this.decodeBroadcast(t, e, r);
      }
    },
    decodePush(t, e, n) {
      let r = e.getUint8(1),
        s = e.getUint8(2),
        i = e.getUint8(3),
        o = this.HEADER_LENGTH + this.META_LENGTH - 1,
        l = n.decode(t.slice(o, o + r));
      o = o + r;
      let c = n.decode(t.slice(o, o + s));
      o = o + s;
      let u = n.decode(t.slice(o, o + i));
      o = o + i;
      let d = t.slice(o, t.byteLength);
      return { join_ref: l, ref: null, topic: c, event: u, payload: d };
    },
    decodeReply(t, e, n) {
      let r = e.getUint8(1),
        s = e.getUint8(2),
        i = e.getUint8(3),
        o = e.getUint8(4),
        l = this.HEADER_LENGTH + this.META_LENGTH,
        c = n.decode(t.slice(l, l + r));
      l = l + r;
      let u = n.decode(t.slice(l, l + s));
      l = l + s;
      let d = n.decode(t.slice(l, l + i));
      l = l + i;
      let f = n.decode(t.slice(l, l + o));
      l = l + o;
      let m = t.slice(l, t.byteLength),
        g = { status: f, response: m };
      return { join_ref: c, ref: u, topic: d, event: Lt.reply, payload: g };
    },
    decodeBroadcast(t, e, n) {
      let r = e.getUint8(1),
        s = e.getUint8(2),
        i = this.HEADER_LENGTH + 2,
        o = n.decode(t.slice(i, i + r));
      i = i + r;
      let l = n.decode(t.slice(i, i + s));
      i = i + s;
      let c = t.slice(i, t.byteLength);
      return { join_ref: null, ref: null, topic: o, event: l, payload: c };
    },
  },
  o0 = class {
    constructor(t, e = {}) {
      ((this.stateChangeCallbacks = {
        open: [],
        close: [],
        error: [],
        message: [],
      }),
        (this.channels = []),
        (this.sendBuffer = []),
        (this.ref = 0),
        (this.fallbackRef = null),
        (this.timeout = e.timeout || e0),
        (this.transport = e.transport || Nt.WebSocket || Qn),
        (this.conn = void 0),
        (this.primaryPassedHealthCheck = !1),
        (this.longPollFallbackMs = e.longPollFallbackMs),
        (this.fallbackTimer = null));
      let n = null;
      try {
        n = Nt && Nt.sessionStorage;
      } catch {}
      ((this.sessionStore = e.sessionStorage || n),
        (this.establishedConnections = 0),
        (this.defaultEncoder = Ni.encode.bind(Ni)),
        (this.defaultDecoder = Ni.decode.bind(Ni)),
        (this.closeWasClean = !0),
        (this.disconnecting = !1),
        (this.binaryType = e.binaryType || "arraybuffer"),
        (this.connectClock = 1),
        (this.pageHidden = !1),
        (this.encode = void 0),
        (this.decode = void 0),
        this.transport !== Qn
          ? ((this.encode = e.encode || this.defaultEncoder),
            (this.decode = e.decode || this.defaultDecoder))
          : ((this.encode = this.defaultEncoder),
            (this.decode = this.defaultDecoder)));
      let r = null;
      (nr &&
        nr.addEventListener &&
        (nr.addEventListener("pagehide", (s) => {
          this.conn && (this.disconnect(), (r = this.connectClock));
        }),
        nr.addEventListener("pageshow", (s) => {
          r === this.connectClock && ((r = null), this.connect());
        }),
        nr.addEventListener("visibilitychange", () => {
          document.visibilityState === "hidden"
            ? (this.pageHidden = !0)
            : ((this.pageHidden = !1),
              !this.isConnected() &&
                !this.closeWasClean &&
                this.teardown(() => this.connect()));
        })),
        (this.heartbeatIntervalMs = e.heartbeatIntervalMs || 3e4),
        (this.autoSendHeartbeat = e.autoSendHeartbeat ?? !0),
        (this.heartbeatCallback = e.heartbeatCallback ?? (() => {})),
        (this.rejoinAfterMs = (s) =>
          e.rejoinAfterMs ? e.rejoinAfterMs(s) : [1e3, 2e3, 5e3][s - 1] || 1e4),
        (this.reconnectAfterMs = (s) =>
          e.reconnectAfterMs
            ? e.reconnectAfterMs(s)
            : [10, 50, 100, 150, 200, 250, 500, 1e3, 2e3][s - 1] || 5e3),
        (this.logger = e.logger || null),
        !this.logger &&
          e.debug &&
          (this.logger = (s, i, o) => {
            console.log(`${s}: ${i}`, o);
          }),
        (this.longpollerTimeout = e.longpollerTimeout || 2e4),
        (this.params = kr(e.params || {})),
        (this.endPoint = `${t}/${Ul.websocket}`),
        (this.vsn = e.vsn || Xv),
        (this.heartbeatTimeoutTimer = null),
        (this.heartbeatTimer = null),
        (this.heartbeatSentAt = null),
        (this.pendingHeartbeatRef = null),
        (this.reconnectTimer = new Qp(() => {
          if (this.pageHidden) {
            (this.log("Not reconnecting as page is hidden!"), this.teardown());
            return;
          }
          this.teardown(async () => {
            (e.beforeReconnect && (await e.beforeReconnect()), this.connect());
          });
        }, this.reconnectAfterMs)),
        (this.authToken = e.authToken && kr(e.authToken)));
    }
    getLongPollTransport() {
      return Qn;
    }
    replaceTransport(t) {
      (this.connectClock++,
        (this.closeWasClean = !0),
        clearTimeout(this.fallbackTimer),
        this.reconnectTimer.reset(),
        this.conn && (this.conn.close(), (this.conn = null)),
        (this.transport = t));
    }
    protocol() {
      return location.protocol.match(/^https/) ? "wss" : "ws";
    }
    endPointURL() {
      let t = ja.appendParams(ja.appendParams(this.endPoint, this.params()), {
        vsn: this.vsn,
      });
      return t.charAt(0) !== "/"
        ? t
        : t.charAt(1) === "/"
          ? `${this.protocol()}:${t}`
          : `${this.protocol()}://${location.host}${t}`;
    }
    disconnect(t, e, n) {
      (this.connectClock++,
        (this.disconnecting = !0),
        (this.closeWasClean = !0),
        clearTimeout(this.fallbackTimer),
        this.reconnectTimer.reset(),
        this.teardown(
          () => {
            ((this.disconnecting = !1), t && t());
          },
          e,
          n,
        ));
    }
    connect(t) {
      (t &&
        (console &&
          console.log(
            "passing params to connect is deprecated. Instead pass :params to the Socket constructor",
          ),
        (this.params = kr(t))),
        !(this.conn && !this.disconnecting) &&
          (this.longPollFallbackMs && this.transport !== Qn
            ? this.connectWithFallback(Qn, this.longPollFallbackMs)
            : this.transportConnect()));
    }
    log(t, e, n) {
      this.logger && this.logger(t, e, n);
    }
    hasLogger() {
      return this.logger !== null;
    }
    onOpen(t) {
      let e = this.makeRef();
      return (this.stateChangeCallbacks.open.push([e, t]), e);
    }
    onClose(t) {
      let e = this.makeRef();
      return (this.stateChangeCallbacks.close.push([e, t]), e);
    }
    onError(t) {
      let e = this.makeRef();
      return (this.stateChangeCallbacks.error.push([e, t]), e);
    }
    onMessage(t) {
      let e = this.makeRef();
      return (this.stateChangeCallbacks.message.push([e, t]), e);
    }
    onHeartbeat(t) {
      this.heartbeatCallback = t;
    }
    ping(t) {
      if (!this.isConnected()) return !1;
      let e = this.makeRef(),
        n = Date.now();
      this.push({ topic: "phoenix", event: "heartbeat", payload: {}, ref: e });
      let r = this.onMessage((s) => {
        s.ref === e && (this.off([r]), t(Date.now() - n));
      });
      return !0;
    }
    transportName(t) {
      switch (t) {
        case Qn:
          return "LongPoll";
        default:
          return t.name;
      }
    }
    transportConnect() {
      (this.connectClock++, (this.closeWasClean = !1));
      let t;
      (this.authToken &&
        (t = ["phoenix", `${Ml}${btoa(this.authToken()).replace(/=/g, "")}`]),
        (this.conn = new this.transport(this.endPointURL(), t)),
        (this.conn.binaryType = this.binaryType),
        (this.conn.timeout = this.longpollerTimeout),
        (this.conn.onopen = () => this.onConnOpen()),
        (this.conn.onerror = (e) => this.onConnError(e)),
        (this.conn.onmessage = (e) => this.onConnMessage(e)),
        (this.conn.onclose = (e) => this.onConnClose(e)));
    }
    getSession(t) {
      return this.sessionStore && this.sessionStore.getItem(t);
    }
    storeSession(t, e) {
      this.sessionStore && this.sessionStore.setItem(t, e);
    }
    connectWithFallback(t, e = 2500) {
      clearTimeout(this.fallbackTimer);
      let n = !1,
        r = !0,
        s,
        i,
        o = this.transportName(t),
        l = (c) => {
          (this.log("transport", `falling back to ${o}...`, c),
            this.off([s, i]),
            (r = !1),
            this.replaceTransport(t),
            this.transportConnect());
        };
      if (this.getSession(`phx:fallback:${o}`)) return l("memorized");
      ((this.fallbackTimer = setTimeout(l, e)),
        (i = this.onError((c) => {
          (this.log("transport", "error", c),
            r && !n && (clearTimeout(this.fallbackTimer), l(c)));
        })),
        this.fallbackRef && this.off([this.fallbackRef]),
        (this.fallbackRef = this.onOpen(() => {
          if (((n = !0), !r)) {
            let c = this.transportName(t);
            return (
              this.primaryPassedHealthCheck ||
                this.storeSession(`phx:fallback:${c}`, "true"),
              this.log("transport", `established ${c} fallback`)
            );
          }
          (clearTimeout(this.fallbackTimer),
            (this.fallbackTimer = setTimeout(l, e)),
            this.ping((c) => {
              (this.log("transport", "connected to primary after", c),
                (this.primaryPassedHealthCheck = !0),
                clearTimeout(this.fallbackTimer));
            }));
        })),
        this.transportConnect());
    }
    clearHeartbeats() {
      (clearTimeout(this.heartbeatTimer),
        clearTimeout(this.heartbeatTimeoutTimer));
    }
    onConnOpen() {
      (this.hasLogger() &&
        this.log("transport", `connected to ${this.endPointURL()}`),
        (this.closeWasClean = !1),
        (this.disconnecting = !1),
        this.establishedConnections++,
        this.flushSendBuffer(),
        this.reconnectTimer.reset(),
        this.autoSendHeartbeat && this.resetHeartbeat(),
        this.triggerStateCallbacks("open"));
    }
    heartbeatTimeout() {
      if (this.pendingHeartbeatRef) {
        ((this.pendingHeartbeatRef = null),
          (this.heartbeatSentAt = null),
          this.hasLogger() &&
            this.log(
              "transport",
              "heartbeat timeout. Attempting to re-establish connection",
            ));
        try {
          this.heartbeatCallback("timeout");
        } catch (t) {
          this.log("error", "error in heartbeat callback", t);
        }
        (this.triggerChanError(new Error("heartbeat timeout")),
          (this.closeWasClean = !1),
          this.teardown(
            () => this.reconnectTimer.scheduleTimeout(),
            t0,
            "heartbeat timeout",
          ));
      }
    }
    resetHeartbeat() {
      (this.conn && this.conn.skipHeartbeat) ||
        ((this.pendingHeartbeatRef = null),
        this.clearHeartbeats(),
        (this.heartbeatTimer = setTimeout(
          () => this.sendHeartbeat(),
          this.heartbeatIntervalMs,
        )));
    }
    teardown(t, e, n) {
      if (!this.conn) return t && t();
      const r = this.conn;
      this.waitForBufferDone(r, () => {
        (e ? r.close(e, n || "") : r.close(),
          this.waitForSocketClosed(r, () => {
            (this.conn === r &&
              ((this.conn.onopen = function () {}),
              (this.conn.onerror = function () {}),
              (this.conn.onmessage = function () {}),
              (this.conn.onclose = function () {}),
              (this.conn = null)),
              t && t());
          }));
      });
    }
    waitForBufferDone(t, e, n = 1) {
      if (n === 5 || !t.bufferedAmount) {
        e();
        return;
      }
      setTimeout(() => {
        this.waitForBufferDone(t, e, n + 1);
      }, 150 * n);
    }
    waitForSocketClosed(t, e, n = 1) {
      if (n === 5 || t.readyState === Ct.closed) {
        e();
        return;
      }
      setTimeout(() => {
        this.waitForSocketClosed(t, e, n + 1);
      }, 150 * n);
    }
    onConnClose(t) {
      (this.conn && (this.conn.onclose = () => {}),
        this.hasLogger() && this.log("transport", "close", t),
        this.triggerChanError(t),
        this.clearHeartbeats(),
        this.closeWasClean || this.reconnectTimer.scheduleTimeout(),
        this.triggerStateCallbacks("close", t));
    }
    onConnError(t) {
      this.hasLogger() && this.log("transport", "error", t);
      let e = this.transport,
        n = this.establishedConnections;
      (this.triggerStateCallbacks("error", t, e, n),
        (e === this.transport || n > 0) && this.triggerChanError(t));
    }
    triggerChanError(t) {
      this.channels.forEach((e) => {
        e.isErrored() ||
          e.isLeaving() ||
          e.isClosed() ||
          e.trigger(Lt.error, t);
      });
    }
    connectionState() {
      switch (this.conn && this.conn.readyState) {
        case Ct.connecting:
          return "connecting";
        case Ct.open:
          return "open";
        case Ct.closing:
          return "closing";
        default:
          return "closed";
      }
    }
    isConnected() {
      return this.connectionState() === "open";
    }
    remove(t) {
      (this.off(t.stateChangeRefs),
        (this.channels = this.channels.filter((e) => e !== t)));
    }
    off(t) {
      for (let e in this.stateChangeCallbacks)
        this.stateChangeCallbacks[e] = this.stateChangeCallbacks[e].filter(
          ([n]) => t.indexOf(n) === -1,
        );
    }
    channel(t, e = {}) {
      let n = new s0(t, e, this);
      return (this.channels.push(n), n);
    }
    push(t) {
      if (this.hasLogger()) {
        let { topic: e, event: n, payload: r, ref: s, join_ref: i } = t;
        this.log("push", `${e} ${n} (${i}, ${s})`, r);
      }
      this.isConnected()
        ? this.encode(t, (e) => this.conn.send(e))
        : this.sendBuffer.push(() => this.encode(t, (e) => this.conn.send(e)));
    }
    makeRef() {
      let t = this.ref + 1;
      return (
        t === this.ref ? (this.ref = 0) : (this.ref = t),
        this.ref.toString()
      );
    }
    sendHeartbeat() {
      if (!this.isConnected()) {
        try {
          this.heartbeatCallback("disconnected");
        } catch (t) {
          this.log("error", "error in heartbeat callback", t);
        }
        return;
      }
      if (this.pendingHeartbeatRef) {
        this.heartbeatTimeout();
        return;
      }
      ((this.pendingHeartbeatRef = this.makeRef()),
        (this.heartbeatSentAt = Date.now()),
        this.push({
          topic: "phoenix",
          event: "heartbeat",
          payload: {},
          ref: this.pendingHeartbeatRef,
        }));
      try {
        this.heartbeatCallback("sent");
      } catch (t) {
        this.log("error", "error in heartbeat callback", t);
      }
      this.heartbeatTimeoutTimer = setTimeout(
        () => this.heartbeatTimeout(),
        this.heartbeatIntervalMs,
      );
    }
    flushSendBuffer() {
      this.isConnected() &&
        this.sendBuffer.length > 0 &&
        (this.sendBuffer.forEach((t) => t()), (this.sendBuffer = []));
    }
    onConnMessage(t) {
      this.decode(t.data, (e) => {
        let { topic: n, event: r, payload: s, ref: i, join_ref: o } = e;
        if (i && i === this.pendingHeartbeatRef) {
          const l = this.heartbeatSentAt
            ? Date.now() - this.heartbeatSentAt
            : void 0;
          this.clearHeartbeats();
          try {
            this.heartbeatCallback(s.status === "ok" ? "ok" : "error", l);
          } catch (c) {
            this.log("error", "error in heartbeat callback", c);
          }
          ((this.pendingHeartbeatRef = null),
            (this.heartbeatSentAt = null),
            this.autoSendHeartbeat &&
              (this.heartbeatTimer = setTimeout(
                () => this.sendHeartbeat(),
                this.heartbeatIntervalMs,
              )));
        }
        this.hasLogger() &&
          this.log(
            "receive",
            `${s.status || ""} ${n} ${r} ${(i && "(" + i + ")") || ""}`.trim(),
            s,
          );
        for (let l = 0; l < this.channels.length; l++) {
          const c = this.channels[l];
          c.isMember(n, r, s, o) && c.trigger(r, s, i, o);
        }
        this.triggerStateCallbacks("message", e);
      });
    }
    triggerStateCallbacks(t, ...e) {
      try {
        this.stateChangeCallbacks[t].forEach(([n, r]) => {
          try {
            r(...e);
          } catch (s) {
            this.log("error", `error in ${t} callback`, s);
          }
        });
      } catch (n) {
        this.log("error", `error triggering ${t} callbacks`, n);
      }
    }
    leaveOpenTopic(t) {
      let e = this.channels.find(
        (n) => n.topic === t && (n.isJoined() || n.isJoining()),
      );
      e &&
        (this.hasLogger() &&
          this.log("transport", `leaving duplicate topic "${t}"`),
        e.leave());
    }
  };
class xs {
  constructor(e, n) {
    const r = c0(n);
    ((this.presence = new a0(e.getChannel(), r)),
      this.presence.onJoin((s, i, o) => {
        const l = xs.onJoinPayload(s, i, o);
        e.getChannel().trigger("presence", l);
      }),
      this.presence.onLeave((s, i, o) => {
        const l = xs.onLeavePayload(s, i, o);
        e.getChannel().trigger("presence", l);
      }),
      this.presence.onSync(() => {
        e.getChannel().trigger("presence", { event: "sync" });
      }));
  }
  get state() {
    return xs.transformState(this.presence.state);
  }
  static transformState(e) {
    return (
      (e = l0(e)),
      Object.getOwnPropertyNames(e).reduce((n, r) => {
        const s = e[r];
        return ((n[r] = Ji(s)), n);
      }, {})
    );
  }
  static onJoinPayload(e, n, r) {
    const s = Rd(n),
      i = Ji(r);
    return { event: "join", key: e, currentPresences: s, newPresences: i };
  }
  static onLeavePayload(e, n, r) {
    const s = Rd(n),
      i = Ji(r);
    return { event: "leave", key: e, currentPresences: s, leftPresences: i };
  }
}
function Ji(t) {
  return t.metas.map((e) => {
    const n = Object.getOwnPropertyDescriptors(e),
      r = Object.defineProperties({}, n);
    return (
      (r.presence_ref = r.phx_ref),
      delete r.phx_ref,
      delete r.phx_ref_prev,
      r
    );
  });
}
function l0(t) {
  return JSON.parse(JSON.stringify(t));
}
function c0(t) {
  return (t == null ? void 0 : t.events) && { events: t.events };
}
function Rd(t) {
  return t != null && t.metas ? Ji(t) : [];
}
var Ad;
(function (t) {
  ((t.SYNC = "sync"), (t.JOIN = "join"), (t.LEAVE = "leave"));
})(Ad || (Ad = {}));
class u0 {
  get state() {
    return this.presenceAdapter.state;
  }
  constructor(e, n) {
    ((this.channel = e),
      (this.presenceAdapter = new xs(this.channel.channelAdapter, n)));
  }
}
function d0(t) {
  if (t instanceof Error) return t;
  if (typeof t == "string") return new Error(t);
  if (t && typeof t == "object") {
    const e = t;
    if (typeof e.code == "number") {
      const n = typeof e.reason == "string" && e.reason ? ` (${e.reason})` : "";
      return new Error(`socket closed: ${e.code}${n}`, { cause: t });
    }
    return new Error("channel error: transport failure", { cause: t });
  }
  return new Error("channel error: connection lost");
}
class h0 {
  constructor(e, n, r) {
    const s = f0(r);
    ((this.channel = e.getSocket().channel(n, s)), (this.socket = e));
  }
  get state() {
    return this.channel.state;
  }
  set state(e) {
    this.channel.state = e;
  }
  get joinedOnce() {
    return this.channel.joinedOnce;
  }
  get joinPush() {
    return this.channel.joinPush;
  }
  get rejoinTimer() {
    return this.channel.rejoinTimer;
  }
  on(e, n) {
    return this.channel.on(e, n);
  }
  off(e, n) {
    this.channel.off(e, n);
  }
  subscribe(e) {
    return this.channel.join(e);
  }
  unsubscribe(e) {
    return this.channel.leave(e);
  }
  teardown() {
    this.channel.teardown();
  }
  onClose(e) {
    this.channel.onClose(e);
  }
  onError(e) {
    return this.channel.onError(e);
  }
  push(e, n, r) {
    let s;
    try {
      s = this.channel.push(e, n, r);
    } catch {
      throw new Error(
        `tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`,
      );
    }
    if (this.channel.pushBuffer.length > Vv) {
      const i = this.channel.pushBuffer.shift();
      (i.cancelTimeout(),
        this.socket.log(
          "channel",
          `discarded push due to buffer overflow: ${i.event}`,
          i.payload(),
        ));
    }
    return s;
  }
  updateJoinPayload(e) {
    const n = this.channel.joinPush.payload();
    this.channel.joinPush.payload = () =>
      Object.assign(Object.assign({}, n), e);
  }
  canPush() {
    return this.socket.isConnected() && this.state === an.joined;
  }
  isJoined() {
    return this.state === an.joined;
  }
  isJoining() {
    return this.state === an.joining;
  }
  isClosed() {
    return this.state === an.closed;
  }
  isLeaving() {
    return this.state === an.leaving;
  }
  updateFilterBindings(e) {
    this.channel.filterBindings = e;
  }
  updatePayloadTransform(e) {
    this.channel.onMessage = e;
  }
  getChannel() {
    return this.channel;
  }
}
function f0(t) {
  return {
    config: Object.assign(
      {
        broadcast: { ack: !1, self: !1 },
        presence: { key: "", enabled: !1 },
        private: !1,
      },
      t.config,
    ),
  };
}
const p0 = /[,()"\\]/,
  m0 = (t) => p0.test(t) || t !== t.trim(),
  g0 = (t) => `"${t.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`,
  Pd = (t) => {
    const e = t === null ? "null" : String(t);
    return m0(e) ? g0(e) : e;
  },
  y0 = (t) => (t === null ? "null" : String(t)),
  v0 = (t, e) => {
    if (t === "in") {
      const n = Array.isArray(e) ? e : [e];
      if (n.length === 0)
        throw new Error("Realtime `in` filter requires at least one value.");
      return `in.(${Array.from(new Set(n))
        .map((s) => Pd(s))
        .join(",")})`;
    }
    return t === "is" ? `is.${y0(e)}` : `${t}.${Pd(e)}`;
  };
class w0 {
  constructor() {
    this.filters = [];
  }
  add(e, n, r, s = !1) {
    const i = s ? "not." : "";
    return (this.filters.push(`${e}=${i}${v0(n, r)}`), this);
  }
  eq(e, n) {
    return this.add(e, "eq", n);
  }
  neq(e, n) {
    return this.add(e, "neq", n);
  }
  gt(e, n) {
    return this.add(e, "gt", n);
  }
  gte(e, n) {
    return this.add(e, "gte", n);
  }
  lt(e, n) {
    return this.add(e, "lt", n);
  }
  lte(e, n) {
    return this.add(e, "lte", n);
  }
  in(e, n) {
    return this.add(e, "in", n);
  }
  like(e, n) {
    return this.add(e, "like", n);
  }
  ilike(e, n) {
    return this.add(e, "ilike", n);
  }
  match(e, n) {
    return this.add(e, "match", n);
  }
  imatch(e, n) {
    return this.add(e, "imatch", n);
  }
  is(e, n) {
    return this.add(e, "is", n);
  }
  isDistinct(e, n) {
    return this.add(e, "isdistinct", n);
  }
  not(e, n, r) {
    return this.add(e, n, r, !0);
  }
  build() {
    return this.filters.join(",");
  }
  toString() {
    return this.build();
  }
}
var Id;
(function (t) {
  ((t.ALL = "*"),
    (t.INSERT = "INSERT"),
    (t.UPDATE = "UPDATE"),
    (t.DELETE = "DELETE"));
})(Id || (Id = {}));
var Tn;
(function (t) {
  ((t.BROADCAST = "broadcast"),
    (t.PRESENCE = "presence"),
    (t.POSTGRES_CHANGES = "postgres_changes"),
    (t.SYSTEM = "system"));
})(Tn || (Tn = {}));
var Ut;
(function (t) {
  ((t.SUBSCRIBED = "SUBSCRIBED"),
    (t.TIMED_OUT = "TIMED_OUT"),
    (t.CLOSED = "CLOSED"),
    (t.CHANNEL_ERROR = "CHANNEL_ERROR"));
})(Ut || (Ut = {}));
class Mt {
  get state() {
    return this.channelAdapter.state;
  }
  set state(e) {
    this.channelAdapter.state = e;
  }
  get joinedOnce() {
    return this.channelAdapter.joinedOnce;
  }
  get timeout() {
    return this.socket.timeout;
  }
  get joinPush() {
    return this.channelAdapter.joinPush;
  }
  get rejoinTimer() {
    return this.channelAdapter.rejoinTimer;
  }
  constructor(e, n = { config: {} }, r) {
    var s, i;
    if (
      ((this.topic = e),
      (this.params = n),
      (this.socket = r),
      (this.bindings = {}),
      (this.subTopic = e.replace(/^realtime:/i, "")),
      (this.params.config = Object.assign(
        {
          broadcast: { ack: !1, self: !1 },
          presence: { key: "", enabled: !1 },
          private: !1,
        },
        n.config,
      )),
      (this.channelAdapter = new h0(this.socket.socketAdapter, e, this.params)),
      (this.presence = new u0(this)),
      this._onClose(() => {
        this.socket._remove(this);
      }),
      this._updateFilterTransform(),
      (this.broadcastEndpointURL = Jp(this.socket.socketAdapter.endPointURL())),
      (this.private = this.params.config.private || !1),
      !this.private &&
        !(
          (i =
            (s = this.params.config) === null || s === void 0
              ? void 0
              : s.broadcast) === null || i === void 0
        ) &&
        i.replay)
    )
      throw new Error(
        `tried to use replay on public channel '${this.topic}'. It must be a private channel.`,
      );
  }
  subscribe(e, n = this.timeout) {
    var r, s, i, o;
    if (
      (this.socket.isConnected() || this.socket.connect(),
      this.channelAdapter.isClosed())
    ) {
      const {
          config: {
            broadcast: l,
            presence: c,
            private: u,
            postgres_changes_options: d,
          },
        } = this.params,
        f =
          (s =
            (r = this.bindings.postgres_changes) === null || r === void 0
              ? void 0
              : r.map((x) => x.filter)) !== null && s !== void 0
            ? s
            : [],
        m =
          (!!this.bindings[Tn.PRESENCE] &&
            this.bindings[Tn.PRESENCE].length > 0) ||
          ((i = this.params.config.presence) === null || i === void 0
            ? void 0
            : i.enabled) === !0,
        g = {},
        y = Object.assign(
          {
            broadcast: l,
            presence: Object.assign(Object.assign({}, c), { enabled: m }),
            postgres_changes: f,
            private: u,
          },
          d ? { postgres_changes_options: d } : {},
        );
      (this.socket.accessTokenValue &&
        (g.access_token = this.socket.accessTokenValue),
        this._onError((x) => {
          e == null || e(Ut.CHANNEL_ERROR, d0(x));
        }),
        this._onClose(() => (e == null ? void 0 : e(Ut.CLOSED))),
        this.updateJoinPayload(Object.assign({ config: y }, g)),
        this._updateFilterMessage());
      const w =
        d != null && d.wait && f.length > 0
          ? Math.max(
              n,
              ((o = d.timeout) !== null && o !== void 0 ? o : Wv) + Hv,
            )
          : n;
      this.channelAdapter
        .subscribe(w)
        .receive("ok", async ({ postgres_changes: x }) => {
          if (
            (this.socket._isManualToken() || this.socket.setAuth(),
            x === void 0)
          ) {
            e == null || e(Ut.SUBSCRIBED);
            return;
          }
          this._updatePostgresBindings(x, e);
        })
        .receive("error", (x) => {
          this.state = an.errored;
          const h = Object.values(x).join(", ") || "error";
          e == null || e(Ut.CHANNEL_ERROR, new Error(h, { cause: x }));
        })
        .receive("timeout", () => {
          e == null || e(Ut.TIMED_OUT);
        });
    }
    return this;
  }
  _updatePostgresBindings(e, n) {
    var r;
    const s = this.bindings.postgres_changes,
      i = (r = s == null ? void 0 : s.length) !== null && r !== void 0 ? r : 0,
      o = [];
    for (let l = 0; l < i; l++) {
      const c = s[l],
        {
          filter: { event: u, schema: d, table: f, filter: m },
        } = c,
        g = e && e[l];
      if (
        g &&
        g.event === u &&
        Mt.isFilterValueEqual(g.schema, d) &&
        Mt.isFilterValueEqual(g.table, f) &&
        Mt.isFilterValueEqual(g.filter, m)
      )
        o.push(Object.assign(Object.assign({}, c), { id: g.id }));
      else {
        (this.unsubscribe(),
          (this.state = an.errored),
          n == null ||
            n(
              Ut.CHANNEL_ERROR,
              new Error(
                "mismatch between server and client bindings for postgres changes",
              ),
            ));
        return;
      }
    }
    ((this.bindings.postgres_changes = o),
      this.state != an.errored && n && n(Ut.SUBSCRIBED));
  }
  presenceState() {
    return this.presence.state;
  }
  async track(e, n = {}) {
    return await this.send({ type: "presence", event: "track", payload: e }, n);
  }
  async untrack(e = {}) {
    return await this.send({ type: "presence", event: "untrack" }, e);
  }
  on(e, n, r) {
    const s = this.channelAdapter.isJoined() || this.channelAdapter.isJoining(),
      i = e === Tn.PRESENCE || e === Tn.POSTGRES_CHANGES;
    if (s && i)
      throw (
        this.socket.log(
          "channel",
          `cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`,
        ),
        new Error(
          `cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`,
        )
      );
    return this._on(e, n, r);
  }
  async httpSend(e, n, r = {}) {
    var s;
    if (n == null)
      return Promise.reject(new Error("Payload is required for httpSend()"));
    const i = n instanceof ArrayBuffer || ArrayBuffer.isView(n),
      o = {
        apikey: this.socket.apiKey ? this.socket.apiKey : "",
        "Content-Type": i ? "application/octet-stream" : "application/json",
      };
    this.socket.accessTokenValue &&
      (o.Authorization = `Bearer ${this.socket.accessTokenValue}`);
    const l = new URL(this.broadcastEndpointURL);
    if (
      ((l.pathname += `/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`),
      this.private && l.searchParams.set("private", "true"),
      r.persist)
    ) {
      if (!this.private)
        return Promise.reject(
          new Error(
            "Realtime httpSend() cannot store a message on a public channel.",
          ),
        );
      const f = typeof r.persist == "object" ? r.persist.ttl : void 0;
      f === void 0
        ? l.searchParams.set("persist", "true")
        : l.searchParams.set("persist[ttl]", String(f));
    }
    const c = { method: "POST", headers: o, body: i ? n : JSON.stringify(n) },
      u = await this._fetchWithTimeout(
        l.toString(),
        c,
        (s = r.timeout) !== null && s !== void 0 ? s : this.timeout,
      );
    if (u.status === 202) return { success: !0 };
    if (u.status === 404)
      return Promise.reject(
        new Error(
          "httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md",
        ),
      );
    let d = u.statusText;
    try {
      const f = await u.json();
      d = f.error || f.message || d;
    } catch {}
    return Promise.reject(new Error(d));
  }
  async send(e, n = {}) {
    var r, s;
    if (
      e.type === "broadcast" &&
      e.persist &&
      (!this.private || this.socket.vsn === Vp)
    ) {
      const i = this.private
        ? "Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0."
        : "Realtime send() cannot store a message on a public channel.";
      return (
        this.socket.hasLogger()
          ? this.socket.log("channel", i)
          : console.error(i),
        "error"
      );
    }
    if (!this.channelAdapter.canPush() && e.type === "broadcast") {
      const i =
        "Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";
      this.socket.hasLogger() ? this.socket.log("channel", i) : console.warn(i);
      const { event: o, payload: l } = e;
      if (e.persist) {
        const d =
          "Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";
        return (
          this.socket.hasLogger()
            ? this.socket.log("channel", d)
            : console.error(d),
          "error"
        );
      }
      const c = {
        apikey: this.socket.apiKey ? this.socket.apiKey : "",
        "Content-Type": "application/json",
      };
      this.socket.accessTokenValue &&
        (c.Authorization = `Bearer ${this.socket.accessTokenValue}`);
      const u = {
        method: "POST",
        headers: c,
        body: JSON.stringify({
          messages: [
            {
              topic: this.subTopic,
              event: o,
              payload: l,
              private: this.private,
            },
          ],
        }),
      };
      try {
        const d = await this._fetchWithTimeout(
          this.broadcastEndpointURL,
          u,
          (r = n.timeout) !== null && r !== void 0 ? r : this.timeout,
        );
        return (
          await ((s = d.body) === null || s === void 0 ? void 0 : s.cancel()),
          d.ok ? "ok" : "error"
        );
      } catch (d) {
        return d instanceof Error && d.name === "AbortError"
          ? "timed out"
          : "error";
      }
    } else
      return new Promise((i) => {
        var o, l, c;
        const u = this.channelAdapter.push(
          e.type,
          e,
          n.timeout || this.timeout,
        );
        (e.type === "broadcast" &&
          !(
            !(
              (c =
                (l =
                  (o = this.params) === null || o === void 0
                    ? void 0
                    : o.config) === null || l === void 0
                  ? void 0
                  : l.broadcast) === null || c === void 0
            ) && c.ack
          ) &&
          i("ok"),
          u.receive("ok", () => i("ok")),
          u.receive("error", (d) =>
            i(
              e.persist && typeof (d == null ? void 0 : d.error) == "string"
                ? d.error
                : "error",
            ),
          ),
          u.receive("timeout", () => i("timed out")));
      });
  }
  updateJoinPayload(e) {
    this.channelAdapter.updateJoinPayload(e);
  }
  async unsubscribe(e = this.timeout) {
    return new Promise((n) => {
      this.channelAdapter
        .unsubscribe(e)
        .receive("ok", () => n("ok"))
        .receive("timeout", () => n("timed out"))
        .receive("error", () => n("error"));
    });
  }
  teardown() {
    this.channelAdapter.teardown();
  }
  async _fetchWithTimeout(e, n, r) {
    const s = new AbortController(),
      i = setTimeout(() => s.abort(), r),
      o = await this.socket.fetch(
        e,
        Object.assign(Object.assign({}, n), { signal: s.signal }),
      );
    return (clearTimeout(i), o);
  }
  _on(e, n, r) {
    var s;
    const i = e.toLocaleLowerCase(),
      o = n == null ? void 0 : n.filter;
    if (
      ((o instanceof w0 ||
        (typeof o == "object" && o !== null && typeof o.build == "function")) &&
        (n = Object.assign(Object.assign({}, n), { filter: o.build() })),
      i === Tn.POSTGRES_CHANGES &&
        ((s = this.bindings[i]) === null || s === void 0
          ? void 0
          : s.find((d) => Mt.isSamePostgresFilter(d.filter, n))))
    )
      return (
        this.socket.log(
          "error",
          `duplicate \`postgres_changes\` binding for ${this.topic} ignored`,
          n,
        ),
        this
      );
    const l = this.channelAdapter.on(e, r),
      c = { type: i, filter: n, callback: r, ref: l };
    return (
      this.bindings[i] ? this.bindings[i].push(c) : (this.bindings[i] = [c]),
      this._updateFilterMessage(),
      this
    );
  }
  _onClose(e) {
    this.channelAdapter.onClose(e);
  }
  _onError(e) {
    this.channelAdapter.onError(e);
  }
  _updateFilterMessage() {
    this.channelAdapter.updateFilterBindings((e, n, r) => {
      var s, i, o, l, c, u, d;
      const f = e.event.toLocaleLowerCase();
      if (this._notThisChannelEvent(f, r)) return !1;
      const m =
        (s = this.bindings[f]) === null || s === void 0
          ? void 0
          : s.find((g) => g.ref === e.ref);
      if (!m) return !0;
      if (["broadcast", "presence", "postgres_changes"].includes(f))
        if ("id" in m) {
          const g = m.id,
            y = (i = m.filter) === null || i === void 0 ? void 0 : i.event;
          return (
            g &&
            ((o = n.ids) === null || o === void 0 ? void 0 : o.includes(g)) &&
            (y === "*" ||
              (y == null ? void 0 : y.toLocaleLowerCase()) ===
                ((l = n.data) === null || l === void 0
                  ? void 0
                  : l.type.toLocaleLowerCase()))
          );
        } else {
          const g =
            (u =
              (c = m == null ? void 0 : m.filter) === null || c === void 0
                ? void 0
                : c.event) === null || u === void 0
              ? void 0
              : u.toLocaleLowerCase();
          return (
            g === "*" ||
            g ===
              ((d = n == null ? void 0 : n.event) === null || d === void 0
                ? void 0
                : d.toLocaleLowerCase())
          );
        }
      else return m.type.toLocaleLowerCase() === f;
    });
  }
  _notThisChannelEvent(e, n) {
    const { close: r, error: s, leave: i, join: o } = qp;
    return n && [r, s, i, o].includes(e) && n !== this.joinPush.ref;
  }
  _updateFilterTransform() {
    this.channelAdapter.updatePayloadTransform((e, n, r) => {
      if (typeof n == "object" && "ids" in n) {
        const s = n.data,
          { schema: i, table: o, commit_timestamp: l, type: c, errors: u } = s;
        return Object.assign(
          Object.assign(
            {},
            {
              schema: i,
              table: o,
              commit_timestamp: l,
              eventType: c,
              new: {},
              old: {},
              errors: u,
            },
          ),
          this._getPayloadRecords(s),
        );
      }
      return n;
    });
  }
  copyBindings(e) {
    if (this.joinedOnce)
      throw new Error("cannot copy bindings into joined channel");
    for (const n in e.bindings)
      for (const r of e.bindings[n]) this._on(r.type, r.filter, r.callback);
  }
  static isFilterValueEqual(e, n) {
    return (e ?? void 0) === (n ?? void 0);
  }
  static isSamePostgresFilter(e, n) {
    var r, s, i, o;
    const l =
        (s =
          (r = e == null ? void 0 : e.select) === null || r === void 0
            ? void 0
            : r.join()) !== null && s !== void 0
          ? s
          : void 0,
      c =
        (o =
          (i = n == null ? void 0 : n.select) === null || i === void 0
            ? void 0
            : i.join()) !== null && o !== void 0
          ? o
          : void 0;
    return (
      (e == null ? void 0 : e.event) === (n == null ? void 0 : n.event) &&
      Mt.isFilterValueEqual(
        e == null ? void 0 : e.schema,
        n == null ? void 0 : n.schema,
      ) &&
      Mt.isFilterValueEqual(
        e == null ? void 0 : e.table,
        n == null ? void 0 : n.table,
      ) &&
      Mt.isFilterValueEqual(
        e == null ? void 0 : e.filter,
        n == null ? void 0 : n.filter,
      ) &&
      l === c
    );
  }
  _getPayloadRecords(e) {
    const n = { new: {}, old: {} };
    return (
      (e.type === "INSERT" || e.type === "UPDATE") &&
        (n.new = Td(e.columns, e.record)),
      (e.type === "UPDATE" || e.type === "DELETE") &&
        (n.old = Td(e.columns, e.old_record)),
      n
    );
  }
}
class _0 {
  constructor(e, n) {
    this.socket = new o0(e, n);
  }
  get timeout() {
    return this.socket.timeout;
  }
  get endPoint() {
    return this.socket.endPoint;
  }
  get transport() {
    return this.socket.transport;
  }
  get heartbeatIntervalMs() {
    return this.socket.heartbeatIntervalMs;
  }
  get heartbeatCallback() {
    return this.socket.heartbeatCallback;
  }
  set heartbeatCallback(e) {
    this.socket.heartbeatCallback = e;
  }
  get heartbeatTimer() {
    return this.socket.heartbeatTimer;
  }
  get pendingHeartbeatRef() {
    return this.socket.pendingHeartbeatRef;
  }
  get reconnectTimer() {
    return this.socket.reconnectTimer;
  }
  get vsn() {
    return this.socket.vsn;
  }
  get encode() {
    return this.socket.encode;
  }
  get decode() {
    return this.socket.decode;
  }
  get reconnectAfterMs() {
    return this.socket.reconnectAfterMs;
  }
  get sendBuffer() {
    return this.socket.sendBuffer;
  }
  get stateChangeCallbacks() {
    return this.socket.stateChangeCallbacks;
  }
  connect() {
    this.socket.connect();
  }
  disconnect(e, n, r, s = 1e4) {
    return new Promise((i) => {
      (setTimeout(() => i("timeout"), s),
        this.socket.disconnect(
          () => {
            (e(), i("ok"));
          },
          n,
          r,
        ));
    });
  }
  push(e) {
    this.socket.push(e);
  }
  log(e, n, r) {
    this.socket.log(e, n, r);
  }
  hasLogger() {
    return this.socket.hasLogger();
  }
  makeRef() {
    return this.socket.makeRef();
  }
  onOpen(e) {
    this.socket.onOpen(e);
  }
  onClose(e) {
    this.socket.onClose(e);
  }
  onError(e) {
    this.socket.onError(e);
  }
  onMessage(e) {
    this.socket.onMessage(e);
  }
  isConnected() {
    return this.socket.isConnected();
  }
  isConnecting() {
    return this.socket.connectionState() == Dl.connecting;
  }
  isDisconnecting() {
    return this.socket.connectionState() == Dl.closing;
  }
  connectionState() {
    return this.socket.connectionState();
  }
  endPointURL() {
    return this.socket.endPointURL();
  }
  sendHeartbeat() {
    this.socket.sendHeartbeat();
  }
  getSocket() {
    return this.socket;
  }
}
const Od = { HEARTBEAT_INTERVAL: 25e3 },
  x0 = [1e3, 2e3, 5e3, 1e4],
  b0 = 1e4;
function j0() {
  const t = new Map();
  return {
    get length() {
      return t.size;
    },
    clear() {
      t.clear();
    },
    getItem(e) {
      return t.has(e) ? t.get(e) : null;
    },
    key(e) {
      var n;
      return (n = Array.from(t.keys())[e]) !== null && n !== void 0 ? n : null;
    },
    removeItem(e) {
      t.delete(e);
    },
    setItem(e, n) {
      t.set(e, String(n));
    },
  };
}
function k0() {
  try {
    if (typeof globalThis < "u" && globalThis.sessionStorage)
      return globalThis.sessionStorage;
  } catch {}
  return j0();
}
const S0 = `
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`;
class E0 {
  get endPoint() {
    return this.socketAdapter.endPoint;
  }
  get timeout() {
    return this.socketAdapter.timeout;
  }
  get transport() {
    return this.socketAdapter.transport;
  }
  get heartbeatCallback() {
    return this.socketAdapter.heartbeatCallback;
  }
  get heartbeatIntervalMs() {
    return this.socketAdapter.heartbeatIntervalMs;
  }
  get heartbeatTimer() {
    return this.worker
      ? this._workerHeartbeatTimer
      : this.socketAdapter.heartbeatTimer;
  }
  get pendingHeartbeatRef() {
    return this.worker
      ? this._pendingWorkerHeartbeatRef
      : this.socketAdapter.pendingHeartbeatRef;
  }
  get reconnectTimer() {
    return this.socketAdapter.reconnectTimer;
  }
  get vsn() {
    return this.socketAdapter.vsn;
  }
  get encode() {
    return this.socketAdapter.encode;
  }
  get decode() {
    return this.socketAdapter.decode;
  }
  get reconnectAfterMs() {
    return this.socketAdapter.reconnectAfterMs;
  }
  get sendBuffer() {
    return this.socketAdapter.sendBuffer;
  }
  get stateChangeCallbacks() {
    return this.socketAdapter.stateChangeCallbacks;
  }
  constructor(e, n) {
    var r;
    if (
      ((this.channels = new Array()),
      (this.accessTokenValue = null),
      (this.accessToken = null),
      (this.apiKey = null),
      (this.httpEndpoint = ""),
      (this.headers = {}),
      (this.params = {}),
      (this.ref = 0),
      (this.serializer = new Fs()),
      (this._manuallySetToken = !1),
      (this._authPromise = null),
      (this._authGeneration = 0),
      (this._workerHeartbeatTimer = void 0),
      (this._pendingWorkerHeartbeatRef = null),
      (this._pendingDisconnectTimer = null),
      (this._disconnectOnEmptyChannelsAfterMs = 0),
      (this._resolveFetch = (i) =>
        i ? (...o) => i(...o) : (...o) => fetch(...o)),
      !(
        !((r = n == null ? void 0 : n.params) === null || r === void 0) &&
        r.apikey
      ))
    )
      throw new Error("API key is required to connect to Realtime");
    this.apiKey = n.params.apikey;
    const s = this._initializeOptions(n);
    ((this.socketAdapter = new _0(e, s)),
      (this.httpEndpoint = Jp(e)),
      (this.fetch = this._resolveFetch(n == null ? void 0 : n.fetch)));
  }
  connect() {
    if (!(
      this.isConnecting() ||
      this.isDisconnecting() ||
      this.isConnected()
    )) {
      (this.accessToken && !this._authPromise && this._setAuthSafely("connect"),
        this._setupConnectionHandlers());
      try {
        this.socketAdapter.connect();
      } catch (e) {
        const n = e.message;
        throw new Error(`WebSocket not available: ${n}`);
      }
      this._handleNodeJsRaceCondition();
    }
  }
  endpointURL() {
    return this.socketAdapter.endPointURL();
  }
  async disconnect(e, n) {
    return (
      this._cancelPendingDisconnect(),
      this.isDisconnecting()
        ? "ok"
        : await this.socketAdapter.disconnect(
            () => {
              (clearInterval(this._workerHeartbeatTimer),
                this._terminateWorker());
            },
            e,
            n,
          )
    );
  }
  getChannels() {
    return this.channels;
  }
  async removeChannel(e) {
    const n = await e.unsubscribe();
    return (n === "ok" && e.teardown(), n);
  }
  async removeAllChannels() {
    const e = this.channels.map(async (r) => {
        const s = await r.unsubscribe();
        return (r.teardown(), s);
      }),
      n = await Promise.all(e);
    return (await this.disconnect(), n);
  }
  log(e, n, r) {
    this.socketAdapter.log(e, n, r);
  }
  hasLogger() {
    return this.socketAdapter.hasLogger();
  }
  connectionState() {
    return this.socketAdapter.connectionState() || Dl.closed;
  }
  isConnected() {
    return this.socketAdapter.isConnected();
  }
  isConnecting() {
    return this.socketAdapter.isConnecting();
  }
  isDisconnecting() {
    return this.socketAdapter.isDisconnecting();
  }
  channel(e, n = { config: {} }) {
    const r = `realtime:${e}`,
      s = this.getChannels().find((i) => i.topic === r);
    if (s) return s;
    {
      const i = new Mt(`realtime:${e}`, n, this);
      return (this._cancelPendingDisconnect(), this.channels.push(i), i);
    }
  }
  push(e) {
    this.socketAdapter.push(e);
  }
  async setAuth(e = null) {
    const n = ++this._authGeneration,
      r = this._performAuth(e, n);
    n === this._authGeneration && (this._authPromise = r);
    try {
      await r;
    } finally {
      this._authPromise === r && (this._authPromise = null);
    }
  }
  _isManualToken() {
    return this._manuallySetToken;
  }
  async sendHeartbeat() {
    this.socketAdapter.sendHeartbeat();
  }
  onHeartbeat(e) {
    this.socketAdapter.heartbeatCallback = this._wrapHeartbeatCallback(e);
  }
  _makeRef() {
    return this.socketAdapter.makeRef();
  }
  _remove(e) {
    ((this.channels = this.channels.filter((n) => n.topic !== e.topic)),
      this.channels.length === 0 &&
        (this.log("transport", "no channels remaining, scheduling disconnect"),
        this._schedulePendingDisconnect()));
  }
  _schedulePendingDisconnect() {
    if (
      (this._cancelPendingDisconnect(),
      this._disconnectOnEmptyChannelsAfterMs === 0)
    ) {
      (this.log("transport", "disconnecting immediately - no channels"),
        this.disconnect());
      return;
    }
    ((this._pendingDisconnectTimer = setTimeout(() => {
      ((this._pendingDisconnectTimer = null),
        this.channels.length === 0 &&
          (this.log(
            "transport",
            "deferred disconnect fired - no channels, disconnecting",
          ),
          this.disconnect()));
    }, this._disconnectOnEmptyChannelsAfterMs)),
      this.log(
        "transport",
        `deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`,
      ));
  }
  _cancelPendingDisconnect() {
    this._pendingDisconnectTimer !== null &&
      (this.log(
        "transport",
        "pending disconnect cancelled - channel activity detected",
      ),
      clearTimeout(this._pendingDisconnectTimer),
      (this._pendingDisconnectTimer = null));
  }
  async _performAuth(e, n) {
    let r,
      s = !1;
    if (e) ((r = e), (s = !0));
    else if (this.accessToken)
      try {
        r = await this.accessToken();
      } catch (i) {
        (this.log("error", "Error fetching access token from callback", i),
          (r = this.accessTokenValue));
      }
    else r = this.accessTokenValue;
    n === this._authGeneration &&
      (this.accessToken
        ? (this._manuallySetToken = !1)
        : s && (this._manuallySetToken = !0),
      this.accessTokenValue != r &&
        ((this.accessTokenValue = r),
        this.channels.forEach((i) => {
          const o = { access_token: r, version: Bv };
          (i.updateJoinPayload(o),
            i.joinedOnce &&
              i.channelAdapter.isJoined() &&
              i.channelAdapter.push(qp.access_token, { access_token: r }));
        })));
  }
  async _waitForAuthIfNeeded() {
    this._authPromise && (await this._authPromise);
  }
  _setAuthSafely(e = "general") {
    this._isManualToken() ||
      this.setAuth().catch((n) => {
        this.log("error", `Error setting auth in ${e}`, n);
      });
  }
  _setupConnectionHandlers() {
    (this.socketAdapter.onOpen(() => {
      ((
        this._authPromise ||
        (this.accessToken && !this.accessTokenValue
          ? this.setAuth()
          : Promise.resolve())
      ).catch((n) => {
        this.log("error", "error waiting for auth on connect", n);
      }),
        this.worker && !this.workerRef && this._startWorkerHeartbeat());
    }),
      this.socketAdapter.onClose(() => {
        this.worker && this.workerRef && this._terminateWorker();
      }),
      this.socketAdapter.onMessage((e) => {
        e.ref &&
          e.ref === this._pendingWorkerHeartbeatRef &&
          (this._pendingWorkerHeartbeatRef = null);
      }));
  }
  _handleNodeJsRaceCondition() {
    this.socketAdapter.isConnected() &&
      this.socketAdapter.getSocket().onConnOpen();
  }
  _wrapHeartbeatCallback(e) {
    return (n, r) => {
      n !== "disconnected" &&
        (n == "sent" && this._setAuthSafely(), e && e(n, r));
    };
  }
  _startWorkerHeartbeat() {
    this.workerUrl
      ? this.log("worker", `starting worker for from ${this.workerUrl}`)
      : this.log("worker", "starting default worker");
    const e = this._workerObjectUrl(this.workerUrl);
    ((this.workerRef = new Worker(e)),
      (this.workerRef.onerror = (n) => {
        (this.log("worker", "worker error", n.message),
          this._terminateWorker(),
          this.disconnect());
      }),
      (this.workerRef.onmessage = (n) => {
        n.data.event === "keepAlive" && this.sendHeartbeat();
      }),
      this.workerRef.postMessage({
        event: "start",
        interval: this.heartbeatIntervalMs,
      }));
  }
  _terminateWorker() {
    this.workerRef &&
      (this.log("worker", "terminating worker"),
      this.workerRef.terminate(),
      (this.workerRef = void 0));
  }
  _workerObjectUrl(e) {
    let n;
    if (e) n = e;
    else {
      const r = new Blob([S0], { type: "application/javascript" });
      n = URL.createObjectURL(r);
    }
    return n;
  }
  _initializeOptions(e) {
    var n, r, s, i, o, l, c, u, d, f, m, g;
    ((this.worker =
      (n = e == null ? void 0 : e.worker) !== null && n !== void 0 ? n : !1),
      (this.accessToken =
        (r = e == null ? void 0 : e.accessToken) !== null && r !== void 0
          ? r
          : null));
    const y = {};
    ((y.timeout =
      (s = e == null ? void 0 : e.timeout) !== null && s !== void 0 ? s : zv),
      (y.heartbeatIntervalMs =
        (i = e == null ? void 0 : e.heartbeatIntervalMs) !== null &&
        i !== void 0
          ? i
          : Od.HEARTBEAT_INTERVAL),
      (this._disconnectOnEmptyChannelsAfterMs =
        (o = e == null ? void 0 : e.disconnectOnEmptyChannelsAfterMs) !==
          null && o !== void 0
          ? o
          : 2 *
            ((l = e == null ? void 0 : e.heartbeatIntervalMs) !== null &&
            l !== void 0
              ? l
              : Od.HEARTBEAT_INTERVAL)),
      (y.transport =
        (c = e == null ? void 0 : e.transport) !== null && c !== void 0
          ? c
          : Uv.getWebSocketConstructor()),
      (y.params = e == null ? void 0 : e.params),
      (y.logger = e == null ? void 0 : e.logger),
      (y.heartbeatCallback = this._wrapHeartbeatCallback(
        e == null ? void 0 : e.heartbeatCallback,
      )),
      (y.sessionStorage =
        (u = e == null ? void 0 : e.sessionStorage) !== null && u !== void 0
          ? u
          : k0()),
      (y.reconnectAfterMs =
        (d = e == null ? void 0 : e.reconnectAfterMs) !== null && d !== void 0
          ? d
          : (p) => x0[p - 1] || b0));
    let w, x;
    const h =
      (f = e == null ? void 0 : e.vsn) !== null && f !== void 0 ? f : Fv;
    switch (h) {
      case Vp:
        ((w = (p, v) => v(JSON.stringify(p))),
          (x = (p, v) => v(JSON.parse(p))));
        break;
      case Kp:
        ((w = this.serializer.encode.bind(this.serializer)),
          (x = this.serializer.decode.bind(this.serializer)));
        break;
      default:
        throw new Error(`Unsupported serializer version: ${h}`);
    }
    if (
      ((y.vsn = h),
      (y.encode =
        (m = e == null ? void 0 : e.encode) !== null && m !== void 0 ? m : w),
      (y.decode =
        (g = e == null ? void 0 : e.decode) !== null && g !== void 0 ? g : x),
      (y.beforeReconnect = this._reconnectAuth.bind(this)),
      ((e != null && e.logLevel) || (e != null && e.log_level)) &&
        ((this.logLevel = e.logLevel || e.log_level),
        (y.params = Object.assign(Object.assign({}, y.params), {
          log_level: this.logLevel,
        }))),
      this.worker)
    ) {
      if (typeof window < "u" && !window.Worker)
        throw new Error("Web Worker is not supported");
      ((this.workerUrl = e == null ? void 0 : e.workerUrl),
        (y.autoSendHeartbeat = !this.worker));
    }
    return y;
  }
  async _reconnectAuth() {
    (await this._waitForAuthIfNeeded(), this.isConnected() || this.connect());
  }
}
var zs = class extends Error {
  constructor(t, e) {
    var n;
    (super(t),
      (this.name = "IcebergError"),
      (this.status = e.status),
      (this.icebergType = e.icebergType),
      (this.icebergCode = e.icebergCode),
      (this.details = e.details),
      (this.isCommitStateUnknown =
        e.icebergType === "CommitStateUnknownException" ||
        ([500, 502, 504].includes(e.status) &&
          ((n = e.icebergType) == null ? void 0 : n.includes("CommitState")) ===
            !0)));
  }
  isNotFound() {
    return this.status === 404;
  }
  isConflict() {
    return this.status === 409;
  }
  isAuthenticationTimeout() {
    return this.status === 419;
  }
};
function N0(t, e, n) {
  const r = new URL(e, t);
  if (n)
    for (const [s, i] of Object.entries(n))
      i !== void 0 && r.searchParams.set(s, i);
  return r.toString();
}
async function C0(t) {
  return !t || t.type === "none"
    ? {}
    : t.type === "bearer"
      ? { Authorization: `Bearer ${t.token}` }
      : t.type === "header"
        ? { [t.name]: t.value }
        : t.type === "custom"
          ? await t.getHeaders()
          : {};
}
function T0(t) {
  const e = t.fetchImpl ?? globalThis.fetch;
  return {
    async request({ method: n, path: r, query: s, body: i, headers: o }) {
      const l = N0(t.baseUrl, r, s),
        c = await C0(t.auth),
        u = await e(l, {
          method: n,
          headers: {
            ...(i ? { "Content-Type": "application/json" } : {}),
            ...c,
            ...o,
          },
          body: i ? JSON.stringify(i) : void 0,
        }),
        d = await u.text(),
        f = (u.headers.get("content-type") || "").includes("application/json"),
        m = f && d ? JSON.parse(d) : d;
      if (!u.ok) {
        const g = f ? m : void 0,
          y = g == null ? void 0 : g.error;
        throw new zs(
          (y == null ? void 0 : y.message) ??
            `Request failed with status ${u.status}`,
          {
            status: u.status,
            icebergType: y == null ? void 0 : y.type,
            icebergCode: y == null ? void 0 : y.code,
            details: g,
          },
        );
      }
      return { status: u.status, headers: u.headers, data: m };
    },
  };
}
function Ci(t) {
  return t.join("");
}
var R0 = class {
  constructor(t, e = "") {
    ((this.client = t), (this.prefix = e));
  }
  async listNamespaces(t) {
    const e = t ? { parent: Ci(t.namespace) } : void 0;
    return (
      await this.client.request({
        method: "GET",
        path: `${this.prefix}/namespaces`,
        query: e,
      })
    ).data.namespaces.map((r) => ({ namespace: r }));
  }
  async createNamespace(t, e) {
    const n = {
      namespace: t.namespace,
      properties: e == null ? void 0 : e.properties,
    };
    return (
      await this.client.request({
        method: "POST",
        path: `${this.prefix}/namespaces`,
        body: n,
      })
    ).data;
  }
  async dropNamespace(t) {
    await this.client.request({
      method: "DELETE",
      path: `${this.prefix}/namespaces/${Ci(t.namespace)}`,
    });
  }
  async loadNamespaceMetadata(t) {
    return {
      properties: (
        await this.client.request({
          method: "GET",
          path: `${this.prefix}/namespaces/${Ci(t.namespace)}`,
        })
      ).data.properties,
    };
  }
  async namespaceExists(t) {
    try {
      return (
        await this.client.request({
          method: "HEAD",
          path: `${this.prefix}/namespaces/${Ci(t.namespace)}`,
        }),
        !0
      );
    } catch (e) {
      if (e instanceof zs && e.status === 404) return !1;
      throw e;
    }
  }
  async createNamespaceIfNotExists(t, e) {
    try {
      return await this.createNamespace(t, e);
    } catch (n) {
      if (n instanceof zs && n.status === 409) return;
      throw n;
    }
  }
};
function Yn(t) {
  return t.join("");
}
var A0 = class {
    constructor(t, e = "", n) {
      ((this.client = t), (this.prefix = e), (this.accessDelegation = n));
    }
    async listTables(t) {
      return (
        await this.client.request({
          method: "GET",
          path: `${this.prefix}/namespaces/${Yn(t.namespace)}/tables`,
        })
      ).data.identifiers;
    }
    async createTable(t, e) {
      const n = {};
      return (
        this.accessDelegation &&
          (n["X-Iceberg-Access-Delegation"] = this.accessDelegation),
        (
          await this.client.request({
            method: "POST",
            path: `${this.prefix}/namespaces/${Yn(t.namespace)}/tables`,
            body: e,
            headers: n,
          })
        ).data.metadata
      );
    }
    async updateTable(t, e) {
      const n = await this.client.request({
        method: "POST",
        path: `${this.prefix}/namespaces/${Yn(t.namespace)}/tables/${t.name}`,
        body: e,
      });
      return {
        "metadata-location": n.data["metadata-location"],
        metadata: n.data.metadata,
      };
    }
    async dropTable(t, e) {
      await this.client.request({
        method: "DELETE",
        path: `${this.prefix}/namespaces/${Yn(t.namespace)}/tables/${t.name}`,
        query: { purgeRequested: String((e == null ? void 0 : e.purge) ?? !1) },
      });
    }
    async loadTable(t) {
      const e = {};
      return (
        this.accessDelegation &&
          (e["X-Iceberg-Access-Delegation"] = this.accessDelegation),
        (
          await this.client.request({
            method: "GET",
            path: `${this.prefix}/namespaces/${Yn(t.namespace)}/tables/${t.name}`,
            headers: e,
          })
        ).data.metadata
      );
    }
    async tableExists(t) {
      const e = {};
      this.accessDelegation &&
        (e["X-Iceberg-Access-Delegation"] = this.accessDelegation);
      try {
        return (
          await this.client.request({
            method: "HEAD",
            path: `${this.prefix}/namespaces/${Yn(t.namespace)}/tables/${t.name}`,
            headers: e,
          }),
          !0
        );
      } catch (n) {
        if (n instanceof zs && n.status === 404) return !1;
        throw n;
      }
    }
    async createTableIfNotExists(t, e) {
      try {
        return await this.createTable(t, e);
      } catch (n) {
        if (n instanceof zs && n.status === 409)
          return await this.loadTable({ namespace: t.namespace, name: e.name });
        throw n;
      }
    }
  },
  P0 = class {
    constructor(t) {
      var r;
      let e = "v1";
      t.catalogName && (e += `/${t.catalogName}`);
      const n = t.baseUrl.endsWith("/") ? t.baseUrl : `${t.baseUrl}/`;
      ((this.client = T0({ baseUrl: n, auth: t.auth, fetchImpl: t.fetch })),
        (this.accessDelegation =
          (r = t.accessDelegation) == null ? void 0 : r.join(",")),
        (this.namespaceOps = new R0(this.client, e)),
        (this.tableOps = new A0(this.client, e, this.accessDelegation)));
    }
    async listNamespaces(t) {
      return this.namespaceOps.listNamespaces(t);
    }
    async createNamespace(t, e) {
      return this.namespaceOps.createNamespace(t, e);
    }
    async dropNamespace(t) {
      await this.namespaceOps.dropNamespace(t);
    }
    async loadNamespaceMetadata(t) {
      return this.namespaceOps.loadNamespaceMetadata(t);
    }
    async listTables(t) {
      return this.tableOps.listTables(t);
    }
    async createTable(t, e) {
      return this.tableOps.createTable(t, e);
    }
    async updateTable(t, e) {
      return this.tableOps.updateTable(t, e);
    }
    async dropTable(t, e) {
      await this.tableOps.dropTable(t, e);
    }
    async loadTable(t) {
      return this.tableOps.loadTable(t);
    }
    async namespaceExists(t) {
      return this.namespaceOps.namespaceExists(t);
    }
    async tableExists(t) {
      return this.tableOps.tableExists(t);
    }
    async createNamespaceIfNotExists(t, e) {
      return this.namespaceOps.createNamespaceIfNotExists(t, e);
    }
    async createTableIfNotExists(t, e) {
      return this.tableOps.createTableIfNotExists(t, e);
    }
  };
function Ws(t) {
  "@babel/helpers - typeof";
  return (
    (Ws =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == "function" &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? "symbol"
              : typeof e;
          }),
    Ws(t)
  );
}
function I0(t, e) {
  if (Ws(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(t, e);
    if (Ws(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function O0(t) {
  var e = I0(t, "string");
  return Ws(e) == "symbol" ? e : e + "";
}
function $0(t, e, n) {
  return (
    (e = O0(e)) in t
      ? Object.defineProperty(t, e, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (t[e] = n),
    t
  );
}
function $d(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(t);
    (e &&
      (r = r.filter(function (s) {
        return Object.getOwnPropertyDescriptor(t, s).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function z(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2
      ? $d(Object(n), !0).forEach(function (r) {
          $0(t, r, n[r]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n))
        : $d(Object(n)).forEach(function (r) {
            Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(n, r));
          });
  }
  return t;
}
var ni = class extends Error {
  constructor(t, e = "storage", n, r) {
    (super(t),
      (this.__isStorageError = !0),
      (this.namespace = e),
      (this.name = e === "vectors" ? "StorageVectorsError" : "StorageError"),
      (this.status = n),
      (this.statusCode = r));
  }
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      status: this.status,
      statusCode: this.statusCode,
    };
  }
};
function Qc(t) {
  return typeof t == "object" && t !== null && "__isStorageError" in t;
}
var Bl = class extends ni {
    constructor(t, e, n, r = "storage", s) {
      (super(t, r, e, n),
        (this.name =
          r === "vectors" ? "StorageVectorsApiError" : "StorageApiError"),
        (this.status = e),
        (this.statusCode = n),
        (this.code = s));
    }
    toJSON() {
      return z(z({}, super.toJSON()), {}, { code: this.code });
    }
  },
  D0 = class extends ni {
    constructor(t, e, n = "storage") {
      (super(t, n),
        (this.name =
          n === "vectors"
            ? "StorageVectorsUnknownError"
            : "StorageUnknownError"),
        (this.originalError = e));
    }
  };
function ka(t, e, n) {
  const r = z({}, t),
    s = e.toLowerCase();
  for (const i of Object.keys(r)) i.toLowerCase() === s && delete r[i];
  return ((r[s] = n), r);
}
function L0(t) {
  const e = {};
  for (const [n, r] of Object.entries(t)) e[n.toLowerCase()] = r;
  return e;
}
const U0 = (t) => (t ? (...e) => t(...e) : (...e) => fetch(...e)),
  M0 = (t) => {
    if (typeof t != "object" || t === null) return !1;
    const e = Object.getPrototypeOf(t);
    return (
      (e === null ||
        e === Object.prototype ||
        Object.getPrototypeOf(e) === null) &&
      !(Symbol.toStringTag in t) &&
      !(Symbol.iterator in t)
    );
  },
  Fl = (t) => {
    if (Array.isArray(t)) return t.map((n) => Fl(n));
    if (typeof t == "function" || t !== Object(t)) return t;
    const e = {};
    return (
      Object.entries(t).forEach(([n, r]) => {
        const s = n.replace(/([-_][a-z])/gi, (i) =>
          i.toUpperCase().replace(/[-_]/g, ""),
        );
        e[s] = Fl(r);
      }),
      e
    );
  },
  B0 = (t) =>
    !t ||
    typeof t != "string" ||
    t.length === 0 ||
    t.length > 100 ||
    t.trim() !== t ||
    t.includes("/") ||
    t.includes("\\")
      ? !1
      : /^[\w!.\*'() &$@=;:+,?-]+$/.test(t),
  Sa = (t) => t.split("/").map(encodeURIComponent).join("/"),
  Dd = (t) => {
    if (typeof t == "object" && t !== null) {
      const e = t;
      if (typeof e.msg == "string") return e.msg;
      if (typeof e.message == "string") return e.message;
      if (typeof e.error_description == "string") return e.error_description;
      if (typeof e.error == "string") return e.error;
      if (typeof e.error == "object" && e.error !== null) {
        const n = e.error;
        if (typeof n.message == "string") return n.message;
      }
    }
    return JSON.stringify(t);
  },
  F0 = async (t, e, n, r) => {
    if (
      t !== null &&
      typeof t == "object" &&
      "json" in t &&
      typeof t.json == "function"
    ) {
      const s = t;
      let i = parseInt(String(s.status), 10);
      (Number.isFinite(i) || (i = 500),
        s
          .json()
          .then((o) => {
            const l =
              (o == null ? void 0 : o.statusCode) ||
              (o == null ? void 0 : o.code) ||
              i + "";
            e(new Bl(Dd(o), i, l, r, o == null ? void 0 : o.code));
          })
          .catch(() => {
            const o = i + "";
            e(new Bl(s.statusText || `HTTP ${i} error`, i, o, r));
          }));
    } else e(new D0(Dd(t), t, r));
  },
  z0 = (t, e, n, r) => {
    const s = { method: t, headers: (e == null ? void 0 : e.headers) || {} };
    if (t === "GET" || t === "HEAD" || !r) return z(z({}, s), n);
    if (M0(r)) {
      var i;
      const o = (e == null ? void 0 : e.headers) || {};
      let l;
      for (const [c, u] of Object.entries(o))
        c.toLowerCase() === "content-type" && (l = u);
      ((s.headers = ka(
        o,
        "Content-Type",
        (i = l) !== null && i !== void 0 ? i : "application/json",
      )),
        (s.body = JSON.stringify(r)));
    } else s.body = r;
    return (e != null && e.duplex && (s.duplex = e.duplex), z(z({}, s), n));
  };
async function ts(t, e, n, r, s, i, o) {
  return new Promise((l, c) => {
    t(n, z0(e, r, s, i))
      .then((u) => {
        if (!u.ok) throw u;
        if (r != null && r.noResolveJson) return u;
        if (o === "vectors") {
          const d = u.headers.get("content-type");
          if (u.headers.get("content-length") === "0" || u.status === 204)
            return {};
          if (!d || !d.includes("application/json")) return {};
        }
        return u.json();
      })
      .then((u) => l(u))
      .catch((u) => F0(u, c, r, o));
  });
}
function Yp(t = "storage") {
  return {
    get: async (e, n, r, s) => ts(e, "GET", n, r, s, void 0, t),
    post: async (e, n, r, s, i) => ts(e, "POST", n, s, i, r, t),
    put: async (e, n, r, s, i) => ts(e, "PUT", n, s, i, r, t),
    head: async (e, n, r, s) =>
      ts(e, "HEAD", n, z(z({}, r), {}, { noResolveJson: !0 }), s, void 0, t),
    remove: async (e, n, r, s, i) => ts(e, "DELETE", n, s, i, r, t),
  };
}
const W0 = Yp("storage"),
  { get: Sr, post: yt, put: Ea, remove: Er } = W0,
  Xe = Yp("vectors");
var Kr = class {
  constructor(t, e = {}, n, r = "storage") {
    ((this.shouldThrowOnError = !1),
      (this.url = t),
      (this.headers = L0(e)),
      (this.fetch = U0(n)),
      (this.namespace = r));
  }
  throwOnError() {
    return ((this.shouldThrowOnError = !0), this);
  }
  setHeader(t, e) {
    return ((this.headers = ka(this.headers, t, e)), this);
  }
  async handleOperation(t) {
    var e = this;
    try {
      return { data: await t(), error: null };
    } catch (n) {
      if (e.shouldThrowOnError) throw n;
      if (Qc(n)) return { data: null, error: n };
      throw n;
    }
  }
};
let Zp;
Zp = Symbol.toStringTag;
var H0 = class {
  constructor(t, e) {
    ((this.downloadFn = t),
      (this.shouldThrowOnError = e),
      (this[Zp] = "StreamDownloadBuilder"),
      (this.promise = null));
  }
  then(t, e) {
    return this.getPromise().then(t, e);
  }
  catch(t) {
    return this.getPromise().catch(t);
  }
  finally(t) {
    return this.getPromise().finally(t);
  }
  getPromise() {
    return (this.promise || (this.promise = this.execute()), this.promise);
  }
  async execute() {
    var t = this;
    try {
      return { data: (await t.downloadFn()).body, error: null };
    } catch (e) {
      if (t.shouldThrowOnError) throw e;
      if (Qc(e)) return { data: null, error: e };
      throw e;
    }
  }
};
let Xp;
Xp = Symbol.toStringTag;
var V0 = class {
  constructor(t, e) {
    ((this.downloadFn = t),
      (this.shouldThrowOnError = e),
      (this[Xp] = "BlobDownloadBuilder"),
      (this.promise = null));
  }
  asStream() {
    return new H0(this.downloadFn, this.shouldThrowOnError);
  }
  then(t, e) {
    return this.getPromise().then(t, e);
  }
  catch(t) {
    return this.getPromise().catch(t);
  }
  finally(t) {
    return this.getPromise().finally(t);
  }
  getPromise() {
    return (this.promise || (this.promise = this.execute()), this.promise);
  }
  async execute() {
    var t = this;
    try {
      return { data: await (await t.downloadFn()).blob(), error: null };
    } catch (e) {
      if (t.shouldThrowOnError) throw e;
      if (Qc(e)) return { data: null, error: e };
      throw e;
    }
  }
};
function Ld(t, e) {
  const n = new URL(t),
    r = e.pathname.endsWith("/") ? e.pathname : `${e.pathname}/`;
  if (n.origin !== e.origin || !n.pathname.startsWith(r))
    throw new ni("Object path escapes the intended bucket endpoint");
  return n.href;
}
const Po = { limit: 100, offset: 0, sortBy: { column: "name", order: "asc" } },
  K0 = {
    cacheControl: "3600",
    contentType: "text/plain;charset=UTF-8",
    upsert: !1,
  };
function Ud(t) {
  const e = Object.fromEntries(
    Object.entries(t ?? {}).filter(([, n]) => n !== void 0),
  );
  return z(z({}, K0), e);
}
var q0 = class extends Kr {
  constructor(t, e = {}, n, r) {
    (super(t, e, r, "storage"), (this.bucketId = n));
  }
  async uploadOrUpdate(t, e, n, r) {
    var s = this;
    return s.handleOperation(async () => {
      let i;
      const o = Ud(r);
      let l = z(
        z({}, s.headers),
        t === "POST" && { "x-upsert": String(o.upsert) },
      );
      const c = o.metadata;
      if (
        ((typeof Blob < "u" && n instanceof Blob) ||
        (typeof FormData < "u" && n instanceof FormData)
          ? (i = s.prepareUploadFormData(n, o))
          : ((i = n),
            (l["cache-control"] = `max-age=${o.cacheControl}`),
            (l["content-type"] = o.contentType),
            o.contentEncoding && (l["content-encoding"] = o.contentEncoding),
            c && (l["x-metadata"] = s.toBase64(s.encodeMetadata(c))),
            ((typeof ReadableStream < "u" && i instanceof ReadableStream) ||
              (i &&
                typeof i == "object" &&
                "pipe" in i &&
                typeof i.pipe == "function")) &&
              !o.duplex &&
              (o.duplex = "half")),
        r != null && r.headers)
      )
        for (const [f, m] of Object.entries(r.headers)) l = ka(l, f, m);
      const u = s._removeEmptyFolders(e),
        d = await (t == "PUT" ? Ea : yt)(
          s.fetch,
          s._getRequestUrl("object", u),
          i,
          z({ headers: l }, o != null && o.duplex ? { duplex: o.duplex } : {}),
        );
      return { path: u, id: d.Id, fullPath: d.Key };
    });
  }
  async upload(t, e, n) {
    return this.uploadOrUpdate("POST", t, e, n);
  }
  async uploadToSignedUrl(t, e, n, r) {
    var s = this;
    const i = s._removeEmptyFolders(t);
    return s.handleOperation(async () => {
      const o = new URL(s._getRequestUrl("object/upload/sign", i));
      o.searchParams.set("token", e);
      let l;
      const c = Ud(r);
      let u = z(z({}, s.headers), { "x-upsert": String(c.upsert) });
      const d = c.metadata;
      if (
        ((typeof Blob < "u" && n instanceof Blob) ||
        (typeof FormData < "u" && n instanceof FormData)
          ? (l = s.prepareUploadFormData(n, c))
          : ((l = n),
            (u["cache-control"] = `max-age=${c.cacheControl}`),
            (u["content-type"] = c.contentType),
            c.contentEncoding && (u["content-encoding"] = c.contentEncoding),
            d && (u["x-metadata"] = s.toBase64(s.encodeMetadata(d))),
            ((typeof ReadableStream < "u" && l instanceof ReadableStream) ||
              (l &&
                typeof l == "object" &&
                "pipe" in l &&
                typeof l.pipe == "function")) &&
              !c.duplex &&
              (c.duplex = "half")),
        r != null && r.headers)
      )
        for (const [f, m] of Object.entries(r.headers)) u = ka(u, f, m);
      return {
        path: i,
        fullPath: (
          await Ea(
            s.fetch,
            o.toString(),
            l,
            z(
              { headers: u },
              c != null && c.duplex ? { duplex: c.duplex } : {},
            ),
          )
        ).Key,
      };
    });
  }
  async createSignedUploadUrl(t, e) {
    var n = this;
    return n.handleOperation(async () => {
      const r = z({}, n.headers);
      e != null && e.upsert && (r["x-upsert"] = "true");
      const s = await yt(
          n.fetch,
          n._getRequestUrl("object/upload/sign", t),
          {},
          { headers: r },
        ),
        i = new URL(n.url + s.url),
        o = i.searchParams.get("token");
      if (!o) throw new ni("No token returned by API");
      return { signedUrl: i.toString(), path: t, token: o };
    });
  }
  async update(t, e, n) {
    return this.uploadOrUpdate("PUT", t, e, n);
  }
  async move(t, e, n) {
    var r = this;
    return r.handleOperation(
      async () =>
        await yt(
          r.fetch,
          `${r.url}/object/move`,
          {
            bucketId: r.bucketId,
            sourceKey: t,
            destinationKey: e,
            destinationBucket: n == null ? void 0 : n.destinationBucket,
            sourceVersionId: n == null ? void 0 : n.sourceVersionId,
          },
          { headers: r.headers },
        ),
    );
  }
  async copy(t, e, n) {
    var r = this;
    return r.handleOperation(async () => {
      const s = n;
      return {
        path: (
          await yt(
            r.fetch,
            `${r.url}/object/copy`,
            {
              bucketId: r.bucketId,
              sourceKey: t,
              destinationKey: e,
              destinationBucket: n == null ? void 0 : n.destinationBucket,
              sourceVersionId: n == null ? void 0 : n.sourceVersionId,
              copyMetadata:
                typeof (s == null ? void 0 : s.copyMetadata) == "boolean"
                  ? s.copyMetadata
                  : void 0,
              metadata:
                (s == null ? void 0 : s.copyMetadata) === !1
                  ? s.metadata
                  : void 0,
            },
            { headers: r.headers },
          )
        ).Key,
      };
    });
  }
  async createSignedUrl(t, e, n) {
    var r = this;
    return r.handleOperation(async () => {
      const s =
        typeof (n == null ? void 0 : n.transform) == "object" &&
        n.transform !== null &&
        Object.keys(n.transform).length > 0;
      let i = await yt(
        r.fetch,
        r._getRequestUrl("object/sign", t),
        z(
          z({ expiresIn: e }, s ? { transform: n.transform } : {}),
          (n == null ? void 0 : n.versionId) != null
            ? { versionId: n.versionId }
            : {},
        ),
        { headers: r.headers },
      );
      const o = new URLSearchParams();
      (n != null &&
        n.download &&
        o.set("download", n.download === !0 ? "" : n.download),
        (n == null ? void 0 : n.cacheNonce) != null &&
          o.set("cacheNonce", String(n.cacheNonce)));
      const l = o.toString();
      return {
        signedUrl: encodeURI(`${r.url}${i.signedURL}${l ? `&${l}` : ""}`),
      };
    });
  }
  async createSignedUrls(t, e, n) {
    var r = this;
    return r.handleOperation(async () => {
      const s = await yt(
          r.fetch,
          `${r.url}/object/sign/${r.bucketId}`,
          { expiresIn: e, paths: t },
          { headers: r.headers },
        ),
        i = new URLSearchParams();
      (n != null &&
        n.download &&
        i.set("download", n.download === !0 ? "" : n.download),
        (n == null ? void 0 : n.cacheNonce) != null &&
          i.set("cacheNonce", String(n.cacheNonce)));
      const o = i.toString();
      return s.map((l) =>
        z(
          z({}, l),
          {},
          {
            signedUrl: l.signedURL
              ? encodeURI(`${r.url}${l.signedURL}${o ? `&${o}` : ""}`)
              : null,
          },
        ),
      );
    });
  }
  download(t, e, n) {
    const r =
        typeof (e == null ? void 0 : e.transform) == "object" &&
        e.transform !== null &&
        Object.keys(e.transform).length > 0
          ? "render/image/authenticated"
          : "object",
      s = new URLSearchParams();
    (e != null && e.transform && this.applyTransformOptsToQuery(s, e.transform),
      (e == null ? void 0 : e.cacheNonce) != null &&
        s.set("cacheNonce", String(e.cacheNonce)),
      (e == null ? void 0 : e.versionId) != null &&
        s.set("versionId", String(e.versionId)));
    const i = s.toString(),
      o = () =>
        Sr(
          this.fetch,
          this._getRequestUrl(r, t, { queryString: i }),
          { headers: this.headers, noResolveJson: !0 },
          n,
        );
    return new V0(o, this.shouldThrowOnError);
  }
  async info(t, e) {
    var n = this;
    const r = new URLSearchParams();
    (e == null ? void 0 : e.versionId) != null &&
      r.set("versionId", String(e.versionId));
    const s = r.toString();
    return n.handleOperation(async () =>
      Fl(
        await Sr(
          n.fetch,
          n._getRequestUrl("object/info", t, { queryString: s }),
          { headers: n.headers },
        ),
      ),
    );
  }
  async exists(t) {
    const { error: e } = await this.info(t);
    if (!e) return { data: !0, error: null };
    if (
      e instanceof Bl &&
      (e.code === "NoSuchKey" || (e.status === 404 && e.code === void 0))
    )
      return { data: !1, error: e };
    throw e;
  }
  getPublicUrl(t, e) {
    const n = this._getFinalPath(t),
      r = new URLSearchParams();
    (e != null &&
      e.download &&
      r.set("download", e.download === !0 ? "" : e.download),
      e != null &&
        e.transform &&
        this.applyTransformOptsToQuery(r, e.transform),
      (e == null ? void 0 : e.cacheNonce) != null &&
        r.set("cacheNonce", String(e.cacheNonce)),
      (e == null ? void 0 : e.versionId) != null &&
        r.set("versionId", String(e.versionId)));
    const s = r.toString(),
      i =
        typeof (e == null ? void 0 : e.transform) == "object" &&
        e.transform !== null &&
        Object.keys(e.transform).length > 0
          ? "render/image"
          : "object";
    return {
      data: {
        publicUrl:
          encodeURI(`${this.url}/${i}/public/${n}`) + (s ? `?${s}` : ""),
      },
    };
  }
  async remove(t) {
    var e = this;
    return e.handleOperation(
      async () =>
        await Er(
          e.fetch,
          `${e.url}/object/${e.bucketId}`,
          { prefixes: t },
          { headers: e.headers },
        ),
    );
  }
  async purgeCache(t, e, n) {
    var r = this;
    return r.handleOperation(async () => {
      const s = new URLSearchParams();
      e != null && e.transformations && s.set("transformations", "true");
      const i = s.toString();
      return await Er(
        r.fetch,
        r._getRequestUrl("cdn", t, { encodePath: !0, queryString: i }),
        {},
        { headers: r.headers },
        n,
      );
    });
  }
  async list(t, e, n) {
    var r = this;
    return r.handleOperation(async () => {
      const s =
          e != null && e.sortBy ? z(z({}, Po.sortBy), e.sortBy) : Po.sortBy,
        i = z(z(z({}, Po), e), {}, { sortBy: s, prefix: t || "" });
      return await yt(
        r.fetch,
        `${r.url}/object/list/${r.bucketId}`,
        i,
        { headers: r.headers },
        n,
      );
    });
  }
  async listV2(t, e) {
    var n = this;
    return n.handleOperation(async () => {
      const r = z({}, t);
      return await yt(
        n.fetch,
        `${n.url}/object/list-v2/${n.bucketId}`,
        r,
        { headers: n.headers },
        e,
      );
    });
  }
  prepareUploadFormData(t, e) {
    const n = new FormData(),
      r = [];
    (t instanceof FormData
      ? t.forEach((s, i) => {
          typeof s == "string" ? n.append(i, s) : r.push([i, s]);
        })
      : r.push(["", t]),
      n.has("cacheControl") || n.append("cacheControl", e.cacheControl),
      e.metadata &&
        !n.has("metadata") &&
        n.append("metadata", this.encodeMetadata(e.metadata)),
      e.contentEncoding &&
        !n.has("contentEncoding") &&
        n.append("contentEncoding", e.contentEncoding));
    for (const [s, i] of r) n.append(s, i);
    return n;
  }
  encodeMetadata(t) {
    return JSON.stringify(t);
  }
  toBase64(t) {
    return typeof Buffer < "u" ? Buffer.from(t).toString("base64") : btoa(t);
  }
  _getRequestUrl(t, e, { encodePath: n = !1, queryString: r = "" } = {}) {
    const s = this._getFinalPath(e),
      i = n ? Sa(String(this.bucketId)) : this.bucketId,
      o = `${this.url}/${t}/${n ? Sa(s) : s}${r ? `?${r}` : ""}`,
      l = new URL(`${this.url}/${t}/`),
      c = Ld(o, l),
      u = new URL(`${this.url}/${t}/${i}/`);
    if (u.pathname.startsWith(l.pathname)) {
      const d = u.pathname.slice(l.pathname.length).split("/")[0];
      d && (u.pathname = `${l.pathname}${d}/`);
    }
    return Ld(c, u);
  }
  _getFinalPath(t) {
    return `${this.bucketId}/${t.replace(/^\/+/, "")}`;
  }
  _removeEmptyFolders(t) {
    return t.replace(/^\/|\/$/g, "").replace(/\/+/g, "/");
  }
  applyTransformOptsToQuery(t, e) {
    return (
      e.width && t.set("width", e.width.toString()),
      e.height && t.set("height", e.height.toString()),
      e.resize && t.set("resize", e.resize),
      e.format && t.set("format", e.format),
      e.quality && t.set("quality", e.quality.toString()),
      t
    );
  }
};
const G0 = "2.120.0",
  ri = { "X-Client-Info": `storage-js/${G0}` };
var J0 = class extends Kr {
    constructor(t, e = {}, n, r) {
      const s = new URL(t);
      r != null &&
        r.useNewHostname &&
        /supabase\.(co|in|red)$/.test(s.hostname) &&
        !s.hostname.includes("storage.supabase.") &&
        (s.hostname = s.hostname.replace("supabase.", "storage.supabase."));
      const i = s.href.replace(/\/$/, ""),
        o = z(z({}, ri), e);
      super(i, o, n, "storage");
    }
    async listBuckets(t) {
      var e = this;
      return e.handleOperation(async () => {
        const n = e.listBucketOptionsToQueryString(t);
        return await Sr(e.fetch, `${e.url}/bucket${n}`, { headers: e.headers });
      });
    }
    async getBucket(t) {
      var e = this;
      return e.handleOperation(
        async () =>
          await Sr(e.fetch, `${e.url}/bucket/${t}`, { headers: e.headers }),
      );
    }
    async createBucket(t, e = { public: !1 }) {
      var n = this;
      return n.handleOperation(
        async () =>
          await yt(
            n.fetch,
            `${n.url}/bucket`,
            {
              id: t,
              name: t,
              type: e.type,
              public: e.public,
              file_size_limit: e.fileSizeLimit,
              allowed_mime_types: e.allowedMimeTypes,
              versioning_status: e.versioningStatus,
            },
            { headers: n.headers },
          ),
      );
    }
    async updateBucket(t, e) {
      var n = this;
      return n.handleOperation(
        async () =>
          await Ea(
            n.fetch,
            `${n.url}/bucket/${t}`,
            {
              id: t,
              name: t,
              public: e.public,
              file_size_limit: e.fileSizeLimit,
              allowed_mime_types: e.allowedMimeTypes,
              versioning_status: e.versioningStatus,
            },
            { headers: n.headers },
          ),
      );
    }
    async emptyBucket(t) {
      var e = this;
      return e.handleOperation(
        async () =>
          await yt(
            e.fetch,
            `${e.url}/bucket/${t}/empty`,
            {},
            { headers: e.headers },
          ),
      );
    }
    async deleteBucket(t) {
      var e = this;
      return e.handleOperation(
        async () =>
          await Er(e.fetch, `${e.url}/bucket/${t}`, {}, { headers: e.headers }),
      );
    }
    async getBucketLifecycle(t) {
      var e = this;
      return e.handleOperation(
        async () =>
          await Sr(e.fetch, e.bucketLifecycleUrl(t), { headers: e.headers }),
      );
    }
    async updateBucketLifecycle(t, e) {
      var n = this;
      return n.handleOperation(
        async () =>
          await Ea(n.fetch, n.bucketLifecycleUrl(t), e, { headers: n.headers }),
      );
    }
    async deleteBucketLifecycle(t) {
      var e = this;
      return e.handleOperation(
        async () =>
          await Er(
            e.fetch,
            e.bucketLifecycleUrl(t),
            {},
            { headers: e.headers },
          ),
      );
    }
    async purgeBucketCache(t, e, n) {
      var r = this;
      return r.handleOperation(async () => {
        const s = new URLSearchParams();
        e != null && e.transformations && s.set("transformations", "true");
        const i = s.toString();
        return await Er(
          r.fetch,
          `${r.url}/cdn/${Sa(t)}${i ? `?${i}` : ""}`,
          {},
          { headers: r.headers },
          n,
        );
      });
    }
    bucketLifecycleUrl(t) {
      return `${this.url}/bucket/${Sa(t)}/lifecycle`;
    }
    listBucketOptionsToQueryString(t) {
      const e = {};
      return (
        t &&
          ("limit" in t && (e.limit = String(t.limit)),
          "offset" in t && (e.offset = String(t.offset)),
          t.search && (e.search = t.search),
          t.sortColumn && (e.sortColumn = t.sortColumn),
          t.sortOrder && (e.sortOrder = t.sortOrder)),
        Object.keys(e).length > 0 ? "?" + new URLSearchParams(e).toString() : ""
      );
    }
  },
  Q0 = class extends Kr {
    constructor(t, e = {}, n) {
      const r = t.replace(/\/$/, ""),
        s = z(z({}, ri), e);
      super(r, s, n, "storage");
    }
    async createBucket(t) {
      var e = this;
      return e.handleOperation(
        async () =>
          await yt(
            e.fetch,
            `${e.url}/bucket`,
            { name: t },
            { headers: e.headers },
          ),
      );
    }
    async listBuckets(t) {
      var e = this;
      return e.handleOperation(async () => {
        const n = new URLSearchParams();
        ((t == null ? void 0 : t.limit) !== void 0 &&
          n.set("limit", t.limit.toString()),
          (t == null ? void 0 : t.offset) !== void 0 &&
            n.set("offset", t.offset.toString()),
          t != null && t.sortColumn && n.set("sortColumn", t.sortColumn),
          t != null && t.sortOrder && n.set("sortOrder", t.sortOrder),
          t != null && t.search && n.set("search", t.search));
        const r = n.toString(),
          s = r ? `${e.url}/bucket?${r}` : `${e.url}/bucket`;
        return await Sr(e.fetch, s, { headers: e.headers });
      });
    }
    async deleteBucket(t) {
      var e = this;
      return e.handleOperation(
        async () =>
          await Er(e.fetch, `${e.url}/bucket/${t}`, {}, { headers: e.headers }),
      );
    }
    from(t) {
      var e = this;
      if (!B0(t))
        throw new ni(
          "Invalid bucket name: File, folder, and bucket names must follow AWS object key naming guidelines and should avoid the use of any other characters.",
        );
      const n = new P0({
          baseUrl: this.url,
          catalogName: t,
          auth: { type: "custom", getHeaders: async () => e.headers },
          fetch: this.fetch,
        }),
        r = this.shouldThrowOnError;
      return new Proxy(n, {
        get(s, i) {
          const o = s[i];
          return typeof o != "function"
            ? o
            : async (...l) => {
                try {
                  return { data: await o.apply(s, l), error: null };
                } catch (c) {
                  if (r) throw c;
                  return { data: null, error: c };
                }
              };
        },
      });
    }
  },
  Y0 = class extends Kr {
    constructor(t, e = {}, n) {
      const r = t.replace(/\/$/, ""),
        s = z(z({}, ri), {}, { "Content-Type": "application/json" }, e);
      super(r, s, n, "vectors");
    }
    async createIndex(t) {
      var e = this;
      return e.handleOperation(
        async () =>
          (await Xe.post(e.fetch, `${e.url}/CreateIndex`, t, {
            headers: e.headers,
          })) || {},
      );
    }
    async getIndex(t, e) {
      var n = this;
      return n.handleOperation(
        async () =>
          await Xe.post(
            n.fetch,
            `${n.url}/GetIndex`,
            { vectorBucketName: t, indexName: e },
            { headers: n.headers },
          ),
      );
    }
    async listIndexes(t) {
      var e = this;
      return e.handleOperation(
        async () =>
          await Xe.post(e.fetch, `${e.url}/ListIndexes`, t, {
            headers: e.headers,
          }),
      );
    }
    async deleteIndex(t, e) {
      var n = this;
      return n.handleOperation(
        async () =>
          (await Xe.post(
            n.fetch,
            `${n.url}/DeleteIndex`,
            { vectorBucketName: t, indexName: e },
            { headers: n.headers },
          )) || {},
      );
    }
  },
  Z0 = class extends Kr {
    constructor(t, e = {}, n) {
      const r = t.replace(/\/$/, ""),
        s = z(z({}, ri), {}, { "Content-Type": "application/json" }, e);
      super(r, s, n, "vectors");
    }
    async putVectors(t) {
      var e = this;
      if (t.vectors.length < 1 || t.vectors.length > 500)
        throw new Error("Vector batch size must be between 1 and 500 items");
      return e.handleOperation(
        async () =>
          (await Xe.post(e.fetch, `${e.url}/PutVectors`, t, {
            headers: e.headers,
          })) || {},
      );
    }
    async getVectors(t) {
      var e = this;
      return e.handleOperation(
        async () =>
          await Xe.post(e.fetch, `${e.url}/GetVectors`, t, {
            headers: e.headers,
          }),
      );
    }
    async listVectors(t) {
      var e = this;
      if (t.segmentCount !== void 0) {
        if (t.segmentCount < 1 || t.segmentCount > 16)
          throw new Error("segmentCount must be between 1 and 16");
        if (
          t.segmentIndex !== void 0 &&
          (t.segmentIndex < 0 || t.segmentIndex >= t.segmentCount)
        )
          throw new Error(
            `segmentIndex must be between 0 and ${t.segmentCount - 1}`,
          );
      }
      return e.handleOperation(
        async () =>
          await Xe.post(e.fetch, `${e.url}/ListVectors`, t, {
            headers: e.headers,
          }),
      );
    }
    async queryVectors(t) {
      var e = this;
      return e.handleOperation(
        async () =>
          await Xe.post(e.fetch, `${e.url}/QueryVectors`, t, {
            headers: e.headers,
          }),
      );
    }
    async deleteVectors(t) {
      var e = this;
      if (t.keys.length < 1 || t.keys.length > 500)
        throw new Error("Keys batch size must be between 1 and 500 items");
      return e.handleOperation(
        async () =>
          (await Xe.post(e.fetch, `${e.url}/DeleteVectors`, t, {
            headers: e.headers,
          })) || {},
      );
    }
  },
  X0 = class extends Kr {
    constructor(t, e = {}, n) {
      const r = t.replace(/\/$/, ""),
        s = z(z({}, ri), {}, { "Content-Type": "application/json" }, e);
      super(r, s, n, "vectors");
    }
    async createBucket(t) {
      var e = this;
      return e.handleOperation(
        async () =>
          (await Xe.post(
            e.fetch,
            `${e.url}/CreateVectorBucket`,
            { vectorBucketName: t },
            { headers: e.headers },
          )) || {},
      );
    }
    async getBucket(t) {
      var e = this;
      return e.handleOperation(
        async () =>
          await Xe.post(
            e.fetch,
            `${e.url}/GetVectorBucket`,
            { vectorBucketName: t },
            { headers: e.headers },
          ),
      );
    }
    async listBuckets(t = {}) {
      var e = this;
      return e.handleOperation(
        async () =>
          await Xe.post(e.fetch, `${e.url}/ListVectorBuckets`, t, {
            headers: e.headers,
          }),
      );
    }
    async deleteBucket(t) {
      var e = this;
      return e.handleOperation(
        async () =>
          (await Xe.post(
            e.fetch,
            `${e.url}/DeleteVectorBucket`,
            { vectorBucketName: t },
            { headers: e.headers },
          )) || {},
      );
    }
  },
  ew = class extends X0 {
    constructor(t, e = {}) {
      super(t, e.headers || {}, e.fetch);
    }
    from(t) {
      return new tw(this.url, this.headers, t, this.fetch);
    }
    async createBucket(t) {
      var e = () => super.createBucket,
        n = this;
      return e().call(n, t);
    }
    async getBucket(t) {
      var e = () => super.getBucket,
        n = this;
      return e().call(n, t);
    }
    async listBuckets(t = {}) {
      var e = () => super.listBuckets,
        n = this;
      return e().call(n, t);
    }
    async deleteBucket(t) {
      var e = () => super.deleteBucket,
        n = this;
      return e().call(n, t);
    }
  },
  tw = class extends Y0 {
    constructor(t, e, n, r) {
      (super(t, e, r), (this.vectorBucketName = n));
    }
    async createIndex(t) {
      var e = () => super.createIndex,
        n = this;
      return e().call(
        n,
        z(z({}, t), {}, { vectorBucketName: n.vectorBucketName }),
      );
    }
    async listIndexes(t = {}) {
      var e = () => super.listIndexes,
        n = this;
      return e().call(
        n,
        z(z({}, t), {}, { vectorBucketName: n.vectorBucketName }),
      );
    }
    async getIndex(t) {
      var e = () => super.getIndex,
        n = this;
      return e().call(n, n.vectorBucketName, t);
    }
    async deleteIndex(t) {
      var e = () => super.deleteIndex,
        n = this;
      return e().call(n, n.vectorBucketName, t);
    }
    index(t) {
      return new nw(
        this.url,
        this.headers,
        this.vectorBucketName,
        t,
        this.fetch,
      );
    }
  },
  nw = class extends Z0 {
    constructor(t, e, n, r, s) {
      (super(t, e, s), (this.vectorBucketName = n), (this.indexName = r));
    }
    async putVectors(t) {
      var e = () => super.putVectors,
        n = this;
      return e().call(
        n,
        z(
          z({}, t),
          {},
          { vectorBucketName: n.vectorBucketName, indexName: n.indexName },
        ),
      );
    }
    async getVectors(t) {
      var e = () => super.getVectors,
        n = this;
      return e().call(
        n,
        z(
          z({}, t),
          {},
          { vectorBucketName: n.vectorBucketName, indexName: n.indexName },
        ),
      );
    }
    async listVectors(t = {}) {
      var e = () => super.listVectors,
        n = this;
      return e().call(
        n,
        z(
          z({}, t),
          {},
          { vectorBucketName: n.vectorBucketName, indexName: n.indexName },
        ),
      );
    }
    async queryVectors(t) {
      var e = () => super.queryVectors,
        n = this;
      return e().call(
        n,
        z(
          z({}, t),
          {},
          { vectorBucketName: n.vectorBucketName, indexName: n.indexName },
        ),
      );
    }
    async deleteVectors(t) {
      var e = () => super.deleteVectors,
        n = this;
      return e().call(
        n,
        z(
          z({}, t),
          {},
          { vectorBucketName: n.vectorBucketName, indexName: n.indexName },
        ),
      );
    }
  },
  rw = class extends J0 {
    constructor(t, e = {}, n, r) {
      super(t, e, n, r);
    }
    from(t) {
      return new q0(this.url, this.headers, t, this.fetch);
    }
    get vectors() {
      return new ew(this.url + "/vector", {
        headers: this.headers,
        fetch: this.fetch,
      });
    }
    get analytics() {
      return new Q0(this.url + "/iceberg", this.headers, this.fetch);
    }
  };
const em = "2.120.0",
  Bt = 30 * 1e3,
  cs = 3,
  Io = cs * Bt,
  sw = 2 * Bt,
  iw = "http://localhost:9999",
  aw = "supabase.auth.token",
  ow = { "X-Client-Info": `gotrue-js/${em}` },
  zl = "X-Supabase-Api-Version",
  tm = {
    "2024-01-01": {
      timestamp: Date.parse("2024-01-01T00:00:00.0Z"),
      name: "2024-01-01",
    },
  },
  lw = /^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}$|[a-z0-9_-]{2}$)$/i,
  On = "sb_flow_id",
  cw = 5,
  uw = 10 * 60 * 1e3;
class Hs extends Error {
  constructor(e, n, r) {
    (super(e),
      (this.__isAuthError = !0),
      (this.name = "AuthError"),
      (this.status = n),
      (this.code = r));
  }
  toJSON() {
    return {
      name: this.name,
      message: this.message,
      status: this.status,
      code: this.code,
    };
  }
}
function P(t) {
  return typeof t == "object" && t !== null && "__isAuthError" in t;
}
class dw extends Hs {
  constructor(e, n, r) {
    (super(e, n, r),
      (this.name = "AuthApiError"),
      (this.status = n),
      (this.code = r));
  }
}
function Md(t) {
  return P(t) && t.name === "AuthApiError";
}
class _t extends Hs {
  constructor(e, n) {
    (super(e), (this.name = "AuthUnknownError"), (this.originalError = n));
  }
}
class Pt extends Hs {
  constructor(e, n, r, s) {
    (super(e, r, s), (this.name = n), (this.status = r));
  }
}
class xe extends Pt {
  constructor() {
    super("Auth session missing!", "AuthSessionMissingError", 400, void 0);
  }
}
function Ti(t) {
  return P(t) && t.name === "AuthSessionMissingError";
}
class Zn extends Pt {
  constructor() {
    super(
      "Auth session or user missing",
      "AuthInvalidTokenResponseError",
      500,
      void 0,
    );
  }
}
class Ri extends Pt {
  constructor(e) {
    super(e, "AuthInvalidCredentialsError", 400, void 0);
  }
}
class Ai extends Pt {
  constructor(e, n = null) {
    (super(e, "AuthImplicitGrantRedirectError", 500, void 0),
      (this.details = null),
      (this.details = n));
  }
  toJSON() {
    return Object.assign(Object.assign({}, super.toJSON()), {
      details: this.details,
    });
  }
}
function hw(t) {
  return P(t) && t.name === "AuthImplicitGrantRedirectError";
}
class Bd extends Pt {
  constructor(e, n = null) {
    (super(e, "AuthPKCEGrantCodeExchangeError", 500, void 0),
      (this.details = null),
      (this.details = n));
  }
  toJSON() {
    return Object.assign(Object.assign({}, super.toJSON()), {
      details: this.details,
    });
  }
}
class fw extends Pt {
  constructor() {
    super(
      "PKCE code verifier not found in storage. This can happen if the auth flow was initiated in a different browser or device, or if the storage was cleared. For SSR frameworks (Next.js, SvelteKit, etc.), use @supabase/ssr on both the server and client to store the code verifier in cookies.",
      "AuthPKCECodeVerifierMissingError",
      400,
      "pkce_code_verifier_not_found",
    );
  }
}
class Qi extends Pt {
  constructor(e, n) {
    super(e, "AuthRetryableFetchError", n, void 0);
  }
}
function ns(t) {
  return P(t) && t.name === "AuthRetryableFetchError";
}
class Fd extends Pt {
  constructor(
    e = "Refresh result discarded: session state changed mid-flight (e.g., concurrent signOut)",
  ) {
    super(e, "AuthRefreshDiscardedError", 409, void 0);
  }
}
function zd(t) {
  return P(t) && t.name === "AuthRefreshDiscardedError";
}
class Wd extends Pt {
  constructor(e, n, r) {
    (super(e, "AuthWeakPasswordError", n, "weak_password"), (this.reasons = r));
  }
  toJSON() {
    return Object.assign(Object.assign({}, super.toJSON()), {
      reasons: this.reasons,
    });
  }
}
class Na extends Pt {
  constructor(e) {
    super(e, "AuthInvalidJwtError", 400, "invalid_jwt");
  }
}
const Ca =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_".split(
      "",
    ),
  Hd = ` 	
\r=`.split(""),
  pw = (() => {
    const t = new Array(128);
    for (let e = 0; e < t.length; e += 1) t[e] = -1;
    for (let e = 0; e < Hd.length; e += 1) t[Hd[e].charCodeAt(0)] = -2;
    for (let e = 0; e < Ca.length; e += 1) t[Ca[e].charCodeAt(0)] = e;
    return t;
  })();
function Vd(t, e, n) {
  if (t !== null)
    for (e.queue = (e.queue << 8) | t, e.queuedBits += 8; e.queuedBits >= 6;) {
      const r = (e.queue >> (e.queuedBits - 6)) & 63;
      (n(Ca[r]), (e.queuedBits -= 6));
    }
  else if (e.queuedBits > 0)
    for (
      e.queue = e.queue << (6 - e.queuedBits), e.queuedBits = 6;
      e.queuedBits >= 6;
    ) {
      const r = (e.queue >> (e.queuedBits - 6)) & 63;
      (n(Ca[r]), (e.queuedBits -= 6));
    }
}
function nm(t, e, n) {
  const r = pw[t];
  if (r > -1)
    for (e.queue = (e.queue << 6) | r, e.queuedBits += 6; e.queuedBits >= 8;)
      (n((e.queue >> (e.queuedBits - 8)) & 255), (e.queuedBits -= 8));
  else {
    if (r === -2) return;
    throw new Error(`Invalid Base64-URL character "${String.fromCharCode(t)}"`);
  }
}
function Kd(t) {
  const e = [],
    n = (o) => {
      e.push(String.fromCodePoint(o));
    },
    r = { utf8seq: 0, codepoint: 0 },
    s = { queue: 0, queuedBits: 0 },
    i = (o) => {
      yw(o, r, n);
    };
  for (let o = 0; o < t.length; o += 1) nm(t.charCodeAt(o), s, i);
  return e.join("");
}
function mw(t, e) {
  if (t <= 127) {
    e(t);
    return;
  } else if (t <= 2047) {
    (e(192 | (t >> 6)), e(128 | (t & 63)));
    return;
  } else if (t <= 65535) {
    (e(224 | (t >> 12)), e(128 | ((t >> 6) & 63)), e(128 | (t & 63)));
    return;
  } else if (t <= 1114111) {
    (e(240 | (t >> 18)),
      e(128 | ((t >> 12) & 63)),
      e(128 | ((t >> 6) & 63)),
      e(128 | (t & 63)));
    return;
  }
  throw new Error(`Unrecognized Unicode codepoint: ${t.toString(16)}`);
}
function gw(t, e) {
  for (let n = 0; n < t.length; n += 1) {
    let r = t.charCodeAt(n);
    if (r > 55295 && r <= 56319) {
      const s = ((r - 55296) * 1024) & 65535;
      ((r = (((t.charCodeAt(n + 1) - 56320) & 65535) | s) + 65536), (n += 1));
    }
    mw(r, e);
  }
}
function yw(t, e, n) {
  if (e.utf8seq === 0) {
    if (t <= 127) {
      n(t);
      return;
    }
    for (let r = 1; r < 6; r += 1)
      if (!((t >> (7 - r)) & 1)) {
        e.utf8seq = r;
        break;
      }
    if (e.utf8seq === 2) e.codepoint = t & 31;
    else if (e.utf8seq === 3) e.codepoint = t & 15;
    else if (e.utf8seq === 4) e.codepoint = t & 7;
    else throw new Error("Invalid UTF-8 sequence");
    e.utf8seq -= 1;
  } else if (e.utf8seq > 0) {
    if (t <= 127) throw new Error("Invalid UTF-8 sequence");
    ((e.codepoint = (e.codepoint << 6) | (t & 63)),
      (e.utf8seq -= 1),
      e.utf8seq === 0 && n(e.codepoint));
  }
}
function Nr(t) {
  const e = [],
    n = { queue: 0, queuedBits: 0 },
    r = (s) => {
      e.push(s);
    };
  for (let s = 0; s < t.length; s += 1) nm(t.charCodeAt(s), n, r);
  return new Uint8Array(e);
}
function vw(t) {
  const e = [];
  return (gw(t, (n) => e.push(n)), new Uint8Array(e));
}
function $n(t) {
  const e = [],
    n = { queue: 0, queuedBits: 0 },
    r = (s) => {
      e.push(s);
    };
  return (t.forEach((s) => Vd(s, n, r)), Vd(null, n, r), e.join(""));
}
function rm(t) {
  return Math.round(Date.now() / 1e3) + t;
}
function ww() {
  return Symbol("auth-callback");
}
const Se = () => typeof window < "u" && typeof document < "u",
  Sn = { tested: !1, writable: !1 },
  sm = () => {
    if (!Se()) return !1;
    try {
      if (typeof globalThis.localStorage != "object") return !1;
    } catch {
      return !1;
    }
    if (Sn.tested) return Sn.writable;
    const t = `lswt-${Math.random()}${Math.random()}`;
    try {
      (globalThis.localStorage.setItem(t, t),
        globalThis.localStorage.removeItem(t),
        (Sn.tested = !0),
        (Sn.writable = !0));
    } catch {
      ((Sn.tested = !0), (Sn.writable = !1));
    }
    return Sn.writable;
  };
function qd(t) {
  const e = {},
    n = new URL(t);
  if (n.hash && n.hash[0] === "#")
    try {
      new URLSearchParams(n.hash.substring(1)).forEach((s, i) => {
        e[i] = s;
      });
    } catch {}
  return (
    n.searchParams.forEach((r, s) => {
      e[s] = r;
    }),
    e
  );
}
const im = (t) => (t ? (...e) => t(...e) : (...e) => fetch(...e)),
  _w = (t) =>
    typeof t == "object" &&
    t !== null &&
    "status" in t &&
    "ok" in t &&
    "json" in t &&
    typeof t.json == "function",
  zt = async (t, e, n) => {
    await t.setItem(e, JSON.stringify(n));
  },
  Pe = async (t, e) => {
    const n = await t.getItem(e);
    if (!n) return null;
    try {
      return JSON.parse(n);
    } catch {
      return null;
    }
  },
  ze = async (t, e) => {
    await t.removeItem(e);
  };
class Ya {
  constructor() {
    this.promise = new Ya.promiseConstructor((e, n) => {
      ((this.resolve = e), (this.reject = n));
    });
  }
}
Ya.promiseConstructor = Promise;
function Pi(t) {
  const e = t.split(".");
  if (e.length !== 3) throw new Na("Invalid JWT structure");
  for (let r = 0; r < e.length; r++)
    if (!lw.test(e[r])) throw new Na("JWT not in base64url format");
  return {
    header: JSON.parse(Kd(e[0])),
    payload: JSON.parse(Kd(e[1])),
    signature: Nr(e[2]),
    raw: { header: e[0], payload: e[1] },
  };
}
async function xw(t) {
  return await new Promise((e) => {
    setTimeout(() => e(null), t);
  });
}
function bw(t, e) {
  return new Promise((r, s) => {
    (async () => {
      for (let i = 0; i < 1 / 0; i++)
        try {
          const o = await t(i);
          if (!e(i, null, o)) {
            r(o);
            return;
          }
        } catch (o) {
          if (!e(i, o)) {
            s(o);
            return;
          }
        }
    })();
  });
}
function am(t) {
  return ("0" + t.toString(16)).substr(-2);
}
function jw() {
  const e = new Uint32Array(56);
  if (typeof crypto > "u") {
    const n =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",
      r = n.length;
    let s = "";
    for (let i = 0; i < 56; i++) s += n.charAt(Math.floor(Math.random() * r));
    return s;
  }
  return (crypto.getRandomValues(e), Array.from(e, am).join(""));
}
async function kw(t) {
  const n = new TextEncoder().encode(t),
    r = await crypto.subtle.digest("SHA-256", n),
    s = new Uint8Array(r);
  return Array.from(s)
    .map((i) => String.fromCharCode(i))
    .join("");
}
async function Sw(t) {
  if (!(
    typeof crypto < "u" &&
    typeof crypto.subtle < "u" &&
    typeof TextEncoder < "u"
  ))
    return (
      console.warn(
        "WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256.",
      ),
      t
    );
  const n = await kw(t);
  return btoa(n).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
const Ew = /^[a-zA-Z0-9_-]{8,64}$/;
function Yi(t) {
  return typeof t == "string" && Ew.test(t) ? t : null;
}
function Nw() {
  if (typeof crypto < "u" && typeof crypto.getRandomValues == "function") {
    const e = new Uint8Array(16);
    return (crypto.getRandomValues(e), Array.from(e, am).join(""));
  }
  let t = "";
  for (let e = 0; e < 32; e++) t += Math.floor(Math.random() * 16).toString(16);
  return t;
}
const Dr = (t, e) => `${t}-flow-${e}-code-verifier`,
  Vs = (t) => `${t}-flows-code-verifier`;
async function Yc(t, e) {
  const n = await Pe(t, Vs(e));
  return Array.isArray(n) ? n.filter((r) => Yi(r) !== null) : [];
}
async function Cw(t, e, n, r, s) {
  await zt(t, Dr(e, n), r);
  const i = (await Yc(t, e)).filter((o) => o !== n);
  for (i.push(n); i.length > cw;) {
    const o = i.shift();
    (await ze(t, Dr(e, o)), s == null || s(o));
  }
  (await zt(t, Vs(e), i), await zt(t, `${e}-code-verifier`, r));
}
async function Tw(t, e, n) {
  if (n) {
    const s = await Pe(t, Dr(e, n));
    return { verifier: typeof s == "string" ? s : null, flowId: n };
  }
  const r = await Pe(t, `${e}-code-verifier`);
  return { verifier: typeof r == "string" ? r : null, flowId: null };
}
async function mt(t, e, n) {
  const r = `${e}-code-verifier`;
  if (!n) {
    await ze(t, r);
    return;
  }
  const s = Dr(e, n),
    i = await Pe(t, s);
  await ze(t, s);
  const o = await Yc(t, e),
    l = o.filter((c) => c !== n);
  (l.length !== o.length &&
    (l.length > 0 ? await zt(t, Vs(e), l) : await ze(t, Vs(e))),
    i != null && i === (await Pe(t, r)) && (await ze(t, r)));
}
async function Rw(t, e) {
  const n = await Yc(t, e);
  for (const r of n) await ze(t, Dr(e, r));
  (await ze(t, Vs(e)), await ze(t, `${e}-code-verifier`));
}
function Aw(t, e) {
  const n = t.indexOf("#");
  let r = n === -1 ? t : t.slice(0, n);
  const s = n === -1 ? "" : t.slice(n),
    i = r.indexOf("?");
  if (i !== -1) {
    const l = r.slice(0, i),
      c = r
        .slice(i + 1)
        .split("&")
        .filter((u) => u !== "" && u !== On && !u.startsWith(`${On}=`));
    r = c.length > 0 ? `${l}?${c.join("&")}` : l;
  }
  const o = r.includes("?") ? "&" : "?";
  return `${r}${o}${On}=${encodeURIComponent(e)}${s}`;
}
async function Pw(t, e, n = !1, r) {
  const s = jw();
  let i = s;
  n && (i += "/recovery");
  const o = Nw();
  await Cw(t, e, o, i, r);
  const l = await Sw(s);
  return [l, s === l ? "plain" : "s256", o];
}
const Iw = /^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;
function Ow(t) {
  const e = t.headers.get(zl);
  if (!e || !e.match(Iw)) return null;
  try {
    return new Date(`${e}T00:00:00.0Z`);
  } catch {
    return null;
  }
}
function $w(t) {
  if (!t) throw new Error("Missing exp claim");
  const e = Math.floor(Date.now() / 1e3);
  if (t <= e) throw new Error("JWT has expired");
}
function Dw(t) {
  switch (t) {
    case "RS256":
      return { name: "RSASSA-PKCS1-v1_5", hash: { name: "SHA-256" } };
    case "ES256":
      return { name: "ECDSA", namedCurve: "P-256", hash: { name: "SHA-256" } };
    default:
      throw new Error("Invalid alg claim");
  }
}
const Lw = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function $t(t) {
  if (!Lw.test(t))
    throw new Error(
      "@supabase/auth-js: Expected parameter to be UUID but is not",
    );
}
function rs(t) {
  if (!t.recoveryCodes)
    throw new Error(
      "@supabase/auth-js: the MFA recovery codes API is experimental and disabled by default. Enable it by passing `auth: { experimental: { recoveryCodes: true } }` to createClient (or to the GoTrueClient constructor).",
    );
}
function Oo() {
  const t = {};
  return new Proxy(t, {
    get: (e, n) => {
      if (n === "__isUserNotAvailableProxy") return !0;
      if (typeof n == "symbol") {
        const r = n.toString();
        if (
          r === "Symbol(Symbol.toPrimitive)" ||
          r === "Symbol(Symbol.toStringTag)" ||
          r === "Symbol(util.inspect.custom)"
        )
          return;
      }
      throw new Error(
        `@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Accessing the "${n}" property of the session object is not supported. Please use getUser() instead.`,
      );
    },
    set: (e, n) => {
      throw new Error(
        `@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Setting the "${n}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`,
      );
    },
    deleteProperty: (e, n) => {
      throw new Error(
        `@supabase/auth-js: client was created with userStorage option and there was no user stored in the user storage. Deleting the "${n}" property of the session object is not supported. Please use getUser() to fetch a user object you can manipulate.`,
      );
    },
  });
}
function Uw(t, e) {
  return new Proxy(t, {
    get: (n, r, s) => {
      if (r === "__isInsecureUserWarningProxy") return !0;
      if (typeof r == "symbol") {
        const i = r.toString();
        if (
          i === "Symbol(Symbol.toPrimitive)" ||
          i === "Symbol(Symbol.toStringTag)" ||
          i === "Symbol(util.inspect.custom)" ||
          i === "Symbol(nodejs.util.inspect.custom)"
        )
          return Reflect.get(n, r, s);
      }
      return (
        !e.value &&
          typeof r == "string" &&
          (console.warn(
            "Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and may not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server.",
          ),
          (e.value = !0)),
        Reflect.get(n, r, s)
      );
    },
  });
}
function Gd(t) {
  return JSON.parse(JSON.stringify(t));
}
const Cn = (t) => {
    if (typeof t == "object" && t !== null) {
      const e = t;
      if (typeof e.msg == "string") return e.msg;
      if (typeof e.message == "string") return e.message;
      if (typeof e.error_description == "string") return e.error_description;
      if (typeof e.error == "string") return e.error;
    }
    return JSON.stringify(t);
  },
  Jd = [
    500, 501, 502, 503, 504, 520, 521, 522, 523, 524, 525, 526, 527, 528, 529,
    530,
  ];
async function Qd(t) {
  var e;
  if (!_w(t)) throw new Qi(Cn(t), 0);
  let n;
  try {
    n = await t.json();
  } catch (i) {
    throw Jd.includes(t.status)
      ? new Qi(t.statusText || `HTTP ${t.status}`, t.status)
      : new _t(Cn(i), i);
  }
  if (Jd.includes(t.status)) throw new Qi(Cn(n), t.status);
  let r;
  const s = Ow(t);
  if (
    (s &&
    s.getTime() >= tm["2024-01-01"].timestamp &&
    typeof n == "object" &&
    n &&
    typeof n.code == "string"
      ? (r = n.code)
      : typeof n == "object" &&
        n &&
        typeof n.error_code == "string" &&
        (r = n.error_code),
    r)
  ) {
    if (r === "weak_password")
      throw new Wd(
        Cn(n),
        t.status,
        ((e = n.weak_password) === null || e === void 0 ? void 0 : e.reasons) ||
          [],
      );
    if (r === "session_not_found") throw new xe();
  } else if (
    typeof n == "object" &&
    n &&
    typeof n.weak_password == "object" &&
    n.weak_password &&
    Array.isArray(n.weak_password.reasons) &&
    n.weak_password.reasons.length &&
    n.weak_password.reasons.reduce((i, o) => i && typeof o == "string", !0)
  )
    throw new Wd(Cn(n), t.status, n.weak_password.reasons);
  throw new dw(Cn(n), t.status || 500, r);
}
const Mw = (t, e, n, r) => {
  const s = { method: t, headers: (e == null ? void 0 : e.headers) || {} };
  return t === "GET"
    ? s
    : ((s.headers = Object.assign(
        { "Content-Type": "application/json;charset=UTF-8" },
        e == null ? void 0 : e.headers,
      )),
      (s.body = JSON.stringify(r)),
      Object.assign(Object.assign({}, s), n));
};
async function $(t, e, n, r) {
  var s;
  const i = Object.assign({}, r == null ? void 0 : r.headers);
  (i[zl] || (i[zl] = tm["2024-01-01"].name),
    r != null && r.jwt && (i.Authorization = `Bearer ${r.jwt}`));
  const o =
    (s = r == null ? void 0 : r.query) !== null && s !== void 0 ? s : {};
  r != null && r.redirectTo && (o.redirect_to = r.redirectTo);
  const l = Object.keys(o).length
      ? "?" + new URLSearchParams(o).toString()
      : "",
    c = await Bw(
      t,
      e,
      n + l,
      { headers: i, noResolveJson: r == null ? void 0 : r.noResolveJson },
      {},
      r == null ? void 0 : r.body,
    );
  return r != null && r.xform
    ? r == null
      ? void 0
      : r.xform(c)
    : { data: Object.assign({}, c), error: null };
}
async function Bw(t, e, n, r, s, i) {
  const o = Mw(e, r, s, i);
  let l;
  try {
    l = await t(n, Object.assign({}, o));
  } catch (c) {
    throw new Qi(Cn(c), 0);
  }
  if ((l.ok || (await Qd(l)), r != null && r.noResolveJson)) return l;
  try {
    return await l.json();
  } catch (c) {
    await Qd(c);
  }
}
function at(t) {
  var e;
  let n = null;
  Ww(t) &&
    ((n = Object.assign({}, t)),
    t.expires_at || (n.expires_at = rm(t.expires_in)));
  const r =
    (e = t.user) !== null && e !== void 0
      ? e
      : typeof (t == null ? void 0 : t.id) == "string"
        ? t
        : null;
  return { data: { session: n, user: r }, error: null };
}
function Yd(t) {
  const e = at(t);
  return (
    !e.error &&
      t.weak_password &&
      typeof t.weak_password == "object" &&
      Array.isArray(t.weak_password.reasons) &&
      t.weak_password.reasons.length &&
      t.weak_password.message &&
      typeof t.weak_password.message == "string" &&
      t.weak_password.reasons.reduce((n, r) => n && typeof r == "string", !0) &&
      (e.data.weak_password = t.weak_password),
    e
  );
}
function Dn(t) {
  var e;
  return {
    data: { user: (e = t.user) !== null && e !== void 0 ? e : t },
    error: null,
  };
}
function Fw(t) {
  return { data: t, error: null };
}
function zw(t) {
  const {
      action_link: e,
      email_otp: n,
      hashed_token: r,
      redirect_to: s,
      verification_type: i,
    } = t,
    o = Qa(t, [
      "action_link",
      "email_otp",
      "hashed_token",
      "redirect_to",
      "verification_type",
    ]),
    l = {
      action_link: e,
      email_otp: n,
      hashed_token: r,
      redirect_to: s,
      verification_type: i,
    },
    c = Object.assign({}, o);
  return { data: { properties: l, user: c }, error: null };
}
function Zd(t) {
  return t;
}
function Ww(t) {
  return !!t.access_token && !!t.refresh_token && !!t.expires_in;
}
const $o = ["global", "local", "others"];
class Hw {
  constructor({ url: e = "", headers: n = {}, fetch: r, experimental: s }) {
    ((this.url = e),
      (this.headers = n),
      (this.fetch = im(r)),
      (this.experimental = s ?? {}),
      (this.mfa = {
        listFactors: this._listFactors.bind(this),
        deleteFactor: this._deleteFactor.bind(this),
      }),
      (this.oauth = {
        listClients: this._listOAuthClients.bind(this),
        createClient: this._createOAuthClient.bind(this),
        getClient: this._getOAuthClient.bind(this),
        updateClient: this._updateOAuthClient.bind(this),
        deleteClient: this._deleteOAuthClient.bind(this),
        regenerateClientSecret: this._regenerateOAuthClientSecret.bind(this),
      }),
      (this.customProviders = {
        listProviders: this._listCustomProviders.bind(this),
        createProvider: this._createCustomProvider.bind(this),
        getProvider: this._getCustomProvider.bind(this),
        updateProvider: this._updateCustomProvider.bind(this),
        deleteProvider: this._deleteCustomProvider.bind(this),
      }),
      (this.passkey = {
        listPasskeys: this._adminListPasskeys.bind(this),
        deletePasskey: this._adminDeletePasskey.bind(this),
      }));
  }
  async signOut(e, n = $o[0]) {
    if ($o.indexOf(n) < 0)
      throw new Error(
        `@supabase/auth-js: Parameter scope must be one of ${$o.join(", ")}`,
      );
    try {
      return (
        await $(this.fetch, "POST", `${this.url}/logout?scope=${n}`, {
          headers: this.headers,
          jwt: e,
          noResolveJson: !0,
        }),
        { data: null, error: null }
      );
    } catch (r) {
      if (P(r)) return { data: null, error: r };
      throw r;
    }
  }
  async inviteUserByEmail(e, n = {}) {
    try {
      return await $(this.fetch, "POST", `${this.url}/invite`, {
        body: { email: e, data: n.data },
        headers: this.headers,
        redirectTo: n.redirectTo,
        xform: Dn,
      });
    } catch (r) {
      if (P(r)) return { data: { user: null }, error: r };
      throw r;
    }
  }
  async generateLink(e) {
    try {
      const { options: n } = e,
        r = Qa(e, ["options"]),
        s = Object.assign(Object.assign({}, r), n);
      return (
        "newEmail" in r &&
          ((s.new_email = r == null ? void 0 : r.newEmail), delete s.newEmail),
        await $(this.fetch, "POST", `${this.url}/admin/generate_link`, {
          body: s,
          headers: this.headers,
          xform: zw,
          redirectTo: n == null ? void 0 : n.redirectTo,
        })
      );
    } catch (n) {
      if (P(n)) return { data: { properties: null, user: null }, error: n };
      throw n;
    }
  }
  async createUser(e) {
    try {
      return await $(this.fetch, "POST", `${this.url}/admin/users`, {
        body: e,
        headers: this.headers,
        xform: Dn,
      });
    } catch (n) {
      if (P(n)) return { data: { user: null }, error: n };
      throw n;
    }
  }
  async listUsers(e) {
    var n, r, s, i, o, l, c;
    try {
      const u = { nextPage: null, lastPage: 0, total: 0 },
        d = await $(this.fetch, "GET", `${this.url}/admin/users`, {
          headers: this.headers,
          noResolveJson: !0,
          query: {
            page:
              (r =
                (n = e == null ? void 0 : e.page) === null || n === void 0
                  ? void 0
                  : n.toString()) !== null && r !== void 0
                ? r
                : "",
            per_page:
              (i =
                (s = e == null ? void 0 : e.perPage) === null || s === void 0
                  ? void 0
                  : s.toString()) !== null && i !== void 0
                ? i
                : "",
          },
          xform: Zd,
        });
      if (d.error) throw d.error;
      const f = await d.json(),
        m =
          (o = d.headers.get("x-total-count")) !== null && o !== void 0 ? o : 0,
        g =
          (c =
            (l = d.headers.get("link")) === null || l === void 0
              ? void 0
              : l.split(",")) !== null && c !== void 0
            ? c
            : [];
      return (
        g.length > 0 &&
          (g.forEach((y) => {
            const w = parseInt(y.split(";")[0].split("=")[1].substring(0, 1)),
              x = JSON.parse(y.split(";")[1].split("=")[1]);
            u[`${x}Page`] = w;
          }),
          (u.total = parseInt(m))),
        { data: Object.assign(Object.assign({}, f), u), error: null }
      );
    } catch (u) {
      if (P(u)) return { data: { users: [] }, error: u };
      throw u;
    }
  }
  async getUserById(e) {
    $t(e);
    try {
      return await $(this.fetch, "GET", `${this.url}/admin/users/${e}`, {
        headers: this.headers,
        xform: Dn,
      });
    } catch (n) {
      if (P(n)) return { data: { user: null }, error: n };
      throw n;
    }
  }
  async updateUserById(e, n) {
    $t(e);
    try {
      return await $(this.fetch, "PUT", `${this.url}/admin/users/${e}`, {
        body: n,
        headers: this.headers,
        xform: Dn,
      });
    } catch (r) {
      if (P(r)) return { data: { user: null }, error: r };
      throw r;
    }
  }
  async deleteUser(e, n = !1) {
    $t(e);
    try {
      const { data: r, error: s } = await this.getUserById(e);
      return s
        ? { data: { user: null }, error: s }
        : (await $(this.fetch, "DELETE", `${this.url}/admin/users/${e}`, {
            headers: this.headers,
            body: { should_soft_delete: n },
            noResolveJson: !0,
          }),
          { data: r, error: null });
    } catch (r) {
      if (P(r)) return { data: { user: null }, error: r };
      throw r;
    }
  }
  async _listFactors(e) {
    $t(e.userId);
    try {
      const { data: n, error: r } = await $(
        this.fetch,
        "GET",
        `${this.url}/admin/users/${e.userId}/factors`,
        {
          headers: this.headers,
          xform: (s) => ({ data: { factors: s }, error: null }),
        },
      );
      return { data: n, error: r };
    } catch (n) {
      if (P(n)) return { data: null, error: n };
      throw n;
    }
  }
  async _deleteFactor(e) {
    ($t(e.userId), $t(e.id));
    try {
      return {
        data: await $(
          this.fetch,
          "DELETE",
          `${this.url}/admin/users/${e.userId}/factors/${e.id}`,
          { headers: this.headers },
        ),
        error: null,
      };
    } catch (n) {
      if (P(n)) return { data: null, error: n };
      throw n;
    }
  }
  async _listOAuthClients(e) {
    var n, r, s, i, o, l, c;
    try {
      const u = { nextPage: null, lastPage: 0, total: 0 },
        d = await $(this.fetch, "GET", `${this.url}/admin/oauth/clients`, {
          headers: this.headers,
          noResolveJson: !0,
          query: {
            page:
              (r =
                (n = e == null ? void 0 : e.page) === null || n === void 0
                  ? void 0
                  : n.toString()) !== null && r !== void 0
                ? r
                : "",
            per_page:
              (i =
                (s = e == null ? void 0 : e.perPage) === null || s === void 0
                  ? void 0
                  : s.toString()) !== null && i !== void 0
                ? i
                : "",
          },
          xform: Zd,
        });
      if (d.error) throw d.error;
      const f = await d.json(),
        m =
          (o = d.headers.get("x-total-count")) !== null && o !== void 0 ? o : 0,
        g =
          (c =
            (l = d.headers.get("link")) === null || l === void 0
              ? void 0
              : l.split(",")) !== null && c !== void 0
            ? c
            : [];
      return (
        g.length > 0 &&
          (g.forEach((y) => {
            const w = parseInt(y.split(";")[0].split("=")[1].substring(0, 1)),
              x = JSON.parse(y.split(";")[1].split("=")[1]);
            u[`${x}Page`] = w;
          }),
          (u.total = parseInt(m))),
        { data: Object.assign(Object.assign({}, f), u), error: null }
      );
    } catch (u) {
      if (P(u)) return { data: { clients: [] }, error: u };
      throw u;
    }
  }
  async _createOAuthClient(e) {
    try {
      return await $(this.fetch, "POST", `${this.url}/admin/oauth/clients`, {
        body: e,
        headers: this.headers,
        xform: (n) => ({ data: n, error: null }),
      });
    } catch (n) {
      if (P(n)) return { data: null, error: n };
      throw n;
    }
  }
  async _getOAuthClient(e) {
    try {
      return await $(
        this.fetch,
        "GET",
        `${this.url}/admin/oauth/clients/${e}`,
        { headers: this.headers, xform: (n) => ({ data: n, error: null }) },
      );
    } catch (n) {
      if (P(n)) return { data: null, error: n };
      throw n;
    }
  }
  async _updateOAuthClient(e, n) {
    try {
      return await $(
        this.fetch,
        "PUT",
        `${this.url}/admin/oauth/clients/${e}`,
        {
          body: n,
          headers: this.headers,
          xform: (r) => ({ data: r, error: null }),
        },
      );
    } catch (r) {
      if (P(r)) return { data: null, error: r };
      throw r;
    }
  }
  async _deleteOAuthClient(e) {
    try {
      return (
        await $(this.fetch, "DELETE", `${this.url}/admin/oauth/clients/${e}`, {
          headers: this.headers,
          noResolveJson: !0,
        }),
        { data: null, error: null }
      );
    } catch (n) {
      if (P(n)) return { data: null, error: n };
      throw n;
    }
  }
  async _regenerateOAuthClientSecret(e) {
    try {
      return await $(
        this.fetch,
        "POST",
        `${this.url}/admin/oauth/clients/${e}/regenerate_secret`,
        { headers: this.headers, xform: (n) => ({ data: n, error: null }) },
      );
    } catch (n) {
      if (P(n)) return { data: null, error: n };
      throw n;
    }
  }
  async _listCustomProviders(e) {
    try {
      const n = {};
      return (
        e != null && e.type && (n.type = e.type),
        await $(this.fetch, "GET", `${this.url}/admin/custom-providers`, {
          headers: this.headers,
          query: n,
          xform: (r) => {
            var s;
            return {
              data: {
                providers:
                  (s = r == null ? void 0 : r.providers) !== null &&
                  s !== void 0
                    ? s
                    : [],
              },
              error: null,
            };
          },
        })
      );
    } catch (n) {
      if (P(n)) return { data: { providers: [] }, error: n };
      throw n;
    }
  }
  async _createCustomProvider(e) {
    try {
      return await $(this.fetch, "POST", `${this.url}/admin/custom-providers`, {
        body: e,
        headers: this.headers,
        xform: (n) => ({ data: n, error: null }),
      });
    } catch (n) {
      if (P(n)) return { data: null, error: n };
      throw n;
    }
  }
  async _getCustomProvider(e) {
    try {
      return await $(
        this.fetch,
        "GET",
        `${this.url}/admin/custom-providers/${e}`,
        { headers: this.headers, xform: (n) => ({ data: n, error: null }) },
      );
    } catch (n) {
      if (P(n)) return { data: null, error: n };
      throw n;
    }
  }
  async _updateCustomProvider(e, n) {
    try {
      return await $(
        this.fetch,
        "PUT",
        `${this.url}/admin/custom-providers/${e}`,
        {
          body: n,
          headers: this.headers,
          xform: (r) => ({ data: r, error: null }),
        },
      );
    } catch (r) {
      if (P(r)) return { data: null, error: r };
      throw r;
    }
  }
  async _deleteCustomProvider(e) {
    try {
      return (
        await $(
          this.fetch,
          "DELETE",
          `${this.url}/admin/custom-providers/${e}`,
          { headers: this.headers, noResolveJson: !0 },
        ),
        { data: null, error: null }
      );
    } catch (n) {
      if (P(n)) return { data: null, error: n };
      throw n;
    }
  }
  async _adminListPasskeys(e) {
    $t(e.userId);
    try {
      return await $(
        this.fetch,
        "GET",
        `${this.url}/admin/users/${e.userId}/passkeys`,
        { headers: this.headers, xform: (n) => ({ data: n, error: null }) },
      );
    } catch (n) {
      if (P(n)) return { data: null, error: n };
      throw n;
    }
  }
  async _adminDeletePasskey(e) {
    ($t(e.userId), $t(e.passkeyId));
    try {
      return (
        await $(
          this.fetch,
          "DELETE",
          `${this.url}/admin/users/${e.userId}/passkeys/${e.passkeyId}`,
          { headers: this.headers, noResolveJson: !0 },
        ),
        { data: null, error: null }
      );
    } catch (n) {
      if (P(n)) return { data: null, error: n };
      throw n;
    }
  }
}
function Xd(t = {}) {
  return {
    getItem: (e) => t[e] || null,
    setItem: (e, n) => {
      t[e] = n;
    },
    removeItem: (e) => {
      delete t[e];
    },
  };
}
globalThis &&
  sm() &&
  globalThis.localStorage &&
  globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug");
class Vw extends Error {
  constructor(e) {
    (super(e), (this.isAcquireTimeout = !0));
  }
}
function Kw() {
  if (typeof globalThis != "object")
    try {
      (Object.defineProperty(Object.prototype, "__magic__", {
        get: function () {
          return this;
        },
        configurable: !0,
      }),
        (__magic__.globalThis = __magic__),
        delete Object.prototype.__magic__);
    } catch {
      typeof self < "u" && (self.globalThis = self);
    }
}
function om(t) {
  if (!/^0x[a-fA-F0-9]{40}$/.test(t))
    throw new Error(`@supabase/auth-js: Address "${t}" is invalid.`);
  return t.toLowerCase();
}
function qw(t) {
  return parseInt(t, 16);
}
function Gw(t) {
  const e = new TextEncoder().encode(t);
  return "0x" + Array.from(e, (r) => r.toString(16).padStart(2, "0")).join("");
}
function Jw(t) {
  var e;
  const {
    chainId: n,
    domain: r,
    expirationTime: s,
    issuedAt: i = new Date(),
    nonce: o,
    notBefore: l,
    requestId: c,
    resources: u,
    scheme: d,
    uri: f,
    version: m,
  } = t;
  {
    if (!Number.isInteger(n))
      throw new Error(
        `@supabase/auth-js: Invalid SIWE message field "chainId". Chain ID must be a EIP-155 chain ID. Provided value: ${n}`,
      );
    if (!r)
      throw new Error(
        '@supabase/auth-js: Invalid SIWE message field "domain". Domain must be provided.',
      );
    if (o && o.length < 8)
      throw new Error(
        `@supabase/auth-js: Invalid SIWE message field "nonce". Nonce must be at least 8 characters. Provided value: ${o}`,
      );
    if (!f)
      throw new Error(
        '@supabase/auth-js: Invalid SIWE message field "uri". URI must be provided.',
      );
    if (m !== "1")
      throw new Error(
        `@supabase/auth-js: Invalid SIWE message field "version". Version must be '1'. Provided value: ${m}`,
      );
    if (
      !((e = t.statement) === null || e === void 0) &&
      e.includes(`
`)
    )
      throw new Error(
        `@supabase/auth-js: Invalid SIWE message field "statement". Statement must not include '\\n'. Provided value: ${t.statement}`,
      );
  }
  const g = om(t.address),
    y = d ? `${d}://${r}` : r,
    w = t.statement
      ? `${t.statement}
`
      : "",
    x = `${y} wants you to sign in with your Ethereum account:
${g}

${w}`;
  let h = `URI: ${f}
Version: ${m}
Chain ID: ${n}${
    o
      ? `
Nonce: ${o}`
      : ""
  }
Issued At: ${i.toISOString()}`;
  if (
    (s &&
      (h += `
Expiration Time: ${s.toISOString()}`),
    l &&
      (h += `
Not Before: ${l.toISOString()}`),
    c &&
      (h += `
Request ID: ${c}`),
    u)
  ) {
    let p = `
Resources:`;
    for (const v of u) {
      if (!v || typeof v != "string")
        throw new Error(
          `@supabase/auth-js: Invalid SIWE message field "resources". Every resource must be a valid string. Provided value: ${v}`,
        );
      p += `
- ${v}`;
    }
    h += p;
  }
  return `${x}
${h}`;
}
class me extends Error {
  constructor({ message: e, code: n, cause: r, name: s }) {
    var i;
    (super(e, { cause: r }),
      (this.__isWebAuthnError = !0),
      (this.name =
        (i = s ?? (r instanceof Error ? r.name : void 0)) !== null &&
        i !== void 0
          ? i
          : "Unknown Error"),
      (this.code = n));
  }
  toJSON() {
    return { name: this.name, message: this.message, code: this.code };
  }
}
class Ta extends me {
  constructor(e, n) {
    (super({
      code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
      cause: n,
      message: e,
    }),
      (this.name = "WebAuthnUnknownError"),
      (this.originalError = n));
  }
}
function Qw({ error: t, options: e }) {
  var n, r, s;
  const { publicKey: i } = e;
  if (!i) throw Error("options was missing required publicKey property");
  if (t.name === "AbortError") {
    if (e.signal instanceof AbortSignal)
      return new me({
        message: "Registration ceremony was sent an abort signal",
        code: "ERROR_CEREMONY_ABORTED",
        cause: t,
      });
  } else if (t.name === "ConstraintError") {
    if (
      ((n = i.authenticatorSelection) === null || n === void 0
        ? void 0
        : n.requireResidentKey) === !0
    )
      return new me({
        message:
          "Discoverable credentials were required but no available authenticator supported it",
        code: "ERROR_AUTHENTICATOR_MISSING_DISCOVERABLE_CREDENTIAL_SUPPORT",
        cause: t,
      });
    if (
      e.mediation === "conditional" &&
      ((r = i.authenticatorSelection) === null || r === void 0
        ? void 0
        : r.userVerification) === "required"
    )
      return new me({
        message:
          "User verification was required during automatic registration but it could not be performed",
        code: "ERROR_AUTO_REGISTER_USER_VERIFICATION_FAILURE",
        cause: t,
      });
    if (
      ((s = i.authenticatorSelection) === null || s === void 0
        ? void 0
        : s.userVerification) === "required"
    )
      return new me({
        message:
          "User verification was required but no available authenticator supported it",
        code: "ERROR_AUTHENTICATOR_MISSING_USER_VERIFICATION_SUPPORT",
        cause: t,
      });
  } else {
    if (t.name === "InvalidStateError")
      return new me({
        message: "The authenticator was previously registered",
        code: "ERROR_AUTHENTICATOR_PREVIOUSLY_REGISTERED",
        cause: t,
      });
    if (t.name === "NotAllowedError")
      return new me({
        message: t.message,
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: t,
      });
    if (t.name === "NotSupportedError")
      return i.pubKeyCredParams.filter((l) => l.type === "public-key")
        .length === 0
        ? new me({
            message: 'No entry in pubKeyCredParams was of type "public-key"',
            code: "ERROR_MALFORMED_PUBKEYCREDPARAMS",
            cause: t,
          })
        : new me({
            message:
              "No available authenticator supported any of the specified pubKeyCredParams algorithms",
            code: "ERROR_AUTHENTICATOR_NO_SUPPORTED_PUBKEYCREDPARAMS_ALG",
            cause: t,
          });
    if (t.name === "SecurityError") {
      const o = window.location.hostname;
      if (lm(o)) {
        if (i.rp.id !== o)
          return new me({
            message: `The RP ID "${i.rp.id}" is invalid for this domain`,
            code: "ERROR_INVALID_RP_ID",
            cause: t,
          });
      } else
        return new me({
          message: `${window.location.hostname} is an invalid domain`,
          code: "ERROR_INVALID_DOMAIN",
          cause: t,
        });
    } else if (t.name === "TypeError") {
      if (i.user.id.byteLength < 1 || i.user.id.byteLength > 64)
        return new me({
          message: "User ID was not between 1 and 64 characters",
          code: "ERROR_INVALID_USER_ID_LENGTH",
          cause: t,
        });
    } else if (t.name === "UnknownError")
      return new me({
        message:
          "The authenticator was unable to process the specified options, or could not create a new credential",
        code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
        cause: t,
      });
  }
  return new me({
    message: "a Non-Webauthn related error has occurred",
    code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
    cause: t,
  });
}
function Yw({ error: t, options: e }) {
  const { publicKey: n } = e;
  if (!n) throw Error("options was missing required publicKey property");
  if (t.name === "AbortError") {
    if (e.signal instanceof AbortSignal)
      return new me({
        message: "Authentication ceremony was sent an abort signal",
        code: "ERROR_CEREMONY_ABORTED",
        cause: t,
      });
  } else {
    if (t.name === "NotAllowedError")
      return new me({
        message: t.message,
        code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
        cause: t,
      });
    if (t.name === "SecurityError") {
      const r = window.location.hostname;
      if (lm(r)) {
        if (n.rpId !== r)
          return new me({
            message: `The RP ID "${n.rpId}" is invalid for this domain`,
            code: "ERROR_INVALID_RP_ID",
            cause: t,
          });
      } else
        return new me({
          message: `${window.location.hostname} is an invalid domain`,
          code: "ERROR_INVALID_DOMAIN",
          cause: t,
        });
    } else if (t.name === "UnknownError")
      return new me({
        message:
          "The authenticator was unable to process the specified options, or could not create a new assertion signature",
        code: "ERROR_AUTHENTICATOR_GENERAL_ERROR",
        cause: t,
      });
  }
  return new me({
    message: "a Non-Webauthn related error has occurred",
    code: "ERROR_PASSTHROUGH_SEE_CAUSE_PROPERTY",
    cause: t,
  });
}
class Zw {
  createNewAbortSignal() {
    if (this.controller) {
      const n = new Error("Cancelling existing WebAuthn API call for new one");
      ((n.name = "AbortError"), this.controller.abort(n));
    }
    const e = new AbortController();
    return ((this.controller = e), e.signal);
  }
  cancelCeremony() {
    if (this.controller) {
      const e = new Error("Manually cancelling existing WebAuthn API call");
      ((e.name = "AbortError"),
        this.controller.abort(e),
        (this.controller = void 0));
    }
  }
}
const Wl = new Zw();
function eh(t) {
  if (!t) throw new Error("Credential creation options are required");
  if (
    typeof PublicKeyCredential < "u" &&
    "parseCreationOptionsFromJSON" in PublicKeyCredential &&
    typeof PublicKeyCredential.parseCreationOptionsFromJSON == "function"
  )
    return PublicKeyCredential.parseCreationOptionsFromJSON(t);
  const { challenge: e, user: n, excludeCredentials: r } = t,
    s = Qa(t, ["challenge", "user", "excludeCredentials"]),
    i = Nr(e).buffer,
    o = Object.assign(Object.assign({}, n), { id: Nr(n.id).buffer }),
    l = Object.assign(Object.assign({}, s), { challenge: i, user: o });
  if (r && r.length > 0) {
    l.excludeCredentials = new Array(r.length);
    for (let c = 0; c < r.length; c++) {
      const u = r[c];
      l.excludeCredentials[c] = Object.assign(Object.assign({}, u), {
        id: Nr(u.id).buffer,
        type: u.type || "public-key",
        transports: u.transports,
      });
    }
  }
  return l;
}
function th(t) {
  if (!t) throw new Error("Credential request options are required");
  if (
    typeof PublicKeyCredential < "u" &&
    "parseRequestOptionsFromJSON" in PublicKeyCredential &&
    typeof PublicKeyCredential.parseRequestOptionsFromJSON == "function"
  )
    return PublicKeyCredential.parseRequestOptionsFromJSON(t);
  const { challenge: e, allowCredentials: n } = t,
    r = Qa(t, ["challenge", "allowCredentials"]),
    s = Nr(e).buffer,
    i = Object.assign(Object.assign({}, r), { challenge: s });
  if (n && n.length > 0) {
    i.allowCredentials = new Array(n.length);
    for (let o = 0; o < n.length; o++) {
      const l = n[o];
      i.allowCredentials[o] = Object.assign(Object.assign({}, l), {
        id: Nr(l.id).buffer,
        type: l.type || "public-key",
        transports: l.transports,
      });
    }
  }
  return i;
}
function nh(t) {
  var e;
  if ("toJSON" in t && typeof t.toJSON == "function") return t.toJSON();
  const n = t;
  return {
    id: t.id,
    rawId: t.id,
    response: {
      attestationObject: $n(new Uint8Array(t.response.attestationObject)),
      clientDataJSON: $n(new Uint8Array(t.response.clientDataJSON)),
    },
    type: "public-key",
    clientExtensionResults: t.getClientExtensionResults(),
    authenticatorAttachment:
      (e = n.authenticatorAttachment) !== null && e !== void 0 ? e : void 0,
  };
}
function rh(t) {
  var e;
  if ("toJSON" in t && typeof t.toJSON == "function") return t.toJSON();
  const n = t,
    r = t.getClientExtensionResults(),
    s = t.response;
  return {
    id: t.id,
    rawId: t.id,
    response: {
      authenticatorData: $n(new Uint8Array(s.authenticatorData)),
      clientDataJSON: $n(new Uint8Array(s.clientDataJSON)),
      signature: $n(new Uint8Array(s.signature)),
      userHandle: s.userHandle ? $n(new Uint8Array(s.userHandle)) : void 0,
    },
    type: "public-key",
    clientExtensionResults: r,
    authenticatorAttachment:
      (e = n.authenticatorAttachment) !== null && e !== void 0 ? e : void 0,
  };
}
function lm(t) {
  return t === "localhost" || /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i.test(t);
}
function Ra() {
  var t, e;
  return !!(
    Se() &&
    "PublicKeyCredential" in window &&
    window.PublicKeyCredential &&
    "credentials" in navigator &&
    typeof ((t = navigator == null ? void 0 : navigator.credentials) === null ||
    t === void 0
      ? void 0
      : t.create) == "function" &&
    typeof ((e = navigator == null ? void 0 : navigator.credentials) === null ||
    e === void 0
      ? void 0
      : e.get) == "function"
  );
}
async function cm(t) {
  try {
    const e = await navigator.credentials.create(t);
    return e
      ? e instanceof PublicKeyCredential
        ? { data: e, error: null }
        : {
            data: null,
            error: new Ta("Browser returned unexpected credential type", e),
          }
      : { data: null, error: new Ta("Empty credential response", e) };
  } catch (e) {
    return { data: null, error: Qw({ error: e, options: t }) };
  }
}
async function um(t) {
  try {
    const e = await navigator.credentials.get(t);
    return e
      ? e instanceof PublicKeyCredential
        ? { data: e, error: null }
        : {
            data: null,
            error: new Ta("Browser returned unexpected credential type", e),
          }
      : { data: null, error: new Ta("Empty credential response", e) };
  } catch (e) {
    return { data: null, error: Yw({ error: e, options: t }) };
  }
}
const Xw = {
    hints: ["security-key"],
    authenticatorSelection: {
      authenticatorAttachment: "cross-platform",
      requireResidentKey: !1,
      userVerification: "preferred",
      residentKey: "discouraged",
    },
    attestation: "direct",
  },
  e_ = {
    userVerification: "preferred",
    hints: ["security-key"],
    attestation: "direct",
  };
function Aa(...t) {
  const e = (s) => s !== null && typeof s == "object" && !Array.isArray(s),
    n = (s) => s instanceof ArrayBuffer || ArrayBuffer.isView(s),
    r = {};
  for (const s of t)
    if (s)
      for (const i in s) {
        const o = s[i];
        if (o !== void 0)
          if (Array.isArray(o)) r[i] = o;
          else if (n(o)) r[i] = o;
          else if (e(o)) {
            const l = r[i];
            e(l) ? (r[i] = Aa(l, o)) : (r[i] = Aa(o));
          } else r[i] = o;
      }
  return r;
}
function t_(t, e) {
  return Aa(Xw, t, e || {});
}
function n_(t, e) {
  return Aa(e_, t, e || {});
}
class r_ {
  constructor(e) {
    ((this.client = e),
      (this.enroll = this._enroll.bind(this)),
      (this.challenge = this._challenge.bind(this)),
      (this.verify = this._verify.bind(this)),
      (this.authenticate = this._authenticate.bind(this)),
      (this.register = this._register.bind(this)));
  }
  async _enroll(e) {
    return this.client.mfa.enroll(
      Object.assign(Object.assign({}, e), { factorType: "webauthn" }),
    );
  }
  async _challenge(
    { factorId: e, webauthn: n, friendlyName: r, signal: s },
    i,
  ) {
    var o;
    try {
      const { data: l, error: c } = await this.client.mfa.challenge({
        factorId: e,
        webauthn: n,
      });
      if (!l) return { data: null, error: c };
      const u = s ?? Wl.createNewAbortSignal();
      if (l.webauthn.type === "create") {
        const { user: d } = l.webauthn.credential_options.publicKey;
        if (!d.name) {
          const f = r;
          if (f) d.name = `${d.id}:${f}`;
          else {
            const g = (await this.client.getUser()).data.user,
              y =
                ((o = g == null ? void 0 : g.user_metadata) === null ||
                o === void 0
                  ? void 0
                  : o.name) ||
                (g == null ? void 0 : g.email) ||
                (g == null ? void 0 : g.id) ||
                "User";
            d.name = `${d.id}:${y}`;
          }
        }
        d.displayName || (d.displayName = d.name);
      }
      switch (l.webauthn.type) {
        case "create": {
          const d = t_(
              l.webauthn.credential_options.publicKey,
              i == null ? void 0 : i.create,
            ),
            { data: f, error: m } = await cm({ publicKey: d, signal: u });
          return f
            ? {
                data: {
                  factorId: e,
                  challengeId: l.id,
                  webauthn: { type: l.webauthn.type, credential_response: f },
                },
                error: null,
              }
            : { data: null, error: m };
        }
        case "request": {
          const d = n_(
              l.webauthn.credential_options.publicKey,
              i == null ? void 0 : i.request,
            ),
            { data: f, error: m } = await um(
              Object.assign(Object.assign({}, l.webauthn.credential_options), {
                publicKey: d,
                signal: u,
              }),
            );
          return f
            ? {
                data: {
                  factorId: e,
                  challengeId: l.id,
                  webauthn: { type: l.webauthn.type, credential_response: f },
                },
                error: null,
              }
            : { data: null, error: m };
        }
      }
    } catch (l) {
      return P(l)
        ? { data: null, error: l }
        : { data: null, error: new _t("Unexpected error in challenge", l) };
    }
  }
  async _verify({ challengeId: e, factorId: n, webauthn: r }) {
    return this.client.mfa.verify({ factorId: n, challengeId: e, webauthn: r });
  }
  async _authenticate(
    {
      factorId: e,
      webauthn: {
        rpId: n = typeof window < "u" ? window.location.hostname : void 0,
        rpOrigins: r = typeof window < "u" ? [window.location.origin] : void 0,
        signal: s,
      } = {},
    },
    i,
  ) {
    if (!n)
      return {
        data: null,
        error: new Hs("rpId is required for WebAuthn authentication"),
      };
    try {
      if (!Ra())
        return {
          data: null,
          error: new _t("Browser does not support WebAuthn", null),
        };
      const { data: o, error: l } = await this.challenge(
        { factorId: e, webauthn: { rpId: n, rpOrigins: r }, signal: s },
        { request: i },
      );
      if (!o) return { data: null, error: l };
      const { webauthn: c } = o;
      return this._verify({
        factorId: e,
        challengeId: o.challengeId,
        webauthn: {
          type: c.type,
          rpId: n,
          rpOrigins: r,
          credential_response: c.credential_response,
        },
      });
    } catch (o) {
      return P(o)
        ? { data: null, error: o }
        : { data: null, error: new _t("Unexpected error in authenticate", o) };
    }
  }
  async _register(
    {
      friendlyName: e,
      webauthn: {
        rpId: n = typeof window < "u" ? window.location.hostname : void 0,
        rpOrigins: r = typeof window < "u" ? [window.location.origin] : void 0,
        signal: s,
      } = {},
    },
    i,
  ) {
    if (!n)
      return {
        data: null,
        error: new Hs("rpId is required for WebAuthn registration"),
      };
    try {
      if (!Ra())
        return {
          data: null,
          error: new _t("Browser does not support WebAuthn", null),
        };
      const { data: o, error: l } = await this._enroll({ friendlyName: e });
      if (!o)
        return (
          await this.client.mfa
            .listFactors()
            .then((d) => {
              var f;
              return (f = d.data) === null || f === void 0
                ? void 0
                : f.all.find(
                    (m) =>
                      m.factor_type === "webauthn" &&
                      m.friendly_name === e &&
                      m.status === "unverified",
                  );
            })
            .then((d) =>
              d
                ? this.client.mfa.unenroll({
                    factorId: d == null ? void 0 : d.id,
                  })
                : void 0,
            ),
          { data: null, error: l }
        );
      const { data: c, error: u } = await this._challenge(
        {
          factorId: o.id,
          friendlyName: o.friendly_name,
          webauthn: { rpId: n, rpOrigins: r },
          signal: s,
        },
        { create: i },
      );
      return c
        ? this._verify({
            factorId: o.id,
            challengeId: c.challengeId,
            webauthn: {
              rpId: n,
              rpOrigins: r,
              type: c.webauthn.type,
              credential_response: c.webauthn.credential_response,
            },
          })
        : { data: null, error: u };
    } catch (o) {
      return P(o)
        ? { data: null, error: o }
        : { data: null, error: new _t("Unexpected error in register", o) };
    }
  }
}
Kw();
const s_ = {
    url: iw,
    storageKey: aw,
    autoRefreshToken: !0,
    persistSession: !0,
    detectSessionInUrl: !0,
    headers: ow,
    flowType: "implicit",
    debug: !1,
    hasCustomAuthorizationHeader: !1,
    throwOnError: !1,
    lockAcquireTimeout: 5e3,
    skipAutoInitialize: !1,
    experimental: {},
  },
  Xn = {};
let sh = !1;
class Ks {
  get jwks() {
    var e, n;
    return (n =
      (e = Xn[this.storageKey]) === null || e === void 0 ? void 0 : e.jwks) !==
      null && n !== void 0
      ? n
      : { keys: [] };
  }
  set jwks(e) {
    Xn[this.storageKey] = Object.assign(
      Object.assign({}, Xn[this.storageKey]),
      { jwks: e },
    );
  }
  get jwks_cached_at() {
    var e, n;
    return (n =
      (e = Xn[this.storageKey]) === null || e === void 0
        ? void 0
        : e.cachedAt) !== null && n !== void 0
      ? n
      : Number.MIN_SAFE_INTEGER;
  }
  set jwks_cached_at(e) {
    Xn[this.storageKey] = Object.assign(
      Object.assign({}, Xn[this.storageKey]),
      { cachedAt: e },
    );
  }
  constructor(e) {
    var n, r, s;
    ((this.userStorage = null),
      (this.memoryStorage = null),
      (this.stateChangeEmitters = new Map()),
      (this.autoRefreshTicker = null),
      (this.autoRefreshTickTimeout = null),
      (this.visibilityChangedCallback = null),
      (this.refreshingDeferred = null),
      (this.lastRefreshFailure = null),
      (this._sessionRemovalEpoch = 0),
      (this.initializePromise = null),
      (this._pendingInitNotifications = null),
      (this.detectSessionInUrl = !0),
      (this.hasCustomAuthorizationHeader = !1),
      (this.suppressGetSessionWarning = !1),
      (this.lock = null),
      (this.lockAcquired = !1),
      (this.pendingInLock = []),
      (this.broadcastChannel = null),
      (this.logger = console.log));
    const i = Object.assign(Object.assign({}, s_), e);
    if (
      ((this.storageKey = i.storageKey),
      (this.instanceID =
        (n = Ks.nextInstanceID[this.storageKey]) !== null && n !== void 0
          ? n
          : 0),
      (Ks.nextInstanceID[this.storageKey] = this.instanceID + 1),
      (this.logDebugMessages = !!i.debug),
      typeof i.debug == "function" && (this.logger = i.debug),
      this.instanceID > 0 && Se())
    ) {
      const o = `${this._logPrefix()} Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.`;
      (console.warn(o), this.logDebugMessages && console.trace(o));
    }
    if (
      ((this.persistSession = i.persistSession),
      (this.autoRefreshToken = i.autoRefreshToken),
      (this.experimental =
        (r = i.experimental) !== null && r !== void 0 ? r : {}),
      (this.admin = new Hw({
        url: i.url,
        headers: i.headers,
        fetch: i.fetch,
        experimental: this.experimental,
      })),
      (this.url = i.url),
      (this.headers = i.headers),
      (this.fetch = im(i.fetch)),
      (this.detectSessionInUrl = i.detectSessionInUrl),
      (this.flowType = i.flowType),
      (this.hasCustomAuthorizationHeader = i.hasCustomAuthorizationHeader),
      (this.throwOnError = i.throwOnError),
      (this.lockAcquireTimeout = i.lockAcquireTimeout),
      i.lock != null &&
        ((this.lock = i.lock),
        sh ||
          ((sh = !0),
          console.warn(
            `${this._logPrefix()} The "lock" option is deprecated and will be removed in v3. The client now coordinates session refreshes without a lock, so most apps can drop the option. See https://github.com/supabase/supabase-js/blob/master/packages/core/auth-js/migrations/lockless-coordination.md`,
          ))),
      this.jwks ||
        ((this.jwks = { keys: [] }),
        (this.jwks_cached_at = Number.MIN_SAFE_INTEGER)),
      (this.mfa = {
        verify: this._verify.bind(this),
        enroll: this._enroll.bind(this),
        unenroll: this._unenroll.bind(this),
        challenge: this._challenge.bind(this),
        listFactors: this._listFactors.bind(this),
        challengeAndVerify: this._challengeAndVerify.bind(this),
        getAuthenticatorAssuranceLevel:
          this._getAuthenticatorAssuranceLevel.bind(this),
        webauthn: new r_(this),
        recoveryCodes: {
          getStatus: this._getRecoveryCodesStatus.bind(this),
          generate: this._generateRecoveryCodes.bind(this),
          verify: this._verifyRecoveryCode.bind(this),
          regenerate: this._regenerateRecoveryCodes.bind(this),
          unenroll: this._unenrollRecoveryCodes.bind(this),
        },
      }),
      (this.oauth = {
        getAuthorizationDetails: this._getAuthorizationDetails.bind(this),
        approveAuthorization: this._approveAuthorization.bind(this),
        denyAuthorization: this._denyAuthorization.bind(this),
        listGrants: this._listOAuthGrants.bind(this),
        revokeGrant: this._revokeOAuthGrant.bind(this),
      }),
      (this.passkey = {
        startRegistration: this._startPasskeyRegistration.bind(this),
        verifyRegistration: this._verifyPasskeyRegistration.bind(this),
        startAuthentication: this._startPasskeyAuthentication.bind(this),
        verifyAuthentication: this._verifyPasskeyAuthentication.bind(this),
        list: this._listPasskeys.bind(this),
        update: this._updatePasskey.bind(this),
        delete: this._deletePasskey.bind(this),
      }),
      this.persistSession
        ? (i.storage
            ? (this.storage = i.storage)
            : sm()
              ? (this.storage = globalThis.localStorage)
              : ((this.memoryStorage = {}),
                (this.storage = Xd(this.memoryStorage))),
          i.userStorage && (this.userStorage = i.userStorage))
        : ((this.memoryStorage = {}), (this.storage = Xd(this.memoryStorage))),
      Se() &&
        globalThis.BroadcastChannel &&
        this.persistSession &&
        this.storageKey)
    ) {
      try {
        this.broadcastChannel = new globalThis.BroadcastChannel(
          this.storageKey,
        );
      } catch (o) {
        console.error(
          "Failed to create a new BroadcastChannel, multi-tab state changes will not be available",
          o,
        );
      }
      (s = this.broadcastChannel) === null ||
        s === void 0 ||
        s.addEventListener("message", async (o) => {
          (this._debug(
            "received broadcast notification from other tab or client",
            o,
          ),
            (o.data.event === "TOKEN_REFRESHED" ||
              o.data.event === "SIGNED_IN") &&
              (this.lastRefreshFailure = null));
          try {
            await this._notifyAllSubscribers(o.data.event, o.data.session, !1);
          } catch (l) {
            this._debug("#broadcastChannel", "error", l);
          }
        });
    }
    i.skipAutoInitialize ||
      this.initialize().catch((o) => {
        this._debug("#initialize()", "error", o);
      });
  }
  isThrowOnErrorEnabled() {
    return this.throwOnError;
  }
  _returnResult(e) {
    if (this.throwOnError && e && e.error) throw e.error;
    return e;
  }
  _logPrefix() {
    return `GoTrueClient@${this.storageKey}:${this.instanceID} (${em}) ${new Date().toISOString()}`;
  }
  _debug(...e) {
    return (
      this.logDebugMessages && this.logger(this._logPrefix(), ...e),
      this
    );
  }
  async initialize() {
    var e;
    if (this.initializePromise) return await this.initializePromise;
    ((this._pendingInitNotifications = []),
      (this.initializePromise = (async () =>
        this.lock != null
          ? await this._acquireLock(
              this.lockAcquireTimeout,
              async () => await this._initialize(),
            )
          : await this._initialize())()));
    const n = await this.initializePromise,
      r =
        (e = this._pendingInitNotifications) !== null && e !== void 0 ? e : [];
    this._pendingInitNotifications = null;
    for (const s of r)
      await this._notifyAllSubscribers(s.event, s.session, s.broadcast);
    return n;
  }
  async _initialize() {
    var e;
    try {
      let n = {},
        r = "none";
      if (
        (Se() &&
          ((n = qd(window.location.href)),
          this._isImplicitGrantCallback(n)
            ? (r = "implicit")
            : (await this._isPKCECallback(n)) && (r = "pkce")),
        Se() && this.detectSessionInUrl && r !== "none")
      ) {
        const { data: s, error: i } = await this._getSessionFromURL(n, r);
        if (i) {
          if (
            (this._debug(
              "#_initialize()",
              "error detecting session from URL",
              i,
            ),
            hw(i))
          ) {
            const c =
              (e = i.details) === null || e === void 0 ? void 0 : e.code;
            if (
              c === "identity_already_exists" ||
              c === "identity_not_found" ||
              c === "single_identity_not_deletable"
            )
              return { error: i };
          }
          return { error: i };
        }
        const { session: o, redirectType: l } = s;
        return (
          this._debug(
            "#_initialize()",
            "detected session in URL",
            o,
            "redirect type",
            l,
          ),
          await this._saveSession(o),
          setTimeout(async () => {
            l === "recovery"
              ? await this._notifyAllSubscribers("PASSWORD_RECOVERY", o)
              : await this._notifyAllSubscribers("SIGNED_IN", o);
          }, 0),
          { error: null }
        );
      }
      return (await this._recoverAndRefresh(), { error: null });
    } catch (n) {
      return P(n)
        ? this._returnResult({ error: n })
        : this._returnResult({
            error: new _t("Unexpected error during initialization", n),
          });
    } finally {
      (await this._handleVisibilityChange(),
        this._debug("#_initialize()", "end"));
    }
  }
  async signInAnonymously(e) {
    var n, r, s;
    try {
      const i = await $(this.fetch, "POST", `${this.url}/signup`, {
          headers: this.headers,
          body: {
            data:
              (r =
                (n = e == null ? void 0 : e.options) === null || n === void 0
                  ? void 0
                  : n.data) !== null && r !== void 0
                ? r
                : {},
            gotrue_meta_security: {
              captcha_token:
                (s = e == null ? void 0 : e.options) === null || s === void 0
                  ? void 0
                  : s.captchaToken,
            },
          },
          xform: at,
        }),
        { data: o, error: l } = i;
      if (l || !o)
        return this._returnResult({
          data: { user: null, session: null },
          error: l,
        });
      const c = o.session,
        u = o.user;
      return (
        o.session &&
          (await this._saveSession(o.session),
          await this._notifyAllSubscribers("SIGNED_IN", c)),
        this._returnResult({ data: { user: u, session: c }, error: null })
      );
    } catch (i) {
      if (P(i))
        return this._returnResult({
          data: { user: null, session: null },
          error: i,
        });
      throw i;
    }
  }
  async signUp(e) {
    var n, r, s;
    let i = null;
    try {
      let o;
      if ("email" in e) {
        const { email: f, password: m, options: g } = e;
        let y = null,
          w = null;
        (this.flowType === "pkce" &&
          ([y, w, i] = await this._getCodeChallengeAndMethod()),
          (o = await $(this.fetch, "POST", `${this.url}/signup`, {
            headers: this.headers,
            redirectTo: this._maybeAppendFlowIdToRedirect(
              g == null ? void 0 : g.emailRedirectTo,
              i,
            ),
            body: {
              email: f,
              password: m,
              data:
                (n = g == null ? void 0 : g.data) !== null && n !== void 0
                  ? n
                  : {},
              gotrue_meta_security: {
                captcha_token: g == null ? void 0 : g.captchaToken,
              },
              code_challenge: y,
              code_challenge_method: w,
            },
            xform: at,
          })));
      } else if ("phone" in e) {
        const { phone: f, password: m, options: g } = e;
        o = await $(this.fetch, "POST", `${this.url}/signup`, {
          headers: this.headers,
          body: {
            phone: f,
            password: m,
            data:
              (r = g == null ? void 0 : g.data) !== null && r !== void 0
                ? r
                : {},
            channel:
              (s = g == null ? void 0 : g.channel) !== null && s !== void 0
                ? s
                : "sms",
            gotrue_meta_security: {
              captcha_token: g == null ? void 0 : g.captchaToken,
            },
          },
          xform: at,
        });
      } else
        throw new Ri(
          "You must provide either an email or phone number and a password",
        );
      const { data: l, error: c } = o;
      if (c || !l)
        return (
          await mt(this.storage, this.storageKey, i),
          this._returnResult({ data: { user: null, session: null }, error: c })
        );
      const u = l.session,
        d = l.user;
      return (
        l.session &&
          (await this._saveSession(l.session),
          await this._notifyAllSubscribers("SIGNED_IN", u)),
        this._returnResult({ data: { user: d, session: u }, error: null })
      );
    } catch (o) {
      if ((await mt(this.storage, this.storageKey, i), P(o)))
        return this._returnResult({
          data: { user: null, session: null },
          error: o,
        });
      throw o;
    }
  }
  async signInWithPassword(e) {
    try {
      let n;
      if ("email" in e) {
        const { email: i, password: o, options: l } = e;
        n = await $(
          this.fetch,
          "POST",
          `${this.url}/token?grant_type=password`,
          {
            headers: this.headers,
            body: {
              email: i,
              password: o,
              gotrue_meta_security: {
                captcha_token: l == null ? void 0 : l.captchaToken,
              },
            },
            xform: Yd,
          },
        );
      } else if ("phone" in e) {
        const { phone: i, password: o, options: l } = e;
        n = await $(
          this.fetch,
          "POST",
          `${this.url}/token?grant_type=password`,
          {
            headers: this.headers,
            body: {
              phone: i,
              password: o,
              gotrue_meta_security: {
                captcha_token: l == null ? void 0 : l.captchaToken,
              },
            },
            xform: Yd,
          },
        );
      } else
        throw new Ri(
          "You must provide either an email or phone number and a password",
        );
      const { data: r, error: s } = n;
      if (s)
        return this._returnResult({
          data: { user: null, session: null },
          error: s,
        });
      if (!r || !r.session || !r.user) {
        const i = new Zn();
        return this._returnResult({
          data: { user: null, session: null },
          error: i,
        });
      }
      return (
        r.session &&
          (await this._saveSession(r.session),
          await this._notifyAllSubscribers("SIGNED_IN", r.session)),
        this._returnResult({
          data: Object.assign(
            { user: r.user, session: r.session },
            r.weak_password ? { weakPassword: r.weak_password } : null,
          ),
          error: s,
        })
      );
    } catch (n) {
      if (P(n))
        return this._returnResult({
          data: { user: null, session: null },
          error: n,
        });
      throw n;
    }
  }
  async signInWithOAuth(e) {
    var n, r, s, i;
    return await this._handleProviderSignIn(e.provider, {
      redirectTo:
        (n = e.options) === null || n === void 0 ? void 0 : n.redirectTo,
      scopes: (r = e.options) === null || r === void 0 ? void 0 : r.scopes,
      queryParams:
        (s = e.options) === null || s === void 0 ? void 0 : s.queryParams,
      skipBrowserRedirect:
        (i = e.options) === null || i === void 0
          ? void 0
          : i.skipBrowserRedirect,
    });
  }
  async exchangeCodeForSession(e, n) {
    return (
      await this.initializePromise,
      this.lock != null
        ? this._acquireLock(this.lockAcquireTimeout, async () =>
            this._exchangeCodeForSession(e, n),
          )
        : this._exchangeCodeForSession(e, n)
    );
  }
  async signInWithWeb3(e) {
    const { chain: n } = e;
    switch (n) {
      case "ethereum":
        return await this.signInWithEthereum(e);
      case "solana":
        return await this.signInWithSolana(e);
      default:
        throw new Error(`@supabase/auth-js: Unsupported chain "${n}"`);
    }
  }
  async signInWithEthereum(e) {
    var n, r, s, i, o, l, c, u, d, f, m;
    let g, y;
    if ("message" in e) ((g = e.message), (y = e.signature));
    else {
      const { chain: w, wallet: x, statement: h, options: p } = e;
      let v;
      if (Se())
        if (typeof x == "object") v = x;
        else {
          const R = window;
          if (
            "ethereum" in R &&
            typeof R.ethereum == "object" &&
            "request" in R.ethereum &&
            typeof R.ethereum.request == "function"
          )
            v = R.ethereum;
          else
            throw new Error(
              "@supabase/auth-js: No compatible Ethereum wallet interface on the window object (window.ethereum) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'ethereum', wallet: resolvedUserWallet }) instead.",
            );
        }
      else {
        if (typeof x != "object" || !(p != null && p.url))
          throw new Error(
            "@supabase/auth-js: Both wallet and url must be specified in non-browser environments.",
          );
        v = x;
      }
      const b = new URL(
          (n = p == null ? void 0 : p.url) !== null && n !== void 0
            ? n
            : window.location.href,
        ),
        _ = await v
          .request({ method: "eth_requestAccounts" })
          .then((R) => R)
          .catch(() => {
            throw new Error(
              "@supabase/auth-js: Wallet method eth_requestAccounts is missing or invalid",
            );
          });
      if (!_ || _.length === 0)
        throw new Error(
          "@supabase/auth-js: No accounts available. Please ensure the wallet is connected.",
        );
      const k = om(_[0]);
      let S =
        (r = p == null ? void 0 : p.signInWithEthereum) === null || r === void 0
          ? void 0
          : r.chainId;
      if (!S) {
        const R = await v.request({ method: "eth_chainId" });
        S = qw(R);
      }
      const E = {
        domain: b.host,
        address: k,
        statement: h,
        uri: b.href,
        version: "1",
        chainId: S,
        nonce:
          (s = p == null ? void 0 : p.signInWithEthereum) === null ||
          s === void 0
            ? void 0
            : s.nonce,
        issuedAt:
          (o =
            (i = p == null ? void 0 : p.signInWithEthereum) === null ||
            i === void 0
              ? void 0
              : i.issuedAt) !== null && o !== void 0
            ? o
            : new Date(),
        expirationTime:
          (l = p == null ? void 0 : p.signInWithEthereum) === null ||
          l === void 0
            ? void 0
            : l.expirationTime,
        notBefore:
          (c = p == null ? void 0 : p.signInWithEthereum) === null ||
          c === void 0
            ? void 0
            : c.notBefore,
        requestId:
          (u = p == null ? void 0 : p.signInWithEthereum) === null ||
          u === void 0
            ? void 0
            : u.requestId,
        resources:
          (d = p == null ? void 0 : p.signInWithEthereum) === null ||
          d === void 0
            ? void 0
            : d.resources,
      };
      ((g = Jw(E)),
        (y = await v.request({ method: "personal_sign", params: [Gw(g), k] })));
    }
    try {
      const { data: w, error: x } = await $(
        this.fetch,
        "POST",
        `${this.url}/token?grant_type=web3`,
        {
          headers: this.headers,
          body: Object.assign(
            { chain: "ethereum", message: g, signature: y },
            !((f = e.options) === null || f === void 0) && f.captchaToken
              ? {
                  gotrue_meta_security: {
                    captcha_token:
                      (m = e.options) === null || m === void 0
                        ? void 0
                        : m.captchaToken,
                  },
                }
              : null,
          ),
          xform: at,
        },
      );
      if (x) throw x;
      if (!w || !w.session || !w.user) {
        const h = new Zn();
        return this._returnResult({
          data: { user: null, session: null },
          error: h,
        });
      }
      return (
        w.session &&
          (await this._saveSession(w.session),
          await this._notifyAllSubscribers("SIGNED_IN", w.session)),
        this._returnResult({ data: Object.assign({}, w), error: x })
      );
    } catch (w) {
      if (P(w))
        return this._returnResult({
          data: { user: null, session: null },
          error: w,
        });
      throw w;
    }
  }
  async signInWithSolana(e) {
    var n, r, s, i, o, l, c, u, d, f, m, g;
    let y, w;
    if ("message" in e) ((y = e.message), (w = e.signature));
    else {
      const { chain: x, wallet: h, statement: p, options: v } = e;
      let b;
      if (Se())
        if (typeof h == "object") b = h;
        else {
          const k = window;
          if (
            "solana" in k &&
            typeof k.solana == "object" &&
            (("signIn" in k.solana && typeof k.solana.signIn == "function") ||
              ("signMessage" in k.solana &&
                typeof k.solana.signMessage == "function"))
          )
            b = k.solana;
          else
            throw new Error(
              "@supabase/auth-js: No compatible Solana wallet interface on the window object (window.solana) detected. Make sure the user already has a wallet installed and connected for this app. Prefer passing the wallet interface object directly to signInWithWeb3({ chain: 'solana', wallet: resolvedUserWallet }) instead.",
            );
        }
      else {
        if (typeof h != "object" || !(v != null && v.url))
          throw new Error(
            "@supabase/auth-js: Both wallet and url must be specified in non-browser environments.",
          );
        b = h;
      }
      const _ = new URL(
        (n = v == null ? void 0 : v.url) !== null && n !== void 0
          ? n
          : window.location.href,
      );
      if ("signIn" in b && b.signIn) {
        const k = await b.signIn(
          Object.assign(
            Object.assign(
              Object.assign(
                { issuedAt: new Date().toISOString() },
                v == null ? void 0 : v.signInWithSolana,
              ),
              { version: "1", domain: _.host, uri: _.href },
            ),
            p ? { statement: p } : null,
          ),
        );
        let S;
        if (Array.isArray(k) && k[0] && typeof k[0] == "object") S = k[0];
        else if (
          k &&
          typeof k == "object" &&
          "signedMessage" in k &&
          "signature" in k
        )
          S = k;
        else
          throw new Error(
            "@supabase/auth-js: Wallet method signIn() returned unrecognized value",
          );
        if (
          "signedMessage" in S &&
          "signature" in S &&
          (typeof S.signedMessage == "string" ||
            S.signedMessage instanceof Uint8Array) &&
          S.signature instanceof Uint8Array
        )
          ((y =
            typeof S.signedMessage == "string"
              ? S.signedMessage
              : new TextDecoder().decode(S.signedMessage)),
            (w = S.signature));
        else
          throw new Error(
            "@supabase/auth-js: Wallet method signIn() API returned object without signedMessage and signature fields",
          );
      } else {
        if (
          !("signMessage" in b) ||
          typeof b.signMessage != "function" ||
          !("publicKey" in b) ||
          typeof b != "object" ||
          !b.publicKey ||
          !("toBase58" in b.publicKey) ||
          typeof b.publicKey.toBase58 != "function"
        )
          throw new Error(
            "@supabase/auth-js: Wallet does not have a compatible signMessage() and publicKey.toBase58() API",
          );
        y = [
          `${_.host} wants you to sign in with your Solana account:`,
          b.publicKey.toBase58(),
          ...(p ? ["", p, ""] : [""]),
          "Version: 1",
          `URI: ${_.href}`,
          `Issued At: ${(s = (r = v == null ? void 0 : v.signInWithSolana) === null || r === void 0 ? void 0 : r.issuedAt) !== null && s !== void 0 ? s : new Date().toISOString()}`,
          ...(!(
            (i = v == null ? void 0 : v.signInWithSolana) === null ||
            i === void 0
          ) && i.notBefore
            ? [`Not Before: ${v.signInWithSolana.notBefore}`]
            : []),
          ...(!(
            (o = v == null ? void 0 : v.signInWithSolana) === null ||
            o === void 0
          ) && o.expirationTime
            ? [`Expiration Time: ${v.signInWithSolana.expirationTime}`]
            : []),
          ...(!(
            (l = v == null ? void 0 : v.signInWithSolana) === null ||
            l === void 0
          ) && l.chainId
            ? [`Chain ID: ${v.signInWithSolana.chainId}`]
            : []),
          ...(!(
            (c = v == null ? void 0 : v.signInWithSolana) === null ||
            c === void 0
          ) && c.nonce
            ? [`Nonce: ${v.signInWithSolana.nonce}`]
            : []),
          ...(!(
            (u = v == null ? void 0 : v.signInWithSolana) === null ||
            u === void 0
          ) && u.requestId
            ? [`Request ID: ${v.signInWithSolana.requestId}`]
            : []),
          ...(!(
            (f =
              (d = v == null ? void 0 : v.signInWithSolana) === null ||
              d === void 0
                ? void 0
                : d.resources) === null || f === void 0
          ) && f.length
            ? [
                "Resources:",
                ...v.signInWithSolana.resources.map((S) => `- ${S}`),
              ]
            : []),
        ].join(`
`);
        const k = await b.signMessage(new TextEncoder().encode(y), "utf8");
        if (!k || !(k instanceof Uint8Array))
          throw new Error(
            "@supabase/auth-js: Wallet signMessage() API returned an recognized value",
          );
        w = k;
      }
    }
    try {
      const { data: x, error: h } = await $(
        this.fetch,
        "POST",
        `${this.url}/token?grant_type=web3`,
        {
          headers: this.headers,
          body: Object.assign(
            { chain: "solana", message: y, signature: $n(w) },
            !((m = e.options) === null || m === void 0) && m.captchaToken
              ? {
                  gotrue_meta_security: {
                    captcha_token:
                      (g = e.options) === null || g === void 0
                        ? void 0
                        : g.captchaToken,
                  },
                }
              : null,
          ),
          xform: at,
        },
      );
      if (h) throw h;
      if (!x || !x.session || !x.user) {
        const p = new Zn();
        return this._returnResult({
          data: { user: null, session: null },
          error: p,
        });
      }
      return (
        x.session &&
          (await this._saveSession(x.session),
          await this._notifyAllSubscribers("SIGNED_IN", x.session)),
        this._returnResult({ data: Object.assign({}, x), error: h })
      );
    } catch (x) {
      if (P(x))
        return this._returnResult({
          data: { user: null, session: null },
          error: x,
        });
      throw x;
    }
  }
  async _exchangeCodeForSession(e, n) {
    const r = (n == null ? void 0 : n.flowId) != null,
      s = r
        ? Yi(n == null ? void 0 : n.flowId)
        : Se()
          ? Yi(qd(window.location.href)[On])
          : null;
    r &&
      !s &&
      this._debug(
        "#_exchangeCodeForSession()",
        "provided flowId is not a valid flow id",
        n == null ? void 0 : n.flowId,
      );
    const { verifier: i, flowId: o } =
        r && !s
          ? { verifier: null, flowId: null }
          : await Tw(this.storage, this.storageKey, s),
      [l, c] = (i ?? "").split("/");
    try {
      if (!l && this.flowType === "pkce") throw new fw();
      const { data: u, error: d } = await $(
        this.fetch,
        "POST",
        `${this.url}/token?grant_type=pkce`,
        {
          headers: this.headers,
          body: { auth_code: e, code_verifier: l },
          xform: at,
        },
      );
      if ((await mt(this.storage, this.storageKey, o), d)) throw d;
      if (!u || !u.session || !u.user) {
        const f = new Zn();
        return this._returnResult({
          data: { user: null, session: null, redirectType: null },
          error: f,
        });
      }
      return (
        u.session &&
          (await this._saveSession(u.session),
          await this._notifyAllSubscribers(
            c === "recovery" ? "PASSWORD_RECOVERY" : "SIGNED_IN",
            u.session,
          )),
        this._returnResult({
          data: Object.assign(Object.assign({}, u), {
            redirectType: c ?? null,
          }),
          error: d,
        })
      );
    } catch (u) {
      if ((await mt(this.storage, this.storageKey, o), P(u)))
        return this._returnResult({
          data: { user: null, session: null, redirectType: null },
          error: u,
        });
      throw u;
    }
  }
  async signInWithIdToken(e) {
    try {
      const {
          options: n,
          provider: r,
          token: s,
          access_token: i,
          nonce: o,
        } = e,
        l = await $(
          this.fetch,
          "POST",
          `${this.url}/token?grant_type=id_token`,
          {
            headers: this.headers,
            body: {
              provider: r,
              id_token: s,
              access_token: i,
              nonce: o,
              gotrue_meta_security: {
                captcha_token: n == null ? void 0 : n.captchaToken,
              },
            },
            xform: at,
          },
        ),
        { data: c, error: u } = l;
      if (u)
        return this._returnResult({
          data: { user: null, session: null },
          error: u,
        });
      if (!c || !c.session || !c.user) {
        const d = new Zn();
        return this._returnResult({
          data: { user: null, session: null },
          error: d,
        });
      }
      return (
        c.session &&
          (await this._saveSession(c.session),
          await this._notifyAllSubscribers("SIGNED_IN", c.session)),
        this._returnResult({ data: c, error: u })
      );
    } catch (n) {
      if (P(n))
        return this._returnResult({
          data: { user: null, session: null },
          error: n,
        });
      throw n;
    }
  }
  async signInWithOtp(e) {
    var n, r, s, i, o;
    let l = null;
    try {
      if ("email" in e) {
        const { email: c, options: u } = e;
        let d = null,
          f = null;
        this.flowType === "pkce" &&
          ([d, f, l] = await this._getCodeChallengeAndMethod());
        const { error: m } = await $(this.fetch, "POST", `${this.url}/otp`, {
          headers: this.headers,
          body: {
            email: c,
            data:
              (n = u == null ? void 0 : u.data) !== null && n !== void 0
                ? n
                : {},
            create_user:
              (r = u == null ? void 0 : u.shouldCreateUser) !== null &&
              r !== void 0
                ? r
                : !0,
            gotrue_meta_security: {
              captcha_token: u == null ? void 0 : u.captchaToken,
            },
            code_challenge: d,
            code_challenge_method: f,
          },
          redirectTo: this._maybeAppendFlowIdToRedirect(
            u == null ? void 0 : u.emailRedirectTo,
            l,
          ),
        });
        return this._returnResult({
          data: { user: null, session: null },
          error: m,
        });
      }
      if ("phone" in e) {
        const { phone: c, options: u } = e,
          { data: d, error: f } = await $(
            this.fetch,
            "POST",
            `${this.url}/otp`,
            {
              headers: this.headers,
              body: {
                phone: c,
                data:
                  (s = u == null ? void 0 : u.data) !== null && s !== void 0
                    ? s
                    : {},
                create_user:
                  (i = u == null ? void 0 : u.shouldCreateUser) !== null &&
                  i !== void 0
                    ? i
                    : !0,
                gotrue_meta_security: {
                  captcha_token: u == null ? void 0 : u.captchaToken,
                },
                channel:
                  (o = u == null ? void 0 : u.channel) !== null && o !== void 0
                    ? o
                    : "sms",
              },
            },
          );
        return this._returnResult({
          data: {
            user: null,
            session: null,
            messageId: d == null ? void 0 : d.message_id,
          },
          error: f,
        });
      }
      throw new Ri("You must provide either an email or phone number.");
    } catch (c) {
      if ((await mt(this.storage, this.storageKey, l), P(c)))
        return this._returnResult({
          data: { user: null, session: null },
          error: c,
        });
      throw c;
    }
  }
  async verifyOtp(e) {
    var n, r;
    try {
      let s, i;
      "options" in e &&
        ((s = (n = e.options) === null || n === void 0 ? void 0 : n.redirectTo),
        (i =
          (r = e.options) === null || r === void 0 ? void 0 : r.captchaToken));
      const { data: o, error: l } = await $(
        this.fetch,
        "POST",
        `${this.url}/verify`,
        {
          headers: this.headers,
          body: Object.assign(Object.assign({}, e), {
            gotrue_meta_security: { captcha_token: i },
          }),
          redirectTo: s,
          xform: at,
        },
      );
      if (l) throw l;
      if (!o) throw new Error("An error occurred on token verification.");
      const c = o.session,
        u = o.user;
      return (
        c != null &&
          c.access_token &&
          (await this._saveSession(c),
          await this._notifyAllSubscribers(
            e.type == "recovery" ? "PASSWORD_RECOVERY" : "SIGNED_IN",
            c,
          )),
        this._returnResult({ data: { user: u, session: c }, error: null })
      );
    } catch (s) {
      if (P(s))
        return this._returnResult({
          data: { user: null, session: null },
          error: s,
        });
      throw s;
    }
  }
  async signInWithSSO(e) {
    var n, r, s, i;
    let o = null;
    try {
      let l = null,
        c = null;
      this.flowType === "pkce" &&
        ([l, c, o] = await this._getCodeChallengeAndMethod());
      const u = await $(this.fetch, "POST", `${this.url}/sso`, {
        body: Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  {},
                  "providerId" in e ? { provider_id: e.providerId } : null,
                ),
                "domain" in e ? { domain: e.domain } : null,
              ),
              {
                redirect_to: this._maybeAppendFlowIdToRedirect(
                  (n = e.options) === null || n === void 0
                    ? void 0
                    : n.redirectTo,
                  o,
                ),
              },
            ),
            !((r = e == null ? void 0 : e.options) === null || r === void 0) &&
              r.captchaToken
              ? {
                  gotrue_meta_security: {
                    captcha_token: e.options.captchaToken,
                  },
                }
              : null,
          ),
          {
            skip_http_redirect: !0,
            code_challenge: l,
            code_challenge_method: c,
          },
        ),
        headers: this.headers,
        xform: Fw,
      });
      return (
        !((s = u.data) === null || s === void 0) &&
          s.url &&
          Se() &&
          !(
            !((i = e.options) === null || i === void 0) && i.skipBrowserRedirect
          ) &&
          window.location.assign(u.data.url),
        this._returnResult(u)
      );
    } catch (l) {
      if ((await mt(this.storage, this.storageKey, o), P(l)))
        return this._returnResult({ data: null, error: l });
      throw l;
    }
  }
  async reauthenticate() {
    return (
      await this.initializePromise,
      this.lock != null
        ? await this._acquireLock(
            this.lockAcquireTimeout,
            async () => await this._reauthenticate(),
          )
        : await this._reauthenticate()
    );
  }
  async _reauthenticate() {
    try {
      return await this._useSession(async (e) => {
        const {
          data: { session: n },
          error: r,
        } = e;
        if (r) throw r;
        if (!n) throw new xe();
        const { error: s } = await $(
          this.fetch,
          "GET",
          `${this.url}/reauthenticate`,
          { headers: this.headers, jwt: n.access_token },
        );
        return this._returnResult({
          data: { user: null, session: null },
          error: s,
        });
      });
    } catch (e) {
      if (P(e))
        return this._returnResult({
          data: { user: null, session: null },
          error: e,
        });
      throw e;
    }
  }
  async resend(e) {
    let n = null;
    try {
      const r = `${this.url}/resend`;
      if ("email" in e) {
        const { email: s, type: i, options: o } = e;
        let l = null,
          c = null;
        this.flowType === "pkce" &&
          ([l, c, n] = await this._getCodeChallengeAndMethod());
        const { error: u } = await $(this.fetch, "POST", r, {
          headers: this.headers,
          body: {
            email: s,
            type: i,
            gotrue_meta_security: {
              captcha_token: o == null ? void 0 : o.captchaToken,
            },
            code_challenge: l,
            code_challenge_method: c,
          },
          redirectTo: this._maybeAppendFlowIdToRedirect(
            o == null ? void 0 : o.emailRedirectTo,
            n,
          ),
        });
        return (
          u && (await mt(this.storage, this.storageKey, n)),
          this._returnResult({ data: { user: null, session: null }, error: u })
        );
      } else if ("phone" in e) {
        const { phone: s, type: i, options: o } = e,
          { data: l, error: c } = await $(this.fetch, "POST", r, {
            headers: this.headers,
            body: {
              phone: s,
              type: i,
              gotrue_meta_security: {
                captcha_token: o == null ? void 0 : o.captchaToken,
              },
            },
          });
        return this._returnResult({
          data: {
            user: null,
            session: null,
            messageId: l == null ? void 0 : l.message_id,
          },
          error: c,
        });
      }
      throw new Ri(
        "You must provide either an email or phone number and a type",
      );
    } catch (r) {
      if ((await mt(this.storage, this.storageKey, n), P(r)))
        return this._returnResult({
          data: { user: null, session: null },
          error: r,
        });
      throw r;
    }
  }
  async getSession() {
    return (
      await this.initializePromise,
      this.lock != null
        ? await this._acquireLock(this.lockAcquireTimeout, async () =>
            this._useSession(async (e) => e),
          )
        : await this._useSession(async (e) => e)
    );
  }
  async _acquireLock(e, n) {
    this._debug("#_acquireLock", "begin", e);
    try {
      if (this.lockAcquired) {
        const r = this.pendingInLock.length
            ? this.pendingInLock[this.pendingInLock.length - 1]
            : Promise.resolve(),
          s = (async () => (await r, await n()))();
        return (
          this.pendingInLock.push(
            (async () => {
              try {
                await s;
              } catch {}
            })(),
          ),
          s
        );
      }
      return await this.lock(`lock:${this.storageKey}`, e, async () => {
        this._debug(
          "#_acquireLock",
          "lock acquired for storage key",
          this.storageKey,
        );
        try {
          this.lockAcquired = !0;
          const r = n();
          for (
            this.pendingInLock.push(
              (async () => {
                try {
                  await r;
                } catch {}
              })(),
            ),
              await r;
            this.pendingInLock.length;
          ) {
            const s = [...this.pendingInLock];
            (await Promise.all(s), this.pendingInLock.splice(0, s.length));
          }
          return await r;
        } finally {
          (this._debug(
            "#_acquireLock",
            "lock released for storage key",
            this.storageKey,
          ),
            (this.lockAcquired = !1));
        }
      });
    } finally {
      this._debug("#_acquireLock", "end");
    }
  }
  async _useSession(e) {
    this._debug("#_useSession", "begin");
    try {
      const n = await this.__loadSession();
      return await e(n);
    } finally {
      this._debug("#_useSession", "end");
    }
  }
  async __loadSession() {
    (this._debug("#__loadSession()", "begin"),
      this.lock != null &&
        !this.lockAcquired &&
        this._debug(
          "#__loadSession()",
          "used outside of an acquired lock!",
          new Error().stack,
        ));
    try {
      let e = null;
      const n = await Pe(this.storage, this.storageKey);
      if (
        (this._debug("#getSession()", "session from storage", n),
        n !== null &&
          (this._isValidSession(n)
            ? (e = n)
            : (this._debug(
                "#getSession()",
                "session from storage is not valid",
              ),
              await this._removeSession())),
        !e)
      )
        return { data: { session: null }, error: null };
      const r = e.expires_at ? e.expires_at * 1e3 - Date.now() < Io : !1;
      if (
        (this._debug(
          "#__loadSession()",
          `session has${r ? "" : " not"} expired`,
          "expires_at",
          e.expires_at,
        ),
        !r)
      )
        return {
          data: { session: await this._hydrateSessionUser(e) },
          error: null,
        };
      const { data: s, error: i } = await this._callRefreshToken(
        e.refresh_token,
      );
      if (i) {
        const o = await Pe(this.storage, this.storageKey);
        return o &&
          this._isValidSession(o) &&
          o.expires_at &&
          o.expires_at * 1e3 > Date.now()
          ? this._returnResult({
              data: { session: await this._hydrateSessionUser(o) },
              error: null,
            })
          : this._returnResult({ data: { session: null }, error: i });
      }
      return this._returnResult({ data: { session: s }, error: null });
    } finally {
      this._debug("#__loadSession()", "end");
    }
  }
  async _hydrateSessionUser(e) {
    if (this.userStorage) {
      const n = await Pe(this.userStorage, this.storageKey + "-user");
      e.user = n != null && n.user ? n.user : Oo();
    }
    if (this.storage.isServer && e.user && !e.user.__isUserNotAvailableProxy) {
      const n = { value: this.suppressGetSessionWarning };
      ((e.user = Uw(e.user, n)),
        n.value && (this.suppressGetSessionWarning = !0));
    }
    return e;
  }
  async getUser(e) {
    if (e) return await this._getUser(e);
    await this.initializePromise;
    let n;
    return (
      this.lock != null
        ? (n = await this._acquireLock(
            this.lockAcquireTimeout,
            async () => await this._getUser(),
          ))
        : (n = await this._getUser()),
      n.data.user && (this.suppressGetSessionWarning = !0),
      n
    );
  }
  async _getUser(e) {
    try {
      return e
        ? await $(this.fetch, "GET", `${this.url}/user`, {
            headers: this.headers,
            jwt: e,
            xform: Dn,
          })
        : await this._useSession(async (n) => {
            var r, s, i;
            const { data: o, error: l } = n;
            if (l) throw l;
            return !(
              !((r = o.session) === null || r === void 0) && r.access_token
            ) && !this.hasCustomAuthorizationHeader
              ? { data: { user: null }, error: new xe() }
              : await $(this.fetch, "GET", `${this.url}/user`, {
                  headers: this.headers,
                  jwt:
                    (i =
                      (s = o.session) === null || s === void 0
                        ? void 0
                        : s.access_token) !== null && i !== void 0
                      ? i
                      : void 0,
                  xform: Dn,
                });
          });
    } catch (n) {
      if (P(n))
        return (
          Ti(n) && (await this._removeSession()),
          this._returnResult({ data: { user: null }, error: n })
        );
      throw n;
    }
  }
  async updateUser(e, n = {}) {
    return (
      await this.initializePromise,
      this.lock != null
        ? await this._acquireLock(
            this.lockAcquireTimeout,
            async () => await this._updateUser(e, n),
          )
        : await this._updateUser(e, n)
    );
  }
  async _updateUser(e, n = {}) {
    let r = null;
    try {
      return await this._useSession(async (s) => {
        const { data: i, error: o } = s;
        if (o) throw o;
        if (!i.session) throw new xe();
        const l = i.session;
        let c = null,
          u = null;
        this.flowType === "pkce" &&
          e.email != null &&
          ([c, u, r] = await this._getCodeChallengeAndMethod());
        const { data: d, error: f } = await $(
          this.fetch,
          "PUT",
          `${this.url}/user`,
          {
            headers: this.headers,
            redirectTo: this._maybeAppendFlowIdToRedirect(
              n == null ? void 0 : n.emailRedirectTo,
              r,
            ),
            body: Object.assign(Object.assign({}, e), {
              code_challenge: c,
              code_challenge_method: u,
            }),
            jwt: l.access_token,
            xform: Dn,
          },
        );
        if (f) throw f;
        return (
          (l.user = d.user),
          await this._saveSession(l),
          await this._notifyAllSubscribers("USER_UPDATED", l),
          this._returnResult({ data: { user: l.user }, error: null })
        );
      });
    } catch (s) {
      if ((await mt(this.storage, this.storageKey, r), P(s)))
        return this._returnResult({ data: { user: null }, error: s });
      throw s;
    }
  }
  async setSession(e) {
    return (
      await this.initializePromise,
      this.lock != null
        ? await this._acquireLock(
            this.lockAcquireTimeout,
            async () => await this._setSession(e),
          )
        : await this._setSession(e)
    );
  }
  async _setSession(e) {
    try {
      if (!e.access_token || !e.refresh_token) throw new xe();
      const n = Date.now() / 1e3;
      let r = n,
        s = !0,
        i = null;
      const { payload: o } = Pi(e.access_token);
      if ((o.exp && ((r = o.exp), (s = r <= n)), s)) {
        const { data: l, error: c } = await this._callRefreshToken(
          e.refresh_token,
        );
        if (c)
          return this._returnResult({
            data: { user: null, session: null },
            error: c,
          });
        if (!l) return { data: { user: null, session: null }, error: null };
        i = l;
      } else {
        const { data: l, error: c } = await this._getUser(e.access_token);
        if (c)
          return this._returnResult({
            data: { user: null, session: null },
            error: c,
          });
        ((i = {
          access_token: e.access_token,
          refresh_token: e.refresh_token,
          user: l.user,
          token_type: "bearer",
          expires_in: r - n,
          expires_at: r,
        }),
          await this._saveSession(i),
          await this._notifyAllSubscribers("SIGNED_IN", i));
      }
      return this._returnResult({
        data: { user: i.user, session: i },
        error: null,
      });
    } catch (n) {
      if (P(n))
        return this._returnResult({
          data: { session: null, user: null },
          error: n,
        });
      throw n;
    }
  }
  async refreshSession(e) {
    return (
      await this.initializePromise,
      this.lock != null
        ? await this._acquireLock(
            this.lockAcquireTimeout,
            async () => await this._refreshSession(e),
          )
        : await this._refreshSession(e)
    );
  }
  async _refreshSession(e) {
    try {
      return await this._useSession(async (n) => {
        var r;
        if (!e) {
          const { data: o, error: l } = n;
          if (l) throw l;
          e = (r = o.session) !== null && r !== void 0 ? r : void 0;
        }
        if (!(e != null && e.refresh_token)) throw new xe();
        const { data: s, error: i } = await this._callRefreshToken(
          e.refresh_token,
        );
        return i
          ? this._returnResult({
              data: { user: null, session: null },
              error: i,
            })
          : s
            ? this._returnResult({
                data: { user: s.user, session: s },
                error: null,
              })
            : this._returnResult({
                data: { user: null, session: null },
                error: null,
              });
      });
    } catch (n) {
      if (P(n))
        return this._returnResult({
          data: { user: null, session: null },
          error: n,
        });
      throw n;
    }
  }
  async _getSessionFromURL(e, n) {
    var r;
    try {
      if (!Se()) throw new Ai("No browser detected.");
      if (e.error || e.error_description || e.error_code)
        throw new Ai(
          e.error_description ||
            "Error in URL with unspecified error_description",
          {
            error: e.error || "unspecified_error",
            code: e.error_code || "unspecified_code",
          },
        );
      switch (n) {
        case "implicit":
          if (this.flowType === "pkce")
            throw new Bd("Not a valid PKCE flow url.");
          break;
        case "pkce":
          if (this.flowType === "implicit")
            throw new Ai("Not a valid implicit grant flow url.");
          break;
        default:
      }
      if (n === "pkce") {
        if (
          (this._debug("#_initialize()", "begin", "is PKCE flow", !0), !e.code)
        )
          throw new Bd("No code detected.");
        const { data: v, error: b } = await this._exchangeCodeForSession(
          e.code,
          { flowId: e[On] },
        );
        if (b) throw b;
        const _ = new URL(window.location.href);
        return (
          _.searchParams.delete("code"),
          _.searchParams.delete(On),
          window.history.replaceState(window.history.state, "", _.toString()),
          {
            data: {
              session: v.session,
              redirectType:
                (r = v.redirectType) !== null && r !== void 0 ? r : null,
            },
            error: null,
          }
        );
      }
      const {
        provider_token: s,
        provider_refresh_token: i,
        access_token: o,
        refresh_token: l,
        expires_in: c,
        expires_at: u,
        token_type: d,
      } = e;
      if (!o || !c || !l || !d) throw new Ai("No session defined in URL");
      const f = Math.round(Date.now() / 1e3),
        m = parseInt(c);
      let g = f + m;
      u && (g = parseInt(u));
      const y = g - f;
      y * 1e3 <= Bt &&
        console.warn(
          `@supabase/gotrue-js: Session as retrieved from URL expires in ${y}s, should have been closer to ${m}s`,
        );
      const w = g - m;
      f - w >= 120
        ? console.warn(
            "@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",
            w,
            g,
            f,
          )
        : f - w < 0 &&
          console.warn(
            "@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",
            w,
            g,
            f,
          );
      const { data: x, error: h } = await this._getUser(o);
      if (h) throw h;
      const p = {
        provider_token: s,
        provider_refresh_token: i,
        access_token: o,
        expires_in: m,
        expires_at: g,
        refresh_token: l,
        token_type: d,
        user: x.user,
      };
      return (
        (window.location.hash = ""),
        this._debug("#_getSessionFromURL()", "clearing window.location.hash"),
        this._returnResult({
          data: { session: p, redirectType: e.type },
          error: null,
        })
      );
    } catch (s) {
      if (P(s))
        return this._returnResult({
          data: { session: null, redirectType: null },
          error: s,
        });
      throw s;
    }
  }
  _isImplicitGrantCallback(e) {
    return typeof this.detectSessionInUrl == "function"
      ? this.detectSessionInUrl(new URL(window.location.href), e)
      : !!(e.access_token || e.error || e.error_description || e.error_code);
  }
  async _isPKCECallback(e) {
    if (!e.code) return !1;
    const n = Yi(e[On]);
    return n && (await Pe(this.storage, Dr(this.storageKey, n)))
      ? !0
      : !!(await Pe(this.storage, `${this.storageKey}-code-verifier`));
  }
  async signOut(e = { scope: "global" }) {
    return (
      await this.initializePromise,
      this.lock != null
        ? await this._acquireLock(
            this.lockAcquireTimeout,
            async () => await this._signOut(e),
          )
        : await this._signOut(e)
    );
  }
  async _signOut({ scope: e = "global" } = {}) {
    return await this._useSession(async (n) => {
      var r;
      const s = async () => {
          await this._removeSession();
        },
        { data: i, error: o } = n;
      if (o && !Ti(o))
        return (
          e === "local" && ns(o) && (await s()),
          this._returnResult({ error: o })
        );
      const l =
        (r = i.session) === null || r === void 0 ? void 0 : r.access_token;
      let c = null;
      const u = (d) => {
        if (c) throw c.thrown;
        return d;
      };
      if (e === "local")
        try {
          await s();
        } catch (d) {
          c = { thrown: d };
        }
      if (l) {
        const { error: d } = await this.admin.signOut(l, e);
        if (
          d &&
          !(
            (Md(d) &&
              (d.status === 404 || d.status === 401 || d.status === 403)) ||
            Ti(d)
          )
        )
          return u(this._returnResult({ error: d }));
      }
      return (
        e === "global" && (await s()),
        u(this._returnResult({ error: null }))
      );
    });
  }
  onAuthStateChange(e) {
    const n = ww(),
      r = {
        id: n,
        callback: e,
        unsubscribe: () => {
          (this._debug(
            "#unsubscribe()",
            "state change callback with id removed",
            n,
          ),
            this.stateChangeEmitters.delete(n));
        },
      };
    return (
      this._debug("#onAuthStateChange()", "registered callback with id", n),
      this.stateChangeEmitters.set(n, r),
      (async () => (
        await this.initializePromise,
        this.lock != null
          ? await this._acquireLock(this.lockAcquireTimeout, async () => {
              this._emitInitialSession(n);
            })
          : await this._emitInitialSession(n)
      ))(),
      { data: { subscription: r } }
    );
  }
  async _emitInitialSession(e) {
    return await this._useSession(async (n) => {
      var r, s;
      try {
        const {
          data: { session: i },
          error: o,
        } = n;
        if (o) throw o;
        (await ((r = this.stateChangeEmitters.get(e)) === null || r === void 0
          ? void 0
          : r.callback("INITIAL_SESSION", i)),
          this._debug("INITIAL_SESSION", "callback id", e, "session", i));
      } catch (i) {
        if (
          (await ((s = this.stateChangeEmitters.get(e)) === null || s === void 0
            ? void 0
            : s.callback("INITIAL_SESSION", null)),
          this._debug("INITIAL_SESSION", "callback id", e, "error", i),
          zd(i))
        )
          return;
        Ti(i) ||
        ns(i) ||
        (Md(i) &&
          (i.code === "refresh_token_not_found" ||
            i.code === "refresh_token_already_used" ||
            i.code === "session_expired"))
          ? console.warn(i)
          : console.error(i);
      }
    });
  }
  async resetPasswordForEmail(e, n = {}) {
    let r = null,
      s = null,
      i = null;
    this.flowType === "pkce" &&
      ([r, s, i] = await this._getCodeChallengeAndMethod(!0));
    try {
      return await $(this.fetch, "POST", `${this.url}/recover`, {
        body: {
          email: e,
          code_challenge: r,
          code_challenge_method: s,
          gotrue_meta_security: { captcha_token: n.captchaToken },
        },
        headers: this.headers,
        redirectTo: this._maybeAppendFlowIdToRedirect(n.redirectTo, i),
      });
    } catch (o) {
      if ((await mt(this.storage, this.storageKey, i), P(o)))
        return this._returnResult({ data: null, error: o });
      throw o;
    }
  }
  async getUserIdentities() {
    var e;
    try {
      const { data: n, error: r } = await this.getUser();
      if (r) throw r;
      return this._returnResult({
        data: {
          identities: (e = n.user.identities) !== null && e !== void 0 ? e : [],
        },
        error: null,
      });
    } catch (n) {
      if (P(n)) return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
  async linkIdentity(e) {
    return "token" in e
      ? this.linkIdentityIdToken(e)
      : this.linkIdentityOAuth(e);
  }
  async linkIdentityOAuth(e) {
    var n;
    let r = null;
    try {
      const { data: s, error: i } = await this._useSession(async (o) => {
        var l, c, u, d, f;
        const { data: m, error: g } = o;
        if (g) throw g;
        const { url: y, flowId: w } = await this._getUrlForProvider(
          `${this.url}/user/identities/authorize`,
          e.provider,
          {
            redirectTo:
              (l = e.options) === null || l === void 0 ? void 0 : l.redirectTo,
            scopes:
              (c = e.options) === null || c === void 0 ? void 0 : c.scopes,
            queryParams:
              (u = e.options) === null || u === void 0 ? void 0 : u.queryParams,
            skipBrowserRedirect: !0,
          },
        );
        return (
          (r = w),
          await $(this.fetch, "GET", y, {
            headers: this.headers,
            jwt:
              (f =
                (d = m.session) === null || d === void 0
                  ? void 0
                  : d.access_token) !== null && f !== void 0
                ? f
                : void 0,
          })
        );
      });
      if (i) throw i;
      return (
        Se() &&
          !(
            !((n = e.options) === null || n === void 0) && n.skipBrowserRedirect
          ) &&
          window.location.assign(s == null ? void 0 : s.url),
        this._returnResult({
          data: {
            provider: e.provider,
            url: s == null ? void 0 : s.url,
            flowId: r,
          },
          error: null,
        })
      );
    } catch (s) {
      if (P(s))
        return this._returnResult({
          data: { provider: e.provider, url: null, flowId: r },
          error: s,
        });
      throw s;
    }
  }
  async linkIdentityIdToken(e) {
    return await this._useSession(async (n) => {
      var r;
      try {
        const {
          error: s,
          data: { session: i },
        } = n;
        if (s) throw s;
        const {
            options: o,
            provider: l,
            token: c,
            access_token: u,
            nonce: d,
          } = e,
          f = await $(
            this.fetch,
            "POST",
            `${this.url}/token?grant_type=id_token`,
            {
              headers: this.headers,
              jwt:
                (r = i == null ? void 0 : i.access_token) !== null &&
                r !== void 0
                  ? r
                  : void 0,
              body: {
                provider: l,
                id_token: c,
                access_token: u,
                nonce: d,
                link_identity: !0,
                gotrue_meta_security: {
                  captcha_token: o == null ? void 0 : o.captchaToken,
                },
              },
              xform: at,
            },
          ),
          { data: m, error: g } = f;
        return g
          ? this._returnResult({
              data: { user: null, session: null },
              error: g,
            })
          : !m || !m.session || !m.user
            ? this._returnResult({
                data: { user: null, session: null },
                error: new Zn(),
              })
            : (m.session &&
                (await this._saveSession(m.session),
                await this._notifyAllSubscribers("USER_UPDATED", m.session)),
              this._returnResult({ data: m, error: g }));
      } catch (s) {
        if ((await mt(this.storage, this.storageKey, null), P(s)))
          return this._returnResult({
            data: { user: null, session: null },
            error: s,
          });
        throw s;
      }
    });
  }
  async unlinkIdentity(e) {
    try {
      return await this._useSession(async (n) => {
        var r, s;
        const { data: i, error: o } = n;
        if (o) throw o;
        return await $(
          this.fetch,
          "DELETE",
          `${this.url}/user/identities/${e.identity_id}`,
          {
            headers: this.headers,
            jwt:
              (s =
                (r = i.session) === null || r === void 0
                  ? void 0
                  : r.access_token) !== null && s !== void 0
                ? s
                : void 0,
          },
        );
      });
    } catch (n) {
      if (P(n)) return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
  async _refreshAccessToken(e) {
    const n = "#_refreshAccessToken()";
    this._debug(n, "begin");
    try {
      const r = Date.now();
      return await bw(
        async (s) => (
          s > 0 && (await xw(200 * Math.pow(2, s - 1))),
          this._debug(n, "refreshing attempt", s),
          await $(
            this.fetch,
            "POST",
            `${this.url}/token?grant_type=refresh_token`,
            { body: { refresh_token: e }, headers: this.headers, xform: at },
          )
        ),
        (s, i) => {
          const o = 200 * Math.pow(2, s);
          return i && ns(i) && Date.now() + o - r < Bt;
        },
      );
    } catch (r) {
      if ((this._debug(n, "error", r), P(r)))
        return this._returnResult({
          data: { session: null, user: null },
          error: r,
        });
      throw r;
    } finally {
      this._debug(n, "end");
    }
  }
  _isValidSession(e) {
    return (
      typeof e == "object" &&
      e !== null &&
      "access_token" in e &&
      "refresh_token" in e &&
      "expires_at" in e
    );
  }
  async _handleProviderSignIn(e, n) {
    const { url: r, flowId: s } = await this._getUrlForProvider(
      `${this.url}/authorize`,
      e,
      {
        redirectTo: n.redirectTo,
        scopes: n.scopes,
        queryParams: n.queryParams,
      },
    );
    return (
      this._debug(
        "#_handleProviderSignIn()",
        "provider",
        e,
        "options",
        n,
        "url",
        r,
      ),
      Se() && !n.skipBrowserRedirect && window.location.assign(r),
      { data: { provider: e, url: r, flowId: s }, error: null }
    );
  }
  async _recoverAndRefresh() {
    var e, n;
    const r = "#_recoverAndRefresh()";
    this._debug(r, "begin");
    try {
      const s = await Pe(this.storage, this.storageKey);
      if (s && this.userStorage) {
        let o = await Pe(this.userStorage, this.storageKey + "-user");
        (!this.storage.isServer &&
          Object.is(this.storage, this.userStorage) &&
          !o &&
          ((o = { user: s.user }),
          await zt(this.userStorage, this.storageKey + "-user", o)),
          (s.user =
            (e = o == null ? void 0 : o.user) !== null && e !== void 0
              ? e
              : Oo()));
      } else if (s && !s.user && !s.user) {
        const o = await Pe(this.storage, this.storageKey + "-user");
        o && o != null && o.user
          ? ((s.user = o.user),
            await ze(this.storage, this.storageKey + "-user"),
            await zt(this.storage, this.storageKey, s))
          : (s.user = Oo());
      }
      if (
        (this._debug(r, "session from storage", s), !this._isValidSession(s))
      ) {
        (this._debug(r, "session is not valid"),
          s !== null && (await this._removeSession()));
        return;
      }
      const i =
        ((n = s.expires_at) !== null && n !== void 0 ? n : 1 / 0) * 1e3 -
          Date.now() <
        Io;
      if (
        (this._debug(
          r,
          `session has${i ? "" : " not"} expired with margin of ${Io}s`,
        ),
        i)
      ) {
        if (this.autoRefreshToken && s.refresh_token) {
          const { error: o } = await this._callRefreshToken(s.refresh_token);
          o &&
            (zd(o)
              ? this._debug(r, "refresh discarded by commit guard", o)
              : this._debug(r, "refresh failed", o));
        }
      } else if (s.user && s.user.__isUserNotAvailableProxy === !0)
        try {
          const { data: o, error: l } = await this._getUser(s.access_token);
          !l && o != null && o.user
            ? ((s.user = o.user),
              await this._saveSession(s),
              await this._notifyAllSubscribers("SIGNED_IN", s))
            : this._debug(
                r,
                "could not get user data, skipping SIGNED_IN notification",
              );
        } catch (o) {
          (console.error("Error getting user data:", o),
            this._debug(
              r,
              "error getting user data, skipping SIGNED_IN notification",
              o,
            ));
        }
      else await this._notifyAllSubscribers("SIGNED_IN", s);
    } catch (s) {
      (this._debug(r, "error", s), ns(s) ? console.warn(s) : console.error(s));
      return;
    } finally {
      this._debug(r, "end");
    }
  }
  async _callRefreshToken(e) {
    var n, r;
    if (!e) throw new xe();
    if (this.refreshingDeferred) return this.refreshingDeferred.promise;
    if (
      this.lastRefreshFailure &&
      this.lastRefreshFailure.refreshToken === e &&
      Date.now() < this.lastRefreshFailure.expiresAt
    )
      return (
        this._debug(
          "#_callRefreshToken()",
          "returning cached failure (cooldown active)",
        ),
        this.lastRefreshFailure.result
      );
    const s = "#_callRefreshToken()";
    this._debug(s, "begin");
    try {
      ((this.refreshingDeferred = new Ya()),
        this.refreshingDeferred.promise.then(void 0, () => {}));
      const i = await Pe(this.storage, this.storageKey),
        { data: o, error: l } = await this._refreshAccessToken(e);
      if (l) throw l;
      if (!o.session) throw new xe();
      const c = await Pe(this.storage, this.storageKey);
      if (i !== null && (c === null || c.refresh_token !== i.refresh_token)) {
        this._debug(
          s,
          "commit guard: storage changed since refresh started, discarding rotated tokens",
          { startedWith: "present", nowHolds: c ? "replaced" : "cleared" },
        );
        const m = { data: null, error: new Fd() };
        return (this.refreshingDeferred.resolve(m), m);
      }
      const d = this._sessionRemovalEpoch;
      if (
        (await this._saveSession(o.session), this._sessionRemovalEpoch !== d)
      ) {
        (this._debug(
          s,
          "commit guard (post-save): _removeSession ran during _saveSession, undoing write",
        ),
          await ze(this.storage, this.storageKey),
          this.userStorage &&
            (await ze(this.userStorage, this.storageKey + "-user")));
        const m = { data: null, error: new Fd() };
        return (this.refreshingDeferred.resolve(m), m);
      }
      await this._notifyAllSubscribers("TOKEN_REFRESHED", o.session);
      const f = { data: o.session, error: null };
      return (
        (this.lastRefreshFailure = null),
        this.refreshingDeferred.resolve(f),
        f
      );
    } catch (i) {
      if ((this._debug(s, "error", i), P(i))) {
        const o = { data: null, error: i };
        if (!ns(i)) {
          const l = await Pe(this.storage, this.storageKey);
          !!(l != null && l.expires_at && l.expires_at * 1e3 > Date.now())
            ? this._debug(
                s,
                "proactive refresh failed, access token still valid — preserving session",
              )
            : await this._removeSession();
        }
        return (
          (this.lastRefreshFailure = {
            refreshToken: e,
            result: o,
            expiresAt: Date.now() + sw,
          }),
          (n = this.refreshingDeferred) === null ||
            n === void 0 ||
            n.resolve(o),
          o
        );
      }
      throw (
        (r = this.refreshingDeferred) === null || r === void 0 || r.reject(i),
        i
      );
    } finally {
      ((this.refreshingDeferred = null), this._debug(s, "end"));
    }
  }
  async _notifyAllSubscribers(e, n, r = !0) {
    if (this._pendingInitNotifications !== null && r) {
      this._pendingInitNotifications.push({
        event: e,
        session: n,
        broadcast: r,
      });
      return;
    }
    const s = `#_notifyAllSubscribers(${e})`;
    this._debug(s, "begin", n, `broadcast = ${r}`);
    try {
      this.broadcastChannel &&
        r &&
        this.broadcastChannel.postMessage({ event: e, session: n });
      const i = [],
        o = Array.from(this.stateChangeEmitters.values()).map(async (l) => {
          try {
            await l.callback(e, n);
          } catch (c) {
            i.push(c);
          }
        });
      if ((await Promise.all(o), i.length > 0)) {
        for (let l = 0; l < i.length; l += 1) console.error(i[l]);
        throw i[0];
      }
    } finally {
      this._debug(s, "end");
    }
  }
  async _saveSession(e) {
    (this._debug("#_saveSession()", e), (this.suppressGetSessionWarning = !0));
    const n = Object.assign({}, e),
      r = n.user && n.user.__isUserNotAvailableProxy === !0;
    if (this.userStorage) {
      !r &&
        n.user &&
        (await zt(this.userStorage, this.storageKey + "-user", {
          user: n.user,
        }));
      const s = Object.assign({}, n);
      delete s.user;
      const i = Gd(s);
      await zt(this.storage, this.storageKey, i);
    } else {
      const s = Gd(n);
      await zt(this.storage, this.storageKey, s);
    }
  }
  async _removeSession() {
    ((this._sessionRemovalEpoch += 1),
      this._debug("#_removeSession()"),
      (this.lastRefreshFailure = null),
      (this.suppressGetSessionWarning = !1),
      await ze(this.storage, this.storageKey),
      await Rw(this.storage, this.storageKey),
      await ze(this.storage, this.storageKey + "-user"),
      this.userStorage &&
        (await ze(this.userStorage, this.storageKey + "-user")),
      await this._notifyAllSubscribers("SIGNED_OUT", null));
  }
  _removeVisibilityChangedCallback() {
    this._debug("#_removeVisibilityChangedCallback()");
    const e = this.visibilityChangedCallback;
    this.visibilityChangedCallback = null;
    try {
      e &&
        Se() &&
        window != null &&
        window.removeEventListener &&
        window.removeEventListener("visibilitychange", e);
    } catch (n) {
      console.error("removing visibilitychange callback failed", n);
    }
  }
  async _startAutoRefresh() {
    (await this._stopAutoRefresh(), this._debug("#_startAutoRefresh()"));
    const e = setInterval(() => this._autoRefreshTokenTick(), Bt);
    ((this.autoRefreshTicker = e),
      e && typeof e == "object" && typeof e.unref == "function"
        ? e.unref()
        : typeof Deno < "u" &&
          typeof Deno.unrefTimer == "function" &&
          Deno.unrefTimer(e));
    const n = setTimeout(async () => {
      (await this.initializePromise, await this._autoRefreshTokenTick());
    }, 0);
    ((this.autoRefreshTickTimeout = n),
      n && typeof n == "object" && typeof n.unref == "function"
        ? n.unref()
        : typeof Deno < "u" &&
          typeof Deno.unrefTimer == "function" &&
          Deno.unrefTimer(n));
  }
  async _stopAutoRefresh() {
    this._debug("#_stopAutoRefresh()");
    const e = this.autoRefreshTicker;
    ((this.autoRefreshTicker = null), e && clearInterval(e));
    const n = this.autoRefreshTickTimeout;
    ((this.autoRefreshTickTimeout = null), n && clearTimeout(n));
  }
  async startAutoRefresh() {
    (this._removeVisibilityChangedCallback(), await this._startAutoRefresh());
  }
  async stopAutoRefresh() {
    (this._removeVisibilityChangedCallback(), await this._stopAutoRefresh());
  }
  async dispose() {
    var e;
    (this._removeVisibilityChangedCallback(),
      await this._stopAutoRefresh(),
      (e = this.broadcastChannel) === null || e === void 0 || e.close(),
      (this.broadcastChannel = null),
      this.stateChangeEmitters.clear());
  }
  async _autoRefreshTokenTick() {
    if ((this._debug("#_autoRefreshTokenTick()", "begin"), this.lock != null)) {
      try {
        await this._acquireLock(0, async () => {
          try {
            const e = Date.now();
            try {
              return await this._useSession(async (n) => {
                const {
                  data: { session: r },
                } = n;
                if (!r || !r.refresh_token || !r.expires_at) {
                  this._debug("#_autoRefreshTokenTick()", "no session");
                  return;
                }
                const s = Math.floor((r.expires_at * 1e3 - e) / Bt);
                (this._debug(
                  "#_autoRefreshTokenTick()",
                  `access token expires in ${s} ticks, a tick lasts ${Bt}ms, refresh threshold is ${cs} ticks`,
                ),
                  s <= cs && (await this._callRefreshToken(r.refresh_token)));
              });
            } catch (n) {
              console.error(
                "Auto refresh tick failed with error. This is likely a transient error.",
                n,
              );
            }
          } finally {
            this._debug("#_autoRefreshTokenTick()", "end");
          }
        });
      } catch (e) {
        if (e instanceof Vw)
          this._debug("auto refresh token tick lock not available");
        else throw e;
      }
      return;
    }
    if (this.refreshingDeferred !== null) {
      this._debug(
        "#_autoRefreshTokenTick()",
        "refresh already in flight, skipping",
      );
      return;
    }
    try {
      const e = Date.now();
      try {
        await this._useSession(async (n) => {
          const {
            data: { session: r },
          } = n;
          if (!r || !r.refresh_token || !r.expires_at) {
            this._debug("#_autoRefreshTokenTick()", "no session");
            return;
          }
          const s = Math.floor((r.expires_at * 1e3 - e) / Bt);
          (this._debug(
            "#_autoRefreshTokenTick()",
            `access token expires in ${s} ticks, a tick lasts ${Bt}ms, refresh threshold is ${cs} ticks`,
          ),
            s <= cs && (await this._callRefreshToken(r.refresh_token)));
        });
      } catch (n) {
        console.error(
          "Auto refresh tick failed with error. This is likely a transient error.",
          n,
        );
      }
    } finally {
      this._debug("#_autoRefreshTokenTick()", "end");
    }
  }
  async _handleVisibilityChange() {
    if (
      (this._debug("#_handleVisibilityChange()"),
      !Se() || !(window != null && window.addEventListener))
    )
      return (this.autoRefreshToken && this.startAutoRefresh(), !1);
    try {
      ((this.visibilityChangedCallback = async () => {
        try {
          await this._onVisibilityChanged(!1);
        } catch (e) {
          this._debug("#visibilityChangedCallback", "error", e);
        }
      }),
        window == null ||
          window.addEventListener(
            "visibilitychange",
            this.visibilityChangedCallback,
          ),
        await this._onVisibilityChanged(!0));
    } catch (e) {
      console.error("_handleVisibilityChange", e);
    }
  }
  async _onVisibilityChanged(e) {
    const n = `#_onVisibilityChanged(${e})`;
    if (
      (this._debug(n, "visibilityState", document.visibilityState),
      document.visibilityState === "visible")
    ) {
      if ((this.autoRefreshToken && this._startAutoRefresh(), !e))
        if ((await this.initializePromise, this.lock != null))
          await this._acquireLock(this.lockAcquireTimeout, async () => {
            if (document.visibilityState !== "visible") {
              this._debug(
                n,
                "acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting",
              );
              return;
            }
            await this._recoverAndRefresh();
          });
        else {
          if (document.visibilityState !== "visible") {
            this._debug(
              n,
              "visibilityState is no longer visible, skipping recovery",
            );
            return;
          }
          await this._recoverAndRefresh();
        }
    } else
      document.visibilityState === "hidden" &&
        this.autoRefreshToken &&
        this._stopAutoRefresh();
  }
  async _getUrlForProvider(e, n, r) {
    let s = r == null ? void 0 : r.redirectTo,
      i = null,
      o = null,
      l = null;
    this.flowType === "pkce" &&
      (([i, o, l] = await this._getCodeChallengeAndMethod()),
      (s = this._maybeAppendFlowIdToRedirect(s, l)));
    const c = [`provider=${encodeURIComponent(n)}`];
    if (
      (s && c.push(`redirect_to=${encodeURIComponent(s)}`),
      r != null && r.scopes && c.push(`scopes=${encodeURIComponent(r.scopes)}`),
      i != null && o != null)
    ) {
      const u = new URLSearchParams({
        code_challenge: `${encodeURIComponent(i)}`,
        code_challenge_method: `${encodeURIComponent(o)}`,
      });
      c.push(u.toString());
    }
    if (r != null && r.queryParams) {
      const u = new URLSearchParams(r.queryParams);
      c.push(u.toString());
    }
    return (
      r != null &&
        r.skipBrowserRedirect &&
        c.push(`skip_http_redirect=${r.skipBrowserRedirect}`),
      { url: `${e}?${c.join("&")}`, flowId: l }
    );
  }
  _maybeAppendFlowIdToRedirect(e, n) {
    return !e || !n || !this.experimental.appendPkceFlowIdToRedirects
      ? (e ?? void 0)
      : Aw(e, n);
  }
  async _getCodeChallengeAndMethod(e = !1) {
    return Pw(this.storage, this.storageKey, e, (n) =>
      this._debug(
        "#_getCodeChallengeAndMethod()",
        "evicted oldest pending PKCE verifier slot",
        n,
      ),
    );
  }
  async _unenroll(e) {
    try {
      return await this._useSession(async (n) => {
        var r;
        const { data: s, error: i } = n;
        return i
          ? this._returnResult({ data: null, error: i })
          : await $(this.fetch, "DELETE", `${this.url}/factors/${e.factorId}`, {
              headers: this.headers,
              jwt:
                (r = s == null ? void 0 : s.session) === null || r === void 0
                  ? void 0
                  : r.access_token,
            });
      });
    } catch (n) {
      if (P(n)) return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
  async _enroll(e) {
    try {
      return await this._useSession(async (n) => {
        var r, s;
        const { data: i, error: o } = n;
        if (o) return this._returnResult({ data: null, error: o });
        const l = Object.assign(
            { friendly_name: e.friendlyName, factor_type: e.factorType },
            e.factorType === "phone"
              ? { phone: e.phone }
              : e.factorType === "totp"
                ? { issuer: e.issuer }
                : {},
          ),
          { data: c, error: u } = await $(
            this.fetch,
            "POST",
            `${this.url}/factors`,
            {
              body: l,
              headers: this.headers,
              jwt:
                (r = i == null ? void 0 : i.session) === null || r === void 0
                  ? void 0
                  : r.access_token,
            },
          );
        return u
          ? this._returnResult({ data: null, error: u })
          : (e.factorType === "totp" &&
              c.type === "totp" &&
              !((s = c == null ? void 0 : c.totp) === null || s === void 0) &&
              s.qr_code &&
              (c.totp.qr_code = `data:image/svg+xml;utf-8,${c.totp.qr_code}`),
            this._returnResult({ data: c, error: null }));
      });
    } catch (n) {
      if (P(n)) return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
  async _verify(e) {
    const n = async () => {
      try {
        return await this._useSession(async (r) => {
          var s;
          const { data: i, error: o } = r;
          if (o) return this._returnResult({ data: null, error: o });
          const l = Object.assign(
              { challenge_id: e.challengeId },
              "webauthn" in e
                ? {
                    webauthn: Object.assign(Object.assign({}, e.webauthn), {
                      credential_response:
                        e.webauthn.type === "create"
                          ? nh(e.webauthn.credential_response)
                          : rh(e.webauthn.credential_response),
                    }),
                  }
                : { code: e.code },
            ),
            { data: c, error: u } = await $(
              this.fetch,
              "POST",
              `${this.url}/factors/${e.factorId}/verify`,
              {
                body: l,
                headers: this.headers,
                jwt:
                  (s = i == null ? void 0 : i.session) === null || s === void 0
                    ? void 0
                    : s.access_token,
              },
            );
          return u
            ? this._returnResult({ data: null, error: u })
            : (await this._saveSession(
                Object.assign(
                  { expires_at: Math.round(Date.now() / 1e3) + c.expires_in },
                  c,
                ),
              ),
              await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED", c),
              this._returnResult({ data: c, error: u }));
        });
      } catch (r) {
        if (P(r)) return this._returnResult({ data: null, error: r });
        throw r;
      }
    };
    return this.lock != null
      ? this._acquireLock(this.lockAcquireTimeout, n)
      : n();
  }
  async _challenge(e) {
    const n = async () => {
      try {
        return await this._useSession(async (r) => {
          var s;
          const { data: i, error: o } = r;
          if (o) return this._returnResult({ data: null, error: o });
          const l = await $(
            this.fetch,
            "POST",
            `${this.url}/factors/${e.factorId}/challenge`,
            {
              body: e,
              headers: this.headers,
              jwt:
                (s = i == null ? void 0 : i.session) === null || s === void 0
                  ? void 0
                  : s.access_token,
            },
          );
          if (l.error) return l;
          const { data: c } = l;
          if (c.type !== "webauthn") return { data: c, error: null };
          switch (c.webauthn.type) {
            case "create":
              return {
                data: Object.assign(Object.assign({}, c), {
                  webauthn: Object.assign(Object.assign({}, c.webauthn), {
                    credential_options: Object.assign(
                      Object.assign({}, c.webauthn.credential_options),
                      {
                        publicKey: eh(c.webauthn.credential_options.publicKey),
                      },
                    ),
                  }),
                }),
                error: null,
              };
            case "request":
              return {
                data: Object.assign(Object.assign({}, c), {
                  webauthn: Object.assign(Object.assign({}, c.webauthn), {
                    credential_options: Object.assign(
                      Object.assign({}, c.webauthn.credential_options),
                      {
                        publicKey: th(c.webauthn.credential_options.publicKey),
                      },
                    ),
                  }),
                }),
                error: null,
              };
          }
        });
      } catch (r) {
        if (P(r)) return this._returnResult({ data: null, error: r });
        throw r;
      }
    };
    return this.lock != null
      ? this._acquireLock(this.lockAcquireTimeout, n)
      : n();
  }
  async _challengeAndVerify(e) {
    const { data: n, error: r } = await this._challenge({
      factorId: e.factorId,
    });
    return r
      ? this._returnResult({ data: null, error: r })
      : await this._verify({
          factorId: e.factorId,
          challengeId: n.id,
          code: e.code,
        });
  }
  async _listFactors() {
    var e;
    const {
      data: { user: n },
      error: r,
    } = await this.getUser();
    if (r) return { data: null, error: r };
    const s = { all: [], phone: [], totp: [], webauthn: [], recovery_code: [] };
    for (const i of (e = n == null ? void 0 : n.factors) !== null &&
    e !== void 0
      ? e
      : [])
      (s.all.push(i),
        i.status === "verified" &&
          i.factor_type in s &&
          Array.isArray(s[i.factor_type]) &&
          s[i.factor_type].push(i));
    return { data: s, error: null };
  }
  async _getAuthenticatorAssuranceLevel(e) {
    var n, r, s, i;
    if (e)
      try {
        const { payload: g } = Pi(e);
        let y = null;
        g.aal && (y = g.aal);
        let w = y;
        const {
          data: { user: x },
          error: h,
        } = await this.getUser(e);
        if (h) return this._returnResult({ data: null, error: h });
        ((r =
          (n = x == null ? void 0 : x.factors) === null || n === void 0
            ? void 0
            : n.filter((b) => b.status === "verified")) !== null && r !== void 0
          ? r
          : []
        ).length > 0 && (w = "aal2");
        const v = g.amr || [];
        return {
          data: {
            currentLevel: y,
            nextLevel: w,
            currentAuthenticationMethods: v,
          },
          error: null,
        };
      } catch (g) {
        if (P(g)) return this._returnResult({ data: null, error: g });
        throw g;
      }
    const {
      data: { session: o },
      error: l,
    } = await this.getSession();
    if (l) return this._returnResult({ data: null, error: l });
    if (!o)
      return {
        data: {
          currentLevel: null,
          nextLevel: null,
          currentAuthenticationMethods: [],
        },
        error: null,
      };
    const { payload: c } = Pi(o.access_token);
    let u = null;
    c.aal && (u = c.aal);
    let d = u;
    ((i =
      (s = o.user.factors) === null || s === void 0
        ? void 0
        : s.filter((g) => g.status === "verified")) !== null && i !== void 0
      ? i
      : []
    ).length > 0 && (d = "aal2");
    const m = c.amr || [];
    return {
      data: { currentLevel: u, nextLevel: d, currentAuthenticationMethods: m },
      error: null,
    };
  }
  async _getRecoveryCodesStatus() {
    rs(this.experimental);
    try {
      return await this._useSession(async (e) => {
        var n;
        const { data: r, error: s } = e;
        if (s) return this._returnResult({ data: null, error: s });
        const { data: i, error: o } = await $(
          this.fetch,
          "GET",
          `${this.url}/factors/recovery-codes`,
          {
            headers: this.headers,
            jwt:
              (n = r == null ? void 0 : r.session) === null || n === void 0
                ? void 0
                : n.access_token,
          },
        );
        return o
          ? this._returnResult({ data: null, error: o })
          : this._returnResult({ data: i, error: null });
      });
    } catch (e) {
      if (P(e)) return this._returnResult({ data: null, error: e });
      throw e;
    }
  }
  async _generateRecoveryCodes(e) {
    rs(this.experimental);
    try {
      return await this._useSession(async (n) => {
        var r;
        const { data: s, error: i } = n;
        if (i) return this._returnResult({ data: null, error: i });
        const { data: o, error: l } = await $(
          this.fetch,
          "POST",
          `${this.url}/factors/recovery-codes`,
          {
            body:
              e != null && e.friendlyName
                ? { friendly_name: e.friendlyName }
                : void 0,
            headers: this.headers,
            jwt:
              (r = s == null ? void 0 : s.session) === null || r === void 0
                ? void 0
                : r.access_token,
          },
        );
        return l
          ? this._returnResult({ data: null, error: l })
          : this._returnResult({ data: o, error: null });
      });
    } catch (n) {
      if (P(n)) return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
  async _verifyRecoveryCode(e) {
    rs(this.experimental);
    const n = async () => {
      try {
        return await this._useSession(async (r) => {
          var s;
          const { data: i, error: o } = r;
          if (o) return this._returnResult({ data: null, error: o });
          const { data: l, error: c } = await $(
            this.fetch,
            "POST",
            `${this.url}/factors/recovery-codes/verify`,
            {
              body: { code: e.code },
              headers: this.headers,
              jwt:
                (s = i == null ? void 0 : i.session) === null || s === void 0
                  ? void 0
                  : s.access_token,
            },
          );
          if (c) return this._returnResult({ data: null, error: c });
          const u = Object.assign({ expires_at: rm(l.expires_in) }, l);
          return (
            await this._saveSession(u),
            await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED", u),
            this._returnResult({ data: l, error: null })
          );
        });
      } catch (r) {
        if (P(r)) return this._returnResult({ data: null, error: r });
        throw r;
      }
    };
    return this.lock != null
      ? this._acquireLock(this.lockAcquireTimeout, n)
      : n();
  }
  async _regenerateRecoveryCodes() {
    rs(this.experimental);
    try {
      return await this._useSession(async (e) => {
        var n;
        const { data: r, error: s } = e;
        if (s) return this._returnResult({ data: null, error: s });
        const { data: i, error: o } = await $(
          this.fetch,
          "POST",
          `${this.url}/factors/recovery-codes/regenerate`,
          {
            headers: this.headers,
            jwt:
              (n = r == null ? void 0 : r.session) === null || n === void 0
                ? void 0
                : n.access_token,
          },
        );
        return o
          ? this._returnResult({ data: null, error: o })
          : this._returnResult({ data: i, error: null });
      });
    } catch (e) {
      if (P(e)) return this._returnResult({ data: null, error: e });
      throw e;
    }
  }
  async _unenrollRecoveryCodes() {
    rs(this.experimental);
    try {
      return await this._useSession(async (e) => {
        var n;
        const { data: r, error: s } = e;
        if (s) return this._returnResult({ data: null, error: s });
        const { data: i, error: o } = await $(
          this.fetch,
          "DELETE",
          `${this.url}/factors/recovery-codes`,
          {
            headers: this.headers,
            jwt:
              (n = r == null ? void 0 : r.session) === null || n === void 0
                ? void 0
                : n.access_token,
          },
        );
        return o
          ? this._returnResult({ data: null, error: o })
          : this._returnResult({ data: i, error: null });
      });
    } catch (e) {
      if (P(e)) return this._returnResult({ data: null, error: e });
      throw e;
    }
  }
  async _getAuthorizationDetails(e) {
    try {
      return await this._useSession(async (n) => {
        const {
          data: { session: r },
          error: s,
        } = n;
        return s
          ? this._returnResult({ data: null, error: s })
          : r
            ? await $(
                this.fetch,
                "GET",
                `${this.url}/oauth/authorizations/${e}`,
                {
                  headers: this.headers,
                  jwt: r.access_token,
                  xform: (i) => ({ data: i, error: null }),
                },
              )
            : this._returnResult({ data: null, error: new xe() });
      });
    } catch (n) {
      if (P(n)) return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
  async _approveAuthorization(e, n) {
    try {
      return await this._useSession(async (r) => {
        const {
          data: { session: s },
          error: i,
        } = r;
        if (i) return this._returnResult({ data: null, error: i });
        if (!s) return this._returnResult({ data: null, error: new xe() });
        const o = await $(
          this.fetch,
          "POST",
          `${this.url}/oauth/authorizations/${e}/consent`,
          {
            headers: this.headers,
            jwt: s.access_token,
            body: { action: "approve" },
            xform: (l) => ({ data: l, error: null }),
          },
        );
        return (
          o.data &&
            o.data.redirect_url &&
            Se() &&
            !(n != null && n.skipBrowserRedirect) &&
            window.location.assign(o.data.redirect_url),
          o
        );
      });
    } catch (r) {
      if (P(r)) return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  async _denyAuthorization(e, n) {
    try {
      return await this._useSession(async (r) => {
        const {
          data: { session: s },
          error: i,
        } = r;
        if (i) return this._returnResult({ data: null, error: i });
        if (!s) return this._returnResult({ data: null, error: new xe() });
        const o = await $(
          this.fetch,
          "POST",
          `${this.url}/oauth/authorizations/${e}/consent`,
          {
            headers: this.headers,
            jwt: s.access_token,
            body: { action: "deny" },
            xform: (l) => ({ data: l, error: null }),
          },
        );
        return (
          o.data &&
            o.data.redirect_url &&
            Se() &&
            !(n != null && n.skipBrowserRedirect) &&
            window.location.assign(o.data.redirect_url),
          o
        );
      });
    } catch (r) {
      if (P(r)) return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  async _listOAuthGrants() {
    try {
      return await this._useSession(async (e) => {
        const {
          data: { session: n },
          error: r,
        } = e;
        return r
          ? this._returnResult({ data: null, error: r })
          : n
            ? await $(this.fetch, "GET", `${this.url}/user/oauth/grants`, {
                headers: this.headers,
                jwt: n.access_token,
                xform: (s) => ({ data: s, error: null }),
              })
            : this._returnResult({ data: null, error: new xe() });
      });
    } catch (e) {
      if (P(e)) return this._returnResult({ data: null, error: e });
      throw e;
    }
  }
  async _revokeOAuthGrant(e) {
    try {
      return await this._useSession(async (n) => {
        const {
          data: { session: r },
          error: s,
        } = n;
        return s
          ? this._returnResult({ data: null, error: s })
          : r
            ? (await $(this.fetch, "DELETE", `${this.url}/user/oauth/grants`, {
                headers: this.headers,
                jwt: r.access_token,
                query: { client_id: e.clientId },
                noResolveJson: !0,
              }),
              { data: {}, error: null })
            : this._returnResult({ data: null, error: new xe() });
      });
    } catch (n) {
      if (P(n)) return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
  async fetchJwk(e, n = { keys: [] }) {
    let r = n.keys.find((l) => l.kid === e);
    if (r) return r;
    const s = Date.now();
    if (
      ((r = this.jwks.keys.find((l) => l.kid === e)),
      r && this.jwks_cached_at + uw > s)
    )
      return r;
    const { data: i, error: o } = await $(
      this.fetch,
      "GET",
      `${this.url}/.well-known/jwks.json`,
      { headers: this.headers },
    );
    if (o) throw o;
    return !i.keys ||
      i.keys.length === 0 ||
      ((this.jwks = i),
      (this.jwks_cached_at = s),
      (r = i.keys.find((l) => l.kid === e)),
      !r)
      ? null
      : r;
  }
  async getClaims(e, n = {}) {
    try {
      let r = e;
      if (!r) {
        const { data: g, error: y } = await this.getSession();
        if (y || !g.session)
          return this._returnResult({ data: null, error: y });
        r = g.session.access_token;
      }
      const {
        header: s,
        payload: i,
        signature: o,
        raw: { header: l, payload: c },
      } = Pi(r);
      if (!(n != null && n.allowExpired))
        try {
          $w(i.exp);
        } catch (g) {
          throw new Na(
            g instanceof Error ? g.message : "JWT validation failed",
          );
        }
      const u =
        !s.alg ||
        s.alg.startsWith("HS") ||
        !s.kid ||
        !("crypto" in globalThis && "subtle" in globalThis.crypto)
          ? null
          : await this.fetchJwk(
              s.kid,
              n != null && n.keys
                ? { keys: n.keys }
                : n == null
                  ? void 0
                  : n.jwks,
            );
      if (!u) {
        const { error: g } = await this.getUser(r);
        if (g) throw g;
        return { data: { claims: i, header: s, signature: o }, error: null };
      }
      const d = Dw(s.alg),
        f = await crypto.subtle.importKey("jwk", u, d, !0, ["verify"]);
      if (!(await crypto.subtle.verify(d, f, o, vw(`${l}.${c}`))))
        throw new Na("Invalid JWT signature");
      return { data: { claims: i, header: s, signature: o }, error: null };
    } catch (r) {
      if (P(r)) return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  async signInWithPasskey(e) {
    var n, r, s, i;
    try {
      if (!Ra())
        return this._returnResult({
          data: null,
          error: new _t("Browser does not support WebAuthn", null),
        });
      const { data: o, error: l } = await this._startPasskeyAuthentication({
        options: {
          captchaToken:
            (n = e == null ? void 0 : e.options) === null || n === void 0
              ? void 0
              : n.captchaToken,
        },
      });
      if (l || !o) return this._returnResult({ data: null, error: l });
      const c = th(o.options),
        u =
          (s =
            (r = e == null ? void 0 : e.options) === null || r === void 0
              ? void 0
              : r.signal) !== null && s !== void 0
            ? s
            : Wl.createNewAbortSignal(),
        { data: d, error: f } = await um({
          publicKey: c,
          signal: u,
          mediation:
            (i = e == null ? void 0 : e.options) === null || i === void 0
              ? void 0
              : i.mediation,
        });
      if (f || !d)
        return this._returnResult({
          data: null,
          error: f ?? new _t("WebAuthn ceremony failed", null),
        });
      const m = rh(d);
      return this._verifyPasskeyAuthentication({
        challengeId: o.challenge_id,
        credential: m,
      });
    } catch (o) {
      if (P(o)) return this._returnResult({ data: null, error: o });
      throw o;
    }
  }
  async registerPasskey(e) {
    var n, r;
    try {
      if (!Ra())
        return this._returnResult({
          data: null,
          error: new _t("Browser does not support WebAuthn", null),
        });
      const { data: s, error: i } = await this._startPasskeyRegistration();
      if (i || !s) return this._returnResult({ data: null, error: i });
      const o = eh(s.options),
        l =
          (r =
            (n = e == null ? void 0 : e.options) === null || n === void 0
              ? void 0
              : n.signal) !== null && r !== void 0
            ? r
            : Wl.createNewAbortSignal(),
        { data: c, error: u } = await cm({ publicKey: o, signal: l });
      if (u || !c)
        return this._returnResult({
          data: null,
          error: u ?? new _t("WebAuthn ceremony failed", null),
        });
      const d = nh(c);
      return this._verifyPasskeyRegistration({
        challengeId: s.challenge_id,
        credential: d,
      });
    } catch (s) {
      if (P(s)) return this._returnResult({ data: null, error: s });
      throw s;
    }
  }
  async _startPasskeyRegistration() {
    try {
      return await this._useSession(async (e) => {
        const {
          data: { session: n },
          error: r,
        } = e;
        if (r) return this._returnResult({ data: null, error: r });
        if (!n) return this._returnResult({ data: null, error: new xe() });
        const { data: s, error: i } = await $(
          this.fetch,
          "POST",
          `${this.url}/passkeys/registration/options`,
          { headers: this.headers, jwt: n.access_token, body: {} },
        );
        return i
          ? this._returnResult({ data: null, error: i })
          : this._returnResult({ data: s, error: null });
      });
    } catch (e) {
      if (P(e)) return this._returnResult({ data: null, error: e });
      throw e;
    }
  }
  async _verifyPasskeyRegistration(e) {
    try {
      return await this._useSession(async (n) => {
        const {
          data: { session: r },
          error: s,
        } = n;
        if (s) return this._returnResult({ data: null, error: s });
        if (!r) return this._returnResult({ data: null, error: new xe() });
        const { data: i, error: o } = await $(
          this.fetch,
          "POST",
          `${this.url}/passkeys/registration/verify`,
          {
            headers: this.headers,
            jwt: r.access_token,
            body: { challenge_id: e.challengeId, credential: e.credential },
          },
        );
        return o
          ? this._returnResult({ data: null, error: o })
          : this._returnResult({ data: i, error: null });
      });
    } catch (n) {
      if (P(n)) return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
  async _startPasskeyAuthentication(e) {
    var n;
    try {
      const { data: r, error: s } = await $(
        this.fetch,
        "POST",
        `${this.url}/passkeys/authentication/options`,
        {
          headers: this.headers,
          body: {
            gotrue_meta_security: {
              captcha_token:
                (n = e == null ? void 0 : e.options) === null || n === void 0
                  ? void 0
                  : n.captchaToken,
            },
          },
        },
      );
      return s
        ? this._returnResult({ data: null, error: s })
        : this._returnResult({ data: r, error: null });
    } catch (r) {
      if (P(r)) return this._returnResult({ data: null, error: r });
      throw r;
    }
  }
  async _verifyPasskeyAuthentication(e) {
    try {
      const { data: n, error: r } = await $(
        this.fetch,
        "POST",
        `${this.url}/passkeys/authentication/verify`,
        {
          headers: this.headers,
          body: { challenge_id: e.challengeId, credential: e.credential },
          xform: at,
        },
      );
      return r
        ? this._returnResult({ data: null, error: r })
        : (n.session &&
            (await this._saveSession(n.session),
            await this._notifyAllSubscribers("SIGNED_IN", n.session)),
          this._returnResult({ data: n, error: null }));
    } catch (n) {
      if (P(n)) return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
  async _listPasskeys() {
    try {
      return await this._useSession(async (e) => {
        const {
          data: { session: n },
          error: r,
        } = e;
        if (r) return this._returnResult({ data: null, error: r });
        if (!n) return this._returnResult({ data: null, error: new xe() });
        const { data: s, error: i } = await $(
          this.fetch,
          "GET",
          `${this.url}/passkeys`,
          {
            headers: this.headers,
            jwt: n.access_token,
            xform: (o) => ({ data: o, error: null }),
          },
        );
        return i
          ? this._returnResult({ data: null, error: i })
          : this._returnResult({ data: s, error: null });
      });
    } catch (e) {
      if (P(e)) return this._returnResult({ data: null, error: e });
      throw e;
    }
  }
  async _updatePasskey(e) {
    try {
      return await this._useSession(async (n) => {
        const {
          data: { session: r },
          error: s,
        } = n;
        if (s) return this._returnResult({ data: null, error: s });
        if (!r) return this._returnResult({ data: null, error: new xe() });
        const { data: i, error: o } = await $(
          this.fetch,
          "PATCH",
          `${this.url}/passkeys/${e.passkeyId}`,
          {
            headers: this.headers,
            jwt: r.access_token,
            body: { friendly_name: e.friendlyName },
          },
        );
        return o
          ? this._returnResult({ data: null, error: o })
          : this._returnResult({ data: i, error: null });
      });
    } catch (n) {
      if (P(n)) return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
  async _deletePasskey(e) {
    try {
      return await this._useSession(async (n) => {
        const {
          data: { session: r },
          error: s,
        } = n;
        if (s) return this._returnResult({ data: null, error: s });
        if (!r) return this._returnResult({ data: null, error: new xe() });
        const { error: i } = await $(
          this.fetch,
          "DELETE",
          `${this.url}/passkeys/${e.passkeyId}`,
          { headers: this.headers, jwt: r.access_token, noResolveJson: !0 },
        );
        return i
          ? this._returnResult({ data: null, error: i })
          : this._returnResult({ data: null, error: null });
      });
    } catch (n) {
      if (P(n)) return this._returnResult({ data: null, error: n });
      throw n;
    }
  }
}
Ks.nextInstanceID = {};
const i_ = Ks,
  a_ = "2.120.0";
function qs(t) {
  "@babel/helpers - typeof";
  return (
    (qs =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == "function" &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? "symbol"
              : typeof e;
          }),
    qs(t)
  );
}
function o_(t, e) {
  if (qs(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(t, e);
    if (qs(r) != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function l_(t) {
  var e = o_(t, "string");
  return qs(e) == "symbol" ? e : e + "";
}
function c_(t, e, n) {
  return (
    (e = l_(e)) in t
      ? Object.defineProperty(t, e, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (t[e] = n),
    t
  );
}
function ih(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(t);
    (e &&
      (r = r.filter(function (s) {
        return Object.getOwnPropertyDescriptor(t, s).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function te(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2
      ? ih(Object(n), !0).forEach(function (r) {
          c_(t, r, n[r]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n))
        : ih(Object(n)).forEach(function (r) {
            Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(n, r));
          });
  }
  return t;
}
function rr(t) {
  return typeof t == "string" && t.length > 0 ? t : void 0;
}
function u_(t) {
  return typeof t.EdgeRuntime == "object" && t.EdgeRuntime !== null
    ? { platform: "edge-runtime", platformVersion: rr(t.SUPABASE_VERSION) }
    : typeof t.Netlify < "u"
      ? { platform: "netlify-edge" }
      : {};
}
function d_(t) {
  var e;
  const n =
    t == null || (e = t.match(/\bElectron\/([\w.-]+)/)) === null || e === void 0
      ? void 0
      : e[1];
  return n ? { framework: "electron", frameworkVersion: n } : {};
}
function h_(t = globalThis) {
  var e, n, r, s, i;
  const o = rr(
    (e = t.navigator) === null || e === void 0 ? void 0 : e.userAgent,
  );
  if (o === "Cloudflare-Workers") return { platform: "cloudflare-workers" };
  if (typeof t.Deno < "u") {
    var l;
    return te(
      te({}, u_(t)),
      {},
      {
        runtime: "deno",
        runtimeVersion: rr(
          (l = t.Deno.version) === null || l === void 0 ? void 0 : l.deno,
        ),
      },
    );
  }
  if (typeof t.Bun < "u")
    return { runtime: "bun", runtimeVersion: rr(t.Bun.version) };
  if (typeof t.EdgeRuntime == "string")
    return { platform: "vercel-edge-runtime" };
  if (
    ((n = t.navigator) === null || n === void 0 ? void 0 : n.product) ===
    "ReactNative"
  )
    return { framework: "react-native" };
  if (typeof t.document < "u" || typeof t.WorkerGlobalScope < "u")
    return te({ platform: "browser" }, d_(o));
  const c = (r = t.process) === null || r === void 0 ? void 0 : r.versions,
    u = rr(c == null ? void 0 : c.electron);
  return te(
    {
      runtime: "node",
      runtimeVersion:
        (s = rr(
          (i = t.process) === null || i === void 0 ? void 0 : i.version,
        )) === null || s === void 0
          ? void 0
          : s.replace(/^v/, ""),
    },
    u ? { framework: "electron", frameworkVersion: u } : {},
  );
}
function f_(t) {
  return [
    ["platform", t.platform],
    ["platform-version", t.platformVersion],
    ["runtime", t.runtime],
    ["runtime-version", t.runtimeVersion],
    ["framework", t.framework],
    ["framework-version", t.frameworkVersion],
  ]
    .filter(([, e]) => e)
    .map(([e, n]) => `${e}=${n}`);
}
const Zc = "X-Client-Info",
  p_ = { [Zc]: [`supabase-js/${a_}`, ...f_(h_())].join("; ") },
  m_ = { headers: p_ },
  g_ = { schema: "public" },
  y_ = {
    autoRefreshToken: !0,
    persistSession: !0,
    detectSessionInUrl: !0,
    flowType: "implicit",
  },
  v_ = {},
  w_ = { enabled: !1, respectSamplingDecision: !0 };
function __(t) {
  if (!t || typeof t != "string") return null;
  const e = t.split("-");
  if (e.length !== 4) return null;
  const [n, r, s, i] = e;
  if (n.length !== 2 || r.length !== 32 || s.length !== 16 || i.length !== 2)
    return null;
  const o = /^[0-9a-f]+$/i;
  return !o.test(n) ||
    !o.test(r) ||
    !o.test(s) ||
    !o.test(i) ||
    r === "00000000000000000000000000000000" ||
    s === "0000000000000000"
    ? null
    : {
        version: n,
        traceId: r,
        parentId: s,
        traceFlags: i,
        isSampled: (parseInt(i, 16) & 1) === 1,
      };
}
function x_(t, e) {
  if (!t || !e || e.length === 0) return !1;
  let n;
  if (t instanceof URL) n = t;
  else
    try {
      n = new URL(t);
    } catch {
      return !1;
    }
  for (const r of e)
    try {
      if (typeof r == "string") {
        if (b_(n.hostname, r)) return !0;
      } else if (r instanceof RegExp) {
        if (r.test(n.hostname)) return !0;
      } else if (typeof r == "function" && r(n)) return !0;
    } catch {
      continue;
    }
  return !1;
}
function b_(t, e) {
  if (e === t) return !0;
  if (e.startsWith("*.")) {
    const n = e.slice(2);
    if (t.endsWith(n) && (t === n || t.endsWith("." + n))) return !0;
  }
  return !1;
}
function j_(t) {
  const e = [];
  try {
    const n = new URL(t);
    e.push(n.hostname);
  } catch {}
  return (
    e.push("*.supabase.co", "*.supabase.in"),
    e.push("localhost", "127.0.0.1", "[::1]"),
    e
  );
}
const dm = (t) => (t ? (...e) => t(...e) : (...e) => fetch(...e)),
  k_ = () => Headers,
  hm = (t) => t.startsWith("sb_publishable_") || t.startsWith("sb_secret_"),
  S_ = "sb_temp_",
  ah = new Set(),
  E_ = (t) => {
    var e, n;
    if (!t.startsWith("sb_") || hm(t) || t.startsWith(S_)) return;
    const r =
      (e =
        (n = t.match(/^sb_[a-zA-Z0-9]+_/)) === null || n === void 0
          ? void 0
          : n[0]) !== null && e !== void 0
        ? e
        : "unknown";
    ah.has(r) ||
      (ah.add(r),
      console.warn(
        "@supabase/supabase-js: Unrecognized Supabase API key format. The client will proceed and send this key as-is; if you see authentication errors you may need to upgrade @supabase/supabase-js to a version that recognizes this key type.",
      ));
  },
  Do = (t, e, n, r, s, i) => {
    const o = dm(r),
      l = k_(),
      c = (s == null ? void 0 : s.enabled) === !0,
      u = (s == null ? void 0 : s.respectSamplingDecision) !== !1,
      d = c ? j_(e) : null,
      f = !(i != null && i.omitApiKeyAsBearer && hm(t));
    return async (m, g) => {
      const y = await n();
      let w = new l(g == null ? void 0 : g.headers);
      if ((w.has("apikey") || w.set("apikey", t), !w.has("Authorization"))) {
        const x = y ?? (f ? t : null);
        x && w.set("Authorization", `Bearer ${x}`);
      }
      if (d) {
        const x = N_(m, d, u);
        x &&
          (x.traceparent &&
            !w.has("traceparent") &&
            w.set("traceparent", x.traceparent),
          x.tracestate &&
            !w.has("tracestate") &&
            w.set("tracestate", x.tracestate),
          x.baggage && !w.has("baggage") && w.set("baggage", x.baggage));
      }
      return o(m, te(te({}, g), {}, { headers: w }));
    };
  };
let oh = !1,
  lh = !1;
function N_(t, e, n) {
  const r = bv();
  if (!r)
    return (
      oh ||
        ((oh = !0),
        console.warn(
          "@supabase/supabase-js: tracePropagation is enabled but the tracing runtime is not loaded, so trace headers will not be attached. Add `import '@supabase/supabase-js/tracing'` at your application entry point (requires the OpenTelemetry API package to be installed). The CDN/UMD build does not support trace propagation.",
        )),
      null
    );
  if (!x_(typeof t == "string" || t instanceof URL ? t : t.url, e)) return null;
  const s = r();
  if (!s || !s.traceparent) {
    var i;
    if (
      !(s == null || (i = s.carrierKeys) === null || i === void 0) &&
      i.length &&
      !lh
    ) {
      lh = !0;
      const o = s.carrierKeys.includes("sentry-trace")
        ? " Sentry detected: set `propagateTraceparent: true` in Sentry.init() to emit it."
        : " Configure your tracing SDK to emit W3C trace context on outgoing requests.";
      console.warn(
        `@supabase/supabase-js: tracePropagation is enabled and a tracing SDK is active, but its propagator wrote [${s.carrierKeys.join(", ")}] and no W3C traceparent header, so trace headers will not be attached.` +
          o,
      );
    }
    return null;
  }
  if (n) {
    const o = __(s.traceparent);
    if (o && !o.isSampled) return { traceparent: s.traceparent };
  }
  return s;
}
function ch(t) {
  return typeof t == "boolean" ? { enabled: t } : t;
}
function C_(t) {
  return t.endsWith("/") ? t : t + "/";
}
let uh = !1;
function T_(t) {
  uh ||
    typeof t != "object" ||
    t === null ||
    !("schema" in t) ||
    t.schema === void 0 ||
    ((uh = !0),
    console.warn(
      `@supabase/supabase-js: The "schema" option must be nested under "db", e.g. createClient(url, key, { db: { schema: 'myschema' } }). A top-level "schema" is ignored and queries go to the default schema.`,
    ));
}
const Lo = (t) => t.toLowerCase() === Zc.toLowerCase(),
  R_ = new Set([
    "platform",
    "platform-version",
    "platform-architecture",
    "runtime",
    "runtime-version",
    "framework",
    "framework-version",
    "features",
  ]);
function A_(t) {
  return t.replace(/[^\x20-\x7e]|[;%]/gu, (e) =>
    Array.from(
      new TextEncoder().encode(e),
      (n) => "%" + n.toString(16).toUpperCase().padStart(2, "0"),
    ).join(""),
  );
}
function P_(t) {
  const e = new Set();
  for (const n of t.split(";").slice(1)) {
    const r = n.split("=")[0].trim().toLowerCase();
    r && e.add(r);
  }
  return e;
}
function I_(t, e, n) {
  var r, s;
  const i = Object.entries(n);
  if (i.length === 0) return t;
  const o = Object.keys(e ?? {})
      .reverse()
      .find(Lo),
    l = Object.keys(t).reverse().find(Lo);
  let c = String(
    (r =
      (s = o !== void 0 ? (e == null ? void 0 : e[o]) : void 0) !== null &&
      s !== void 0
        ? s
        : l !== void 0
          ? t[l]
          : void 0) !== null && r !== void 0
      ? r
      : "",
  );
  const u = P_(c);
  for (const [f, m] of i) {
    if (!/^[A-Za-z0-9_-]+$/.test(f))
      throw new Error(
        `Invalid global.clientInfo key "${f}": expected only letters, numbers, underscores or hyphens.`,
      );
    if (R_.has(f.toLowerCase()))
      throw new Error(
        `Invalid global.clientInfo key "${f}": this parameter is reserved by the SDK.`,
      );
    if (u.has(f.toLowerCase()))
      throw new Error(
        `Invalid global.clientInfo key "${f}": the X-Client-Info header already has this parameter.`,
      );
    if (typeof m != "string" || m.trim() === "")
      throw new Error(
        `Invalid global.clientInfo value for "${f}": must be a non-empty string.`,
      );
    (u.add(f.toLowerCase()), (c += `; ${f}=${A_(m.trim())}`));
  }
  const d = {};
  for (const [f, m] of Object.entries(t)) Lo(f) || (d[f] = m);
  return ((d[Zc] = c), d);
}
function O_(t, e) {
  var n, r, s, i, o, l, c;
  const { db: u, auth: d, realtime: f, global: m } = t,
    { db: g, auth: y, realtime: w, global: x } = e,
    h = ch(t.tracePropagation),
    p = ch(e.tracePropagation),
    v = {
      db: te(te({}, g), u),
      auth: te(te({}, y), d),
      realtime: te(te({}, w), f),
      storage: {},
      global: te(
        te(te({}, x), m),
        {},
        {
          headers: I_(
            te(
              te(
                {},
                (n = x == null ? void 0 : x.headers) !== null && n !== void 0
                  ? n
                  : {},
              ),
              (r = m == null ? void 0 : m.headers) !== null && r !== void 0
                ? r
                : {},
            ),
            m == null ? void 0 : m.headers,
            (s = m == null ? void 0 : m.clientInfo) !== null && s !== void 0
              ? s
              : {},
          ),
        },
      ),
      tracePropagation: {
        enabled:
          (i =
            (o = h == null ? void 0 : h.enabled) !== null && o !== void 0
              ? o
              : p == null
                ? void 0
                : p.enabled) !== null && i !== void 0
            ? i
            : !1,
        respectSamplingDecision:
          (l =
            (c = h == null ? void 0 : h.respectSamplingDecision) !== null &&
            c !== void 0
              ? c
              : p == null
                ? void 0
                : p.respectSamplingDecision) !== null && l !== void 0
            ? l
            : !0,
      },
      accessToken: async () => "",
    };
  return (
    t.accessToken ? (v.accessToken = t.accessToken) : delete v.accessToken,
    v
  );
}
function $_(t) {
  const e = t == null ? void 0 : t.trim();
  if (!e) throw new Error("supabaseUrl is required.");
  if (!e.match(/^https?:\/\//i))
    throw new Error("Invalid supabaseUrl: Must be a valid HTTP or HTTPS URL.");
  try {
    return new URL(C_(e));
  } catch {
    throw Error("Invalid supabaseUrl: Provided URL is malformed.");
  }
}
var D_ = class extends i_ {
    constructor(t) {
      super(t);
    }
  },
  L_ = class {
    constructor(t, e, n) {
      var r, s;
      ((this.supabaseUrl = t), (this.supabaseKey = e));
      const i = $_(t);
      if (!e) throw new Error("supabaseKey is required.");
      (E_(e),
        T_(n),
        (this.realtimeUrl = new URL("realtime/v1", i)),
        (this.realtimeUrl.protocol = this.realtimeUrl.protocol.replace(
          "http",
          "ws",
        )),
        (this.authUrl = new URL("auth/v1", i)),
        (this.storageUrl = new URL("storage/v1", i)),
        (this.functionsUrl = new URL("functions/v1", i)));
      const o = `sb-${i.hostname.split(".")[0]}-auth-token`,
        l = {
          db: g_,
          realtime: v_,
          auth: te(te({}, y_), {}, { storageKey: o }),
          global: m_,
          tracePropagation: w_,
        },
        c = O_(n ?? {}, l);
      if (
        ((this.settings = c),
        (this.storageKey =
          (r = c.auth.storageKey) !== null && r !== void 0 ? r : ""),
        (this.headers =
          (s = c.global.headers) !== null && s !== void 0 ? s : {}),
        c.accessToken)
      )
        ((this.accessToken = c.accessToken),
          (this.auth = new Proxy(
            {},
            {
              get: (d, f) => {
                throw new Error(
                  `@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(f)} is not possible`,
                );
              },
            },
          )));
      else {
        var u;
        this.auth = this._initSupabaseAuthClient(
          (u = c.auth) !== null && u !== void 0 ? u : {},
          this.headers,
          c.global.fetch,
        );
      }
      ((this.fetch = Do(
        e,
        t,
        this._getSessionToken.bind(this),
        c.global.fetch,
        c.tracePropagation,
      )),
        (this.functionsFetch = Do(
          e,
          t,
          this._getSessionToken.bind(this),
          c.global.fetch,
          c.tracePropagation,
          { omitApiKeyAsBearer: !0 },
        )),
        (this.realtime = this._initRealtimeClient(
          te(
            {
              headers: this.headers,
              accessToken: this._getAccessToken.bind(this),
              fetch: this.fetch,
            },
            c.realtime,
          ),
        )),
        this.accessToken &&
          Promise.resolve(this.accessToken())
            .then((d) => this.realtime.setAuth(d))
            .catch((d) =>
              console.warn("Failed to set initial Realtime auth token:", d),
            ),
        (this.rest = new Lv(new URL("rest/v1", i).href, {
          headers: this.headers,
          schema: c.db.schema,
          fetch: dm(c.global.fetch),
          wrapFetch: (d) =>
            Do(e, t, this._getSessionToken.bind(this), d, c.tracePropagation),
          timeout: c.db.timeout,
          urlLengthLimit: c.db.urlLengthLimit,
          retry: c.db.retry,
        })),
        (this.storage = new rw(
          this.storageUrl.href,
          this.headers,
          this.fetch,
          n == null ? void 0 : n.storage,
        )),
        c.accessToken || this._listenForAuthEvents());
    }
    get functions() {
      return new Ev(this.functionsUrl.href, {
        headers: this.headers,
        customFetch: this.functionsFetch,
      });
    }
    from(t, e) {
      return this.rest.from(t, e);
    }
    schema(t) {
      return this.rest.schema(t);
    }
    getOpenApiSpec() {
      return this.rest.getOpenApiSpec();
    }
    rpc(t, e = {}, n = { head: !1, get: !1, count: void 0 }) {
      return this.rest.rpc(t, e, n);
    }
    channel(t, e = { config: {} }) {
      return this.realtime.channel(t, e);
    }
    getChannels() {
      return this.realtime.getChannels();
    }
    removeChannel(t) {
      return this.realtime.removeChannel(t);
    }
    removeAllChannels() {
      return this.realtime.removeAllChannels();
    }
    async _getSessionToken() {
      var t = this,
        e,
        n;
      if (t.accessToken) return await t.accessToken();
      const { data: r } = await t.auth.getSession();
      return (e =
        (n = r.session) === null || n === void 0 ? void 0 : n.access_token) !==
        null && e !== void 0
        ? e
        : null;
    }
    async _getAccessToken() {
      var t = this,
        e;
      return (e = await t._getSessionToken()) !== null && e !== void 0
        ? e
        : t.supabaseKey;
    }
    _initSupabaseAuthClient(
      {
        autoRefreshToken: t,
        persistSession: e,
        detectSessionInUrl: n,
        storage: r,
        userStorage: s,
        storageKey: i,
        flowType: o,
        lock: l,
        debug: c,
        throwOnError: u,
        experimental: d,
        lockAcquireTimeout: f,
        skipAutoInitialize: m,
      },
      g,
      y,
    ) {
      const w = {
        Authorization: `Bearer ${this.supabaseKey}`,
        apikey: `${this.supabaseKey}`,
      };
      return new D_({
        url: this.authUrl.href,
        headers: te(te({}, w), g),
        storageKey: i,
        autoRefreshToken: t,
        persistSession: e,
        detectSessionInUrl: n,
        storage: r,
        userStorage: s,
        flowType: o,
        lock: l,
        debug: c,
        throwOnError: u,
        experimental: d,
        fetch: y,
        lockAcquireTimeout: f,
        skipAutoInitialize: m,
        hasCustomAuthorizationHeader: Object.keys(this.headers).some(
          (x) => x.toLowerCase() === "authorization",
        ),
      });
    }
    _initRealtimeClient(t) {
      return new E0(
        this.realtimeUrl.href,
        te(
          te({}, t),
          {},
          {
            params: te(
              te({}, { apikey: this.supabaseKey }),
              t == null ? void 0 : t.params,
            ),
          },
        ),
      );
    }
    _listenForAuthEvents() {
      return this.auth.onAuthStateChange((t, e) => {
        this._handleTokenChanged(
          t,
          "CLIENT",
          e == null ? void 0 : e.access_token,
        );
      });
    }
    _handleTokenChanged(t, e, n) {
      (t === "TOKEN_REFRESHED" ||
        t === "SIGNED_IN" ||
        t === "INITIAL_SESSION") &&
      this.changedAccessToken !== n
        ? ((this.changedAccessToken = n), this.realtime.setAuth(n))
        : t === "SIGNED_OUT" &&
          (this.realtime.setAuth(),
          e == "STORAGE" && this.auth.signOut(),
          (this.changedAccessToken = void 0));
    }
  };
const U_ = (t, e, n) => new L_(t, e, n);
function M_() {
  if (typeof window < "u" || globalThis.Deno !== void 0) return !1;
  const t = globalThis.process;
  if (!t) return !1;
  const e = t.version;
  if (e == null) return !1;
  const n = e.match(/^v(\d+)\./);
  return n ? parseInt(n[1], 10) <= 20 : !1;
}
M_() &&
  console.warn(
    "⚠️  Node.js 20 and below are deprecated and will no longer be supported in future versions of @supabase/supabase-js. Please upgrade to Node.js 22 or later. For more information, visit: https://github.com/orgs/supabase/discussions/45715",
  );
const fm = "https://dmfuasjdhbhhrqlnzzvs.supabase.co",
  B_ = "sb_publishable_PQ8X-_R09HM5CCqW6WLSmw_KTxoScRu",
  Vt = U_(fm, B_, {
    auth: {
      persistSession: !0,
      autoRefreshToken: !0,
      detectSessionInUrl: !1,
      storageKey: "sewar-auth",
    },
  }),
  F_ = {
    "sewar:not_authenticated": "انتهت الجلسة أو الرابط غير فعّال",
    "sewar:system_paused": "النظام متوقف مؤقتاً، تواصل مع المدير",
    "sewar:forbidden": "هذه العملية غير مسموحة لك",
    "sewar:not_found": "العملية غير موجودة",
    "sewar:invalid_amount": "المبلغ غير صحيح",
    "sewar:exceeds_balance": "المبلغ أكبر من رصيد الصندوق",
    "sewar:employee_time_forbidden": "وقت العملية يحدده النظام",
    "sewar:future_time": "لا يمكن اختيار وقت في المستقبل",
    "sewar:year_closed": "السنة المالية مقفلة؛ اذكر سبب التعديل الاستثنائي",
    "sewar:edit_window_closed": "انتهت مهلة التعديل؛ التعديل للمدير فقط",
    "sewar:shift_closed": "انتهى الشفت؛ تعديل العمليات النقدية للمدير فقط",
    "sewar:stale_version": "تم تعديل العملية من شخص آخر، أعد التحميل",
    "sewar:already_cancelled": "العملية ملغاة مسبقاً",
    "sewar:reason_required": "اكتب السبب",
    "sewar:invalid_apartment": "اختر الشقة",
    "sewar:invalid_category": "اختر بنداً صحيحاً",
    "sewar:description_required": "اكتب وصف البند",
    "sewar:leave_pending": "عندك طلب لنفس الفترة بانتظار الموافقة",
    "sewar:invoice_required": "اختر: بفاتورة أو بدون فاتورة",
    "sewar:punch_expired": "الكود انتهى؛ امسح الكود الظاهر الحين",
    "sewar:attendance_done": "تم تسجيل الدخول والخروج لهذا الشفت",
    "sewar:attendance_not_in": "لا يوجد دخول مفتوح لهذا الموظف",
    "sewar:kiosk_invalid": "رابط شاشة الحضور غير صالح أو تم إيقافه",
    "sewar:invalid_time": "وقت الدخول والخروج غير منطقي",
    "sewar:description_too_long": "وصف البند طويل (الحد 120 حرفاً)",
    "sewar:lines_required": "أضف بنداً واحداً على الأقل",
    "sewar:opening_balance_exists": "الرصيد الافتتاحي مسجل مسبقاً",
    "sewar:already_reconciled": "تمت موازنة هذه الدفعة",
    "sewar:review_receipts_required": "يوجد فرق؛ راجع الإيصالات ثم أكّد",
    "sewar:already_decided": "تم القرار لهذا البند هذا الشهر",
    "sewar:funding_required": "حدد المصدر وطريقة الدفع",
    "sewar:year_not_ended": "لا يمكن إقفال سنة لم تنتهِ",
    "sewar:invalid_link": "الرابط غير صالح أو تم إيقافه",
    "sewar:name_mismatch": "الاسم غير مطابق للاسم المسجل",
    "sewar:invalid_code": "رمز الإعداد غير صحيح",
    "sewar:setup_closed": "تم إعداد حساب المدير مسبقاً",
    "sewar:weak_password": "كلمة المرور قصيرة (10 أحرف على الأقل)",
    "sewar:bad_request": "البيانات غير مكتملة",
  };
class sr extends Error {
  constructor(e, n, r) {
    (super(n), (this.code = e), (this.hint = r));
  }
}
function J(t) {
  if (t instanceof sr) return t;
  const e = t,
    n = (e == null ? void 0 : e.message) ?? String(t),
    r = n.match(/sewar:[a-z_]+/);
  return r
    ? new sr(r[0], F_[r[0]] ?? n, e == null ? void 0 : e.hint)
    : (e == null ? void 0 : e.code) === "23514"
      ? new sr("check", "البيانات لا تطابق قواعد العملية")
      : /Failed to fetch|NetworkError|network/i.test(n)
        ? new sr("offline", "لا يوجد اتصال بالإنترنت؛ لم يتم الحفظ")
        : new sr("unknown", "حدث خطأ غير متوقع، حاول مرة أخرى");
}
async function I(t, e = {}) {
  if (!navigator.onLine)
    throw new sr("offline", "لا يوجد اتصال بالإنترنت؛ لم يتم الحفظ");
  const { data: n, error: r } = await Vt.rpc(t, e);
  if (r) throw J(r);
  return n;
}
async function z_(t, e) {
  const n = await fetch(`${fm}/functions/v1/${t}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(e),
    }),
    r = await n.json().catch(() => ({}));
  if (!n.ok) throw J({ message: r.error ?? "sewar:server_error" });
  return r;
}
const Qe = () => crypto.randomUUID(),
  pm = "sewar.lang";
function mm() {
  try {
    return localStorage.getItem(pm) === "en" ? "en" : "ar";
  } catch {
    return "ar";
  }
}
function W_(t) {
  try {
    localStorage.setItem(pm, t);
  } catch {}
  location.reload();
}
const Xc = () => mm() === "en",
  dh = {
    سوار: "SEWAR",
    "رصيد الصندوق": "Cash box balance",
    "نقد فعلي": "Actual cash",
    "ر.س": "SAR",
    "حركة الرصيد خلال الشفت": "Balance during this shift",
    "عند استلام الشفت طابِق النقد مع الرصيد · أي عجز؟ اتصل بالمدير":
      "When you take the shift, match the cash with the balance · Any shortage? Call the manager",
    "قبض اليوم": "Today's receipts",
    "توزيع قبض اليوم": "Today's receipts by method",
    كاش: "Cash",
    شبكة: "Card",
    تحويل: "Transfer",
    "نشاط آخر 8 ساعات": "Activity · last 8 hours",
    عمليات: "operations",
    "عمليات سريعة": "Quick actions",
    مصروف: "Expense",
    "بدل إيجار": "Rent refund",
    تصفية: "Hand over cash",
    "عملياتي اليوم": "My operations today",
    "حركة الصندوق": "Cash box activity",
    "لا توجد عمليات بعد": "No operations yet",
    "وقت العملية (اتركه فارغاً = الآن)": "Operation time (leave empty = now)",
    "سبب التعديل الاستثنائي (السنة مقفلة)":
      "Reason for exceptional edit (closed year)",
    "سبب التعديل الاستثنائي (سنة مقفلة)":
      "Reason for exceptional edit (closed year)",
    "قبض جديد": "New receipt",
    "يمكنك اختيار وقت سابق": "You can choose an earlier time",
    "الوقت يُسجل تلقائياً": "Time is recorded automatically",
    "مصدر الإيراد": "Revenue source",
    إيجار: "Rent",
    "مشروبات وأغذية": "Food & beverage",
    يومي: "Daily",
    شهري: "Monthly",
    ملاحظة: "Note",
    "+ إضافة ملاحظة": "+ Add note",
    "جارٍ الحفظ…": "Saving…",
    "حفظ القبض": "Save receipt",
    المصدر: "Source",
    "عهدة الصندوق": "Cash box",
    "حساب المؤسسة": "Company account",
    "كاش من الصندوق": "Cash from the box",
    "تحويل من حساب المؤسسة": "Transfer from company account",
    "لا يؤثر على الصندوق": "Does not affect the cash box",
    "مصروف جديد": "New expense",
    "عهدة الصندوق · كاش": "Cash box · Cash",
    "يُخصم من الصندوق فوراً": "Deducted from the cash box now",
    الرصيد: "Balance",
    البنود: "Items",
    البند: "Item",
    "مثلاً: راتب اسماعيل": "e.g. Ismail salary",
    المبلغ: "Amount",
    "حذف البند": "Remove item",
    "+ بند آخر": "+ Another item",
    الإجمالي: "Total",
    "حفظ المصروف": "Save expense",
    "فيه فاتورة؟": "Is there an invoice?",
    بفاتورة: "With invoice",
    "بدون فاتورة": "No invoice",
    "اختر عشان تقدر تحفظ": "Choose one to save",
    الفاتورة: "Invoice",
    "غير محدد": "Not set",
    "اختر: بفاتورة أو بدون فاتورة": "Choose: with invoice or no invoice",
    "تم حفظ بدل الإيجار": "Rent refund saved",
    "استرداد مبلغ لنزيل": "Refund to a guest",
    "المبلغ المسترد": "Refunded amount",
    "بدل الإيجار بدون ملاحظات": "Rent refund without notes",
    "تم تسجيل التصفية": "Hand-over recorded",
    "تصفية الصندوق": "Hand over cash",
    "تسليم مبلغ للمالك · ليست مصروفاً":
      "Cash given to the owner · not an expense",
    "المتاح في الصندوق": "Available in the box",
    "يبقى بعد التصفية": "Left after hand-over",
    "مبلغ التصفية": "Hand-over amount",
    "كامل الرصيد": "Full balance",
    "المبلغ أكبر من رصيد الصندوق": "Amount is more than the cash box balance",
    "ملاحظة (اختياري)": "Note (optional)",
    "تأكيد التصفية": "Confirm hand-over",
    شفت: "Shift",
    العمليات: "Operations",
    "الرصيد الآن": "Balance now",
    داخل: "In",
    خارج: "Out",
    "حركات الصندوق النقدية فقط في «داخل / خارج»":
      "Only cash box movements count in «In / Out»",
    الفترة: "Period",
    اليوم: "Today",
    "هذا الشهر": "This month",
    الكل: "All",
    قبض: "Receipt",
    مصروفات: "Expenses",
    "اختر اليوم": "Choose day",
    "النقدية مقفلة · التعديل للمدير": "Cash is locked · manager edits only",
    "لا توجد عمليات": "No operations",
    "أدخل إجمالي الجهاز": "Enter the card machine total",
    "مطابق ✓": "Matched ✓",
    مطابق: "Matched",
    "تم تسجيل الفرق وإبلاغ المدير":
      "Difference recorded and the manager was notified",
    "تم تسجيل الفرق": "Difference recorded",
    "موازنة الشبكة": "Card reconciliation",
    "عرض كل الموازنات (المتوقع مقابل الفعلي) ←":
      "All reconciliations (expected vs actual) →",
    "تمت موازنة هذه الدفعة. الدفعة القادمة بعد 4:00 فجراً.":
      "This batch is reconciled. Next batch after 4:00 AM.",
    "تغيّرت عمليات شبكة داخل هذه الدفعة بعد موازنتها؛ أعد الموازنة.":
      "Card operations in this batch changed after reconciliation; reconcile again.",
    "إجمالي جهاز الشبكة": "Card machine total",
    "صورة ورقة الإقفال": "Photo of the closing slip",
    "مرفقة ✓": "Attached ✓",
    "جارٍ الرفع…": "Uploading…",
    "اضغط للتصوير": "Tap to take photo",
    "يوجد فرق": "There is a difference",
    "الجهاز أعلى من المسجّل في سوار": "Machine is higher than recorded in SEWAR",
    "الجهاز أقل من المسجّل في سوار": "Machine is lower than recorded in SEWAR",
    "راجع إيصالات الشبكة وسجّل أو صحّح الناقص من «الحركة»، ثم أكّد.":
      "Check the card slips, add or fix what is missing from «Activity», then confirm.",
    "راجعت الإيصالات وأؤكد الفرق":
      "I checked the slips and confirm the difference",
    "تأكيد مراجعة الإيصالات": "Confirm slips checked",
    "لا يظهر لك إجمالي النظام · عند تأكيد الفرق يصل المدير تنبيه":
      "The system total is hidden from you · the manager is alerted when you confirm a difference",
    "جارٍ التحقق…": "Checking…",
    "تأكيد الموازنة": "Confirm reconciliation",
    "تحقق وسجّل": "Check & save",
    حسابي: "My account",
    المدير: "Manager",
    موظف: "Employee",
    "تسجيل الخروج من هذا الجوال": "Log out from this phone",
    "سيتم إخراجك من كل الأجهزة. متأكد؟":
      "You will be logged out from all devices. Sure?",
    "تم الخروج من كل الأجهزة": "Logged out from all devices",
    "تسجيل الخروج من جميع الأجهزة": "Log out from all devices",
    "سوار · الإصدار 1.0": "SEWAR · version 1.0",
    "الصق الرابط كاملاً كما وصلك": "Paste the full link as you received it",
    "أهلاً بك في سوار": "Welcome to SEWAR",
    الدخول: "Sign in",
    "افتح رابطك الخاص، أو الصقه هنا.":
      "Open your personal link, or paste it here.",
    "رابط الدخول": "Sign-in link",
    متابعة: "Continue",
    "تسجيل الدخول لأول مرة على هذا الجوال": "First sign-in on this phone",
    "اكتب اسمك": "Type your name",
    "كما هو مسجّل في سوار. لا تحتاج كلمة مرور.":
      "Exactly as it is saved in SEWAR (in Arabic if it was saved in Arabic). No password needed.",
    "جارٍ الدخول…": "Signing in…",
    دخول: "Sign in",
    "بعد الدخول: من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية». لو طلب منك التطبيق المثبّت الدخول مرة ثانية، الصق رابطك فيه.":
      "After signing in: from the browser Share menu choose «Add to Home Screen». If the installed app asks you to sign in again, paste your link there.",
    رجوع: "Back",
    "النظام متوقف مؤقتاً": "The system is paused",
    "تواصل مع المدير. البيانات محفوظة.":
      "Contact the manager. Your data is safe.",
    "إعادة المحاولة": "Try again",
    اللوحة: "Dashboard",
    التقارير: "Reports",
    الإدارة: "Admin",
    الرئيسية: "Home",
    الحركة: "Activity",
    "التنقل الرئيسي": "Main navigation",
    "عملية جديدة": "New operation",
    "وش تبي تسجل؟": "What do you want to record?",
    "· مقفلة": "· locked",
    "· بتاريخ سابق": "· backdated",
    "تفاصيل العملية": "Operation details",
    "تم حفظ التعديل": "Changes saved",
    "المبلغ غير صحيح": "Invalid amount",
    إغلاق: "Close",
    الوقت: "Time",
    الشفت: "Shift",
    "طريقة الدفع": "Payment method",
    سجّلها: "Recorded by",
    إلغاء: "Cancel",
    تعديل: "Edit",
    "إلغاء العملية": "Cancel operation",
    "وصف البند": "Item description",
    "حفظ التعديل": "Save changes",
    "سبب الإلغاء (إلزامي)": "Reason for cancelling (required)",
    "مثال: تسجيل مكرر": "e.g. recorded twice",
    "تم إلغاء العملية": "Operation cancelled",
    "تأكيد الإلغاء": "Confirm cancel",
    "سجل التعديلات": "Edit history",
    م: "PM",
    ص: "AM",
    الصباح: "Morning",
    العصر: "Evening",
    الليل: "Night",
    "تصفية للمالك": "Hand-over to owner",
    "تسوية زيادة": "Overage adjustment",
    "تسوية عجز": "Shortage adjustment",
    "رصيد افتتاحي": "Opening balance",
    "اختر الشقة": "Choose apartment",
    الشقة: "Apartment",
    شقة: "Apt",
    "انتهت الجلسة أو الرابط غير فعّال":
      "Session ended or the link is not active",
    "النظام متوقف مؤقتاً، تواصل مع المدير":
      "The system is paused, contact the manager",
    "هذه العملية غير مسموحة لك": "You are not allowed to do this",
    "العملية غير موجودة": "Operation not found",
    "وقت العملية يحدده النظام": "The system sets the operation time",
    "لا يمكن اختيار وقت في المستقبل": "You can't choose a future time",
    "السنة المالية مقفلة؛ اذكر سبب التعديل الاستثنائي":
      "The financial year is closed; give a reason for the exceptional edit",
    "انتهت مهلة التعديل؛ التعديل للمدير فقط":
      "Edit time is over; only the manager can edit",
    "انتهى الشفت؛ تعديل العمليات النقدية للمدير فقط":
      "The shift is over; only the manager can edit cash operations",
    "تم تعديل العملية من شخص آخر، أعد التحميل":
      "Someone else changed this operation, reload",
    "العملية ملغاة مسبقاً": "Operation already cancelled",
    "اكتب السبب": "Write the reason",
    "اختر بنداً صحيحاً": "Choose a valid item",
    "اكتب وصف البند": "Write the item description",
    "وصف البند طويل (الحد 120 حرفاً)":
      "Item description is too long (max 120 characters)",
    "أضف بنداً واحداً على الأقل": "Add at least one item",
    "تمت موازنة هذه الدفعة": "This batch is already reconciled",
    "يوجد فرق؛ راجع الإيصالات ثم أكّد":
      "There is a difference; check the slips then confirm",
    "حدد المصدر وطريقة الدفع": "Choose the source and payment method",
    "الرابط غير صالح أو تم إيقافه": "The link is invalid or was stopped",
    "الاسم غير مطابق للاسم المسجل": "The name does not match the saved name",
    "البيانات غير مكتملة": "Missing information",
    "البيانات لا تطابق قواعد العملية": "The data does not match the rules",
    "لا يوجد اتصال بالإنترنت؛ لم يتم الحفظ":
      "No internet connection; nothing was saved",
    "حدث خطأ غير متوقع، حاول مرة أخرى": "Unexpected error, please try again",
    "المبلغ غير صالح": "Invalid amount",
    تحديث: "Refresh",
    الحضور: "Attendance",
    "رصيد الإجازات المتبقي": "Remaining leave balance",
    "رصيد الإجازات": "Leave balance",
    "الرصيد السابق": "Previous balance",
    المستحق: "Earned",
    المأخوذ: "Taken",
    يوم: "days",
    "الإجازات المأخوذة": "Leave taken",
    "ما فيه إجازات مسجلة": "No leave recorded",
    المجموع: "Total",
    "طلب إجازة": "Request leave",
    طلباتي: "My requests",
    "بانتظار موافقة المدير": "Waiting for manager approval",
    "تمت الموافقة": "Approved",
    مرفوض: "Rejected",
    ألغيته: "Withdrawn",
    "إلغاء الطلب": "Withdraw",
    "إلغاء طلب الإجازة؟": "Withdraw this leave request?",
    من: "From",
    إلى: "To",
    "رفع الطلب": "Send request",
    "تم رفع الطلب للمدير": "Request sent to the manager",
    "عندك طلب لنفس الفترة بانتظار الموافقة":
      "You already have a pending request for these dates",
    أيام: "days",
    "بصمة الحضور": "Attendance check-in",
    "دخول أو خروج · امسح الكود اللي على الكمبيوتر":
      "In or out · scan the code on the computer",
    "وجّه الكاميرا على الكود اللي على الكمبيوتر":
      "Point the camera at the code on the computer",
    "يتسجل دخولك أو خروجك تلقائياً أول ما يقرأ الكود":
      "Your check-in or check-out is saved as soon as the code is read",
    الكاميرا: "Camera",
    "ما قدرنا نفتح الكاميرا. اسمح لسوار باستخدام الكاميرا من الإعدادات، أو افتح كاميرا الجوال ووجّهها على الكود.":
      "Couldn't open the camera. Allow SEWAR to use the camera in Settings, or open the phone camera and point it at the code.",
    تمام: "OK",
    "لما تطلع امسح الكود مرة ثانية لتسجيل الخروج":
      "When you leave, scan the code again to check out",
    "امسح الكود اللي على الكمبيوتر مرة ثانية":
      "Scan the code on the computer again",
    "الكود انتهى؛ امسح الكود الظاهر الحين":
      "The code expired; scan the code on the screen now",
    "تم تسجيل الدخول والخروج لهذا الشفت":
      "Check-in and check-out are already recorded for this shift",
    "عشان تبصم، سجّل دخولك في سوار على هالجوال أول (افتح رابطك الخاص هنا)، وبعدها امسح كود الحضور مرة ثانية.":
      "To check in, first sign in to SEWAR on this phone (open your personal link here), then scan the attendance code again.",
  },
  H_ = [
    [/^أهلاً (.+)$/, (t, e) => `Hi ${e}`],
    [
      /^أخذ (\S+) (?:يوم|أيام) · من (.+) إلى (.+)$/,
      (t, e, n, r) => `${e} days · from ${n} to ${r}`,
    ],
    [
      /^(\S+) يوم في السنة · (\S+) يوم يُضاف أول كل شهر من (.+)$/,
      (t, e, n, r) =>
        `${e} days a year · ${n} days added on the 1st of each month from ${r}`,
    ],
    [/^ملغاة: (.*)$/, (t, e) => `Cancelled: ${e}`],
    [
      /^من (.+) إلى (.+) · (\S+) (?:يوم|أيام)$/,
      (t, e, n, r) => `From ${e} to ${n} · ${r} days`,
    ],
    [
      /^المدة: (\S+) (?:يوم|أيام) · رصيدك الحالي (\S+)$/,
      (t, e, n) => `Duration: ${e} days · your balance ${n}`,
    ],
    [/^تم تسجيل دخولك يا (.+)$/, (t, e) => `You're checked in, ${e}`],
    [/^تم تسجيل خروجك يا (.+)$/, (t, e) => `You're checked out, ${e}`],
    [/^شفت (.+)$/, (t, e) => `${Cr(e)} shift`],
    [/^تم حفظ القبض · (.+) ر\.س$/, (t, e) => `Receipt saved · ${e} SAR`],
    [/^تم حفظ المصروف · (.+) ر\.س$/, (t, e) => `Expense saved · ${e} SAR`],
    [/^حفظ القبض · (.+) ر\.س$/, (t, e) => `Save receipt · ${e} SAR`],
    [/^تأكيد التصفية · (.+) ر\.س$/, (t, e) => `Confirm hand-over · ${e} SAR`],
    [
      /^حفظ البدل(.*)$/,
      (t, e) =>
        "Save refund" + e.replace(/شقة/g, "Apt").replace(/ر\.س/g, "SAR"),
    ],
    [/^شقة (.+) · (يومي|شهري)$/, (t, e, n) => `Apt ${e} · ${Cr(n)}`],
    [/^إيجار (يومي|شهري) · (.*)$/, (t, e, n) => `${Cr(e)} rent · ${n}`],
    [/^بدل إيجار · (.*)$/, (t, e) => `Rent refund · ${e}`],
    [/^مصروف · (.*)$/, (t, e) => `Expense · ${e.replace(/،/g, ",")}`],
    [/^دفعة (.+) · 4:00 ← 4:00$/, (t, e) => `Batch ${e} · 4:00 → 4:00`],
    [/^سجل التعديلات \((\d+)\)$/, (t, e) => `Edit history (${e})`],
    [/^مبلغ (.*)$/, (t, e) => `Amount ${e}`],
    [/^(\d+) عمليات$/, (t, e) => `${e} operations`],
  ],
  Zi = /[؀-ۿ]/;
function Cr(t) {
  if (!Zi.test(t)) return t;
  const e = t.trim();
  if (dh[e] !== void 0) return t.replace(e, dh[e]);
  for (const [n, r] of H_) {
    const s = e.match(n);
    if (s) return t.replace(e, r(...s));
  }
  return t;
}
const gm = ["placeholder", "aria-label", "title", "alt"];
function us(t) {
  if (t.nodeType === Node.TEXT_NODE) {
    const n = t.nodeValue ?? "";
    if (Zi.test(n)) {
      const r = Cr(n);
      r !== n && (t.nodeValue = r);
    }
    return;
  }
  if (t.nodeType !== Node.ELEMENT_NODE) return;
  const e = t;
  if (!(
    e.tagName === "SCRIPT" ||
    e.tagName === "STYLE" ||
    e.tagName === "TEXTAREA"
  )) {
    for (const n of gm) {
      const r = e.getAttribute(n);
      if (r && Zi.test(r)) {
        const s = Cr(r);
        s !== r && e.setAttribute(n, s);
      }
    }
    (e.tagName === "OPTION" && e.textContent && Zi.test(e.textContent),
      e.childNodes.forEach(us));
  }
}
function V_() {
  const t = Xc();
  if (
    ((document.documentElement.lang = t ? "en" : "ar"),
    (document.documentElement.dir = t ? "ltr" : "rtl"),
    !t)
  )
    return;
  ((document.title = "SEWAR"),
    us(document.body),
    new MutationObserver((n) => {
      for (const r of n)
        r.type === "characterData" || r.type === "attributes"
          ? us(r.target)
          : r.addedNodes.forEach(us);
    }).observe(document.body, {
      subtree: !0,
      childList: !0,
      characterData: !0,
      attributes: !0,
      attributeFilter: gm,
    }));
  const e = window.confirm.bind(window);
  window.confirm = (n) => e(n && Cr(n));
}
const K_ = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
  q_ = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }),
  F = (t) => K_.format(Number(t ?? 0)),
  hh = (t) => q_.format(Number(t ?? 0)),
  eu = "Asia/Riyadh";
function ym(t) {
  const e = new Date(t),
    n = new Intl.DateTimeFormat("en-GB", {
      timeZone: eu,
      hour: "numeric",
      minute: "2-digit",
      hour12: !0,
    }).format(e),
    [r, s] = n.split(" ");
  return { hm: r, ap: /pm/i.test(s ?? "") ? "م" : "ص" };
}
function Lr(t) {
  return new Intl.DateTimeFormat(
    Xc() ? "en-GB" : "ar-SA-u-ca-gregory-nu-latn",
    { timeZone: eu, day: "numeric", month: "long" },
  ).format(new Date(t));
}
function jt(t = new Date()) {
  const e = new Intl.DateTimeFormat("en-CA", {
    timeZone: eu,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: !1,
  })
    .formatToParts(t)
    .reduce((n, r) => ((n[r.type] = r.value), n), {});
  return {
    date: `${e.year}-${e.month}-${e.day}`,
    hour: Number(e.hour) % 24,
    minute: Number(e.minute),
  };
}
function vm(t = new Date()) {
  const { hour: e, minute: n } = jt(t),
    r = e >= 16 ? 16 : e >= 8 ? 8 : 0;
  return (
    t.getTime() -
    ((e - r) * 60 + n) * 6e4 -
    t.getSeconds() * 1e3 -
    t.getMilliseconds()
  );
}
const Za = { morning: "الصباح", evening: "العصر", night: "الليل" },
  tu = { cash: "كاش", card: "شبكة", transfer: "تحويل" };
function Ke(t) {
  const e = t
    .replace(/[٠-٩]/g, (r) => String(r.charCodeAt(0) - 1632))
    .replace(/[۰-۹]/g, (r) => String(r.charCodeAt(0) - 1776))
    .replace(/٫/g, ".")
    .replace(/[,٬\s]/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(e)) return null;
  const n = Number(e);
  return n > 0 ? n : null;
}
function nu(t) {
  switch (t.kind) {
    case "receipt":
      return t.revenue_source === "rent"
        ? `إيجار ${t.rent_type === "monthly" ? "شهري" : "يومي"} · ${t.apartment_number ?? ""}`
        : "مشروبات وأغذية";
    case "expense":
      return t.is_rent_allowance
        ? `بدل إيجار · ${t.apartment_number ?? ""}`
        : "مصروف · " +
            (t.lines ?? [])
              .filter((e) => e.status === "active")
              .map((e) => e.category)
              .join("، ");
    case "liquidation":
      return "تصفية للمالك";
    case "custody_adjustment":
      return t.adjustment_direction === "overage" ? "تسوية زيادة" : "تسوية عجز";
    case "opening_balance":
      return "رصيد افتتاحي";
    case "cash_topup":
      return "تغذية صندوق";
  }
  return "";
}
function wm(t) {
  const e = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", {
    timeZone: "UTC",
    year: "numeric",
    month: "numeric",
  })
    .formatToParts(new Date(t + "T12:00:00Z"))
    .reduce((n, r) => ((n[r.type] = r.value), n), {});
  return `${e.year}-${String(e.month).padStart(2, "0")}`;
}
function G_() {
  const [t, e] = j.useState(location.pathname);
  return (
    j.useEffect(() => {
      const n = () => e(location.pathname);
      return (
        addEventListener("popstate", n),
        () => removeEventListener("popstate", n)
      );
    }, []),
    t
  );
}
function Q(t, e = !1) {
  (e ? history.replaceState(null, "", t) : history.pushState(null, "", t),
    dispatchEvent(new PopStateEvent("popstate")),
    scrollTo(0, 0));
}
function oe(t = "/") {
  history.length > 1 ? history.back() : Q(t, !0);
}
const _m = j.createContext(() => {});
function J_({ children: t }) {
  const [e, n] = j.useState(null);
  return (
    j.useEffect(() => {
      if (!e) return;
      const r = setTimeout(() => n(null), 3200);
      return () => clearTimeout(r);
    }, [e]),
    a.jsxs(_m.Provider, {
      value: n,
      children: [
        t,
        e &&
          a.jsx("div", {
            role: "status",
            className: "toast" + (e.bad ? " bad" : ""),
            children: e.text,
          }),
      ],
    })
  );
}
const ye = () => j.useContext(_m),
  Q_ = {
    back: a.jsx("path", { d: "M9 6l6 6-6 6" }),
    chev: a.jsx("path", { d: "M15 6l-6 6 6 6" }),
    plus: a.jsx("path", { d: "M12 5v14M5 12h14" }),
    home: a.jsx("path", { d: "M4 11l8-6 8 6v9H4z" }),
    list: a.jsx("path", { d: "M5 7h14M5 12h14M5 17h9" }),
    card: a.jsxs(a.Fragment, {
      children: [
        a.jsx("rect", { x: "3", y: "5", width: "18", height: "14", rx: "3" }),
        a.jsx("path", { d: "M3 10h18M7 15h4" }),
      ],
    }),
    user: a.jsxs(a.Fragment, {
      children: [
        a.jsx("circle", { cx: "12", cy: "8", r: "4" }),
        a.jsx("path", { d: "M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" }),
      ],
    }),
    users: a.jsxs(a.Fragment, {
      children: [
        a.jsx("circle", { cx: "9", cy: "8", r: "3.5" }),
        a.jsx("path", {
          d: "M3 20c1-3.5 3.5-5 6-5s5 1.5 6 5M16 11a3 3 0 1 0 0-6M18 20c-.4-2-1.4-3.4-2.8-4.2",
        }),
      ],
    }),
    chart: a.jsx("path", { d: "M5 20V10M12 20V4M19 20v-7" }),
    doc: a.jsxs(a.Fragment, {
      children: [
        a.jsx("path", { d: "M6 3h9l4 4v14H6z" }),
        a.jsx("path", { d: "M9 12h7M9 16h5" }),
      ],
    }),
    receipt: a.jsxs(a.Fragment, {
      children: [
        a.jsx("path", { d: "M6 3h12v18l-3-2-3 2-3-2-3 2z" }),
        a.jsx("path", { d: "M9 8h6M9 12h6" }),
      ],
    }),
    house: a.jsxs(a.Fragment, {
      children: [
        a.jsx("path", { d: "M3 11l9-7 9 7" }),
        a.jsx("path", { d: "M5 10v10h14V10" }),
      ],
    }),
    down: a.jsx("path", { d: "M12 4v12M7 11l5 5 5-5M5 20h14" }),
    up: a.jsx("path", { d: "M12 19V5M6 11l6-6 6 6" }),
    arrowDown: a.jsx("path", { d: "M12 5v14M6 13l6 6 6-6" }),
    lock: a.jsxs(a.Fragment, {
      children: [
        a.jsx("rect", { x: "5", y: "11", width: "14", height: "9", rx: "2" }),
        a.jsx("path", { d: "M8 11V8a4 4 0 0 1 8 0v3" }),
      ],
    }),
    check: a.jsx("path", { d: "M5 12l5 5 9-10" }),
    camera: a.jsxs(a.Fragment, {
      children: [
        a.jsx("path", { d: "M4 8h3l2-3h6l2 3h3v11H4z" }),
        a.jsx("circle", { cx: "12", cy: "13", r: "3.5" }),
      ],
    }),
    balance: a.jsx("path", { d: "M12 4v16M6 7h12M6 7l-3 6h6zM18 7l-3 6h6z" }),
    x: a.jsx("path", { d: "M6 6l12 12M18 6L6 18" }),
    info: a.jsxs(a.Fragment, {
      children: [
        a.jsx("circle", { cx: "12", cy: "12", r: "9" }),
        a.jsx("path", { d: "M12 11v5M12 8h.01" }),
      ],
    }),
    bell: a.jsxs(a.Fragment, {
      children: [
        a.jsx("path", { d: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4z" }),
        a.jsx("path", { d: "M10 20a2 2 0 0 0 4 0" }),
      ],
    }),
    ban: a.jsxs(a.Fragment, {
      children: [
        a.jsx("circle", { cx: "12", cy: "12", r: "8" }),
        a.jsx("path", { d: "M6.5 17.5l11-11" }),
      ],
    }),
    logout: a.jsx("path", { d: "M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10" }),
  };
function K({ n: t, size: e = 20, color: n = "currentColor", w: r = 1.8 }) {
  return a.jsx("svg", {
    "aria-hidden": "true",
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: n,
    strokeWidth: r,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    children: Q_[t],
  });
}
const C = ({ children: t, className: e, style: n }) =>
  a.jsx("bdi", { className: "n" + (e ? " " + e : ""), style: n, children: t });
function Y_({ v: t, size: e, sign: n, cur: r = !0, style: s }) {
  const i = n ? (t > 0 ? "+" : t < 0 ? "−" : "") + F(Math.abs(t)) : F(t);
  return a.jsxs("span", {
    style: { display: "inline-flex", alignItems: "baseline", gap: 6, ...s },
    children: [
      a.jsx(C, { style: e ? { fontSize: e } : void 0, children: i }),
      r &&
        a.jsx("span", {
          style: { fontSize: Math.max(11, (e ?? 15) * 0.34), opacity: 0.75 },
          children: "ر.س",
        }),
    ],
  });
}
function Xa() {
  const t = mm() === "en";
  return a.jsx("button", {
    className: "iconbtn",
    translate: "no",
    "aria-label": t ? "العربية" : "English",
    onClick: () => W_(t ? "ar" : "en"),
    style: {
      fontSize: t ? 15 : 13,
      fontWeight: 600,
      color: "var(--teal)",
      fontFamily: t ? "inherit" : "system-ui, sans-serif",
    },
    children: t ? "ع" : "EN",
  });
}
function ve({ title: t, sub: e, onBack: n, right: r }) {
  return a.jsxs("header", {
    className: "topbar",
    children: [
      n
        ? a.jsx("button", {
            className: "iconbtn",
            "aria-label": "رجوع",
            onClick: n,
            children: a.jsx("span", {
              className: "flip-ltr",
              style: { display: "flex" },
              children: a.jsx(K, { n: "back", size: 18 }),
            }),
          })
        : a.jsx("span", { className: "spacer44" }),
      a.jsxs("div", {
        className: "t",
        children: [
          a.jsx("h1", { children: t }),
          e && a.jsx("span", { className: "tiny", children: e }),
        ],
      }),
      r ?? a.jsx(Xa, {}),
    ],
  });
}
function Zt({ value: t, options: e, onChange: n, label: r }) {
  return a.jsx("div", {
    role: "group",
    "aria-label": r,
    className: "seg",
    children: e.map(([s, i]) =>
      a.jsx(
        "button",
        { "aria-pressed": s === t, onClick: () => n(s), children: i },
        s,
      ),
    ),
  });
}
function si({ value: t, onChange: e, label: n = "المبلغ", autoFocus: r }) {
  return a.jsxs("div", {
    className: "card amount",
    children: [
      a.jsx("label", { htmlFor: "amt", className: "sub", children: n }),
      a.jsxs("div", {
        className: "row",
        style: { alignItems: "baseline", justifyContent: "center" },
        children: [
          a.jsx("input", {
            id: "amt",
            inputMode: "decimal",
            autoComplete: "off",
            placeholder: "0.00",
            value: t,
            autoFocus: r,
            onChange: (s) => e(s.target.value),
          }),
          a.jsx("span", { className: "sub", children: "ر.س" }),
        ],
      }),
      a.jsx("span", { className: "line" }),
    ],
  });
}
function xm({ apartments: t, value: e, onChange: n }) {
  const r = [...new Set(t.map((l) => l.floor))].sort(),
    s = t.find((l) => l.id === e),
    [i, o] = j.useState((s == null ? void 0 : s.floor) ?? r[0] ?? 1);
  return a.jsxs("section", {
    className: "card",
    style: { display: "flex", flexDirection: "column", gap: 12, padding: 14 },
    children: [
      a.jsxs("div", {
        className: "between",
        children: [
          a.jsxs("span", {
            className: "h2",
            children: [
              "الشقة ",
              s &&
                a.jsx("span", {
                  className: "tag info",
                  style: { marginInlineStart: 6 },
                  children: s.number,
                }),
            ],
          }),
          a.jsx("div", {
            role: "tablist",
            "aria-label": "الأدوار",
            className: "floors",
            children: r.map((l) =>
              a.jsx(
                "button",
                {
                  role: "tab",
                  "aria-selected": l === i,
                  "aria-label": `الدور ${l}`,
                  onClick: () => o(l),
                  children: l,
                },
                l,
              ),
            ),
          }),
        ],
      }),
      a.jsx("div", {
        className: "apts",
        children: t
          .filter((l) => l.floor === i && l.is_active)
          .map((l) =>
            a.jsx(
              "button",
              {
                "aria-pressed": l.id === e,
                onClick: () => n(l.id),
                children: l.number,
              },
              l.id,
            ),
          ),
      }),
    ],
  });
}
function Ye({ onClose: t, children: e, label: n }) {
  return (
    j.useEffect(() => {
      const r = (s) => s.key === "Escape" && t();
      return (
        addEventListener("keydown", r),
        () => removeEventListener("keydown", r)
      );
    }, [t]),
    a.jsx("div", {
      className: "sheet-bg",
      onClick: t,
      children: a.jsxs("div", {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": n,
        className: "sheet",
        onClick: (r) => r.stopPropagation(),
        children: [a.jsx("span", { className: "grab" }), e],
      }),
    })
  );
}
function Gs({ on: t, onChange: e, label: n }) {
  return a.jsx("button", {
    role: "switch",
    "aria-checked": t,
    "aria-label": n,
    className: "switch",
    onClick: () => e(!t),
    children: a.jsx("span", {}),
  });
}
function ke() {
  return a.jsxs("div", {
    style: { display: "flex", flexDirection: "column", gap: 12 },
    children: [
      a.jsx("div", { className: "skeleton", style: { height: 160 } }),
      a.jsx("div", { className: "skeleton", style: { height: 90 } }),
      a.jsx("div", { className: "skeleton", style: { height: 220 } }),
    ],
  });
}
function ru({ sub: t }) {
  return a.jsxs("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 10,
    },
    children: [
      a.jsx("img", {
        src: "/logo.png",
        alt: "سوار",
        width: 72,
        height: 99,
        style: { objectFit: "contain" },
      }),
      t && a.jsx("span", { className: "sub", children: t }),
    ],
  });
}
function Z_({ onLink: t, punch: e }) {
  const [n, r] = j.useState(""),
    [s, i] = j.useState(""),
    o = () => {
      const l = n.trim().match(/\/kiosk\?k=([A-Za-z0-9_-]{20,})/);
      if (l) {
        try {
          localStorage.setItem("sewar.kiosk", l[1]);
        } catch {}
        location.replace("/kiosk");
        return;
      }
      const c =
        n.trim().match(/\/l\/([A-Za-z0-9_-]{20,})/) ??
        n.trim().match(/^([A-Za-z0-9_-]{20,})$/);
      if (!c) {
        i("الصق الرابط كاملاً كما وصلك");
        return;
      }
      t(c[1]);
    };
  return a.jsxs("main", {
    className: "app center",
    children: [
      a.jsx("div", {
        style: { position: "absolute", top: 18, insetInlineEnd: 16 },
        children: a.jsx(Xa, {}),
      }),
      a.jsx(ru, { sub: "أهلاً بك في سوار" }),
      e &&
        a.jsx("div", {
          className: "banner bad",
          style: { width: "100%", boxSizing: "border-box" },
          children:
            "عشان تبصم، سجّل دخولك في سوار على هالجوال أول (افتح رابطك الخاص هنا)، وبعدها امسح كود الحضور مرة ثانية.",
        }),
      a.jsxs("div", {
        className: "card",
        style: {
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          textAlign: "start",
        },
        children: [
          a.jsx("span", { className: "h2", children: "الدخول" }),
          a.jsx("span", {
            className: "sub",
            children: "افتح رابطك الخاص، أو الصقه هنا.",
          }),
          a.jsx("input", {
            className: "input",
            dir: "ltr",
            placeholder: "https://…/l/…",
            value: n,
            onChange: (l) => {
              (r(l.target.value), i(""));
            },
            "aria-label": "رابط الدخول",
          }),
          s && a.jsx("span", { className: "tag bad", children: s }),
          a.jsx("button", {
            className: "btn sm",
            onClick: o,
            children: "متابعة",
          }),
        ],
      }),
    ],
  });
}
function X_({ token: t, onDone: e }) {
  const [n, r] = j.useState(""),
    [s, i] = j.useState(!1),
    [o, l] = j.useState("");
  async function c() {
    (i(!0), l(""));
    try {
      const u = await z_("staff-link", { token: t, name: n }),
        { error: d } = await Vt.auth.setSession({
          access_token: u.access_token,
          refresh_token: u.refresh_token,
        });
      if (d) throw d;
      e();
    } catch (u) {
      l(J(u).message);
    } finally {
      i(!1);
    }
  }
  return a.jsxs("main", {
    className: "app center",
    children: [
      a.jsx("div", {
        style: { position: "absolute", top: 18, insetInlineEnd: 16 },
        children: a.jsx(Xa, {}),
      }),
      a.jsx(ru, { sub: "تسجيل الدخول لأول مرة على هذا الجوال" }),
      a.jsxs("div", {
        className: "card",
        style: {
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 12,
          textAlign: "start",
        },
        children: [
          a.jsx("label", {
            htmlFor: "nm",
            className: "h2",
            children: "اكتب اسمك",
          }),
          a.jsx("span", {
            className: "sub",
            children: "كما هو مسجّل في سوار. لا تحتاج كلمة مرور.",
          }),
          a.jsx("input", {
            id: "nm",
            className: "input",
            autoFocus: !0,
            value: n,
            onChange: (u) => r(u.target.value),
            onKeyDown: (u) => u.key === "Enter" && n.trim() && c(),
          }),
          o && a.jsx("span", { className: "tag bad", children: o }),
          a.jsx("button", {
            className: "btn sm",
            disabled: s || !n.trim(),
            onClick: c,
            children: s ? "جارٍ الدخول…" : "دخول",
          }),
        ],
      }),
      a.jsx("span", {
        className: "tiny",
        style: { padding: "0 20px" },
        children:
          "بعد الدخول: من قائمة المتصفح اختر «إضافة إلى الشاشة الرئيسية». لو طلب منك التطبيق المثبّت الدخول مرة ثانية، الصق رابطك فيه.",
      }),
    ],
  });
}
function ex({ onRetry: t }) {
  return a.jsxs("main", {
    className: "app center",
    children: [
      a.jsx(ru, {}),
      a.jsx("span", { className: "h2", children: "النظام متوقف مؤقتاً" }),
      a.jsx("span", {
        className: "sub",
        children: "تواصل مع المدير. البيانات محفوظة.",
      }),
      a.jsx("button", {
        className: "btn ghost sm",
        style: { maxWidth: 220 },
        onClick: t,
        children: "إعادة المحاولة",
      }),
    ],
  });
}
function bm(t) {
  return t.status === "cancelled"
    ? "off"
    : t.kind === "receipt" ||
        t.kind === "opening_balance" ||
        t.kind === "cash_topup" ||
        (t.kind === "custody_adjustment" &&
          t.adjustment_direction === "overage")
      ? "in"
      : t.kind === "expense" ||
          (t.kind === "custody_adjustment" &&
            t.adjustment_direction === "shortage")
        ? "out"
        : "neutral";
}
const tx = {
  in: ["up", "var(--cash)"],
  out: ["arrowDown", "var(--coral)"],
  neutral: ["down", "var(--teal)"],
  off: ["ban", "var(--dim)"],
};
function jm(t) {
  const e = bm(t);
  return t.kind === "custody_adjustment"
    ? t.adjustment_direction === "overage"
      ? t.amount
      : -t.amount
    : e === "in" || (e === "off" && t.kind === "receipt")
      ? t.amount
      : -t.amount;
}
function km({ t, locked: e, onOpen: n }) {
  const r = bm(t),
    [s, i] =
      t.kind === "custody_adjustment" && r !== "off"
        ? ["balance", "var(--teal)"]
        : tx[r],
    o = ym(t.occurred_at),
    l = t.payment_method ? tu[t.payment_method] : "",
    c = jm(t);
  return a.jsxs("button", {
    className: "item",
    onClick: n,
    children: [
      a.jsx("span", {
        className: "ic " + (t.kind === "custody_adjustment" ? "neutral" : r),
        children: a.jsx(K, { n: s, size: 18, color: i }),
      }),
      a.jsxs("span", {
        className: "grow",
        style: { display: "flex", flexDirection: "column", gap: 3 },
        children: [
          a.jsx("span", {
            className: t.status === "cancelled" ? "strike" : "",
            style: { fontSize: 14 },
            children: nu(t),
          }),
          t.status === "cancelled"
            ? a.jsxs("span", {
                className: "tag bad",
                children: ["ملغاة · ", t.cancel_reason],
              })
            : a.jsxs("span", {
                className: "sub",
                children: [
                  t.created_by_name_snapshot,
                  " · ",
                  a.jsx(C, { children: o.hm }),
                  " ",
                  o.ap,
                  l && t.kind === "receipt" ? " · " + l : "",
                  e ? " · مقفلة" : "",
                  t.is_backdated ? " · بتاريخ سابق" : "",
                ],
              }),
        ],
      }),
      a.jsx(C, {
        className:
          t.status === "cancelled" ? "strike" : c > 0 ? "amt-in" : "amt-out",
        style: { fontSize: 15 },
        children: (c > 0 ? "+" : "−") + F(Math.abs(c)),
      }),
    ],
  });
}
function fh(t) {
  const e = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Riyadh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: !1,
  })
    .formatToParts(new Date(t))
    .reduce((n, r) => ((n[r.type] = r.value), n), {});
  return `${e.year}-${e.month}-${e.day}T${e.hour === "24" ? "00" : e.hour}:${e.minute}`;
}
function Sm({ id: t, role: e, onClose: n, onChanged: r }) {
  var fe;
  const s = ye(),
    [i, o] = j.useState(null),
    [l, c] = j.useState("view"),
    [u, d] = j.useState(""),
    [f, m] = j.useState("cash"),
    [g, y] = j.useState({}),
    [w, x] = j.useState({}),
    [h, p] = j.useState(""),
    [v, b] = j.useState(""),
    [_, k] = j.useState(""),
    [S, E] = j.useState(!1),
    [R, A] = j.useState(!1),
    [N, D] = j.useState(null),
    B = () =>
      I("sewar_transaction_detail", { p_id: t })
        .then((M) => {
          (o(M),
            d(String(M.amount)),
            m(M.payment_method ?? "cash"),
            y(
              Object.fromEntries(
                (M.lines ?? []).map((X) => [X.id, String(X.amount)]),
              ),
            ),
            x(
              Object.fromEntries(
                (M.lines ?? []).map((X) => [X.id, X.category]),
              ),
            ),
            b(fh(M.occurred_at)),
            D(M.has_invoice ?? null));
        })
        .catch((M) => {
          (s({ text: J(M).message, bad: !0 }), n());
        });
  if (
    (j.useEffect(() => {
      B();
    }, [t]),
    !i)
  )
    return a.jsx(Ye, {
      onClose: n,
      label: "تفاصيل العملية",
      children: a.jsx("div", { className: "skeleton", style: { height: 200 } }),
    });
  const le = i.status === "active",
    W = i.kind !== "expense",
    q = e === "manager" && _.trim() ? { p_exceptional_reason: _.trim() } : {},
    Y =
      e === "manager" && ["receipt", "expense", "liquidation"].includes(i.kind),
    O =
      Y && v && v !== fh(i.occurred_at)
        ? new Date(v + ":00+03:00").toISOString()
        : null;
  async function U(M, X) {
    A(!0);
    try {
      (await M(), s({ text: X }), r(), n());
    } catch (Ot) {
      const Te = J(Ot);
      (Te.code === "sewar:year_closed" && e === "manager" && E(!0),
        s({ text: Te.message, bad: !0 }));
    } finally {
      A(!1);
    }
  }
  async function H() {
    if (!i) return;
    if (i.kind === "expense") {
      await U(async () => {
        let Ot = i.version;
        for (const ft of (i.lines ?? []).filter(
          (Gn) => Gn.status === "active",
        )) {
          const Gn = Ke(g[ft.id] ?? "");
          if (Gn === null) throw new Error("sewar:invalid_amount");
          const so = (w[ft.id] ?? "").trim().replace(/\s+/g, " ");
          if (!i.is_rent_allowance && !so)
            throw new Error("sewar:description_required");
          const du = !i.is_rent_allowance && so !== ft.category;
          (Gn !== Number(ft.amount) || du) &&
            (Ot = await I("sewar_update_expense_line", {
              p_line_id: ft.id,
              p_expected_version: Ot,
              ...(Gn !== Number(ft.amount) ? { p_amount: Gn } : {}),
              ...(du ? { p_description: so } : {}),
              ...q,
            }));
        }
        const Te = {};
        (i.payment_method !== f &&
          !i.is_rent_allowance &&
          (Te.payment_method = f),
          O && (Te.occurred_at = O),
          !i.is_rent_allowance &&
            N !== null &&
            N !== (i.has_invoice ?? null) &&
            (Te.has_invoice = N),
          Object.keys(Te).length &&
            (await I("sewar_update_transaction", {
              p_id: i.id,
              p_expected_version: Ot,
              p_changes: Te,
              ...q,
            })));
      }, "تم حفظ التعديل");
      return;
    }
    const M = {},
      X = Ke(u);
    if (X === null) {
      s({ text: "المبلغ غير صحيح", bad: !0 });
      return;
    }
    if (
      (X !== Number(i.amount) && (M.amount = X),
      i.kind === "receipt" && f !== i.payment_method && (M.payment_method = f),
      O && (M.occurred_at = O),
      !Object.keys(M).length)
    ) {
      c("view");
      return;
    }
    await U(
      () =>
        I("sewar_update_transaction", {
          p_id: i.id,
          p_expected_version: i.version,
          p_changes: M,
          ...q,
        }),
      "تم حفظ التعديل",
    );
  }
  const ie = ym(i.occurred_at);
  return a.jsxs(Ye, {
    onClose: n,
    label: "تفاصيل العملية",
    children: [
      a.jsxs("div", {
        className: "between",
        children: [
          a.jsx("span", { className: "h2", children: nu(i) }),
          a.jsx("button", {
            className: "iconbtn",
            "aria-label": "إغلاق",
            onClick: n,
            children: a.jsx(K, { n: "x", size: 16 }),
          }),
        ],
      }),
      a.jsx("div", {
        style: { textAlign: "center" },
        children: a.jsx(Y_, {
          v: jm(i),
          sign: !0,
          size: 40,
          style: { fontWeight: 300 },
        }),
      }),
      a.jsxs("div", {
        className: "card list",
        children: [
          a.jsxs("div", {
            className: "kv",
            children: [
              a.jsx("span", { className: "sub", children: "الوقت" }),
              a.jsxs("span", {
                children: [
                  Lr(i.occurred_at),
                  " · ",
                  a.jsx(C, { children: ie.hm }),
                  " ",
                  ie.ap,
                ],
              }),
            ],
          }),
          a.jsxs("div", {
            className: "kv",
            children: [
              a.jsx("span", { className: "sub", children: "الشفت" }),
              a.jsx("span", { children: Za[i.shift] }),
            ],
          }),
          i.payment_method &&
            a.jsxs("div", {
              className: "kv",
              children: [
                a.jsx("span", { className: "sub", children: "طريقة الدفع" }),
                a.jsxs("span", {
                  children: [
                    tu[i.payment_method],
                    i.funding_source
                      ? i.funding_source === "custody"
                        ? " · عهدة الصندوق"
                        : " · حساب المؤسسة"
                      : "",
                  ],
                }),
              ],
            }),
          a.jsxs("div", {
            className: "kv",
            children: [
              a.jsx("span", { className: "sub", children: "سجّلها" }),
              a.jsx("span", { children: i.created_by_name_snapshot }),
            ],
          }),
          i.kind === "expense" &&
            !i.is_rent_allowance &&
            a.jsxs("div", {
              className: "kv",
              children: [
                a.jsx("span", { className: "sub", children: "الفاتورة" }),
                a.jsx("span", {
                  children:
                    i.has_invoice === !0
                      ? "بفاتورة"
                      : i.has_invoice === !1
                        ? "بدون فاتورة"
                        : "غير محدد",
                }),
              ],
            }),
          i.notes &&
            a.jsxs("div", {
              className: "kv",
              children: [
                a.jsx("span", { className: "sub", children: "ملاحظة" }),
                a.jsx("span", { children: i.notes }),
              ],
            }),
          (i.lines ?? []).map((M) =>
            a.jsxs(
              "div",
              {
                className: "kv",
                children: [
                  a.jsx("span", {
                    className: M.status === "cancelled" ? "strike" : "",
                    children: M.category,
                  }),
                  a.jsx(C, {
                    className: M.status === "cancelled" ? "strike" : "",
                    children: F(M.amount),
                  }),
                ],
              },
              M.id,
            ),
          ),
        ],
      }),
      !!((fe = i.revisions) != null && fe.length) &&
        a.jsxs("details", {
          className: "card",
          children: [
            a.jsxs("summary", {
              className: "sub",
              children: ["سجل التعديلات (", i.revisions.length, ")"],
            }),
            i.revisions.map((M, X) =>
              a.jsxs(
                "div",
                {
                  className: "kv",
                  style: { fontSize: 12 },
                  children: [
                    a.jsxs("span", {
                      children: [
                        M.action === "cancel" ? "إلغاء" : "تعديل",
                        " · ",
                        M.by,
                        M.reason ? " · " + M.reason : "",
                      ],
                    }),
                    a.jsx("span", { className: "tiny", children: Lr(M.at) }),
                  ],
                },
                X,
              ),
            ),
          ],
        }),
      le &&
        l === "view" &&
        a.jsxs("div", {
          className: "row",
          children: [
            a.jsx("button", {
              className: "btn ghost sm grow",
              onClick: () => c("edit"),
              children: "تعديل",
            }),
            a.jsx("button", {
              className: "btn danger sm grow",
              onClick: () => c("cancel"),
              children: "إلغاء العملية",
            }),
          ],
        }),
      l === "edit" &&
        a.jsxs("div", {
          style: { display: "flex", flexDirection: "column", gap: 12 },
          children: [
            Y &&
              a.jsxs("div", {
                className: "field",
                children: [
                  a.jsx("label", { htmlFor: "ew", children: "الوقت (للمدير)" }),
                  a.jsx("input", {
                    id: "ew",
                    className: "input",
                    type: "datetime-local",
                    value: v,
                    onChange: (M) => b(M.target.value),
                  }),
                  a.jsx("span", {
                    className: "tiny",
                    children:
                      "قبض الشبكة يتبع دفعة الجهاز: أي وقت قبل 4:00 الفجر يدخل في دفعة اليوم اللي قبله.",
                  }),
                ],
              }),
            W &&
              a.jsxs("div", {
                className: "field",
                children: [
                  a.jsx("label", { htmlFor: "ea", children: "المبلغ" }),
                  a.jsx("input", {
                    id: "ea",
                    className: "input",
                    dir: "ltr",
                    inputMode: "decimal",
                    value: u,
                    onChange: (M) => d(M.target.value),
                  }),
                ],
              }),
            i.kind === "expense" &&
              (i.lines ?? [])
                .filter((M) => M.status === "active")
                .map((M) =>
                  a.jsxs(
                    "div",
                    {
                      className: "row",
                      style: { gap: 8 },
                      children: [
                        i.is_rent_allowance
                          ? a.jsx("span", {
                              className: "grow",
                              children: M.category,
                            })
                          : a.jsx("input", {
                              "aria-label": "وصف البند",
                              className: "input grow",
                              maxLength: 120,
                              value: w[M.id] ?? "",
                              onChange: (X) =>
                                x({ ...w, [M.id]: X.target.value }),
                            }),
                        a.jsx("input", {
                          "aria-label": "مبلغ " + M.category,
                          className: "input",
                          dir: "ltr",
                          inputMode: "decimal",
                          style: { width: 110, textAlign: "right" },
                          value: g[M.id] ?? "",
                          onChange: (X) => y({ ...g, [M.id]: X.target.value }),
                        }),
                      ],
                    },
                    M.id,
                  ),
                ),
            i.kind === "expense" &&
              !i.is_rent_allowance &&
              a.jsx("div", {
                className: "pills",
                role: "radiogroup",
                "aria-label": "الفاتورة",
                children: [
                  [!0, "بفاتورة"],
                  [!1, "بدون فاتورة"],
                ].map(([M, X]) =>
                  a.jsx(
                    "button",
                    {
                      role: "radio",
                      className: "pill",
                      "aria-checked": N === M,
                      "aria-pressed": N === M,
                      onClick: () => D(M),
                      children: X,
                    },
                    X,
                  ),
                ),
              }),
            i.kind === "receipt" &&
              a.jsx(Zt, {
                label: "طريقة الدفع",
                value: f,
                onChange: m,
                options:
                  i.revenue_source === "food_beverage"
                    ? [
                        ["cash", "كاش"],
                        ["card", "شبكة"],
                      ]
                    : [
                        ["cash", "كاش"],
                        ["card", "شبكة"],
                        ["transfer", "تحويل"],
                      ],
              }),
            i.kind === "expense" &&
              i.funding_source === "owner" &&
              !i.is_rent_allowance &&
              e === "manager" &&
              a.jsx(Zt, {
                label: "طريقة الدفع",
                value: f,
                onChange: m,
                options: [
                  ["cash", "كاش"],
                  ["card", "شبكة"],
                  ["transfer", "تحويل"],
                ],
              }),
            S &&
              a.jsxs("div", {
                className: "field",
                children: [
                  a.jsx("label", {
                    htmlFor: "ex",
                    children: "سبب التعديل الاستثنائي (سنة مقفلة)",
                  }),
                  a.jsx("input", {
                    id: "ex",
                    className: "input",
                    value: _,
                    onChange: (M) => k(M.target.value),
                  }),
                ],
              }),
            a.jsxs("div", {
              className: "row",
              children: [
                a.jsx("button", {
                  className: "btn ghost sm grow",
                  onClick: () => c("view"),
                  children: "رجوع",
                }),
                a.jsx("button", {
                  className: "btn sm grow",
                  disabled: R,
                  onClick: H,
                  children: "حفظ التعديل",
                }),
              ],
            }),
          ],
        }),
      l === "cancel" &&
        a.jsxs("div", {
          style: { display: "flex", flexDirection: "column", gap: 12 },
          children: [
            a.jsxs("div", {
              className: "field",
              children: [
                a.jsx("label", {
                  htmlFor: "cr",
                  children: "سبب الإلغاء (إلزامي)",
                }),
                a.jsx("input", {
                  id: "cr",
                  className: "input",
                  value: h,
                  autoFocus: !0,
                  onChange: (M) => p(M.target.value),
                  placeholder: "مثال: تسجيل مكرر",
                }),
              ],
            }),
            S &&
              a.jsxs("div", {
                className: "field",
                children: [
                  a.jsx("label", {
                    htmlFor: "ex2",
                    children: "سبب التعديل الاستثنائي (سنة مقفلة)",
                  }),
                  a.jsx("input", {
                    id: "ex2",
                    className: "input",
                    value: _,
                    onChange: (M) => k(M.target.value),
                  }),
                ],
              }),
            a.jsxs("div", {
              className: "row",
              children: [
                a.jsx("button", {
                  className: "btn ghost sm grow",
                  onClick: () => c("view"),
                  children: "رجوع",
                }),
                a.jsx("button", {
                  className: "btn danger sm grow",
                  disabled: R || !h.trim(),
                  onClick: () =>
                    U(
                      () =>
                        I("sewar_cancel_transaction", {
                          p_id: i.id,
                          p_expected_version: i.version,
                          p_reason: h.trim(),
                          ...q,
                        }),
                      "تم إلغاء العملية",
                    ),
                  children: "تأكيد الإلغاء",
                }),
              ],
            }),
          ],
        }),
    ],
  });
}
function ph() {
  const { me: t } = Me(),
    e = ye(),
    [n, r] = j.useState(null),
    [s, i] = j.useState([]),
    [o, l] = j.useState(null),
    c = () =>
      Promise.all([
        I("sewar_today_summary"),
        I("sewar_list_transactions", {
          p_from: t.accounting_date,
          p_to: t.accounting_date,
          p_limit: 200,
        }),
      ])
        .then(([y, w]) => {
          (r(y), i(w));
        })
        .catch((y) => e({ text: J(y).message, bad: !0 }));
  j.useEffect(() => {
    c();
    const y = setInterval(c, 6e4);
    return () => clearInterval(y);
  }, []);
  const u = j.useMemo(() => {
      if (!n) return "";
      const y = vm(),
        w = s
          .filter(
            (_) =>
              _.status === "active" &&
              Number(_.cash_delta) !== 0 &&
              new Date(_.occurred_at).getTime() >= y,
          )
          .sort((_, k) => +new Date(_.occurred_at) - +new Date(k.occurred_at));
      let x =
        Number(n.cash_balance) -
        w.reduce((_, k) => _ + Number(k.cash_delta), 0);
      const h = [x, ...w.map((_) => (x += Number(_.cash_delta)))];
      h.length < 2 && h.push(h[0]);
      const p = Math.min(...h),
        v = Math.max(...h),
        b = v - p || 1;
      return h
        .map(
          (_, k) => `${(k / (h.length - 1)) * 350},${40 - ((_ - p) / b) * 34}`,
        )
        .join(" ");
    }, [n, s]),
    d = j.useMemo(() => {
      const y = new Array(8).fill(0),
        w = jt().hour;
      return (
        s
          .filter((x) => x.status === "active")
          .forEach((x) => {
            const h = jt(new Date(x.occurred_at)).hour,
              p = (w - h + 24) % 24;
            p < 8 && y[7 - p]++;
          }),
        y
      );
    }, [s]),
    f = Math.max(1, ...d),
    m = n
      ? Number(n.receipts_cash) +
        Number(n.receipts_card) +
        Number(n.receipts_transfer)
      : 0,
    g = (y) => (m ? (y / m) * 100 : 0);
  return a.jsxs("main", {
    className: "app",
    children: [
      a.jsxs("header", {
        className: "between",
        children: [
          a.jsxs("div", {
            className: "row",
            children: [
              a.jsx("span", {
                style: {
                  width: 44,
                  height: 44,
                  borderRadius: 15,
                  background: "linear-gradient(145deg,#E3F2F1,#D2EAE8)",
                  color: "var(--teal)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 600,
                },
                children: t.display_name.slice(0, 1),
              }),
              a.jsxs("div", {
                style: { display: "flex", flexDirection: "column", gap: 2 },
                children: [
                  a.jsxs("span", {
                    style: { fontSize: 16, fontWeight: 500 },
                    children: ["أهلاً ", t.display_name.split(" ")[0]],
                  }),
                  a.jsxs("span", {
                    className: "sub row",
                    style: { gap: 6 },
                    children: [
                      a.jsx("span", {
                        style: {
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          background: "var(--cash)",
                        },
                      }),
                      "شفت ",
                      Za[t.shift],
                    ],
                  }),
                ],
              }),
            ],
          }),
          a.jsxs("div", {
            className: "row",
            style: { gap: 10 },
            children: [
              a.jsx(Xa, {}),
              a.jsx("img", {
                src: "/logo.png",
                alt: "سوار",
                width: 26,
                height: 36,
                style: { objectFit: "contain" },
              }),
            ],
          }),
        ],
      }),
      n
        ? a.jsxs(a.Fragment, {
            children: [
              a.jsxs("section", {
                className: "hero",
                "aria-label": "رصيد الصندوق",
                children: [
                  a.jsxs("div", {
                    className: "between",
                    children: [
                      a.jsx("span", {
                        className: "muted",
                        style: { fontSize: 13 },
                        children: "رصيد الصندوق",
                      }),
                      a.jsx("span", {
                        className: "chip-w",
                        children: "نقد فعلي",
                      }),
                    ],
                  }),
                  a.jsxs("div", {
                    className: "big",
                    children: [
                      a.jsxs(C, {
                        children: [
                          F(n.cash_balance).replace(/\.\d\d$/, ""),
                          a.jsx("small", {
                            children: F(n.cash_balance).slice(-3),
                          }),
                        ],
                      }),
                      " ",
                      a.jsx("span", {
                        style: { fontSize: 13 },
                        className: "muted",
                        children: "ر.س",
                      }),
                    ],
                  }),
                  a.jsx("svg", {
                    role: "img",
                    "aria-label": "حركة الرصيد خلال الشفت",
                    width: "100%",
                    height: "44",
                    viewBox: "0 0 350 44",
                    preserveAspectRatio: "none",
                    children: a.jsx("polyline", {
                      points: u,
                      fill: "none",
                      stroke: "#fff",
                      strokeWidth: "2",
                      strokeLinejoin: "round",
                    }),
                  }),
                  a.jsx("span", {
                    className: "muted",
                    style: { fontSize: 12 },
                    children:
                      "عند استلام الشفت طابِق النقد مع الرصيد · أي عجز؟ اتصل بالمدير",
                  }),
                ],
              }),
              a.jsxs("button", {
                className: "card between",
                style: { padding: "14px 16px", borderColor: "var(--teal)" },
                onClick: () => Q("/scan"),
                children: [
                  a.jsxs("span", {
                    className: "row",
                    style: { gap: 12 },
                    children: [
                      a.jsx("span", {
                        className: "ic",
                        style: { background: "var(--teal-soft)" },
                        children: a.jsx(K, {
                          n: "camera",
                          color: "var(--teal)",
                        }),
                      }),
                      a.jsxs("span", {
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          gap: 2,
                          textAlign: "start",
                        },
                        children: [
                          a.jsx("span", {
                            style: { fontSize: 15, fontWeight: 500 },
                            children: "بصمة الحضور",
                          }),
                          a.jsx("span", {
                            className: "tiny",
                            children:
                              "دخول أو خروج · امسح الكود اللي على الكمبيوتر",
                          }),
                        ],
                      }),
                    ],
                  }),
                  a.jsx("span", {
                    style: { display: "flex" },
                    className: "fwd",
                    children: a.jsx(K, {
                      n: "back",
                      size: 16,
                      color: "var(--muted)",
                    }),
                  }),
                ],
              }),
              a.jsxs("section", {
                className: "card row",
                style: { gap: 16 },
                "aria-label": "قبض اليوم",
                children: [
                  a.jsxs("svg", {
                    role: "img",
                    "aria-label": "توزيع قبض اليوم",
                    width: "96",
                    height: "96",
                    viewBox: "0 0 42 42",
                    style: { flex: "none", transform: "rotate(-90deg)" },
                    children: [
                      a.jsx("circle", {
                        cx: "21",
                        cy: "21",
                        r: "15.9",
                        fill: "none",
                        stroke: "var(--track)",
                        strokeWidth: "5",
                      }),
                      m > 0 &&
                        a.jsxs(a.Fragment, {
                          children: [
                            a.jsx("circle", {
                              cx: "21",
                              cy: "21",
                              r: "15.9",
                              fill: "none",
                              stroke: "var(--cash)",
                              strokeWidth: "5",
                              strokeDasharray: `${g(n.receipts_cash)} ${100 - g(n.receipts_cash)}`,
                            }),
                            a.jsx("circle", {
                              cx: "21",
                              cy: "21",
                              r: "15.9",
                              fill: "none",
                              stroke: "var(--card)",
                              strokeWidth: "5",
                              strokeDasharray: `${g(n.receipts_card)} ${100 - g(n.receipts_card)}`,
                              strokeDashoffset: -g(n.receipts_cash),
                            }),
                            a.jsx("circle", {
                              cx: "21",
                              cy: "21",
                              r: "15.9",
                              fill: "none",
                              stroke: "var(--transfer)",
                              strokeWidth: "5",
                              strokeDasharray: `${g(n.receipts_transfer)} ${100 - g(n.receipts_transfer)}`,
                              strokeDashoffset: -(
                                g(n.receipts_cash) + g(n.receipts_card)
                              ),
                            }),
                          ],
                        }),
                    ],
                  }),
                  a.jsxs("div", {
                    className: "grow",
                    style: { display: "flex", flexDirection: "column", gap: 9 },
                    children: [
                      a.jsx("span", { className: "h2", children: "قبض اليوم" }),
                      [
                        ["كاش", "var(--cash)", n.receipts_cash],
                        ["شبكة", "var(--card)", n.receipts_card],
                        ["تحويل", "var(--transfer)", n.receipts_transfer],
                      ].map(([y, w, x]) =>
                        a.jsxs(
                          "div",
                          {
                            className: "between",
                            children: [
                              a.jsxs("span", {
                                className: "sub row",
                                style: { gap: 8 },
                                children: [
                                  a.jsx("span", {
                                    style: {
                                      width: 8,
                                      height: 8,
                                      borderRadius: 3,
                                      background: w,
                                    },
                                  }),
                                  y,
                                ],
                              }),
                              a.jsx(C, {
                                style: { fontSize: 15 },
                                children: F(x),
                              }),
                            ],
                          },
                          y,
                        ),
                      ),
                    ],
                  }),
                ],
              }),
              a.jsx("div", {
                children: a.jsxs("section", {
                  className: "card",
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: 10,
                    padding: 14,
                  },
                  "aria-label": "نشاط آخر 8 ساعات",
                  children: [
                    a.jsx("span", {
                      className: "sub",
                      children: "نشاط آخر 8 ساعات",
                    }),
                    a.jsx("div", {
                      className: "bars",
                      style: { height: 56 },
                      children: d.map((y, w) =>
                        a.jsx(
                          "span",
                          {
                            style: {
                              height: `${Math.max(8, (y / f) * 100)}%`,
                              background: w === 7 ? "var(--teal)" : void 0,
                            },
                          },
                          w,
                        ),
                      ),
                    }),
                    a.jsxs("span", {
                      style: { fontSize: 18, fontWeight: 500 },
                      children: [
                        d.reduce((y, w) => y + w, 0),
                        " ",
                        a.jsx("span", { className: "sub", children: "عمليات" }),
                      ],
                    }),
                  ],
                }),
              }),
              a.jsx("nav", {
                "aria-label": "عمليات سريعة",
                style: {
                  display: "grid",
                  gridTemplateColumns: "repeat(3,1fr)",
                  gap: 10,
                },
                children: [
                  ["/expense", "receipt", "var(--coral)", "مصروف"],
                  ["/rent-allowance", "house", "var(--teal)", "بدل إيجار"],
                  ["/liquidation", "down", "var(--transfer)", "تصفية"],
                ].map(([y, w, x, h]) =>
                  a.jsxs(
                    "button",
                    {
                      className: "card row",
                      style: {
                        height: 52,
                        padding: "0 10px",
                        justifyContent: "center",
                        gap: 8,
                        fontSize: 13,
                      },
                      onClick: () => Q(y),
                      children: [a.jsx(K, { n: w, size: 18, color: x }), h],
                    },
                    y,
                  ),
                ),
              }),
              a.jsxs("section", {
                style: { display: "flex", flexDirection: "column", gap: 8 },
                children: [
                  a.jsxs("div", {
                    className: "between",
                    children: [
                      a.jsx("span", {
                        className: "h2",
                        children: "عملياتي اليوم",
                      }),
                      a.jsx("button", {
                        className: "link",
                        onClick: () => Q("/ledger"),
                        children: "حركة الصندوق",
                      }),
                    ],
                  }),
                  a.jsxs("div", {
                    className: "card list",
                    children: [
                      s
                        .slice(0, 6)
                        .map((y) =>
                          a.jsx(km, { t: y, onOpen: () => l(y.id) }, y.id),
                        ),
                      !s.length &&
                        a.jsx("div", {
                          className: "kv sub",
                          children: "لا توجد عمليات بعد",
                        }),
                    ],
                  }),
                ],
              }),
            ],
          })
        : a.jsx(ke, {}),
      o &&
        a.jsx(Sm, {
          id: o,
          role: t.role,
          onClose: () => l(null),
          onChanged: c,
        }),
      a.jsx(kn, { active: "/" }),
    ],
  });
}
function ii({ when: t, setWhen: e, exc: n, setExc: r, needExc: s }) {
  return a.jsxs("div", {
    className: "card",
    style: { display: "flex", flexDirection: "column", gap: 10 },
    children: [
      a.jsxs("div", {
        className: "field",
        children: [
          a.jsx("label", {
            htmlFor: "when",
            children: "وقت العملية (اتركه فارغاً = الآن)",
          }),
          a.jsx("input", {
            id: "when",
            className: "input",
            type: "datetime-local",
            value: t,
            onChange: (i) => e(i.target.value),
          }),
        ],
      }),
      s &&
        a.jsxs("div", {
          className: "field",
          children: [
            a.jsx("label", {
              htmlFor: "exc",
              children: "سبب التعديل الاستثنائي (السنة مقفلة)",
            }),
            a.jsx("input", {
              id: "exc",
              className: "input",
              value: n,
              onChange: (i) => r(i.target.value),
            }),
          ],
        }),
    ],
  });
}
const ai = (t) => (t ? `${t}:00+03:00` : null);
function nx() {
  var Y, O;
  const { me: t, apartments: e } = Me(),
    n = ye(),
    r = t.role === "manager",
    [s, i] = j.useState(Qe),
    [o, l] = j.useState("rent"),
    [c, u] = j.useState(null),
    [d, f] = j.useState("daily"),
    [m, g] = j.useState("cash"),
    [y, w] = j.useState(""),
    [x, h] = j.useState(""),
    [p, v] = j.useState(!1),
    [b, _] = j.useState(""),
    [k, S] = j.useState(""),
    [E, R] = j.useState(!1),
    [A, N] = j.useState(!1),
    D = Ke(y),
    B = (Y = e.find((U) => U.id === c)) == null ? void 0 : Y.number,
    le =
      D !== null &&
      (o === "food_beverage" || !!c) &&
      !(o === "food_beverage" && m === "transfer"),
    W =
      o === "rent"
        ? [
            ["cash", "كاش"],
            ["card", "شبكة"],
            ["transfer", "تحويل"],
          ]
        : [
            ["cash", "كاش"],
            ["card", "شبكة"],
          ];
  async function q() {
    if (le) {
      N(!0);
      try {
        (await I("sewar_record_receipt", {
          p_idempotency_key: s,
          p_revenue_source: o,
          p_payment_method: m,
          p_amount: D,
          p_apartment_id: o === "rent" ? c : null,
          p_rent_type: o === "rent" ? d : null,
          p_notes: x.trim() || null,
          ...(r
            ? { p_occurred_at: ai(b), p_exceptional_reason: k.trim() || null }
            : {}),
        }),
          n({ text: `تم حفظ القبض · ${F(D)} ر.س` }),
          i(Qe()),
          w(""),
          h(""),
          u(null),
          _(""),
          oe("/"));
      } catch (U) {
        const H = J(U);
        (H.code === "sewar:year_closed" && R(!0),
          n({ text: H.message, bad: !0 }));
      } finally {
        N(!1);
      }
    }
  }
  return a.jsxs("main", {
    className: "app has-footer",
    children: [
      a.jsx(ve, {
        title: "قبض جديد",
        sub: r ? "يمكنك اختيار وقت سابق" : "الوقت يُسجل تلقائياً",
        onBack: () => oe("/"),
      }),
      a.jsx(Zt, {
        label: "مصدر الإيراد",
        value: o,
        onChange: (U) => {
          (l(U), U === "food_beverage" && m === "transfer" && g("cash"));
        },
        options: [
          ["rent", "إيجار"],
          ["food_beverage", "مشروبات وأغذية"],
        ],
      }),
      o === "rent" && a.jsx(xm, { apartments: e, value: c, onChange: u }),
      a.jsxs("div", {
        className: "pills",
        children: [
          o === "rent" &&
            a.jsxs(a.Fragment, {
              children: [
                a.jsx("button", {
                  className: "pill",
                  "aria-pressed": d === "daily",
                  onClick: () => f("daily"),
                  children: "يومي",
                }),
                a.jsx("button", {
                  className: "pill",
                  "aria-pressed": d === "monthly",
                  onClick: () => f("monthly"),
                  children: "شهري",
                }),
                a.jsx("span", {
                  style: {
                    width: 1,
                    background: "var(--border)",
                    margin: "8px 2px",
                  },
                }),
              ],
            }),
          W.map(([U, H]) =>
            a.jsx(
              "button",
              {
                className: "pill " + U,
                "aria-pressed": m === U,
                onClick: () => g(U),
                children: H,
              },
              U,
            ),
          ),
        ],
      }),
      a.jsx(si, { value: y, onChange: w }),
      p
        ? a.jsxs("div", {
            className: "field",
            children: [
              a.jsx("label", { htmlFor: "nt", children: "ملاحظة" }),
              a.jsx("input", {
                id: "nt",
                className: "input",
                value: x,
                onChange: (U) => h(U.target.value),
              }),
            ],
          })
        : a.jsx("button", {
            className: "link",
            onClick: () => v(!0),
            children: "+ إضافة ملاحظة",
          }),
      r && a.jsx(ii, { when: b, setWhen: _, exc: k, setExc: S, needExc: E }),
      a.jsx("div", {
        className: "footer",
        children: a.jsxs("div", {
          className: "inner",
          children: [
            a.jsxs("span", {
              className: "sub",
              style: { textAlign: "center" },
              children: [
                o === "rent"
                  ? `شقة ${B ?? "—"} · ${d === "daily" ? "يومي" : "شهري"}`
                  : "مشروبات وأغذية",
                " · ",
                (O = W.find((U) => U[0] === m)) == null ? void 0 : O[1],
              ],
            }),
            a.jsx("button", {
              className: "btn",
              disabled: !le || A,
              onClick: q,
              children: A
                ? "جارٍ الحفظ…"
                : D
                  ? `حفظ القبض · ${F(D)} ر.س`
                  : "حفظ القبض",
            }),
          ],
        }),
      }),
    ],
  });
}
function su() {
  const [t, e] = j.useState(null);
  return (
    j.useEffect(() => {
      I("sewar_cash_balance")
        .then(e)
        .catch(() => {});
    }, []),
    t
  );
}
function iu() {
  const t = ye(),
    [e, n] = j.useState(!1),
    [r, s] = j.useState(!1);
  return {
    busy: e,
    needExc: r,
    run: async (o, l, c) => {
      n(!0);
      try {
        (await o(), t({ text: l }), c());
      } catch (u) {
        const d = J(u);
        (d.code === "sewar:year_closed" && s(!0),
          t({ text: d.message, bad: !0 }));
      } finally {
        n(!1);
      }
    },
  };
}
function Em({
  funding: t,
  setFunding: e,
  method: n,
  setMethod: r,
  rentAllowance: s,
}) {
  return a.jsxs("div", {
    className: "card",
    style: { display: "flex", flexDirection: "column", gap: 10 },
    children: [
      a.jsx(Zt, {
        label: "المصدر",
        value: t,
        onChange: (i) => {
          (e(i), r(i === "custody" ? "cash" : s ? "transfer" : n));
        },
        options: [
          ["custody", "عهدة الصندوق"],
          ["owner", "حساب المؤسسة"],
        ],
      }),
      t === "owner" &&
        !s &&
        a.jsx("div", {
          className: "pills",
          children: [
            ["cash", "كاش"],
            ["card", "شبكة"],
            ["transfer", "تحويل"],
          ].map(([i, o]) =>
            a.jsx(
              "button",
              {
                className: "pill " + i,
                "aria-pressed": n === i,
                onClick: () => r(i),
                children: o,
              },
              i,
            ),
          ),
        }),
      a.jsx("span", {
        className: "tiny",
        children:
          t === "custody"
            ? "كاش من الصندوق"
            : s
              ? "تحويل من حساب المؤسسة"
              : "لا يؤثر على الصندوق",
      }),
    ],
  });
}
function rx() {
  const { me: t } = Me(),
    e = t.role === "manager",
    n = su(),
    { busy: r, needExc: s, run: i } = iu(),
    [o, l] = j.useState(Qe),
    c = () => ({ k: Qe(), description: "", amount: "" }),
    [u, d] = j.useState(() => [c()]),
    [f, m] = j.useState(""),
    [g, y] = j.useState(!1),
    [w, x] = j.useState("custody"),
    [h, p] = j.useState("cash"),
    [v, b] = j.useState(""),
    [_, k] = j.useState(""),
    [S, E] = j.useState(null),
    R = u.map((W) => Ke(W.amount)),
    A = R.reduce((W, q) => W + (q ?? 0), 0),
    N =
      u.length > 0 && u.every((W, q) => W.description.trim() && R[q] !== null),
    D = S !== null && N,
    B = (W, q) => d(u.map((Y) => (Y.k === W ? { ...Y, ...q } : Y))),
    le = () =>
      i(
        () =>
          I("sewar_record_expense", {
            p_idempotency_key: o,
            p_funding_source: e ? w : "custody",
            p_payment_method: e ? h : "cash",
            p_lines: u.map((W, q) => ({
              description: W.description.trim(),
              amount: R[q],
            })),
            p_notes: f.trim() || null,
            p_has_invoice: S,
            ...(e
              ? { p_occurred_at: ai(v), p_exceptional_reason: _.trim() || null }
              : {}),
          }),
        `تم حفظ المصروف · ${F(A)} ر.س`,
        () => {
          (l(Qe()), d([c()]), E(null), oe("/"));
        },
      );
  return a.jsxs("main", {
    className: "app has-footer",
    children: [
      a.jsx(ve, {
        title: "مصروف جديد",
        sub: e ? void 0 : "عهدة الصندوق · كاش",
        onBack: () => oe("/"),
      }),
      e
        ? a.jsx(Em, { funding: w, setFunding: x, method: h, setMethod: p })
        : a.jsxs("div", {
            className: "banner bad between",
            children: [
              a.jsx("span", { children: "يُخصم من الصندوق فوراً" }),
              n !== null &&
                a.jsxs("span", {
                  children: ["الرصيد ", a.jsx(C, { children: F(n) })],
                }),
            ],
          }),
      a.jsxs("section", {
        className: "card list",
        children: [
          a.jsx("div", {
            className: "between",
            style: { padding: "10px 0" },
            children: a.jsxs("span", {
              className: "h2",
              children: [
                "البنود ",
                a.jsxs("span", {
                  className: "sub",
                  children: ["· ", u.length],
                }),
              ],
            }),
          }),
          u.map((W, q) =>
            a.jsxs(
              "div",
              {
                className: "item",
                style: { padding: "8px 0", gap: 8, alignItems: "flex-end" },
                children: [
                  a.jsxs("label", {
                    className: "grow",
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                      minWidth: 0,
                    },
                    children: [
                      a.jsx("span", { className: "tiny", children: "البند" }),
                      a.jsx("input", {
                        className: "input",
                        placeholder: "مثلاً: راتب اسماعيل",
                        maxLength: 120,
                        autoFocus: q === u.length - 1,
                        value: W.description,
                        onChange: (Y) =>
                          B(W.k, { description: Y.target.value }),
                        style: { height: 44, fontSize: 15, minWidth: 0 },
                      }),
                    ],
                  }),
                  a.jsxs("label", {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                      flex: "none",
                    },
                    children: [
                      a.jsx("span", { className: "tiny", children: "المبلغ" }),
                      a.jsx("input", {
                        className: "input",
                        dir: "ltr",
                        inputMode: "decimal",
                        placeholder: "0.00",
                        value: W.amount,
                        onChange: (Y) => B(W.k, { amount: Y.target.value }),
                        style: {
                          width: 96,
                          height: 44,
                          fontSize: 15,
                          textAlign: "right",
                          borderColor:
                            R[q] === null && W.amount ? "var(--coral)" : void 0,
                        },
                      }),
                    ],
                  }),
                  u.length > 1 &&
                    a.jsx("button", {
                      className: "iconbtn",
                      style: { width: 40, height: 44, flex: "none" },
                      "aria-label": "حذف البند",
                      onClick: () => d(u.filter((Y) => Y.k !== W.k)),
                      children: a.jsx(K, {
                        n: "x",
                        size: 16,
                        color: "var(--coral)",
                      }),
                    }),
                ],
              },
              W.k,
            ),
          ),
          a.jsx("button", {
            className: "link",
            style: { alignSelf: "flex-start", padding: "10px 0" },
            onClick: () => d([...u, c()]),
            children: "+ بند آخر",
          }),
        ],
      }),
      a.jsxs("div", {
        className: "card",
        role: "radiogroup",
        "aria-label": "الفاتورة",
        style: {
          display: "flex",
          flexDirection: "column",
          gap: 8,
          borderColor: S === null && N ? "var(--coral)" : void 0,
        },
        children: [
          a.jsx("span", { className: "h2", children: "فيه فاتورة؟" }),
          a.jsx("div", {
            className: "pills",
            children: [
              [!0, "بفاتورة"],
              [!1, "بدون فاتورة"],
            ].map(([W, q]) =>
              a.jsx(
                "button",
                {
                  role: "radio",
                  className: "pill",
                  "aria-checked": S === W,
                  "aria-pressed": S === W,
                  onClick: () => E(W),
                  children: q,
                },
                q,
              ),
            ),
          }),
          S === null &&
            N &&
            a.jsx("span", {
              className: "tiny",
              style: { color: "var(--coral)" },
              children: "اختر عشان تقدر تحفظ",
            }),
        ],
      }),
      g
        ? a.jsxs("div", {
            className: "field",
            children: [
              a.jsx("label", { htmlFor: "en", children: "ملاحظة" }),
              a.jsx("input", {
                id: "en",
                className: "input",
                value: f,
                onChange: (W) => m(W.target.value),
              }),
            ],
          })
        : a.jsx("button", {
            className: "link",
            onClick: () => y(!0),
            children: "+ إضافة ملاحظة",
          }),
      e && a.jsx(ii, { when: v, setWhen: b, exc: _, setExc: k, needExc: s }),
      a.jsx("div", {
        className: "footer",
        children: a.jsxs("div", {
          className: "inner row",
          children: [
            a.jsxs("div", {
              style: { display: "flex", flexDirection: "column", flex: "none" },
              children: [
                a.jsx("span", { className: "tiny", children: "الإجمالي" }),
                a.jsx(C, {
                  style: { fontSize: 22, fontWeight: 300 },
                  children: F(A),
                }),
              ],
            }),
            a.jsx("button", {
              className: "btn grow",
              disabled: !D || r,
              onClick: le,
              children: r ? "جارٍ الحفظ…" : "حفظ المصروف",
            }),
          ],
        }),
      }),
    ],
  });
}
function sx() {
  var E;
  const { me: t, apartments: e } = Me(),
    n = t.role === "manager",
    r = su(),
    { busy: s, needExc: i, run: o } = iu(),
    [l, c] = j.useState(Qe),
    [u, d] = j.useState(null),
    [f, m] = j.useState(""),
    [g, y] = j.useState("custody"),
    [w, x] = j.useState("cash"),
    [h, p] = j.useState(""),
    [v, b] = j.useState(""),
    _ = Ke(f),
    k = (E = e.find((R) => R.id === u)) == null ? void 0 : E.number,
    S = () =>
      o(
        () =>
          I("sewar_record_rent_allowance", {
            p_idempotency_key: l,
            p_apartment_id: u,
            p_amount: _,
            p_funding_source: n ? g : "custody",
            p_payment_method: n && g === "owner" ? "transfer" : "cash",
            ...(n
              ? { p_occurred_at: ai(h), p_exceptional_reason: v.trim() || null }
              : {}),
          }),
        "تم حفظ بدل الإيجار",
        () => {
          (c(Qe()), oe("/"));
        },
      );
  return a.jsxs("main", {
    className: "app has-footer",
    children: [
      a.jsx(ve, {
        title: "بدل إيجار",
        sub: "استرداد مبلغ لنزيل",
        onBack: () => oe("/"),
      }),
      n
        ? a.jsx(Em, {
            funding: g,
            setFunding: y,
            method: w,
            setMethod: x,
            rentAllowance: !0,
          })
        : a.jsxs("div", {
            className: "card between",
            children: [
              a.jsx("span", {
                className: "h2",
                children: "عهدة الصندوق · كاش",
              }),
              r !== null &&
                a.jsxs("span", {
                  className: "sub",
                  children: ["الرصيد ", a.jsx(C, { children: F(r) })],
                }),
            ],
          }),
      a.jsx(xm, { apartments: e, value: u, onChange: d }),
      a.jsx(si, { value: f, onChange: m, label: "المبلغ المسترد" }),
      a.jsx("span", {
        className: "tiny",
        style: { textAlign: "center" },
        children: "بدل الإيجار بدون ملاحظات",
      }),
      n && a.jsx(ii, { when: h, setWhen: p, exc: v, setExc: b, needExc: i }),
      a.jsx("div", {
        className: "footer",
        children: a.jsx("div", {
          className: "inner",
          children: a.jsx("button", {
            className: "btn",
            disabled: !u || _ === null || s,
            onClick: S,
            children: s
              ? "جارٍ الحفظ…"
              : `حفظ البدل${k ? " · شقة " + k : ""}${_ ? " · " + F(_) + " ر.س" : ""}`,
          }),
        }),
      }),
    ],
  });
}
function TopUpScreen() {
  const n = su(),
    { busy: r, run: i } = iu(),
    [o, l] = j.useState(Qe),
    [c, u] = j.useState(""),
    [d, f] = j.useState(""),
    x = Ke(c),
    v = () =>
      i(
        () =>
          I("sewar_record_cash_topup", {
            p_idempotency_key: o,
            p_amount: x,
            p_notes: d.trim() || null,
          }),
        "تمت تغذية الصندوق",
        () => {
          (l(Qe()), oe("/"));
        },
      );
  return a.jsxs("main", {
    className: "app has-footer",
    children: [
      a.jsx(ve, {
        title: "تغذية الصندوق",
        sub: "إضافة كاش للعهدة · ليست قبضاً ولا تدخل في الإيرادات",
        onBack: () => oe("/"),
      }),
      a.jsxs("section", {
        className: "hero",
        children: [
          a.jsx("span", { className: "muted", style: { fontSize: 13 }, children: "رصيد الصندوق الحالي" }),
          a.jsxs("span", {
            style: { fontSize: 34, fontWeight: 300 },
            children: [
              a.jsx(C, { children: n === null ? "…" : F(n) }),
              " ",
              a.jsx("span", { className: "muted", style: { fontSize: 13 }, children: "ر.س" }),
            ],
          }),
          n !== null && x !== null &&
            a.jsxs("span", {
              className: "muted",
              style: { fontSize: 12 },
              children: ["يصير بعد التغذية ", a.jsx(C, { children: F(n + x) })],
            }),
        ],
      }),
      a.jsx(si, { value: c, onChange: u, label: "مبلغ التغذية" }),
      a.jsx("div", {
        className: "pills",
        style: { justifyContent: "center" },
        children: [500, 1e3, 2e3].map((b) =>
          a.jsx(
            "button",
            {
              className: "pill",
              "aria-pressed": x === b,
              onClick: () => u(String(b)),
              children: a.jsx(C, { children: F(b).replace(".00", "") }),
            },
            b,
          ),
        ),
      }),
      a.jsxs("div", {
        className: "field",
        children: [
          a.jsx("label", { htmlFor: "tn", children: "ملاحظة (اختياري)" }),
          a.jsx("input", { id: "tn", className: "input", value: d, onChange: (b) => f(b.target.value) }),
        ],
      }),
      a.jsx("div", {
        className: "footer",
        children: a.jsx("div", {
          className: "inner",
          children: a.jsx("button", {
            className: "btn",
            disabled: x === null || r,
            onClick: v,
            children: r ? "جارٍ الحفظ…" : x ? `تأكيد التغذية · ${F(x)} ر.س` : "تأكيد التغذية",
          }),
        }),
      }),
    ],
  });
}
function ix() {
  const { me: t } = Me(),
    e = t.role === "manager",
    n = su(),
    { busy: r, needExc: s, run: i } = iu(),
    [o, l] = j.useState(Qe),
    [c, u] = j.useState(""),
    [d, f] = j.useState(""),
    [m, g] = j.useState(""),
    [y, w] = j.useState(""),
    x = Ke(c),
    h = n !== null && x !== null && x > n,
    p = n !== null && x !== null ? n - x : null,
    v = () =>
      i(
        () =>
          I("sewar_record_liquidation", {
            p_idempotency_key: o,
            p_amount: x,
            p_notes: d.trim() || null,
            ...(e
              ? { p_occurred_at: ai(m), p_exceptional_reason: y.trim() || null }
              : {}),
          }),
        "تم تسجيل التصفية",
        () => {
          (l(Qe()), oe("/"));
        },
      );
  return a.jsxs("main", {
    className: "app has-footer",
    children: [
      a.jsx(ve, {
        title: "تصفية الصندوق",
        sub: "تسليم مبلغ للمالك · ليست مصروفاً",
        onBack: () => oe("/"),
      }),
      a.jsxs("section", {
        className: "hero",
        children: [
          a.jsx("span", {
            className: "muted",
            style: { fontSize: 13 },
            children: "المتاح في الصندوق",
          }),
          a.jsxs("span", {
            style: { fontSize: 34, fontWeight: 300 },
            children: [
              a.jsx(C, { children: n === null ? "…" : F(n) }),
              " ",
              a.jsx("span", {
                className: "muted",
                style: { fontSize: 13 },
                children: "ر.س",
              }),
            ],
          }),
          p !== null &&
            !h &&
            a.jsxs("span", {
              className: "muted",
              style: { fontSize: 12 },
              children: ["يبقى بعد التصفية ", a.jsx(C, { children: F(p) })],
            }),
        ],
      }),
      a.jsx(si, { value: c, onChange: u, label: "مبلغ التصفية" }),
      a.jsxs("div", {
        className: "pills",
        style: { justifyContent: "center" },
        children: [
          [1e3, 2e3].map((b) =>
            a.jsx(
              "button",
              {
                className: "pill",
                "aria-pressed": x === b,
                onClick: () => u(String(b)),
                children: a.jsx(C, { children: F(b).replace(".00", "") }),
              },
              b,
            ),
          ),
          n !== null &&
            n > 0 &&
            a.jsx("button", {
              className: "pill",
              "aria-pressed": x === n,
              onClick: () => u(String(n)),
              children: "كامل الرصيد",
            }),
        ],
      }),
      h &&
        a.jsx("span", {
          className: "tag bad",
          style: { alignSelf: "center" },
          children: "المبلغ أكبر من رصيد الصندوق",
        }),
      a.jsxs("div", {
        className: "field",
        children: [
          a.jsx("label", { htmlFor: "ln", children: "ملاحظة (اختياري)" }),
          a.jsx("input", {
            id: "ln",
            className: "input",
            value: d,
            onChange: (b) => f(b.target.value),
          }),
        ],
      }),
      e && a.jsx(ii, { when: m, setWhen: g, exc: y, setExc: w, needExc: s }),
      a.jsx("div", {
        className: "footer",
        children: a.jsx("div", {
          className: "inner",
          children: a.jsx("button", {
            className: "btn",
            disabled: x === null || h || r,
            onClick: v,
            children: r
              ? "جارٍ الحفظ…"
              : x
                ? `تأكيد التصفية · ${F(x)} ر.س`
                : "تأكيد التصفية",
          }),
        }),
      }),
    ],
  });
}
function ax() {
  const { me: t } = Me(),
    e = ye(),
    n = t.role === "manager",
    [r, s] = j.useState("day"),
    [i, o] = j.useState("all"),
    [l, c] = j.useState(null),
    [u, d] = j.useState(null),
    [f, m] = j.useState(null),
    [g, y] = j.useState(t.accounting_date),
    w = () => {
      const _ = r === "day" ? g : g.slice(0, 8) + "01";
      Promise.all([
        I("sewar_list_transactions", {
          p_from: _,
          p_to: g,
          p_kind: i === "all" ? null : i,
          p_limit: 1e3,
        }),
        I("sewar_cash_balance"),
      ])
        .then(([k, S]) => {
          (c(k), d(S));
        })
        .catch((k) => e({ text: J(k).message, bad: !0 }));
    };
  j.useEffect(w, [r, i, g]);
  const x = vm(),
    h = (_) =>
      !n &&
      _.status === "active" &&
      (Number(_.cash_delta) !== 0 ||
        (_.kind === "expense" && _.funding_source === "custody")) &&
      new Date(_.occurred_at).getTime() < x,
    p = (l ?? [])
      .filter((_) => _.status === "active" && Number(_.cash_delta) > 0)
      .reduce((_, k) => _ + Number(k.cash_delta), 0),
    v = (l ?? [])
      .filter((_) => _.status === "active" && Number(_.cash_delta) < 0)
      .reduce((_, k) => _ + Number(k.cash_delta), 0),
    b = j.useMemo(() => {
      const _ = [];
      return (
        (l ?? []).forEach((k) => {
          const S =
              r === "day"
                ? k.shift +
                  (k.shift === "night" &&
                  new Date(k.occurred_at).getUTCHours() + 3 >= 24
                    ? "b"
                    : "")
                : k.accounting_date,
            E = r === "day" ? "شفت " + Za[k.shift] : k.accounting_date;
          let R = _.find((A) => A.key === S);
          (R || _.push((R = { key: S, title: E, items: [] })), R.items.push(k));
        }),
        _
      );
    }, [l, r]);
  return a.jsxs("main", {
    className: "app",
    children: [
      a.jsxs("header", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: 4,
          padding: "0 4px",
        },
        children: [
          a.jsx("h1", {
            style: { margin: 0, fontSize: 22, fontWeight: 500 },
            children: n ? "العمليات" : "حركة الصندوق",
          }),
          a.jsxs("span", {
            className: "sub",
            children: ["اليوم المحاسبي ", g],
          }),
        ],
      }),
      a.jsxs("section", {
        className: "card",
        style: { display: "flex", flexDirection: "column", gap: 8 },
        children: [
          a.jsxs("div", {
            className: "between",
            style: { alignItems: "flex-end" },
            children: [
              a.jsxs("div", {
                style: { display: "flex", flexDirection: "column", gap: 2 },
                children: [
                  a.jsx("span", { className: "sub", children: "الرصيد الآن" }),
                  a.jsx(C, {
                    style: { fontSize: 28, fontWeight: 300 },
                    children: u === null ? "…" : F(u),
                  }),
                ],
              }),
              a.jsxs("div", {
                className: "row",
                style: { gap: 14, fontSize: 12 },
                children: [
                  a.jsxs("div", {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                    },
                    children: [
                      a.jsx("span", { className: "sub", children: "داخل" }),
                      a.jsx(C, { className: "amt-in", children: "+" + F(p) }),
                    ],
                  }),
                  a.jsxs("div", {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                    },
                    children: [
                      a.jsx("span", { className: "sub", children: "خارج" }),
                      a.jsx(C, {
                        style: { color: "var(--coral)" },
                        children: "−" + F(Math.abs(v)),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          a.jsx("span", {
            className: "tiny",
            children: "حركات الصندوق النقدية فقط في «داخل / خارج»",
          }),
        ],
      }),
      a.jsx(Zt, {
        label: "الفترة",
        value: r,
        onChange: s,
        options: [
          ["day", "اليوم"],
          ["month", "هذا الشهر"],
        ],
      }),
      a.jsx("div", {
        className: "pills",
        children: [
          ["all", "الكل"],
          ["receipt", "قبض"],
          ["expense", "مصروفات"],
        ].map(([_, k]) =>
          a.jsx(
            "button",
            {
              className: "pill",
              "aria-pressed": i === _,
              onClick: () => o(_),
              children: k,
            },
            _,
          ),
        ),
      }),
      n &&
        r === "day" &&
        (() => {
          const _ = (R) => {
              const A = new Date(g + "T00:00:00Z");
              (A.setUTCDate(A.getUTCDate() + R),
                y(A.toISOString().slice(0, 10)));
            },
            k = Math.round(
              (new Date(t.accounting_date + "T00:00:00Z").getTime() -
                new Date(g + "T00:00:00Z").getTime()) /
                864e5,
            ),
            S =
              k === 0
                ? "اليوم"
                : k === 1
                  ? "أمس"
                  : k === 2
                    ? "قبل أمس"
                    : `قبل ${k} أيام`,
            E = new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-latn", {
              timeZone: "UTC",
              weekday: "long",
              day: "numeric",
              month: "long",
            }).format(new Date(g + "T00:00:00Z"));
          return a.jsxs("div", {
            className: "card",
            style: {
              display: "grid",
              gridTemplateColumns: "auto 1fr auto",
              alignItems: "center",
              gap: 8,
              padding: 8,
            },
            children: [
              a.jsx("button", {
                className: "btn ghost sm",
                style: { height: 48, paddingInline: 14, width: "auto" },
                onClick: () => _(-1),
                "aria-label": "اليوم اللي قبله",
                children: a.jsxs("span", {
                  className: "row",
                  style: { gap: 6 },
                  children: [
                    a.jsx("span", {
                      style: { display: "flex" },
                      children: a.jsx(K, { n: "back", size: 16 }),
                    }),
                    "قبله",
                  ],
                }),
              }),
              a.jsxs("label", {
                style: {
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 2,
                  cursor: "pointer",
                },
                children: [
                  a.jsx("span", {
                    style: { fontSize: 15, fontWeight: 500 },
                    children: S,
                  }),
                  a.jsx("span", { className: "tiny", children: E }),
                  a.jsx("input", {
                    "aria-label": "اختر اليوم",
                    type: "date",
                    value: g,
                    max: t.accounting_date,
                    onChange: (R) => R.target.value && y(R.target.value),
                    style: {
                      position: "absolute",
                      inset: 0,
                      opacity: 0,
                      width: "100%",
                      height: "100%",
                    },
                  }),
                ],
              }),
              a.jsx("button", {
                className: "btn ghost sm",
                style: { height: 48, paddingInline: 14, width: "auto" },
                disabled: k <= 0,
                onClick: () => _(1),
                "aria-label": "اليوم اللي بعده",
                children: a.jsxs("span", {
                  className: "row",
                  style: { gap: 6 },
                  children: [
                    "بعده",
                    a.jsx("span", {
                      style: { display: "flex" },
                      className: "fwd",
                      children: a.jsx(K, { n: "back", size: 16 }),
                    }),
                  ],
                }),
              }),
            ],
          });
        })(),
      l
        ? b.map((_) => {
            const k = _.items.some(h);
            return a.jsxs(
              "section",
              {
                style: { display: "flex", flexDirection: "column", gap: 8 },
                children: [
                  a.jsxs("div", {
                    className: "between",
                    style: { padding: "0 4px" },
                    children: [
                      a.jsx("span", { className: "h2", children: _.title }),
                      k &&
                        a.jsx("span", {
                          className: "tiny",
                          children: "النقدية مقفلة · التعديل للمدير",
                        }),
                    ],
                  }),
                  a.jsx("div", {
                    className: "card list",
                    children: _.items.map((S) =>
                      a.jsx(
                        km,
                        { t: S, locked: h(S), onOpen: () => m(S.id) },
                        S.id,
                      ),
                    ),
                  }),
                ],
              },
              _.key,
            );
          })
        : a.jsx(ke, {}),
      l &&
        !l.length &&
        a.jsx("div", {
          className: "card sub",
          style: { textAlign: "center" },
          children: "لا توجد عمليات",
        }),
      f &&
        a.jsx(Sm, {
          id: f,
          role: t.role,
          onClose: () => m(null),
          onChanged: w,
        }),
      a.jsx(kn, { active: "/ledger" }),
    ],
  });
}
async function ox(t) {
  const e = await createImageBitmap(t),
    n = Math.min(1, 1600 / Math.max(e.width, e.height)),
    r = document.createElement("canvas");
  return (
    (r.width = Math.round(e.width * n)),
    (r.height = Math.round(e.height * n)),
    r.getContext("2d").drawImage(e, 0, 0, r.width, r.height),
    await new Promise((s) => r.toBlob((i) => s(i), "image/jpeg", 0.72))
  );
}
function lx() {
  const { me: t } = Me(),
    e = ye(),
    [n, r] = j.useState(null),
    [s, i] = j.useState(""),
    [o, l] = j.useState("none"),
    [c, u] = j.useState(null),
    [d, f] = j.useState(!1),
    [m, g] = j.useState(null),
    [y, w] = j.useState(!1);
  j.useEffect(() => {
    I("sewar_card_reconcile_preview")
      .then(r)
      .catch((b) => e({ text: J(b).message, bad: !0 }));
  }, []);
  async function x(b) {
    if (b) {
      l("uploading");
      try {
        const _ = await ox(b),
          k = `${t.accounting_date}/${crypto.randomUUID()}.jpg`,
          { error: S } = await Vt.storage
            .from("sewar-receipts")
            .upload(k, _, { contentType: "image/jpeg" });
        if (S) throw S;
        (await I("sewar_register_receipt_photo", {
          p_storage_path: k,
          p_kind: "reconciliation_sheet",
        }),
          l("done"));
      } catch (_) {
        (l("none"), e({ text: J(_).message, bad: !0 }));
      }
    }
  }
  async function h() {
    const b = Ke(s) ?? (s.trim() === "0" ? 0 : null);
    if (b === null) {
      e({ text: "أدخل إجمالي الجهاز", bad: !0 });
      return;
    }
    w(!0);
    try {
      const _ = await I("sewar_card_reconcile", {
        p_terminal_total: b,
        p_receipts_reviewed: d,
      });
      (g(_),
        u(Number(_.difference)),
        e({
          text:
            _.status === "matched" ? "مطابق ✓" : "تم تسجيل الفرق وإبلاغ المدير",
        }));
    } catch (_) {
      const k = J(_);
      k.code === "sewar:review_receipts_required"
        ? u(Number(k.hint))
        : e({ text: k.message, bad: !0 });
    } finally {
      w(!1);
    }
  }
  const p =
      m ||
      ((n == null ? void 0 : n.existing_status) &&
        n.existing_status !== "needs_recheck"),
    v = Ke(s);
  return a.jsxs("main", {
    className: "app has-footer",
    children: [
      a.jsx(ve, {
        title: "موازنة الشبكة",
        sub: n ? `دفعة ${Lr(n.window_start)} · 4:00 ← 4:00` : void 0,
        onBack: () => oe("/"),
      }),
      t.role === "manager" &&
        a.jsx("button", {
          className: "link",
          style: { alignSelf: "flex-start" },
          onClick: () => Q("/card-reviews"),
          children: "عرض كل الموازنات (المتوقع مقابل الفعلي) ←",
        }),
      n
        ? p
          ? a.jsxs("section", {
              className: "card",
              style: {
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
                textAlign: "center",
                padding: 28,
              },
              children: [
                a.jsx("span", {
                  className: "ic",
                  style: {
                    width: 64,
                    height: 64,
                    borderRadius: 22,
                    background:
                      ((m == null ? void 0 : m.status) ?? n.existing_status) ===
                      "matched"
                        ? "rgba(18,162,127,.12)"
                        : "var(--coral-tint)",
                  },
                  children: a.jsx(K, {
                    n:
                      ((m == null ? void 0 : m.status) ?? n.existing_status) ===
                      "matched"
                        ? "check"
                        : "info",
                    size: 30,
                    color:
                      ((m == null ? void 0 : m.status) ?? n.existing_status) ===
                      "matched"
                        ? "var(--cash)"
                        : "var(--coral)",
                  }),
                }),
                a.jsx("span", {
                  style: { fontSize: 20, fontWeight: 500 },
                  children:
                    ((m == null ? void 0 : m.status) ?? n.existing_status) ===
                    "matched"
                      ? "مطابق"
                      : "تم تسجيل الفرق",
                }),
                m &&
                  m.status !== "matched" &&
                  a.jsx(C, {
                    style: {
                      fontSize: 36,
                      fontWeight: 300,
                      color: "var(--coral-ink)",
                    },
                    children: (c > 0 ? "+" : "−") + F(Math.abs(c)),
                  }),
                a.jsx("span", {
                  className: "sub",
                  children:
                    "تمت موازنة هذه الدفعة. الدفعة القادمة بعد 4:00 فجراً.",
                }),
              ],
            })
          : a.jsxs(a.Fragment, {
              children: [
                n.existing_status === "needs_recheck" &&
                  a.jsx("div", {
                    className: "banner bad",
                    children:
                      "تغيّرت عمليات شبكة داخل هذه الدفعة بعد موازنتها؛ أعد الموازنة.",
                  }),
                a.jsxs("div", {
                  className: "card",
                  style: { display: "flex", flexDirection: "column", gap: 12 },
                  children: [
                    a.jsxs("div", {
                      className: "field",
                      children: [
                        a.jsx("label", {
                          htmlFor: "tt",
                          children: "إجمالي جهاز الشبكة",
                        }),
                        a.jsx("input", {
                          id: "tt",
                          className: "input",
                          dir: "ltr",
                          inputMode: "decimal",
                          style: { fontSize: 22 },
                          placeholder: "0.00",
                          value: s,
                          onChange: (b) => {
                            (i(b.target.value), u(null), f(!1));
                          },
                        }),
                      ],
                    }),
                    a.jsxs("label", {
                      className: "item",
                      style: { borderBottom: 0, cursor: "pointer" },
                      children: [
                        a.jsx("span", {
                          className: "ic",
                          style: { background: "rgba(18,162,127,.12)" },
                          children: a.jsx(K, {
                            n: "camera",
                            color: "var(--cash)",
                          }),
                        }),
                        a.jsxs("span", {
                          className: "grow",
                          style: { display: "flex", flexDirection: "column" },
                          children: [
                            a.jsx("span", {
                              style: { fontSize: 14 },
                              children: "صورة ورقة الإقفال",
                            }),
                            a.jsx("span", {
                              className: "sub",
                              children:
                                o === "done"
                                  ? "مرفقة ✓"
                                  : o === "uploading"
                                    ? "جارٍ الرفع…"
                                    : "اضغط للتصوير",
                            }),
                          ],
                        }),
                        a.jsx("input", {
                          type: "file",
                          accept: "image/*",
                          capture: "environment",
                          style: { display: "none" },
                          onChange: (b) => {
                            var _;
                            return x(
                              (_ = b.target.files) == null ? void 0 : _[0],
                            );
                          },
                        }),
                      ],
                    }),
                  ],
                }),
                c !== null &&
                  c !== 0 &&
                  a.jsxs("section", {
                    className: "card",
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 6,
                      textAlign: "center",
                      background:
                        "radial-gradient(120% 120% at 50% 0%, rgba(224,96,79,.18), #fff 70%)",
                      borderColor: "rgba(224,96,79,.35)",
                    },
                    children: [
                      a.jsx("span", {
                        className: "tag bad",
                        children: "يوجد فرق",
                      }),
                      a.jsx(C, {
                        style: { fontSize: 46, fontWeight: 300 },
                        children: (c > 0 ? "+" : "−") + F(Math.abs(c)),
                      }),
                      a.jsx("span", {
                        className: "sub",
                        children:
                          c > 0
                            ? "الجهاز أعلى من المسجّل في سوار"
                            : "الجهاز أقل من المسجّل في سوار",
                      }),
                      a.jsx("span", {
                        className: "sub",
                        style: { marginTop: 6 },
                        children:
                          "راجع إيصالات الشبكة وسجّل أو صحّح الناقص من «الحركة»، ثم أكّد.",
                      }),
                      a.jsxs("div", {
                        className: "between",
                        style: { width: "100%", marginTop: 8 },
                        children: [
                          a.jsx("span", {
                            style: { fontSize: 14 },
                            children: "راجعت الإيصالات وأؤكد الفرق",
                          }),
                          a.jsx(Gs, {
                            on: d,
                            onChange: f,
                            label: "تأكيد مراجعة الإيصالات",
                          }),
                        ],
                      }),
                    ],
                  }),
                a.jsx("div", {
                  className: "footer",
                  children: a.jsxs("div", {
                    className: "inner",
                    children: [
                      a.jsx("span", {
                        className: "sub",
                        style: { textAlign: "center" },
                        children:
                          "لا يظهر لك إجمالي النظام · عند تأكيد الفرق يصل المدير تنبيه",
                      }),
                      a.jsx("button", {
                        className: "btn",
                        disabled:
                          y ||
                          (v === null && s.trim() !== "0") ||
                          (c !== null && c !== 0 && !d),
                        onClick: h,
                        children: y
                          ? "جارٍ التحقق…"
                          : c
                            ? "تأكيد الموازنة"
                            : "تحقق وسجّل",
                      }),
                    ],
                  }),
                }),
              ],
            })
        : a.jsx(ke, {}),
      p && a.jsx(kn, { active: "" }),
    ],
  });
}
const Hl = (t, e) => {
  const n = new Date(t + "T12:00:00Z");
  return (n.setUTCDate(n.getUTCDate() + e), n.toISOString().slice(0, 10));
};
function Vl(t, e) {
  return t === "day"
    ? [e, e]
    : t === "week"
      ? [Hl(e, -6), e]
      : t === "month"
        ? [e.slice(0, 8) + "01", e]
        : [e.slice(0, 5) + "01-01", e];
}
function mh() {
  const { me: t } = Me(),
    e = ye(),
    [n, r] = j.useState("month"),
    [s, i] = j.useState(null),
    [o, l] = j.useState([]),
    [c, u] = j.useState([]),
    [d, f] = j.useState(0),
    [m, g] = j.useState(null),
    y = t.accounting_date;
  (j.useEffect(() => {
    const [k, S] = Vl(n, y);
    I("sewar_pnl", { p_from: k, p_to: S })
      .then(i)
      .catch((E) => e({ text: J(E).message, bad: !0 }));
  }, [n]),
    j.useEffect(() => {
      (I("sewar_list_transactions", {
        p_from: Hl(y, -6),
        p_to: y,
        p_include_cancelled: !1,
        p_limit: 1e3,
      })
        .then(l)
        .catch(() => {}),
        I("sewar_alerts", { p_unread_only: !0 })
          .then(u)
          .catch(() => {}),
        I("sewar_recurring_pending", { p_hijri_period: wm(t.accounting_date) })
          .then((k) => f(k.length))
          .catch(() => {}),
        I("sewar_cash_balance")
          .then(g)
          .catch(() => {}));
    }, []));
  const w = j.useMemo(
      () =>
        Array.from({ length: 7 }, (k, S) => {
          const E = Hl(y, S - 6),
            R = o.filter((A) => A.accounting_date === E);
          return {
            d: E,
            rev: R.filter((A) => A.kind === "receipt").reduce(
              (A, N) => A + Number(N.amount),
              0,
            ),
            exp: R.filter((A) => A.kind === "expense").reduce(
              (A, N) => A + Number(N.amount),
              0,
            ),
          };
        }),
      [o],
    ),
    x = Math.max(1, ...w.flatMap((k) => [k.rev, k.exp])),
    h = s ? Number(s.revenue.total) : 0,
    p = (k) => (h ? (Number(k) / h) * 100 : 0),
    v = s
      ? Object.entries(s.expenses.by_category)
          .sort((k, S) => S[1] - k[1])
          .slice(0, 5)
      : [],
    b = Math.max(1, ...v.map((k) => k[1])),
    _ = {
      day: "اليوم",
      week: "آخر 7 أيام",
      month: "هذا الشهر",
      year: "هذه السنة",
    }[n];
  return a.jsxs("main", {
    className: "app",
    children: [
      a.jsxs("header", {
        className: "between",
        style: { padding: "0 4px" },
        children: [
          a.jsxs("div", {
            style: { display: "flex", flexDirection: "column", gap: 3 },
            children: [
              a.jsxs("span", {
                className: "sub",
                children: ["أهلاً ", t.display_name],
              }),
              a.jsx("h1", {
                style: { margin: 0, fontSize: 22, fontWeight: 500 },
                children: "لوحة التحكم",
              }),
            ],
          }),
          a.jsxs("button", {
            className: "iconbtn",
            style: { position: "relative" },
            "aria-label": `التنبيهات، ${c.length} جديدة`,
            onClick: () => Q("/alerts"),
            children: [
              a.jsx(K, { n: "bell" }),
              c.length > 0 &&
                a.jsx("span", {
                  style: {
                    position: "absolute",
                    top: 9,
                    left: 10,
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    background: "var(--coral)",
                    border: "2px solid #fff",
                  },
                }),
            ],
          }),
        ],
      }),
      a.jsx(Zt, {
        label: "الفترة",
        value: n,
        onChange: r,
        options: [
          ["day", "اليوم"],
          ["week", "الأسبوع"],
          ["month", "الشهر"],
          ["year", "السنة"],
        ],
      }),
      s
        ? a.jsxs(a.Fragment, {
            children: [
              a.jsxs("section", {
                className: "hero",
                children: [
                  a.jsx("div", {
                    className: "between",
                    children: a.jsxs("span", {
                      className: "muted",
                      style: { fontSize: 13 },
                      children: ["صافي الربح · ", _],
                    }),
                  }),
                  a.jsxs("div", {
                    className: "big",
                    children: [
                      a.jsx(C, { children: F(s.net_profit) }),
                      " ",
                      a.jsx("span", {
                        className: "muted",
                        style: { fontSize: 13 },
                        children: "ر.س",
                      }),
                    ],
                  }),
                  a.jsxs("div", {
                    style: {
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 10,
                    },
                    children: [
                      a.jsxs("div", {
                        style: {
                          background: "rgba(255,255,255,.12)",
                          borderRadius: 14,
                          padding: "10px 12px",
                        },
                        children: [
                          a.jsx("span", {
                            className: "muted",
                            style: { fontSize: 11 },
                            children: "الإيرادات",
                          }),
                          a.jsx("br", {}),
                          a.jsx(C, {
                            style: { fontSize: 17 },
                            children: F(s.revenue.total),
                          }),
                        ],
                      }),
                      a.jsxs("div", {
                        style: {
                          background: "rgba(255,255,255,.12)",
                          borderRadius: 14,
                          padding: "10px 12px",
                        },
                        children: [
                          a.jsx("span", {
                            className: "muted",
                            style: { fontSize: 11 },
                            children: "المصروفات",
                          }),
                          a.jsx("br", {}),
                          a.jsx(C, {
                            style: { fontSize: 17 },
                            children: F(s.expenses.total),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (c.length > 0 || d > 0) &&
                a.jsxs("div", {
                  style: {
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 12,
                  },
                  children: [
                    c.length > 0 &&
                      a.jsxs("button", {
                        className: "card",
                        onClick: () => Q("/alerts"),
                        style: {
                          textAlign: "start",
                          background: "var(--coral-tint)",
                          borderColor: "rgba(224,96,79,.3)",
                        },
                        children: [
                          a.jsx("span", {
                            className: "sub",
                            style: { color: "var(--coral-ink)" },
                            children: "تنبيهات جديدة",
                          }),
                          a.jsx("br", {}),
                          a.jsx("span", {
                            style: { fontSize: 22 },
                            children: c.length,
                          }),
                        ],
                      }),
                    d > 0 &&
                      a.jsxs("button", {
                        className: "card",
                        onClick: () => Q("/recurring"),
                        style: { textAlign: "start" },
                        children: [
                          a.jsx("span", {
                            className: "sub",
                            children: "مصروفات ثابتة بانتظارك",
                          }),
                          a.jsx("br", {}),
                          a.jsx("span", {
                            style: { fontSize: 22 },
                            children: d,
                          }),
                        ],
                      }),
                  ],
                }),
              a.jsxs("section", {
                className: "card",
                style: { display: "flex", flexDirection: "column", gap: 12 },
                children: [
                  a.jsxs("div", {
                    className: "between",
                    children: [
                      a.jsx("span", {
                        className: "h2",
                        children: "آخر 7 أيام",
                      }),
                      a.jsxs("span", {
                        className: "tiny row",
                        style: { gap: 10 },
                        children: [
                          a.jsxs("span", {
                            className: "row",
                            style: { gap: 4 },
                            children: [
                              a.jsx("span", {
                                style: {
                                  width: 8,
                                  height: 8,
                                  borderRadius: 3,
                                  background: "var(--cash)",
                                },
                              }),
                              "إيراد",
                            ],
                          }),
                          a.jsxs("span", {
                            className: "row",
                            style: { gap: 4 },
                            children: [
                              a.jsx("span", {
                                style: {
                                  width: 8,
                                  height: 8,
                                  borderRadius: 3,
                                  background: "var(--coral)",
                                },
                              }),
                              "مصروف",
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  a.jsx("div", {
                    role: "img",
                    "aria-label": "الإيرادات والمصروفات لآخر 7 أيام",
                    dir: "ltr",
                    style: {
                      height: 130,
                      display: "grid",
                      gridTemplateColumns: "repeat(7,1fr)",
                      gap: 8,
                      alignItems: "end",
                    },
                    children: w.map((k) =>
                      a.jsxs(
                        "div",
                        {
                          style: {
                            display: "flex",
                            gap: 3,
                            alignItems: "flex-end",
                            justifyContent: "center",
                            height: "100%",
                          },
                          children: [
                            a.jsx("span", {
                              style: {
                                width: 10,
                                height: `${Math.max(3, (k.rev / x) * 100)}%`,
                                borderRadius: 5,
                                background:
                                  k.d === y ? "var(--teal)" : "var(--cash)",
                              },
                            }),
                            a.jsx("span", {
                              style: {
                                width: 10,
                                height: `${Math.max(3, (k.exp / x) * 100)}%`,
                                borderRadius: 5,
                                background: "var(--coral)",
                              },
                            }),
                          ],
                        },
                        k.d,
                      ),
                    ),
                  }),
                  a.jsx("div", {
                    dir: "ltr",
                    style: {
                      display: "grid",
                      gridTemplateColumns: "repeat(7,1fr)",
                      gap: 8,
                      fontSize: 10,
                      textAlign: "center",
                      color: "var(--dim)",
                    },
                    children: w.map((k) =>
                      a.jsx("span", { children: k.d.slice(8) }, k.d),
                    ),
                  }),
                ],
              }),
              a.jsxs("section", {
                className: "card row",
                style: { gap: 16 },
                children: [
                  a.jsxs("svg", {
                    role: "img",
                    "aria-label": "طرق الدفع",
                    width: "104",
                    height: "104",
                    viewBox: "0 0 42 42",
                    style: { flex: "none", transform: "rotate(-90deg)" },
                    children: [
                      a.jsx("circle", {
                        cx: "21",
                        cy: "21",
                        r: "15.9",
                        fill: "none",
                        stroke: "var(--track)",
                        strokeWidth: "5",
                      }),
                      h > 0 &&
                        a.jsxs(a.Fragment, {
                          children: [
                            a.jsx("circle", {
                              cx: "21",
                              cy: "21",
                              r: "15.9",
                              fill: "none",
                              stroke: "var(--cash)",
                              strokeWidth: "5",
                              strokeDasharray: `${p(s.revenue.cash)} 100`,
                            }),
                            a.jsx("circle", {
                              cx: "21",
                              cy: "21",
                              r: "15.9",
                              fill: "none",
                              stroke: "var(--card)",
                              strokeWidth: "5",
                              strokeDasharray: `${p(s.revenue.card)} 100`,
                              strokeDashoffset: -p(s.revenue.cash),
                            }),
                            a.jsx("circle", {
                              cx: "21",
                              cy: "21",
                              r: "15.9",
                              fill: "none",
                              stroke: "var(--transfer)",
                              strokeWidth: "5",
                              strokeDasharray: `${p(s.revenue.transfer)} 100`,
                              strokeDashoffset: -(
                                p(s.revenue.cash) + p(s.revenue.card)
                              ),
                            }),
                          ],
                        }),
                    ],
                  }),
                  a.jsxs("div", {
                    className: "grow",
                    style: { display: "flex", flexDirection: "column", gap: 8 },
                    children: [
                      a.jsx("span", { className: "h2", children: "طرق الدفع" }),
                      [
                        ["كاش", "var(--cash)", s.revenue.cash],
                        ["شبكة", "var(--card)", s.revenue.card],
                        ["تحويل", "var(--transfer)", s.revenue.transfer],
                      ].map(([k, S, E]) =>
                        a.jsxs(
                          "div",
                          {
                            className: "between",
                            style: { fontSize: 13 },
                            children: [
                              a.jsxs("span", {
                                className: "sub row",
                                style: { gap: 6 },
                                children: [
                                  a.jsx("span", {
                                    style: {
                                      width: 8,
                                      height: 8,
                                      borderRadius: 3,
                                      background: S,
                                    },
                                  }),
                                  k,
                                ],
                              }),
                              a.jsx(C, { children: hh(E) }),
                            ],
                          },
                          k,
                        ),
                      ),
                    ],
                  }),
                ],
              }),
              v.length > 0 &&
                a.jsxs("section", {
                  className: "card",
                  style: { display: "flex", flexDirection: "column", gap: 10 },
                  children: [
                    a.jsx("span", {
                      className: "h2",
                      children: "أعلى المصروفات",
                    }),
                    v.map(([k, S]) =>
                      a.jsxs(
                        "div",
                        {
                          style: {
                            display: "grid",
                            gridTemplateColumns: "80px 1fr 60px",
                            gap: 10,
                            alignItems: "center",
                            fontSize: 13,
                          },
                          children: [
                            a.jsx("span", { className: "sub", children: k }),
                            a.jsx("span", {
                              style: {
                                height: 8,
                                borderRadius: 8,
                                background: "var(--track)",
                              },
                              children: a.jsx("span", {
                                style: {
                                  display: "block",
                                  height: 8,
                                  borderRadius: 8,
                                  width: `${(S / b) * 100}%`,
                                  background:
                                    k === "بدل إيجار"
                                      ? "var(--teal)"
                                      : "var(--coral)",
                                },
                              }),
                            }),
                            a.jsx(C, {
                              style: { textAlign: "left" },
                              children: hh(S),
                            }),
                          ],
                        },
                        k,
                      ),
                    ),
                  ],
                }),
              a.jsxs("div", {
                style: {
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                },
                children: [
                  a.jsxs("button", {
                    className: "card",
                    style: { textAlign: "start" },
                    onClick: () => Q("/ledger"),
                    children: [
                      a.jsx("span", {
                        className: "sub",
                        children: "رصيد الصندوق",
                      }),
                      a.jsx("br", {}),
                      a.jsx(C, {
                        style: { fontSize: 20 },
                        children: m === null ? "…" : F(m),
                      }),
                    ],
                  }),
                  a.jsxs("button", {
                    className: "card",
                    style: { textAlign: "start" },
                    onClick: () => Q("/adjust"),
                    children: [
                      a.jsx("span", {
                        className: "sub",
                        children: "تسوية عجز / زيادة",
                      }),
                      a.jsx("br", {}),
                      a.jsx("span", {
                        style: { fontSize: 15 },
                        children: "تسجيل ←",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          })
        : a.jsx(ke, {}),
      a.jsx(kn, { active: "/" }),
    ],
  });
}
const cx = { 1: "ليل 4–8 ص", 2: "صباح", 3: "عصر", 4: "ليل 12–4 ص" };
function ux(t, e, n) {
  const r = [
      "التاريخ المحاسبي",
      "الوقت",
      "النوع",
      "الوصف",
      "طريقة الدفع",
      "الفاتورة",
      "المبلغ",
      "الحالة",
      "سبب الإلغاء",
      "سجّلها",
    ],
    s = {
      receipt: "قبض",
      expense: "مصروف",
      liquidation: "تصفية",
      custody_adjustment: "تسوية عهدة",
      opening_balance: "رصيد افتتاحي",
      cash_topup: "تغذية صندوق",
    },
    i = (u) => `"${String(u ?? "").replace(/"/g, '""')}"`,
    o = t.map((u) =>
      [
        u.accounting_date,
        new Date(u.occurred_at).toLocaleString("en-GB", {
          timeZone: "Asia/Riyadh",
        }),
        s[u.kind],
        nu(u),
        u.payment_method ? tu[u.payment_method] : "",
        u.kind === "expense" && !u.is_rent_allowance
          ? u.has_invoice
            ? "بفاتورة"
            : u.has_invoice === !1
              ? "بدون فاتورة"
              : ""
          : "",
        u.amount,
        u.status === "active" ? "سارية" : "ملغاة",
        u.cancel_reason ?? "",
        u.created_by_name_snapshot,
      ]
        .map(i)
        .join(","),
    ),
    l = new Blob(
      [
        "\uFEFF" +
          [r.map(i).join(","), ...o].join(`\r
`),
      ],
      { type: "text/csv;charset=utf-8" },
    ),
    c = document.createElement("a");
  ((c.href = URL.createObjectURL(l)),
    (c.download = `sewar_${e}_${n}.csv`),
    c.click());
}
function dx() {
  const { me: t } = Me(),
    e = ye(),
    [n, r] = j.useState("month"),
    [s, i] = j.useState(Vl("month", t.accounting_date)[0]),
    [o, l] = j.useState(t.accounting_date),
    [c, u] = j.useState(null),
    [d, f] = j.useState(null);
  (j.useEffect(() => {
    if (n !== "custom") {
      const [x, h] = Vl(n, t.accounting_date);
      (i(x), l(h));
    }
  }, [n]),
    j.useEffect(() => {
      (u(null),
        I("sewar_pnl", { p_from: s, p_to: o })
          .then(u)
          .catch((x) => e({ text: J(x).message, bad: !0 })),
        s === o
          ? I("sewar_daily_summary", { p_date: s })
              .then(f)
              .catch(() => {})
          : f(null));
    }, [s, o]));
  const m = c
      ? Object.entries(c.expenses.by_category).sort((x, h) => h[1] - x[1])
      : [],
    g = (c && Number(c.expenses.total)) || 1,
    y = (c && Number(c.revenue.total)) || 1;
  async function w() {
    try {
      ux(
        await I("sewar_list_transactions", {
          p_from: s,
          p_to: o,
          p_limit: 1e3,
        }),
        s,
        o,
      );
    } catch (x) {
      e({ text: J(x).message, bad: !0 });
    }
  }
  return a.jsxs("main", {
    className: "app",
    children: [
      a.jsxs("header", {
        className: "between",
        style: { padding: "0 4px" },
        children: [
          a.jsxs("div", {
            style: { display: "flex", flexDirection: "column", gap: 3 },
            children: [
              a.jsx("h1", {
                style: { margin: 0, fontSize: 22, fontWeight: 500 },
                children: "التقارير",
              }),
              a.jsxs("span", {
                className: "sub",
                children: [
                  a.jsx(C, { children: s }),
                  " ← ",
                  a.jsx(C, { children: o }),
                  " · حسب اليوم المحاسبي",
                ],
              }),
            ],
          }),
          a.jsxs("div", {
            className: "row no-print",
            children: [
              a.jsx("button", {
                className: "iconbtn",
                "aria-label": "تصدير Excel (CSV)",
                onClick: w,
                children: a.jsx(K, { n: "down", size: 18 }),
              }),
              a.jsx("button", {
                className: "iconbtn",
                "aria-label": "طباعة / PDF",
                style: {
                  background: "var(--teal)",
                  borderColor: "var(--teal)",
                },
                onClick: () => print(),
                children: a.jsx(K, { n: "doc", size: 18, color: "#fff" }),
              }),
            ],
          }),
        ],
      }),
      a.jsx("div", {
        className: "no-print",
        children: a.jsx(Zt, {
          label: "الفترة",
          value: n,
          onChange: r,
          options: [
            ["day", "يوم"],
            ["week", "أسبوع"],
            ["month", "شهر"],
            ["year", "سنة"],
            ["custom", "مخصص"],
          ],
        }),
      }),
      n === "custom" &&
        a.jsxs("div", {
          className: "row no-print",
          children: [
            a.jsx("input", {
              "aria-label": "من",
              type: "date",
              className: "input",
              value: s,
              onChange: (x) => i(x.target.value),
            }),
            a.jsx("input", {
              "aria-label": "إلى",
              type: "date",
              className: "input",
              value: o,
              onChange: (x) => l(x.target.value),
            }),
          ],
        }),
      c
        ? a.jsxs(a.Fragment, {
            children: [
              a.jsxs("div", {
                style: {
                  display: "grid",
                  gridTemplateColumns: "repeat(3,1fr)",
                  gap: 8,
                },
                children: [
                  a.jsxs("div", {
                    className: "card",
                    style: { padding: 12 },
                    children: [
                      a.jsx("span", {
                        className: "tiny",
                        children: "الإيرادات",
                      }),
                      a.jsx("br", {}),
                      a.jsx(C, {
                        style: { fontSize: 16 },
                        children: F(c.revenue.total),
                      }),
                    ],
                  }),
                  a.jsxs("div", {
                    className: "card",
                    style: { padding: 12 },
                    children: [
                      a.jsx("span", {
                        className: "tiny",
                        children: "المصروفات",
                      }),
                      a.jsx("br", {}),
                      a.jsx(C, {
                        style: { fontSize: 16 },
                        children: F(c.expenses.total),
                      }),
                    ],
                  }),
                  a.jsxs("div", {
                    className: "card",
                    style: {
                      padding: 12,
                      background: "var(--teal)",
                      color: "#fff",
                      borderColor: "var(--teal)",
                    },
                    children: [
                      a.jsx("span", {
                        style: { fontSize: 11, color: "var(--on-teal)" },
                        children: "صافي الربح",
                      }),
                      a.jsx("br", {}),
                      a.jsx(C, {
                        style: { fontSize: 16 },
                        children: F(c.net_profit),
                      }),
                    ],
                  }),
                ],
              }),
              a.jsxs("section", {
                className: "card",
                style: { display: "flex", flexDirection: "column", gap: 10 },
                children: [
                  a.jsx("span", {
                    className: "h2",
                    children: "مصادر الإيراد وطرق الدفع",
                  }),
                  a.jsxs("div", {
                    style: {
                      display: "flex",
                      height: 14,
                      borderRadius: 14,
                      overflow: "hidden",
                      gap: 3,
                    },
                    children: [
                      a.jsx("span", {
                        style: {
                          width: `${(c.revenue.rent / y) * 100}%`,
                          background: "var(--teal)",
                        },
                      }),
                      a.jsx("span", {
                        style: {
                          width: `${(c.revenue.food_beverage / y) * 100}%`,
                          background: "#7FC4C0",
                        },
                      }),
                    ],
                  }),
                  a.jsxs("div", {
                    className: "between",
                    style: { fontSize: 13 },
                    children: [
                      a.jsxs("span", {
                        children: [
                          "إيجار ",
                          a.jsx(C, {
                            className: "sub",
                            children: F(c.revenue.rent),
                          }),
                        ],
                      }),
                      a.jsxs("span", {
                        children: [
                          "مشروبات وأغذية ",
                          a.jsx(C, {
                            className: "sub",
                            children: F(c.revenue.food_beverage),
                          }),
                        ],
                      }),
                    ],
                  }),
                  [
                    ["كاش", "var(--cash)", c.revenue.cash],
                    ["شبكة", "var(--card)", c.revenue.card],
                    ["تحويل", "var(--transfer)", c.revenue.transfer],
                  ].map(([x, h, p]) =>
                    a.jsxs(
                      "div",
                      {
                        style: {
                          display: "grid",
                          gridTemplateColumns: "60px 1fr 90px",
                          gap: 10,
                          alignItems: "center",
                          fontSize: 13,
                        },
                        children: [
                          a.jsx("span", { className: "sub", children: x }),
                          a.jsx("span", {
                            style: {
                              height: 8,
                              borderRadius: 8,
                              background: "var(--track)",
                            },
                            children: a.jsx("span", {
                              style: {
                                display: "block",
                                height: 8,
                                borderRadius: 8,
                                width: `${(p / y) * 100}%`,
                                background: h,
                              },
                            }),
                          }),
                          a.jsx(C, {
                            style: { textAlign: "left" },
                            children: F(p),
                          }),
                        ],
                      },
                      x,
                    ),
                  ),
                ],
              }),
              a.jsxs("section", {
                className: "card",
                style: { display: "flex", flexDirection: "column", gap: 10 },
                children: [
                  a.jsxs("div", {
                    className: "between",
                    children: [
                      a.jsx("span", {
                        className: "h2",
                        children: "المصروفات حسب البند",
                      }),
                      a.jsxs("span", {
                        className: "tiny",
                        children: [
                          "عهدة الصندوق ",
                          a.jsx(C, { children: F(c.expenses.from_custody) }),
                          " · حساب المؤسسة ",
                          a.jsx(C, { children: F(c.expenses.from_owner) }),
                        ],
                      }),
                    ],
                  }),
                  m.map(([x, h]) =>
                    a.jsxs(
                      "div",
                      {
                        style: {
                          display: "grid",
                          gridTemplateColumns: "80px 1fr 80px 36px",
                          gap: 8,
                          alignItems: "center",
                          fontSize: 13,
                        },
                        children: [
                          a.jsx("span", { children: x }),
                          a.jsx("span", {
                            style: {
                              height: 8,
                              borderRadius: 8,
                              background: "var(--track)",
                            },
                            children: a.jsx("span", {
                              style: {
                                display: "block",
                                height: 8,
                                borderRadius: 8,
                                width: `${(h / g) * 100}%`,
                                background:
                                  x === "بدل إيجار"
                                    ? "var(--teal)"
                                    : "var(--coral)",
                              },
                            }),
                          }),
                          a.jsx(C, {
                            style: { textAlign: "left" },
                            children: F(h),
                          }),
                          a.jsxs("span", {
                            className: "tiny",
                            children: [Math.round((h / g) * 100), "٪"],
                          }),
                        ],
                      },
                      x,
                    ),
                  ),
                  !m.length &&
                    a.jsx("span", {
                      className: "sub",
                      children: "لا توجد مصروفات في الفترة",
                    }),
                ],
              }),
              a.jsxs("section", {
                className: "card",
                style: { display: "flex", flexDirection: "column", gap: 4 },
                "aria-label": "المصروفات حسب الفاتورة",
                children: [
                  a.jsx("span", {
                    className: "h2",
                    children: "المصروفات والفواتير",
                  }),
                  a.jsx("span", {
                    className: "tiny",
                    children: "للضريبة: المصروف اللي بفاتورة",
                  }),
                  a.jsxs("div", {
                    className: "kv",
                    children: [
                      a.jsx("span", { children: "بفواتير" }),
                      a.jsx(C, {
                        style: { fontSize: 16 },
                        children: F(c.expenses.with_invoice ?? 0),
                      }),
                    ],
                  }),
                  a.jsxs("div", {
                    className: "kv",
                    children: [
                      a.jsx("span", { children: "بدون فواتير" }),
                      a.jsx(C, {
                        style: { fontSize: 16 },
                        children: F(c.expenses.without_invoice ?? 0),
                      }),
                    ],
                  }),
                  a.jsxs("div", {
                    className: "kv",
                    style: { fontWeight: 600 },
                    children: [
                      a.jsx("span", { children: "الإجمالي" }),
                      a.jsx(C, {
                        style: { fontSize: 16 },
                        children: F(c.expenses.total),
                      }),
                    ],
                  }),
                ],
              }),
              a.jsxs("div", {
                style: {
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 12,
                },
                children: [
                  a.jsxs("div", {
                    className: "card",
                    children: [
                      a.jsx("span", {
                        className: "sub",
                        children: "تسويات العهدة · خارج الربح",
                      }),
                      a.jsx("br", {}),
                      "عجز ",
                      a.jsx(C, {
                        style: { color: "var(--coral)" },
                        children: F(c.custody_shortages),
                      }),
                      a.jsx("br", {}),
                      "زيادة ",
                      a.jsx(C, {
                        className: "amt-in",
                        children: F(c.custody_overages),
                      }),
                    ],
                  }),
                  a.jsxs("div", {
                    className: "card",
                    children: [
                      a.jsx("span", {
                        className: "sub",
                        children: "التصفيات للمالك",
                      }),
                      a.jsx("br", {}),
                      a.jsx(C, {
                        style: { fontSize: 18 },
                        children: F(c.liquidations),
                      }),
                    ],
                  }),
                ],
              }),
              d &&
                a.jsxs("section", {
                  className: "card",
                  style: { display: "flex", flexDirection: "column", gap: 6 },
                  children: [
                    a.jsx("span", {
                      className: "h2",
                      children: "اليوم بالمقاطع الأربعة",
                    }),
                    [1, 2, 3, 4].map((x) => {
                      const h = d.segments.filter((b) => b.day_segment === x),
                        p = h
                          .filter((b) => b.kind === "receipt")
                          .reduce((b, _) => b + Number(_.total), 0),
                        v = h
                          .filter((b) => b.kind === "expense")
                          .reduce((b, _) => b + Number(_.total), 0);
                      return a.jsxs(
                        "div",
                        {
                          className: "kv",
                          children: [
                            a.jsx("span", { children: cx[x] }),
                            a.jsxs("span", {
                              className: "sub",
                              children: [
                                "قبض ",
                                a.jsx(C, {
                                  className: "amt-in",
                                  children: F(p),
                                }),
                                " · صرف ",
                                a.jsx(C, { children: F(v) }),
                              ],
                            }),
                          ],
                        },
                        x,
                      );
                    }),
                  ],
                }),
              a.jsx("span", {
                className: "tiny no-print",
                style: { textAlign: "center" },
                children:
                  "التقرير اليومي بالبريد وملفات Excel المنسقة تُضاف في المرحلة الرابعة",
              }),
            ],
          })
        : a.jsx(ke, {}),
      a.jsx(kn, { active: "/reports" }),
    ],
  });
}
var oi = {},
  hx = function () {
    return (
      typeof Promise == "function" &&
      Promise.prototype &&
      Promise.prototype.then
    );
  },
  Nm = {},
  it = {};
let au;
const fx = [
  0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581, 655,
  733, 815, 901, 991, 1085, 1156, 1258, 1364, 1474, 1588, 1706, 1828, 1921,
  2051, 2185, 2323, 2465, 2611, 2761, 2876, 3034, 3196, 3362, 3532, 3706,
];
it.getSymbolSize = function (e) {
  if (!e) throw new Error('"version" cannot be null or undefined');
  if (e < 1 || e > 40)
    throw new Error('"version" should be in range from 1 to 40');
  return e * 4 + 17;
};
it.getSymbolTotalCodewords = function (e) {
  return fx[e];
};
it.getBCHDigit = function (t) {
  let e = 0;
  for (; t !== 0;) (e++, (t >>>= 1));
  return e;
};
it.setToSJISFunction = function (e) {
  if (typeof e != "function")
    throw new Error('"toSJISFunc" is not a valid function.');
  au = e;
};
it.isKanjiModeEnabled = function () {
  return typeof au < "u";
};
it.toSJIS = function (e) {
  return au(e);
};
var eo = {};
(function (t) {
  ((t.L = { bit: 1 }),
    (t.M = { bit: 0 }),
    (t.Q = { bit: 3 }),
    (t.H = { bit: 2 }));
  function e(n) {
    if (typeof n != "string") throw new Error("Param is not a string");
    switch (n.toLowerCase()) {
      case "l":
      case "low":
        return t.L;
      case "m":
      case "medium":
        return t.M;
      case "q":
      case "quartile":
        return t.Q;
      case "h":
      case "high":
        return t.H;
      default:
        throw new Error("Unknown EC Level: " + n);
    }
  }
  ((t.isValid = function (r) {
    return r && typeof r.bit < "u" && r.bit >= 0 && r.bit < 4;
  }),
    (t.from = function (r, s) {
      if (t.isValid(r)) return r;
      try {
        return e(r);
      } catch {
        return s;
      }
    }));
})(eo);
function Cm() {
  ((this.buffer = []), (this.length = 0));
}
Cm.prototype = {
  get: function (t) {
    const e = Math.floor(t / 8);
    return ((this.buffer[e] >>> (7 - (t % 8))) & 1) === 1;
  },
  put: function (t, e) {
    for (let n = 0; n < e; n++) this.putBit(((t >>> (e - n - 1)) & 1) === 1);
  },
  getLengthInBits: function () {
    return this.length;
  },
  putBit: function (t) {
    const e = Math.floor(this.length / 8);
    (this.buffer.length <= e && this.buffer.push(0),
      t && (this.buffer[e] |= 128 >>> (this.length % 8)),
      this.length++);
  },
};
var px = Cm;
function li(t) {
  if (!t || t < 1)
    throw new Error("BitMatrix size must be defined and greater than 0");
  ((this.size = t),
    (this.data = new Uint8Array(t * t)),
    (this.reservedBit = new Uint8Array(t * t)));
}
li.prototype.set = function (t, e, n, r) {
  const s = t * this.size + e;
  ((this.data[s] = n), r && (this.reservedBit[s] = !0));
};
li.prototype.get = function (t, e) {
  return this.data[t * this.size + e];
};
li.prototype.xor = function (t, e, n) {
  this.data[t * this.size + e] ^= n;
};
li.prototype.isReserved = function (t, e) {
  return this.reservedBit[t * this.size + e];
};
var mx = li,
  Tm = {};
(function (t) {
  const e = it.getSymbolSize;
  ((t.getRowColCoords = function (r) {
    if (r === 1) return [];
    const s = Math.floor(r / 7) + 2,
      i = e(r),
      o = i === 145 ? 26 : Math.ceil((i - 13) / (2 * s - 2)) * 2,
      l = [i - 7];
    for (let c = 1; c < s - 1; c++) l[c] = l[c - 1] - o;
    return (l.push(6), l.reverse());
  }),
    (t.getPositions = function (r) {
      const s = [],
        i = t.getRowColCoords(r),
        o = i.length;
      for (let l = 0; l < o; l++)
        for (let c = 0; c < o; c++)
          (l === 0 && c === 0) ||
            (l === 0 && c === o - 1) ||
            (l === o - 1 && c === 0) ||
            s.push([i[l], i[c]]);
      return s;
    }));
})(Tm);
var Rm = {};
const gx = it.getSymbolSize,
  gh = 7;
Rm.getPositions = function (e) {
  const n = gx(e);
  return [
    [0, 0],
    [n - gh, 0],
    [0, n - gh],
  ];
};
var Am = {};
(function (t) {
  t.Patterns = {
    PATTERN000: 0,
    PATTERN001: 1,
    PATTERN010: 2,
    PATTERN011: 3,
    PATTERN100: 4,
    PATTERN101: 5,
    PATTERN110: 6,
    PATTERN111: 7,
  };
  const e = { N1: 3, N2: 3, N3: 40, N4: 10 };
  ((t.isValid = function (s) {
    return s != null && s !== "" && !isNaN(s) && s >= 0 && s <= 7;
  }),
    (t.from = function (s) {
      return t.isValid(s) ? parseInt(s, 10) : void 0;
    }),
    (t.getPenaltyN1 = function (s) {
      const i = s.size;
      let o = 0,
        l = 0,
        c = 0,
        u = null,
        d = null;
      for (let f = 0; f < i; f++) {
        ((l = c = 0), (u = d = null));
        for (let m = 0; m < i; m++) {
          let g = s.get(f, m);
          (g === u ? l++ : (l >= 5 && (o += e.N1 + (l - 5)), (u = g), (l = 1)),
            (g = s.get(m, f)),
            g === d
              ? c++
              : (c >= 5 && (o += e.N1 + (c - 5)), (d = g), (c = 1)));
        }
        (l >= 5 && (o += e.N1 + (l - 5)), c >= 5 && (o += e.N1 + (c - 5)));
      }
      return o;
    }),
    (t.getPenaltyN2 = function (s) {
      const i = s.size;
      let o = 0;
      for (let l = 0; l < i - 1; l++)
        for (let c = 0; c < i - 1; c++) {
          const u =
            s.get(l, c) +
            s.get(l, c + 1) +
            s.get(l + 1, c) +
            s.get(l + 1, c + 1);
          (u === 4 || u === 0) && o++;
        }
      return o * e.N2;
    }),
    (t.getPenaltyN3 = function (s) {
      const i = s.size;
      let o = 0,
        l = 0,
        c = 0;
      for (let u = 0; u < i; u++) {
        l = c = 0;
        for (let d = 0; d < i; d++)
          ((l = ((l << 1) & 2047) | s.get(u, d)),
            d >= 10 && (l === 1488 || l === 93) && o++,
            (c = ((c << 1) & 2047) | s.get(d, u)),
            d >= 10 && (c === 1488 || c === 93) && o++);
      }
      return o * e.N3;
    }),
    (t.getPenaltyN4 = function (s) {
      let i = 0;
      const o = s.data.length;
      for (let c = 0; c < o; c++) i += s.data[c];
      return Math.abs(Math.ceil((i * 100) / o / 5) - 10) * e.N4;
    }));
  function n(r, s, i) {
    switch (r) {
      case t.Patterns.PATTERN000:
        return (s + i) % 2 === 0;
      case t.Patterns.PATTERN001:
        return s % 2 === 0;
      case t.Patterns.PATTERN010:
        return i % 3 === 0;
      case t.Patterns.PATTERN011:
        return (s + i) % 3 === 0;
      case t.Patterns.PATTERN100:
        return (Math.floor(s / 2) + Math.floor(i / 3)) % 2 === 0;
      case t.Patterns.PATTERN101:
        return ((s * i) % 2) + ((s * i) % 3) === 0;
      case t.Patterns.PATTERN110:
        return (((s * i) % 2) + ((s * i) % 3)) % 2 === 0;
      case t.Patterns.PATTERN111:
        return (((s * i) % 3) + ((s + i) % 2)) % 2 === 0;
      default:
        throw new Error("bad maskPattern:" + r);
    }
  }
  ((t.applyMask = function (s, i) {
    const o = i.size;
    for (let l = 0; l < o; l++)
      for (let c = 0; c < o; c++) i.isReserved(c, l) || i.xor(c, l, n(s, c, l));
  }),
    (t.getBestMask = function (s, i) {
      const o = Object.keys(t.Patterns).length;
      let l = 0,
        c = 1 / 0;
      for (let u = 0; u < o; u++) {
        (i(u), t.applyMask(u, s));
        const d =
          t.getPenaltyN1(s) +
          t.getPenaltyN2(s) +
          t.getPenaltyN3(s) +
          t.getPenaltyN4(s);
        (t.applyMask(u, s), d < c && ((c = d), (l = u)));
      }
      return l;
    }));
})(Am);
var to = {};
const cn = eo,
  Ii = [
    1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1, 2, 2, 4, 1, 2, 4, 4, 2, 4, 4, 4, 2,
    4, 6, 5, 2, 4, 6, 6, 2, 5, 8, 8, 4, 5, 8, 8, 4, 5, 8, 11, 4, 8, 10, 11, 4,
    9, 12, 16, 4, 9, 16, 16, 6, 10, 12, 18, 6, 10, 17, 16, 6, 11, 16, 19, 6, 13,
    18, 21, 7, 14, 21, 25, 8, 16, 20, 25, 8, 17, 23, 25, 9, 17, 23, 34, 9, 18,
    25, 30, 10, 20, 27, 32, 12, 21, 29, 35, 12, 23, 34, 37, 12, 25, 34, 40, 13,
    26, 35, 42, 14, 28, 38, 45, 15, 29, 40, 48, 16, 31, 43, 51, 17, 33, 45, 54,
    18, 35, 48, 57, 19, 37, 51, 60, 19, 38, 53, 63, 20, 40, 56, 66, 21, 43, 59,
    70, 22, 45, 62, 74, 24, 47, 65, 77, 25, 49, 68, 81,
  ],
  Oi = [
    7, 10, 13, 17, 10, 16, 22, 28, 15, 26, 36, 44, 20, 36, 52, 64, 26, 48, 72,
    88, 36, 64, 96, 112, 40, 72, 108, 130, 48, 88, 132, 156, 60, 110, 160, 192,
    72, 130, 192, 224, 80, 150, 224, 264, 96, 176, 260, 308, 104, 198, 288, 352,
    120, 216, 320, 384, 132, 240, 360, 432, 144, 280, 408, 480, 168, 308, 448,
    532, 180, 338, 504, 588, 196, 364, 546, 650, 224, 416, 600, 700, 224, 442,
    644, 750, 252, 476, 690, 816, 270, 504, 750, 900, 300, 560, 810, 960, 312,
    588, 870, 1050, 336, 644, 952, 1110, 360, 700, 1020, 1200, 390, 728, 1050,
    1260, 420, 784, 1140, 1350, 450, 812, 1200, 1440, 480, 868, 1290, 1530, 510,
    924, 1350, 1620, 540, 980, 1440, 1710, 570, 1036, 1530, 1800, 570, 1064,
    1590, 1890, 600, 1120, 1680, 1980, 630, 1204, 1770, 2100, 660, 1260, 1860,
    2220, 720, 1316, 1950, 2310, 750, 1372, 2040, 2430,
  ];
to.getBlocksCount = function (e, n) {
  switch (n) {
    case cn.L:
      return Ii[(e - 1) * 4 + 0];
    case cn.M:
      return Ii[(e - 1) * 4 + 1];
    case cn.Q:
      return Ii[(e - 1) * 4 + 2];
    case cn.H:
      return Ii[(e - 1) * 4 + 3];
    default:
      return;
  }
};
to.getTotalCodewordsCount = function (e, n) {
  switch (n) {
    case cn.L:
      return Oi[(e - 1) * 4 + 0];
    case cn.M:
      return Oi[(e - 1) * 4 + 1];
    case cn.Q:
      return Oi[(e - 1) * 4 + 2];
    case cn.H:
      return Oi[(e - 1) * 4 + 3];
    default:
      return;
  }
};
var Pm = {},
  no = {};
const bs = new Uint8Array(512),
  Pa = new Uint8Array(256);
(function () {
  let e = 1;
  for (let n = 0; n < 255; n++)
    ((bs[n] = e), (Pa[e] = n), (e <<= 1), e & 256 && (e ^= 285));
  for (let n = 255; n < 512; n++) bs[n] = bs[n - 255];
})();
no.log = function (e) {
  if (e < 1) throw new Error("log(" + e + ")");
  return Pa[e];
};
no.exp = function (e) {
  return bs[e];
};
no.mul = function (e, n) {
  return e === 0 || n === 0 ? 0 : bs[Pa[e] + Pa[n]];
};
(function (t) {
  const e = no;
  ((t.mul = function (r, s) {
    const i = new Uint8Array(r.length + s.length - 1);
    for (let o = 0; o < r.length; o++)
      for (let l = 0; l < s.length; l++) i[o + l] ^= e.mul(r[o], s[l]);
    return i;
  }),
    (t.mod = function (r, s) {
      let i = new Uint8Array(r);
      for (; i.length - s.length >= 0;) {
        const o = i[0];
        for (let c = 0; c < s.length; c++) i[c] ^= e.mul(s[c], o);
        let l = 0;
        for (; l < i.length && i[l] === 0;) l++;
        i = i.slice(l);
      }
      return i;
    }),
    (t.generateECPolynomial = function (r) {
      let s = new Uint8Array([1]);
      for (let i = 0; i < r; i++) s = t.mul(s, new Uint8Array([1, e.exp(i)]));
      return s;
    }));
})(Pm);
const Im = Pm;
function ou(t) {
  ((this.genPoly = void 0),
    (this.degree = t),
    this.degree && this.initialize(this.degree));
}
ou.prototype.initialize = function (e) {
  ((this.degree = e), (this.genPoly = Im.generateECPolynomial(this.degree)));
};
ou.prototype.encode = function (e) {
  if (!this.genPoly) throw new Error("Encoder not initialized");
  const n = new Uint8Array(e.length + this.degree);
  n.set(e);
  const r = Im.mod(n, this.genPoly),
    s = this.degree - r.length;
  if (s > 0) {
    const i = new Uint8Array(this.degree);
    return (i.set(r, s), i);
  }
  return r;
};
var yx = ou,
  Om = {},
  jn = {},
  lu = {};
lu.isValid = function (e) {
  return !isNaN(e) && e >= 1 && e <= 40;
};
var It = {};
const $m = "[0-9]+",
  vx = "[A-Z $%*+\\-./:]+";
let Js =
  "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
Js = Js.replace(/u/g, "\\u");
const wx =
  "(?:(?![A-Z0-9 $%*+\\-./:]|" +
  Js +
  `)(?:.|[\r
]))+`;
It.KANJI = new RegExp(Js, "g");
It.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
It.BYTE = new RegExp(wx, "g");
It.NUMERIC = new RegExp($m, "g");
It.ALPHANUMERIC = new RegExp(vx, "g");
const _x = new RegExp("^" + Js + "$"),
  xx = new RegExp("^" + $m + "$"),
  bx = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
It.testKanji = function (e) {
  return _x.test(e);
};
It.testNumeric = function (e) {
  return xx.test(e);
};
It.testAlphanumeric = function (e) {
  return bx.test(e);
};
(function (t) {
  const e = lu,
    n = It;
  ((t.NUMERIC = { id: "Numeric", bit: 1, ccBits: [10, 12, 14] }),
    (t.ALPHANUMERIC = { id: "Alphanumeric", bit: 2, ccBits: [9, 11, 13] }),
    (t.BYTE = { id: "Byte", bit: 4, ccBits: [8, 16, 16] }),
    (t.KANJI = { id: "Kanji", bit: 8, ccBits: [8, 10, 12] }),
    (t.MIXED = { bit: -1 }),
    (t.getCharCountIndicator = function (i, o) {
      if (!i.ccBits) throw new Error("Invalid mode: " + i);
      if (!e.isValid(o)) throw new Error("Invalid version: " + o);
      return o >= 1 && o < 10
        ? i.ccBits[0]
        : o < 27
          ? i.ccBits[1]
          : i.ccBits[2];
    }),
    (t.getBestModeForData = function (i) {
      return n.testNumeric(i)
        ? t.NUMERIC
        : n.testAlphanumeric(i)
          ? t.ALPHANUMERIC
          : n.testKanji(i)
            ? t.KANJI
            : t.BYTE;
    }),
    (t.toString = function (i) {
      if (i && i.id) return i.id;
      throw new Error("Invalid mode");
    }),
    (t.isValid = function (i) {
      return i && i.bit && i.ccBits;
    }));
  function r(s) {
    if (typeof s != "string") throw new Error("Param is not a string");
    switch (s.toLowerCase()) {
      case "numeric":
        return t.NUMERIC;
      case "alphanumeric":
        return t.ALPHANUMERIC;
      case "kanji":
        return t.KANJI;
      case "byte":
        return t.BYTE;
      default:
        throw new Error("Unknown mode: " + s);
    }
  }
  t.from = function (i, o) {
    if (t.isValid(i)) return i;
    try {
      return r(i);
    } catch {
      return o;
    }
  };
})(jn);
(function (t) {
  const e = it,
    n = to,
    r = eo,
    s = jn,
    i = lu,
    o = 7973,
    l = e.getBCHDigit(o);
  function c(m, g, y) {
    for (let w = 1; w <= 40; w++) if (g <= t.getCapacity(w, y, m)) return w;
  }
  function u(m, g) {
    return s.getCharCountIndicator(m, g) + 4;
  }
  function d(m, g) {
    let y = 0;
    return (
      m.forEach(function (w) {
        const x = u(w.mode, g);
        y += x + w.getBitsLength();
      }),
      y
    );
  }
  function f(m, g) {
    for (let y = 1; y <= 40; y++)
      if (d(m, y) <= t.getCapacity(y, g, s.MIXED)) return y;
  }
  ((t.from = function (g, y) {
    return i.isValid(g) ? parseInt(g, 10) : y;
  }),
    (t.getCapacity = function (g, y, w) {
      if (!i.isValid(g)) throw new Error("Invalid QR Code version");
      typeof w > "u" && (w = s.BYTE);
      const x = e.getSymbolTotalCodewords(g),
        h = n.getTotalCodewordsCount(g, y),
        p = (x - h) * 8;
      if (w === s.MIXED) return p;
      const v = p - u(w, g);
      switch (w) {
        case s.NUMERIC:
          return Math.floor((v / 10) * 3);
        case s.ALPHANUMERIC:
          return Math.floor((v / 11) * 2);
        case s.KANJI:
          return Math.floor(v / 13);
        case s.BYTE:
        default:
          return Math.floor(v / 8);
      }
    }),
    (t.getBestVersionForData = function (g, y) {
      let w;
      const x = r.from(y, r.M);
      if (Array.isArray(g)) {
        if (g.length > 1) return f(g, x);
        if (g.length === 0) return 1;
        w = g[0];
      } else w = g;
      return c(w.mode, w.getLength(), x);
    }),
    (t.getEncodedBits = function (g) {
      if (!i.isValid(g) || g < 7) throw new Error("Invalid QR Code version");
      let y = g << 12;
      for (; e.getBCHDigit(y) - l >= 0;) y ^= o << (e.getBCHDigit(y) - l);
      return (g << 12) | y;
    }));
})(Om);
var Dm = {};
const Kl = it,
  Lm = 1335,
  jx = 21522,
  yh = Kl.getBCHDigit(Lm);
Dm.getEncodedBits = function (e, n) {
  const r = (e.bit << 3) | n;
  let s = r << 10;
  for (; Kl.getBCHDigit(s) - yh >= 0;) s ^= Lm << (Kl.getBCHDigit(s) - yh);
  return ((r << 10) | s) ^ jx;
};
var Um = {};
const kx = jn;
function Ur(t) {
  ((this.mode = kx.NUMERIC), (this.data = t.toString()));
}
Ur.getBitsLength = function (e) {
  return 10 * Math.floor(e / 3) + (e % 3 ? (e % 3) * 3 + 1 : 0);
};
Ur.prototype.getLength = function () {
  return this.data.length;
};
Ur.prototype.getBitsLength = function () {
  return Ur.getBitsLength(this.data.length);
};
Ur.prototype.write = function (e) {
  let n, r, s;
  for (n = 0; n + 3 <= this.data.length; n += 3)
    ((r = this.data.substr(n, 3)), (s = parseInt(r, 10)), e.put(s, 10));
  const i = this.data.length - n;
  i > 0 &&
    ((r = this.data.substr(n)), (s = parseInt(r, 10)), e.put(s, i * 3 + 1));
};
var Sx = Ur;
const Ex = jn,
  Uo = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
    " ",
    "$",
    "%",
    "*",
    "+",
    "-",
    ".",
    "/",
    ":",
  ];
function Mr(t) {
  ((this.mode = Ex.ALPHANUMERIC), (this.data = t));
}
Mr.getBitsLength = function (e) {
  return 11 * Math.floor(e / 2) + 6 * (e % 2);
};
Mr.prototype.getLength = function () {
  return this.data.length;
};
Mr.prototype.getBitsLength = function () {
  return Mr.getBitsLength(this.data.length);
};
Mr.prototype.write = function (e) {
  let n;
  for (n = 0; n + 2 <= this.data.length; n += 2) {
    let r = Uo.indexOf(this.data[n]) * 45;
    ((r += Uo.indexOf(this.data[n + 1])), e.put(r, 11));
  }
  this.data.length % 2 && e.put(Uo.indexOf(this.data[n]), 6);
};
var Nx = Mr;
const Cx = jn;
function Br(t) {
  ((this.mode = Cx.BYTE),
    typeof t == "string"
      ? (this.data = new TextEncoder().encode(t))
      : (this.data = new Uint8Array(t)));
}
Br.getBitsLength = function (e) {
  return e * 8;
};
Br.prototype.getLength = function () {
  return this.data.length;
};
Br.prototype.getBitsLength = function () {
  return Br.getBitsLength(this.data.length);
};
Br.prototype.write = function (t) {
  for (let e = 0, n = this.data.length; e < n; e++) t.put(this.data[e], 8);
};
var Tx = Br;
const Rx = jn,
  Ax = it;
function Fr(t) {
  ((this.mode = Rx.KANJI), (this.data = t));
}
Fr.getBitsLength = function (e) {
  return e * 13;
};
Fr.prototype.getLength = function () {
  return this.data.length;
};
Fr.prototype.getBitsLength = function () {
  return Fr.getBitsLength(this.data.length);
};
Fr.prototype.write = function (t) {
  let e;
  for (e = 0; e < this.data.length; e++) {
    let n = Ax.toSJIS(this.data[e]);
    if (n >= 33088 && n <= 40956) n -= 33088;
    else if (n >= 57408 && n <= 60351) n -= 49472;
    else
      throw new Error(
        "Invalid SJIS character: " +
          this.data[e] +
          `
Make sure your charset is UTF-8`,
      );
    ((n = ((n >>> 8) & 255) * 192 + (n & 255)), t.put(n, 13));
  }
};
var Px = Fr,
  Mm = { exports: {} };
(function (t) {
  var e = {
    single_source_shortest_paths: function (n, r, s) {
      var i = {},
        o = {};
      o[r] = 0;
      var l = e.PriorityQueue.make();
      l.push(r, 0);
      for (var c, u, d, f, m, g, y, w, x; !l.empty();) {
        ((c = l.pop()), (u = c.value), (f = c.cost), (m = n[u] || {}));
        for (d in m)
          m.hasOwnProperty(d) &&
            ((g = m[d]),
            (y = f + g),
            (w = o[d]),
            (x = typeof o[d] > "u"),
            (x || w > y) && ((o[d] = y), l.push(d, y), (i[d] = u)));
      }
      if (typeof s < "u" && typeof o[s] > "u") {
        var h = ["Could not find a path from ", r, " to ", s, "."].join("");
        throw new Error(h);
      }
      return i;
    },
    extract_shortest_path_from_predecessor_list: function (n, r) {
      for (var s = [], i = r; i;) (s.push(i), n[i], (i = n[i]));
      return (s.reverse(), s);
    },
    find_path: function (n, r, s) {
      var i = e.single_source_shortest_paths(n, r, s);
      return e.extract_shortest_path_from_predecessor_list(i, s);
    },
    PriorityQueue: {
      make: function (n) {
        var r = e.PriorityQueue,
          s = {},
          i;
        n = n || {};
        for (i in r) r.hasOwnProperty(i) && (s[i] = r[i]);
        return ((s.queue = []), (s.sorter = n.sorter || r.default_sorter), s);
      },
      default_sorter: function (n, r) {
        return n.cost - r.cost;
      },
      push: function (n, r) {
        var s = { value: n, cost: r };
        (this.queue.push(s), this.queue.sort(this.sorter));
      },
      pop: function () {
        return this.queue.shift();
      },
      empty: function () {
        return this.queue.length === 0;
      },
    },
  };
  t.exports = e;
})(Mm);
var Ix = Mm.exports;
(function (t) {
  const e = jn,
    n = Sx,
    r = Nx,
    s = Tx,
    i = Px,
    o = It,
    l = it,
    c = Ix;
  function u(h) {
    return unescape(encodeURIComponent(h)).length;
  }
  function d(h, p, v) {
    const b = [];
    let _;
    for (; (_ = h.exec(v)) !== null;)
      b.push({ data: _[0], index: _.index, mode: p, length: _[0].length });
    return b;
  }
  function f(h) {
    const p = d(o.NUMERIC, e.NUMERIC, h),
      v = d(o.ALPHANUMERIC, e.ALPHANUMERIC, h);
    let b, _;
    return (
      l.isKanjiModeEnabled()
        ? ((b = d(o.BYTE, e.BYTE, h)), (_ = d(o.KANJI, e.KANJI, h)))
        : ((b = d(o.BYTE_KANJI, e.BYTE, h)), (_ = [])),
      p
        .concat(v, b, _)
        .sort(function (S, E) {
          return S.index - E.index;
        })
        .map(function (S) {
          return { data: S.data, mode: S.mode, length: S.length };
        })
    );
  }
  function m(h, p) {
    switch (p) {
      case e.NUMERIC:
        return n.getBitsLength(h);
      case e.ALPHANUMERIC:
        return r.getBitsLength(h);
      case e.KANJI:
        return i.getBitsLength(h);
      case e.BYTE:
        return s.getBitsLength(h);
    }
  }
  function g(h) {
    return h.reduce(function (p, v) {
      const b = p.length - 1 >= 0 ? p[p.length - 1] : null;
      return b && b.mode === v.mode
        ? ((p[p.length - 1].data += v.data), p)
        : (p.push(v), p);
    }, []);
  }
  function y(h) {
    const p = [];
    for (let v = 0; v < h.length; v++) {
      const b = h[v];
      switch (b.mode) {
        case e.NUMERIC:
          p.push([
            b,
            { data: b.data, mode: e.ALPHANUMERIC, length: b.length },
            { data: b.data, mode: e.BYTE, length: b.length },
          ]);
          break;
        case e.ALPHANUMERIC:
          p.push([b, { data: b.data, mode: e.BYTE, length: b.length }]);
          break;
        case e.KANJI:
          p.push([b, { data: b.data, mode: e.BYTE, length: u(b.data) }]);
          break;
        case e.BYTE:
          p.push([{ data: b.data, mode: e.BYTE, length: u(b.data) }]);
      }
    }
    return p;
  }
  function w(h, p) {
    const v = {},
      b = { start: {} };
    let _ = ["start"];
    for (let k = 0; k < h.length; k++) {
      const S = h[k],
        E = [];
      for (let R = 0; R < S.length; R++) {
        const A = S[R],
          N = "" + k + R;
        (E.push(N), (v[N] = { node: A, lastCount: 0 }), (b[N] = {}));
        for (let D = 0; D < _.length; D++) {
          const B = _[D];
          v[B] && v[B].node.mode === A.mode
            ? ((b[B][N] =
                m(v[B].lastCount + A.length, A.mode) -
                m(v[B].lastCount, A.mode)),
              (v[B].lastCount += A.length))
            : (v[B] && (v[B].lastCount = A.length),
              (b[B][N] =
                m(A.length, A.mode) + 4 + e.getCharCountIndicator(A.mode, p)));
        }
      }
      _ = E;
    }
    for (let k = 0; k < _.length; k++) b[_[k]].end = 0;
    return { map: b, table: v };
  }
  function x(h, p) {
    let v;
    const b = e.getBestModeForData(h);
    if (((v = e.from(p, b)), v !== e.BYTE && v.bit < b.bit))
      throw new Error(
        '"' +
          h +
          '" cannot be encoded with mode ' +
          e.toString(v) +
          `.
 Suggested mode is: ` +
          e.toString(b),
      );
    switch ((v === e.KANJI && !l.isKanjiModeEnabled() && (v = e.BYTE), v)) {
      case e.NUMERIC:
        return new n(h);
      case e.ALPHANUMERIC:
        return new r(h);
      case e.KANJI:
        return new i(h);
      case e.BYTE:
        return new s(h);
    }
  }
  ((t.fromArray = function (p) {
    return p.reduce(function (v, b) {
      return (
        typeof b == "string"
          ? v.push(x(b, null))
          : b.data && v.push(x(b.data, b.mode)),
        v
      );
    }, []);
  }),
    (t.fromString = function (p, v) {
      const b = f(p, l.isKanjiModeEnabled()),
        _ = y(b),
        k = w(_, v),
        S = c.find_path(k.map, "start", "end"),
        E = [];
      for (let R = 1; R < S.length - 1; R++) E.push(k.table[S[R]].node);
      return t.fromArray(g(E));
    }),
    (t.rawSplit = function (p) {
      return t.fromArray(f(p, l.isKanjiModeEnabled()));
    }));
})(Um);
const ro = it,
  Mo = eo,
  Ox = px,
  $x = mx,
  Dx = Tm,
  Lx = Rm,
  ql = Am,
  Gl = to,
  Ux = yx,
  Ia = Om,
  Mx = Dm,
  Bx = jn,
  Bo = Um;
function Fx(t, e) {
  const n = t.size,
    r = Lx.getPositions(e);
  for (let s = 0; s < r.length; s++) {
    const i = r[s][0],
      o = r[s][1];
    for (let l = -1; l <= 7; l++)
      if (!(i + l <= -1 || n <= i + l))
        for (let c = -1; c <= 7; c++)
          o + c <= -1 ||
            n <= o + c ||
            ((l >= 0 && l <= 6 && (c === 0 || c === 6)) ||
            (c >= 0 && c <= 6 && (l === 0 || l === 6)) ||
            (l >= 2 && l <= 4 && c >= 2 && c <= 4)
              ? t.set(i + l, o + c, !0, !0)
              : t.set(i + l, o + c, !1, !0));
  }
}
function zx(t) {
  const e = t.size;
  for (let n = 8; n < e - 8; n++) {
    const r = n % 2 === 0;
    (t.set(n, 6, r, !0), t.set(6, n, r, !0));
  }
}
function Wx(t, e) {
  const n = Dx.getPositions(e);
  for (let r = 0; r < n.length; r++) {
    const s = n[r][0],
      i = n[r][1];
    for (let o = -2; o <= 2; o++)
      for (let l = -2; l <= 2; l++)
        o === -2 || o === 2 || l === -2 || l === 2 || (o === 0 && l === 0)
          ? t.set(s + o, i + l, !0, !0)
          : t.set(s + o, i + l, !1, !0);
  }
}
function Hx(t, e) {
  const n = t.size,
    r = Ia.getEncodedBits(e);
  let s, i, o;
  for (let l = 0; l < 18; l++)
    ((s = Math.floor(l / 3)),
      (i = (l % 3) + n - 8 - 3),
      (o = ((r >> l) & 1) === 1),
      t.set(s, i, o, !0),
      t.set(i, s, o, !0));
}
function Fo(t, e, n) {
  const r = t.size,
    s = Mx.getEncodedBits(e, n);
  let i, o;
  for (i = 0; i < 15; i++)
    ((o = ((s >> i) & 1) === 1),
      i < 6
        ? t.set(i, 8, o, !0)
        : i < 8
          ? t.set(i + 1, 8, o, !0)
          : t.set(r - 15 + i, 8, o, !0),
      i < 8
        ? t.set(8, r - i - 1, o, !0)
        : i < 9
          ? t.set(8, 15 - i - 1 + 1, o, !0)
          : t.set(8, 15 - i - 1, o, !0));
  t.set(r - 8, 8, 1, !0);
}
function Vx(t, e) {
  const n = t.size;
  let r = -1,
    s = n - 1,
    i = 7,
    o = 0;
  for (let l = n - 1; l > 0; l -= 2)
    for (l === 6 && l--; ;) {
      for (let c = 0; c < 2; c++)
        if (!t.isReserved(s, l - c)) {
          let u = !1;
          (o < e.length && (u = ((e[o] >>> i) & 1) === 1),
            t.set(s, l - c, u),
            i--,
            i === -1 && (o++, (i = 7)));
        }
      if (((s += r), s < 0 || n <= s)) {
        ((s -= r), (r = -r));
        break;
      }
    }
}
function Kx(t, e, n) {
  const r = new Ox();
  n.forEach(function (c) {
    (r.put(c.mode.bit, 4),
      r.put(c.getLength(), Bx.getCharCountIndicator(c.mode, t)),
      c.write(r));
  });
  const s = ro.getSymbolTotalCodewords(t),
    i = Gl.getTotalCodewordsCount(t, e),
    o = (s - i) * 8;
  for (
    r.getLengthInBits() + 4 <= o && r.put(0, 4);
    r.getLengthInBits() % 8 !== 0;
  )
    r.putBit(0);
  const l = (o - r.getLengthInBits()) / 8;
  for (let c = 0; c < l; c++) r.put(c % 2 ? 17 : 236, 8);
  return qx(r, t, e);
}
function qx(t, e, n) {
  const r = ro.getSymbolTotalCodewords(e),
    s = Gl.getTotalCodewordsCount(e, n),
    i = r - s,
    o = Gl.getBlocksCount(e, n),
    l = r % o,
    c = o - l,
    u = Math.floor(r / o),
    d = Math.floor(i / o),
    f = d + 1,
    m = u - d,
    g = new Ux(m);
  let y = 0;
  const w = new Array(o),
    x = new Array(o);
  let h = 0;
  const p = new Uint8Array(t.buffer);
  for (let S = 0; S < o; S++) {
    const E = S < c ? d : f;
    ((w[S] = p.slice(y, y + E)),
      (x[S] = g.encode(w[S])),
      (y += E),
      (h = Math.max(h, E)));
  }
  const v = new Uint8Array(r);
  let b = 0,
    _,
    k;
  for (_ = 0; _ < h; _++)
    for (k = 0; k < o; k++) _ < w[k].length && (v[b++] = w[k][_]);
  for (_ = 0; _ < m; _++) for (k = 0; k < o; k++) v[b++] = x[k][_];
  return v;
}
function Gx(t, e, n, r) {
  let s;
  if (Array.isArray(t)) s = Bo.fromArray(t);
  else if (typeof t == "string") {
    let u = e;
    if (!u) {
      const d = Bo.rawSplit(t);
      u = Ia.getBestVersionForData(d, n);
    }
    s = Bo.fromString(t, u || 40);
  } else throw new Error("Invalid data");
  const i = Ia.getBestVersionForData(s, n);
  if (!i)
    throw new Error("The amount of data is too big to be stored in a QR Code");
  if (!e) e = i;
  else if (e < i)
    throw new Error(
      `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` +
        i +
        `.
`,
    );
  const o = Kx(e, n, s),
    l = ro.getSymbolSize(e),
    c = new $x(l);
  return (
    Fx(c, e),
    zx(c),
    Wx(c, e),
    Fo(c, n, 0),
    e >= 7 && Hx(c, e),
    Vx(c, o),
    isNaN(r) && (r = ql.getBestMask(c, Fo.bind(null, c, n))),
    ql.applyMask(r, c),
    Fo(c, n, r),
    {
      modules: c,
      version: e,
      errorCorrectionLevel: n,
      maskPattern: r,
      segments: s,
    }
  );
}
Nm.create = function (e, n) {
  if (typeof e > "u" || e === "") throw new Error("No input text");
  let r = Mo.M,
    s,
    i;
  return (
    typeof n < "u" &&
      ((r = Mo.from(n.errorCorrectionLevel, Mo.M)),
      (s = Ia.from(n.version)),
      (i = ql.from(n.maskPattern)),
      n.toSJISFunc && ro.setToSJISFunction(n.toSJISFunc)),
    Gx(e, s, r, i)
  );
};
var Bm = {},
  cu = {};
(function (t) {
  function e(n) {
    if ((typeof n == "number" && (n = n.toString()), typeof n != "string"))
      throw new Error("Color should be defined as hex string");
    let r = n.slice().replace("#", "").split("");
    if (r.length < 3 || r.length === 5 || r.length > 8)
      throw new Error("Invalid hex color: " + n);
    ((r.length === 3 || r.length === 4) &&
      (r = Array.prototype.concat.apply(
        [],
        r.map(function (i) {
          return [i, i];
        }),
      )),
      r.length === 6 && r.push("F", "F"));
    const s = parseInt(r.join(""), 16);
    return {
      r: (s >> 24) & 255,
      g: (s >> 16) & 255,
      b: (s >> 8) & 255,
      a: s & 255,
      hex: "#" + r.slice(0, 6).join(""),
    };
  }
  ((t.getOptions = function (r) {
    (r || (r = {}), r.color || (r.color = {}));
    const s =
        typeof r.margin > "u" || r.margin === null || r.margin < 0
          ? 4
          : r.margin,
      i = r.width && r.width >= 21 ? r.width : void 0,
      o = r.scale || 4;
    return {
      width: i,
      scale: i ? 4 : o,
      margin: s,
      color: {
        dark: e(r.color.dark || "#000000ff"),
        light: e(r.color.light || "#ffffffff"),
      },
      type: r.type,
      rendererOpts: r.rendererOpts || {},
    };
  }),
    (t.getScale = function (r, s) {
      return s.width && s.width >= r + s.margin * 2
        ? s.width / (r + s.margin * 2)
        : s.scale;
    }),
    (t.getImageWidth = function (r, s) {
      const i = t.getScale(r, s);
      return Math.floor((r + s.margin * 2) * i);
    }),
    (t.qrToImageData = function (r, s, i) {
      const o = s.modules.size,
        l = s.modules.data,
        c = t.getScale(o, i),
        u = Math.floor((o + i.margin * 2) * c),
        d = i.margin * c,
        f = [i.color.light, i.color.dark];
      for (let m = 0; m < u; m++)
        for (let g = 0; g < u; g++) {
          let y = (m * u + g) * 4,
            w = i.color.light;
          if (m >= d && g >= d && m < u - d && g < u - d) {
            const x = Math.floor((m - d) / c),
              h = Math.floor((g - d) / c);
            w = f[l[x * o + h] ? 1 : 0];
          }
          ((r[y++] = w.r), (r[y++] = w.g), (r[y++] = w.b), (r[y] = w.a));
        }
    }));
})(cu);
(function (t) {
  const e = cu;
  function n(s, i, o) {
    (s.clearRect(0, 0, i.width, i.height),
      i.style || (i.style = {}),
      (i.height = o),
      (i.width = o),
      (i.style.height = o + "px"),
      (i.style.width = o + "px"));
  }
  function r() {
    try {
      return document.createElement("canvas");
    } catch {
      throw new Error("You need to specify a canvas element");
    }
  }
  ((t.render = function (i, o, l) {
    let c = l,
      u = o;
    (typeof c > "u" && (!o || !o.getContext) && ((c = o), (o = void 0)),
      o || (u = r()),
      (c = e.getOptions(c)));
    const d = e.getImageWidth(i.modules.size, c),
      f = u.getContext("2d"),
      m = f.createImageData(d, d);
    return (
      e.qrToImageData(m.data, i, c),
      n(f, u, d),
      f.putImageData(m, 0, 0),
      u
    );
  }),
    (t.renderToDataURL = function (i, o, l) {
      let c = l;
      (typeof c > "u" && (!o || !o.getContext) && ((c = o), (o = void 0)),
        c || (c = {}));
      const u = t.render(i, o, c),
        d = c.type || "image/png",
        f = c.rendererOpts || {};
      return u.toDataURL(d, f.quality);
    }));
})(Bm);
var Fm = {};
const Jx = cu;
function vh(t, e) {
  const n = t.a / 255,
    r = e + '="' + t.hex + '"';
  return n < 1 ? r + " " + e + '-opacity="' + n.toFixed(2).slice(1) + '"' : r;
}
function zo(t, e, n) {
  let r = t + e;
  return (typeof n < "u" && (r += " " + n), r);
}
function Qx(t, e, n) {
  let r = "",
    s = 0,
    i = !1,
    o = 0;
  for (let l = 0; l < t.length; l++) {
    const c = Math.floor(l % e),
      u = Math.floor(l / e);
    (!c && !i && (i = !0),
      t[l]
        ? (o++,
          (l > 0 && c > 0 && t[l - 1]) ||
            ((r += i ? zo("M", c + n, 0.5 + u + n) : zo("m", s, 0)),
            (s = 0),
            (i = !1)),
          (c + 1 < e && t[l + 1]) || ((r += zo("h", o)), (o = 0)))
        : s++);
  }
  return r;
}
Fm.render = function (e, n, r) {
  const s = Jx.getOptions(n),
    i = e.modules.size,
    o = e.modules.data,
    l = i + s.margin * 2,
    c = s.color.light.a
      ? "<path " +
        vh(s.color.light, "fill") +
        ' d="M0 0h' +
        l +
        "v" +
        l +
        'H0z"/>'
      : "",
    u =
      "<path " +
      vh(s.color.dark, "stroke") +
      ' d="' +
      Qx(o, i, s.margin) +
      '"/>',
    d = 'viewBox="0 0 ' + l + " " + l + '"',
    m =
      '<svg xmlns="http://www.w3.org/2000/svg" ' +
      (s.width ? 'width="' + s.width + '" height="' + s.width + '" ' : "") +
      d +
      ' shape-rendering="crispEdges">' +
      c +
      u +
      `</svg>
`;
  return (typeof r == "function" && r(null, m), m);
};
const Yx = hx,
  Jl = Nm,
  zm = Bm,
  Zx = Fm;
function uu(t, e, n, r, s) {
  const i = [].slice.call(arguments, 1),
    o = i.length,
    l = typeof i[o - 1] == "function";
  if (!l && !Yx()) throw new Error("Callback required as last argument");
  if (l) {
    if (o < 2) throw new Error("Too few arguments provided");
    o === 2
      ? ((s = n), (n = e), (e = r = void 0))
      : o === 3 &&
        (e.getContext && typeof s > "u"
          ? ((s = r), (r = void 0))
          : ((s = r), (r = n), (n = e), (e = void 0)));
  } else {
    if (o < 1) throw new Error("Too few arguments provided");
    return (
      o === 1
        ? ((n = e), (e = r = void 0))
        : o === 2 && !e.getContext && ((r = n), (n = e), (e = void 0)),
      new Promise(function (c, u) {
        try {
          const d = Jl.create(n, r);
          c(t(d, e, r));
        } catch (d) {
          u(d);
        }
      })
    );
  }
  try {
    const c = Jl.create(n, r);
    s(null, t(c, e, r));
  } catch (c) {
    s(c);
  }
}
oi.create = Jl.create;
oi.toCanvas = uu.bind(null, zm.render);
oi.toDataURL = uu.bind(null, zm.renderToDataURL);
oi.toString = uu.bind(null, function (t, e, n) {
  return Zx.render(t, n);
});
const Mn = { night: "الليل", morning: "الصباح", evening: "العصر" },
  Ql = {
    night: "من 12 الليل لين 8 الصبح",
    morning: "من 8 الصبح لين 4 العصر",
    evening: "من 4 العصر لين 12 الليل",
  },
  Wm = { night: 0, morning: 8, evening: 16 },
  Xx = { night: "ل", morning: "ص", evening: "ع" },
  Qs = "Asia/Riyadh";
function wh(t) {
  const [e, n] = t.split(":").map(Number),
    r = e % 12 === 0 ? 12 : e % 12,
    s =
      e === 0
        ? "الليل"
        : e < 5
          ? "الفجر"
          : e < 12
            ? "الصبح"
            : e < 15
              ? "الظهر"
              : e < 18
                ? "العصر"
                : e < 20
                  ? "المغرب"
                  : "الليل";
  return `${r}${n ? ":" + String(n).padStart(2, "0") : ""} ${s}`;
}
const zr = (t, e) => `من ${wh(t)} لين ${wh(e)}`,
  _h = (t) =>
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Riyadh",
      hour: "2-digit",
      minute: "2-digit",
      hour12: !1,
    })
      .format(new Date(t))
      .replace(/^24/, "00");
function Yl(t) {
  const e = _h(t.shift_start);
  return (e === String(Wm[t.shift]).padStart(2, "0") + ":00" &&
    (!t.shift_end ||
      new Date(t.shift_end).getTime() - new Date(t.shift_start).getTime() ===
        8 * 36e5)) ||
    !t.shift_end
    ? Ql[t.shift]
    : zr(e, _h(t.shift_end));
}
function He(t, e = !0) {
  if (!t) return "—";
  const n = new Intl.DateTimeFormat("en-US", {
    timeZone: Qs,
    hour: "numeric",
    minute: "2-digit",
    hour12: !0,
  }).format(new Date(t));
  return e ? n : n.replace(/\s?[AP]M$/, "");
}
const xh = (t) =>
    new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-latn", {
      timeZone: "UTC",
      weekday: "long",
    }).format(new Date(t + "T00:00:00Z")),
  ds = (t) =>
    new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-latn", {
      timeZone: "UTC",
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(new Date(t + "T00:00:00Z")),
  bh = (t) =>
    new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-latn", {
      timeZone: "UTC",
      month: "long",
      year: "numeric",
    }).format(new Date(t + "T00:00:00Z")),
  er = (t) => new Date(t + "T00:00:00Z").getUTCDay() === 1,
  $i = (t, e) =>
    Math.max(
      0,
      Math.round((new Date(e).getTime() - new Date(t).getTime()) / 6e4),
    ),
  Zl = (t) => new Date(t + ":00+03:00").toISOString(),
  Xl = (t) => {
    const e = new Intl.DateTimeFormat("en-CA", {
      timeZone: Qs,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: !1,
    })
      .formatToParts(new Date(t))
      .reduce((n, r) => ((n[r.type] = r.value), n), {});
    return `${e.year}-${e.month}-${e.day}T${e.hour === "24" ? "00" : e.hour}:${e.minute}`;
  };
function jh() {
  const t = j.useMemo(() => {
      const y = new URLSearchParams(location.search).get("k");
      try {
        return y
          ? (localStorage.setItem("sewar.kiosk", y),
            history.replaceState(null, "", "/kiosk"),
            y)
          : (localStorage.getItem("sewar.kiosk") ?? "");
      } catch {
        return y ?? "";
      }
    }, []),
    [, e] = j.useState(null),
    [n, r] = j.useState(""),
    [s, i] = j.useState(""),
    [o, l] = j.useState(new Date()),
    [c, u] = j.useState(20),
    d = j.useRef(0);
  j.useEffect(() => {
    let y,
      w = !0;
    const x = async () => {
      try {
        const p = await I("sewar_kiosk_state", { p_key: t });
        if (!w) return;
        (e(p),
          r(""),
          i(
            await oi.toString(`${location.origin}/p/${p.token}`, {
              type: "svg",
              margin: 0,
              errorCorrectionLevel: "M",
              color: { dark: "#0F2A2C", light: "#00000000" },
            }),
          ),
          (d.current = Date.now() + p.refresh_in_ms),
          (y = setTimeout(x, Math.max(1e3, p.refresh_in_ms + 300))));
      } catch (p) {
        if (!w) return;
        (r(J(p).message), (y = setTimeout(x, 5e3)));
      }
    };
    x();
    const h = setInterval(() => {
      (l(new Date()),
        u(Math.max(0, Math.ceil((d.current - Date.now()) / 1e3))));
    }, 250);
    return () => {
      ((w = !1), clearTimeout(y), clearInterval(h));
    };
  }, [t]);
  const f = He(o.toISOString()),
    m = new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-latn", {
      timeZone: Qs,
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(o),
    g = new Intl.DateTimeFormat("en-GB", {
      timeZone: Qs,
      weekday: "long",
      day: "numeric",
      month: "long",
    }).format(o);
  return a.jsxs("main", {
    className: "kiosk",
    children: [
      a.jsxs("section", {
        className: "kiosk-side",
        children: [
          a.jsxs("header", {
            className: "row",
            style: { gap: 14 },
            children: [
              a.jsx("img", {
                src: "/logo.png",
                alt: "سوار",
                width: 40,
                height: 55,
                style: { objectFit: "contain" },
              }),
              a.jsxs("div", {
                style: { display: "flex", flexDirection: "column", gap: 2 },
                children: [
                  a.jsx("span", {
                    style: { fontSize: 24, fontWeight: 600 },
                    children: "حضور سوار",
                  }),
                  a.jsx("span", {
                    className: "sub",
                    style: { fontSize: 15 },
                    children: "Attendance · امسح الكود بجوالك",
                  }),
                ],
              }),
            ],
          }),
          a.jsxs("div", {
            style: { display: "flex", flexDirection: "column", gap: 8 },
            children: [
              a.jsxs("span", {
                className: "sub",
                style: { fontSize: 18 },
                children: [
                  m,
                  " · ",
                  a.jsx("span", { translate: "no", children: g }),
                ],
              }),
              a.jsxs(C, {
                style: {
                  fontSize: 132,
                  fontWeight: 300,
                  letterSpacing: -4,
                  lineHeight: 1,
                },
                children: [
                  f.replace(/\s?[AP]M$/, ""),
                  a.jsxs("span", {
                    style: {
                      fontSize: 44,
                      letterSpacing: 0,
                      color: "var(--muted)",
                    },
                    children: [" ", f.slice(-2)],
                  }),
                ],
              }),
            ],
          }),
          a.jsx("ol", {
            className: "kiosk-steps",
            children: [
              ["افتح الكاميرا", "Open your camera"],
              ["وجّهها على الكود", "Point it at the code"],
              ["يتسجل دخولك أو خروجك", "In or out is saved"],
            ].map(([y, w], x) =>
              a.jsxs(
                "li",
                {
                  children: [
                    a.jsx("span", { className: "kiosk-num", children: x + 1 }),
                    a.jsx("span", {
                      style: { fontSize: 17, fontWeight: 500 },
                      children: y,
                    }),
                    a.jsx("span", {
                      className: "sub",
                      translate: "no",
                      style: { fontSize: 14 },
                      children: w,
                    }),
                  ],
                },
                x,
              ),
            ),
          }),
        ],
      }),
      a.jsx("section", {
        className: "kiosk-qr",
        "aria-label": "كود الحضور",
        children: n
          ? a.jsx("div", {
              className: "banner bad",
              style: { fontSize: 16 },
              children: n,
            })
          : s
            ? a.jsxs(a.Fragment, {
                children: [
                  a.jsx("div", {
                    className: "kiosk-code",
                    dangerouslySetInnerHTML: { __html: s },
                    role: "img",
                    "aria-label": "كود الحضور",
                  }),
                  a.jsx("div", {
                    role: "progressbar",
                    "aria-label": "الكود يتجدد",
                    "aria-valuemin": 0,
                    "aria-valuemax": 20,
                    "aria-valuenow": c,
                    className: "kiosk-bar",
                    children: a.jsx("span", {
                      style: { width: `${(c / 20) * 100}%` },
                    }),
                  }),
                  a.jsxs("span", {
                    className: "sub",
                    style: { fontSize: 15 },
                    children: [
                      "الكود يتجدد بعد ",
                      a.jsx(C, { children: c }),
                      " ثانية · ",
                      a.jsxs("span", {
                        translate: "no",
                        children: ["Refreshes in ", c, "s"],
                      }),
                    ],
                  }),
                  a.jsx("span", {
                    className: "sub",
                    style: { textAlign: "center", maxWidth: 360 },
                    children:
                      "يُقبل المسح من جوال مسجّل في سوار فقط. صورة الكود القديمة ما تشتغل.",
                  }),
                ],
              })
            : a.jsx(ke, {}),
      }),
    ],
  });
}
function eb({ token: t }) {
  const [e, n] = j.useState(null),
    [r, s] = j.useState(""),
    i = j.useRef(!1);
  j.useEffect(() => {
    i.current ||
      ((i.current = !0),
      I("sewar_punch", { p_token: t })
        .then(n)
        .catch((l) => s(J(l).message)),
      history.replaceState(null, "", "/attendance-done"));
  }, [t]);
  const o = ((e == null ? void 0 : e.name) ?? "").split(" ")[0];
  return a.jsxs("main", {
    className: "app has-footer",
    children: [
      a.jsx(ve, {
        title: "الحضور",
        sub: new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-latn", {
          timeZone: Qs,
          weekday: "long",
          day: "numeric",
          month: "long",
        }).format(new Date()),
        onBack: () => Q("/", !0),
      }),
      !e && !r && a.jsx(ke, {}),
      r &&
        a.jsxs("section", {
          className: "card",
          style: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 10,
            textAlign: "center",
            padding: 28,
          },
          children: [
            a.jsx("span", {
              className: "ic",
              style: {
                width: 64,
                height: 64,
                borderRadius: 22,
                background: "var(--coral-tint)",
              },
              children: a.jsx(K, {
                n: "info",
                size: 30,
                color: "var(--coral)",
              }),
            }),
            a.jsx("span", {
              style: { fontSize: 16, fontWeight: 500 },
              children: r,
            }),
            a.jsx("span", {
              className: "sub",
              children: "امسح الكود اللي على الكمبيوتر مرة ثانية",
            }),
          ],
        }),
      e &&
        a.jsxs("section", {
          "aria-live": "polite",
          className: "punch-hero",
          children: [
            a.jsx("span", {
              className: "punch-check",
              children: a.jsx(K, {
                n: "check",
                size: 38,
                color: "#fff",
                w: 2.2,
              }),
            }),
            a.jsx("span", {
              style: { fontSize: 15, opacity: 0.85 },
              children:
                e.kind === "in"
                  ? `تم تسجيل دخولك يا ${o}`
                  : `تم تسجيل خروجك يا ${o}`,
            }),
            a.jsxs(C, {
              style: {
                fontSize: 64,
                fontWeight: 300,
                letterSpacing: -2,
                lineHeight: 1.05,
              },
              children: [
                He(e.at, !1),
                a.jsxs("span", {
                  style: { fontSize: 22, letterSpacing: 0 },
                  children: [" ", He(e.at).slice(-2)],
                }),
              ],
            }),
          ],
        }),
      (e == null ? void 0 : e.kind) === "in" &&
        a.jsx("p", {
          className: "sub",
          style: { textAlign: "center", fontSize: 14, margin: 0 },
          children: "لما تطلع امسح الكود مرة ثانية لتسجيل الخروج",
        }),
      a.jsx("div", {
        className: "footer",
        children: a.jsx("div", {
          className: "inner",
          children: a.jsx("button", {
            className: "btn",
            onClick: () => Q("/", !0),
            children: "تمام",
          }),
        }),
      }),
    ],
  });
}
function tb(t, e) {
  return new Date(
    `${t}T${String(Wm[e]).padStart(2, "0")}:00:00+03:00`,
  ).getTime();
}
function nb() {
  const t = ye(),
    [e, n] = j.useState(null),
    [r, s] = j.useState(null),
    [i, o] = j.useState(null),
    [l, c] = j.useState(null),
    u = () =>
      I("sewar_attendance_day", { p_date: r })
        .then(n)
        .catch((g) => t({ text: J(g).message, bad: !0 }));
  j.useEffect(() => {
    u();
    const g = setInterval(u, 6e4);
    return () => clearInterval(g);
  }, [r]);
  const d = j.useMemo(() => {
      if (!e) return null;
      const g = Date.now(),
        y = jt().date,
        w = ["night", "morning", "evening"].map((_) => ({
          shift: _,
          items: [],
        })),
        x = new Set();
      for (const _ of e.records) {
        x.add(_.staff_id);
        const k = _.late_minutes > 0 ? "bad" : "good",
          S =
            _.late_minutes > 0
              ? `متأخر ${_.late_minutes} د`
              : (new Date(_.check_in).getTime() -
                    new Date(_.shift_start).getTime()) /
                    6e4 >
                  0
                ? "ضمن المهلة"
                : "في الوقت";
        let E = `دخول ${He(_.check_in)}`;
        (_.check_out && (E += ` · خروج ${He(_.check_out)}`),
          _.early_minutes > 0 && (E += ` · خرج بدري ${_.early_minutes} د`),
          (_.in_source === "manager" || _.out_source === "manager") &&
            (E += " · سجّلها المدير"),
          Yl(_) !== Ql[_.shift] && (E += ` · دوامه ${Yl(_)}`),
          w
            .find((R) => R.shift === _.shift)
            .items.push({
              key: _.id,
              name: _.name,
              staffId: _.staff_id,
              rec: _,
              status: S,
              tone:
                _.check_out && _.early_minutes > 0 && k === "good" ? "warn" : k,
              sub: E,
            }));
      }
      for (const _ of e.staff) {
        if (x.has(_.id) || (!_.last && !_.own_start)) continue;
        const k = _.own_shift ?? _.last.shift,
          S = _.own_start
            ? new Date(`${e.date}T${_.own_start}:00+03:00`).getTime()
            : tb(e.date, k),
          E = !e.is_monday && e.date <= y && g > S + 15 * 6e4;
        w.find((R) => R.shift === k).items.push({
          key: _.id,
          name: _.name,
          staffId: _.id,
          rec: null,
          status: e.is_monday ? "إجازة" : E ? "ما بصم" : "لم يبدأ",
          tone: E ? "bad" : "mute",
          sub:
            _.own_start && _.own_end
              ? `دوامه ${zr(_.own_start, _.own_end)}`
              : `آخر دوام: ${Mn[_.last.shift]} · ${He(_.last.check_in)}${_.last.check_out ? " – " + He(_.last.check_out) : ""}`,
        });
      }
      const h = e.records.filter((_) => !_.check_out).length,
        p = e.records.filter((_) => _.late_minutes > 0).length,
        v = w
          .flatMap((_) => _.items)
          .filter((_) => _.status === "ما بصم").length,
        b =
          e.records.length +
          w.flatMap((_) => _.items).filter((_) => !_.rec).length;
      return {
        rows: w,
        present: h,
        late: p,
        miss: v,
        total: b,
        out: e.records.filter((_) => _.check_out).length,
      };
    }, [e]),
    f = (g) => {
      const y = new Date((r ?? jt().date) + "T00:00:00Z");
      y.setUTCDate(y.getUTCDate() + g);
      const w = y.toISOString().slice(0, 10);
      (n(null), s(w === jt().date ? null : w));
    },
    m = d && d.total ? (d.present + d.out) / d.total : 0;
  return a.jsxs("main", {
    className: "app",
    children: [
      a.jsxs("header", {
        className: "between",
        children: [
          a.jsxs("div", {
            style: { display: "flex", flexDirection: "column", gap: 2 },
            children: [
              a.jsx("span", {
                className: "sub",
                children: e ? ds(e.date) : "…",
              }),
              a.jsx("h1", {
                style: { margin: 0, fontSize: 24, fontWeight: 600 },
                children: r ? "حضور يوم" : "حضور اليوم",
              }),
            ],
          }),
          a.jsxs("div", {
            className: "row",
            style: { gap: 8 },
            children: [
              a.jsx("button", {
                className: "iconbtn",
                "aria-label": "بصمة",
                onClick: () => Q("/scan"),
                style: { borderColor: "var(--teal)" },
                children: a.jsx(K, {
                  n: "camera",
                  size: 18,
                  color: "var(--teal)",
                }),
              }),
              a.jsx("button", {
                className: "iconbtn",
                "aria-label": "اليوم السابق",
                onClick: () => f(-1),
                children: a.jsx(K, { n: "back", size: 18 }),
              }),
              a.jsx("button", {
                className: "iconbtn",
                "aria-label": "اليوم التالي",
                disabled: !r,
                onClick: () => f(1),
                children: a.jsx("span", {
                  style: { display: "flex", transform: "scaleX(-1)" },
                  children: a.jsx(K, { n: "back", size: 18 }),
                }),
              }),
            ],
          }),
        ],
      }),
      a.jsxs("button", {
        className: "card between",
        style: { padding: "12px 16px", borderColor: "var(--teal)" },
        onClick: () => Q("/scan"),
        children: [
          a.jsxs("span", {
            className: "row",
            style: { gap: 12 },
            children: [
              a.jsx("span", {
                className: "ic",
                style: { background: "var(--teal-soft)" },
                children: a.jsx(K, { n: "camera", color: "var(--teal)" }),
              }),
              a.jsxs("span", {
                style: {
                  display: "flex",
                  flexDirection: "column",
                  gap: 2,
                  textAlign: "start",
                },
                children: [
                  a.jsx("span", {
                    style: { fontSize: 15, fontWeight: 500 },
                    children: "بصمتي",
                  }),
                  a.jsx("span", {
                    className: "tiny",
                    children: "امسح الكود اللي على الكمبيوتر · دخول أو خروج",
                  }),
                ],
              }),
            ],
          }),
          a.jsx("span", {
            style: { display: "flex" },
            className: "fwd",
            children: a.jsx(K, { n: "back", size: 16, color: "var(--muted)" }),
          }),
        ],
      }),
      !e || !d
        ? a.jsx(ke, {})
        : a.jsxs(a.Fragment, {
            children: [
              e.is_monday &&
                a.jsx("div", {
                  className: "banner info",
                  children: "الاثنين إجازة — لا يُحسب غياب ولا تنبيه",
                }),
              a.jsxs("section", {
                className: "hero",
                style: { display: "flex", alignItems: "center", gap: 18 },
                children: [
                  a.jsxs("svg", {
                    role: "img",
                    "aria-label": `${d.present + d.out} من ${d.total} بصموا`,
                    width: "96",
                    height: "96",
                    viewBox: "0 0 104 104",
                    children: [
                      a.jsx("circle", {
                        cx: "52",
                        cy: "52",
                        r: "42",
                        fill: "none",
                        stroke: "rgba(255,255,255,.16)",
                        strokeWidth: "12",
                      }),
                      a.jsx("circle", {
                        cx: "52",
                        cy: "52",
                        r: "42",
                        fill: "none",
                        stroke: "#fff",
                        strokeWidth: "12",
                        strokeLinecap: "round",
                        strokeDasharray: `${264 * m} 264`,
                        transform: "rotate(-90 52 52)",
                      }),
                      a.jsxs("text", {
                        x: "52",
                        y: "59",
                        textAnchor: "middle",
                        fill: "#fff",
                        fontSize: "22",
                        fontFamily: "Alexandria, sans-serif",
                        children: [d.present + d.out, "/", d.total],
                      }),
                    ],
                  }),
                  a.jsx("div", {
                    style: {
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "10px 16px",
                      flex: 1,
                    },
                    children: [
                      ["داخل الحين", d.present],
                      ["متأخر", d.late],
                      ["ما بصم", d.miss],
                      ["خرج", d.out],
                    ].map(([g, y]) =>
                      a.jsxs(
                        "div",
                        {
                          style: { display: "flex", flexDirection: "column" },
                          children: [
                            a.jsx("span", {
                              style: { fontSize: 12, opacity: 0.72 },
                              children: g,
                            }),
                            a.jsx(C, { style: { fontSize: 22 }, children: y }),
                          ],
                        },
                        g,
                      ),
                    ),
                  }),
                ],
              }),
              d.rows
                .filter((g) => g.items.length || g.shift !== "night")
                .map((g) =>
                  a.jsxs(
                    "section",
                    {
                      className: "card list",
                      "aria-label": `شفت ${Mn[g.shift]}`,
                      children: [
                        a.jsxs("div", {
                          className: "between",
                          style: { padding: "12px 0 8px" },
                          children: [
                            a.jsxs("span", {
                              style: { fontSize: 15, fontWeight: 500 },
                              children: [
                                "شفت ",
                                Mn[g.shift],
                                " ",
                                a.jsx("span", {
                                  className: "sub",
                                  style: { fontWeight: 400 },
                                  children: Ql[g.shift],
                                }),
                              ],
                            }),
                            a.jsxs("span", {
                              className: "sub",
                              children: [g.items.length, " موظفين"],
                            }),
                          ],
                        }),
                        !g.items.length &&
                          a.jsx("span", {
                            className: "sub",
                            style: { padding: "12px 0" },
                            children: "لا أحد",
                          }),
                        g.items.map((y) =>
                          a.jsxs(
                            "div",
                            {
                              className: "item",
                              style: { minHeight: 58, gap: 12 },
                              children: [
                                a.jsxs("button", {
                                  className: "grow",
                                  style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 12,
                                    background: "none",
                                    border: 0,
                                    padding: 0,
                                    font: "inherit",
                                    color: "inherit",
                                    textAlign: "start",
                                  },
                                  disabled: !y.rec,
                                  onClick: () => y.rec && c(y.rec),
                                  "aria-label": y.rec
                                    ? `تعديل ${y.name}`
                                    : y.name,
                                  children: [
                                    a.jsx("span", {
                                      className: "av " + y.tone,
                                      children: y.name.slice(0, 1),
                                    }),
                                    a.jsxs("span", {
                                      style: {
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: 2,
                                        minWidth: 0,
                                      },
                                      children: [
                                        a.jsx("span", {
                                          style: { fontSize: 14 },
                                          children: y.name,
                                        }),
                                        a.jsx("span", {
                                          className: "tiny",
                                          children: y.sub,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                y.rec && !y.rec.check_out && r === null
                                  ? a.jsx("button", {
                                      className: "btn ghost sm",
                                      style: {
                                        height: 34,
                                        flex: "none",
                                        width: "auto",
                                        paddingInline: 14,
                                      },
                                      onClick: () =>
                                        o({
                                          id: y.staffId,
                                          name: y.name,
                                          kind: "out",
                                        }),
                                      children: "سجّل خروج",
                                    })
                                  : !y.rec && y.status === "ما بصم"
                                    ? a.jsx("button", {
                                        className: "btn ghost sm",
                                        style: {
                                          height: 34,
                                          flex: "none",
                                          width: "auto",
                                          paddingInline: 14,
                                        },
                                        onClick: () =>
                                          o({
                                            id: y.staffId,
                                            name: y.name,
                                            kind: "in",
                                          }),
                                        children: "سجّل له",
                                      })
                                    : a.jsx("span", {
                                        className:
                                          "tag " +
                                          (y.tone === "bad"
                                            ? "bad"
                                            : y.tone === "good"
                                              ? "good"
                                              : ""),
                                        style: { flex: "none" },
                                        children: y.status,
                                      }),
                              ],
                            },
                            y.key,
                          ),
                        ),
                      ],
                    },
                    g.shift,
                  ),
                ),
              a.jsxs("button", {
                className: "card between",
                style: { padding: 16 },
                onClick: () => Q("/attendance/month"),
                children: [
                  a.jsxs("span", {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      gap: 2,
                      textAlign: "start",
                    },
                    children: [
                      a.jsx("span", {
                        style: { fontSize: 15, fontWeight: 500 },
                        children: "كشف الشهر",
                      }),
                      a.jsx("span", {
                        className: "tiny",
                        children: "لكل موظف: الحضور والغياب والتأخير",
                      }),
                    ],
                  }),
                  a.jsx("span", {
                    style: { display: "flex", transform: "scaleX(-1)" },
                    children: a.jsx(K, {
                      n: "back",
                      size: 16,
                      color: "var(--muted)",
                    }),
                  }),
                ],
              }),
              !e.staff.length &&
                !e.records.length &&
                a.jsx("div", {
                  className: "banner info",
                  children:
                    "ما بصم أحد للحين. افتح شاشة الحضور على كمبيوتر الاستقبال من «الإدارة».",
                }),
            ],
          }),
      i &&
        a.jsx(rb, {
          who: i,
          onClose: () => o(null),
          onDone: () => {
            (o(null), u());
          },
        }),
      l &&
        a.jsx(sb, {
          rec: l,
          onClose: () => c(null),
          onDone: () => {
            (c(null), u());
          },
        }),
      a.jsx(kn, { active: "/attendance" }),
    ],
  });
}
function rb({ who: t, onClose: e, onDone: n }) {
  const r = ye(),
    [s, i] = j.useState(Xl(new Date().toISOString())),
    [o, l] = j.useState(""),
    [c, u] = j.useState(!1),
    d = async () => {
      u(!0);
      try {
        (await I("sewar_attendance_manual", {
          p_staff_id: t.id,
          p_kind: t.kind,
          p_at: Zl(s),
          p_reason: o.trim(),
        }),
          r({ text: "تم التسجيل" }),
          n());
      } catch (f) {
        r({ text: J(f).message, bad: !0 });
      } finally {
        u(!1);
      }
    };
  return a.jsxs(Ye, {
    label: "تسجيل يدوي",
    onClose: e,
    children: [
      a.jsxs("span", {
        className: "h2",
        children: [
          t.kind === "in" ? "تسجيل دخول" : "تسجيل خروج",
          " · ",
          t.name,
        ],
      }),
      a.jsxs("div", {
        className: "field",
        children: [
          a.jsx("label", { htmlFor: "mat", children: "الوقت" }),
          a.jsx("input", {
            id: "mat",
            className: "input",
            type: "datetime-local",
            value: s,
            onChange: (f) => i(f.target.value),
          }),
        ],
      }),
      a.jsxs("div", {
        className: "field",
        children: [
          a.jsx("label", { htmlFor: "mre", children: "السبب (إلزامي)" }),
          a.jsx("input", {
            id: "mre",
            className: "input",
            placeholder: "مثلاً: نسي جواله",
            value: o,
            onChange: (f) => l(f.target.value),
          }),
        ],
      }),
      a.jsxs("div", {
        className: "row",
        children: [
          a.jsx("button", {
            className: "btn ghost sm grow",
            onClick: e,
            children: "إلغاء",
          }),
          a.jsx("button", {
            className: "btn sm grow",
            disabled: c || !o.trim() || !s,
            onClick: d,
            children: "حفظ",
          }),
        ],
      }),
    ],
  });
}
function sb({ rec: t, onClose: e, onDone: n }) {
  const r = ye(),
    [s, i] = j.useState(Xl(t.check_in)),
    [o, l] = j.useState(t.check_out ? Xl(t.check_out) : ""),
    [c, u] = j.useState(""),
    [d, f] = j.useState(!1),
    m = async () => {
      f(!0);
      try {
        (await I("sewar_attendance_edit", {
          p_id: t.id,
          p_check_in: Zl(s),
          p_check_out: o ? Zl(o) : null,
          p_reason: c.trim(),
        }),
          r({ text: "تم حفظ التعديل" }),
          n());
      } catch (g) {
        r({ text: J(g).message, bad: !0 });
      } finally {
        f(!1);
      }
    };
  return a.jsxs(Ye, {
    label: "تعديل الحضور",
    onClose: e,
    children: [
      a.jsxs("span", {
        className: "h2",
        children: [t.name, " · شفت ", Mn[t.shift]],
      }),
      t.note && a.jsx("span", { className: "tiny", children: t.note }),
      a.jsxs("div", {
        className: "field",
        children: [
          a.jsx("label", { htmlFor: "ein", children: "الدخول" }),
          a.jsx("input", {
            id: "ein",
            className: "input",
            type: "datetime-local",
            value: s,
            onChange: (g) => i(g.target.value),
          }),
        ],
      }),
      a.jsxs("div", {
        className: "field",
        children: [
          a.jsx("label", {
            htmlFor: "eout",
            children: "الخروج (اتركه فارغاً إذا ما طلع)",
          }),
          a.jsx("input", {
            id: "eout",
            className: "input",
            type: "datetime-local",
            value: o,
            onChange: (g) => l(g.target.value),
          }),
        ],
      }),
      a.jsxs("div", {
        className: "field",
        children: [
          a.jsx("label", { htmlFor: "ere", children: "سبب التعديل (إلزامي)" }),
          a.jsx("input", {
            id: "ere",
            className: "input",
            value: c,
            onChange: (g) => u(g.target.value),
          }),
        ],
      }),
      a.jsxs("div", {
        className: "row",
        children: [
          a.jsx("button", {
            className: "btn ghost sm grow",
            onClick: e,
            children: "إلغاء",
          }),
          a.jsx("button", {
            className: "btn sm grow",
            disabled: d || !c.trim() || !s,
            onClick: m,
            children: "حفظ التعديل",
          }),
        ],
      }),
    ],
  });
}
function ib() {
  var R, A;
  const t = ye(),
    [e, n] = j.useState(null),
    [r, s] = j.useState(""),
    [i, o] = j.useState(jt().date.slice(0, 8) + "01"),
    [l, c] = j.useState(null),
    [u, d] = j.useState(null);
  (j.useEffect(() => {
    I("sewar_attendance_staff")
      .then((N) => {
        (n(N), N[0] && s(N[0].id));
      })
      .catch((N) => t({ text: J(N).message, bad: !0 }));
  }, []),
    j.useEffect(() => {
      r &&
        (c(null),
        d(null),
        I("sewar_attendance_month", { p_staff_id: r, p_month: i })
          .then((N) => c(N.records))
          .catch((N) => t({ text: J(N).message, bad: !0 })));
    }, [r, i]));
  const f = j.useMemo(() => {
      const N = Number(i.slice(0, 4)),
        D = Number(i.slice(5, 7)),
        B = new Date(Date.UTC(N, D, 0)).getUTCDate();
      return Array.from(
        { length: B },
        (le, W) => `${i.slice(0, 8)}${String(W + 1).padStart(2, "0")}`,
      );
    }, [i]),
    m = jt().date,
    g = j.useMemo(() => {
      const N = new Map();
      return (
        (l ?? []).forEach((D) =>
          N.set(D.work_date, [...(N.get(D.work_date) ?? []), D]),
        ),
        N
      );
    }, [l]),
    y = (R = l == null ? void 0 : l[0]) == null ? void 0 : R.work_date,
    w = y ? f.filter((N) => N >= y && N < m && !er(N) && !g.has(N)) : [],
    x = y ? f.filter((N) => N >= y && N <= m && !er(N)).length : 0,
    h = (l ?? []).filter((N) => N.late_minutes > 0),
    p = h.reduce((N, D) => N + D.late_minutes, 0),
    v = (l ?? []).reduce(
      (N, D) => N + (D.check_out ? $i(D.check_in, D.check_out) : 0),
      0,
    ),
    b = g.size,
    _ = (new Date(i + "T00:00:00Z").getUTCDay() + 1) % 7,
    k =
      ((A = e == null ? void 0 : e.find((N) => N.id === r)) == null
        ? void 0
        : A.name) ?? "",
    S = () => {
      const N = [
          "التاريخ",
          "اليوم",
          "الشفت",
          "الدخول",
          "الخروج",
          "دقائق التأخير",
          "خرج بدري (د)",
          "ساعات",
          "ملاحظة",
        ],
        D = f.flatMap((W) => {
          const q = g.get(W);
          return q
            ? q.map((Y) => [
                W,
                xh(W),
                Mn[Y.shift],
                He(Y.check_in),
                He(Y.check_out),
                String(Y.late_minutes),
                String(Y.early_minutes),
                Y.check_out
                  ? ($i(Y.check_in, Y.check_out) / 60).toFixed(2)
                  : "",
                Y.note ?? "",
              ])
            : [
                [
                  W,
                  xh(W),
                  er(W) ? "إجازة" : w.includes(W) ? "غياب" : "",
                  "",
                  "",
                  "",
                  "",
                  "",
                  "",
                ],
              ];
        }),
        B =
          "\uFEFF" +
          [
            N,
            ...D,
            [],
            [
              "المجموع",
              "",
              "",
              "",
              "",
              String(p),
              "",
              (v / 60).toFixed(2),
              `حضور ${b} · غياب ${w.length}`,
            ],
          ].map((W) =>
            W.map((q) => `"${String(q ?? "").replace(/"/g, '""')}"`).join(","),
          ).join(`\r
`),
        le = document.createElement("a");
      ((le.href = URL.createObjectURL(
        new Blob([B], { type: "text/csv;charset=utf-8" }),
      )),
        (le.download = `حضور-${k}-${i.slice(0, 7)}.csv`),
        le.click());
    },
    E = (N) => {
      const D = new Date(i + "T00:00:00Z");
      (D.setUTCMonth(D.getUTCMonth() + N), o(D.toISOString().slice(0, 10)));
    };
  return a.jsxs("main", {
    className: "app",
    children: [
      a.jsx(ve, {
        title: "كشف الحضور",
        sub: bh(i),
        onBack: () => oe("/attendance"),
        right: a.jsx("button", {
          className: "iconbtn",
          "aria-label": "تنزيل Excel",
          disabled: !l,
          onClick: S,
          children: a.jsx(K, { n: "down", size: 18, color: "var(--teal)" }),
        }),
      }),
      a.jsxs("button", {
        className: "card between",
        style: { padding: "12px 16px" },
        onClick: () => Q("/attendance/report"),
        children: [
          a.jsxs("span", {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: 2,
              textAlign: "start",
            },
            children: [
              a.jsx("span", {
                style: { fontSize: 15, fontWeight: 500 },
                children: "سجل الحضور الرسمي",
              }),
              a.jsx("span", {
                className: "tiny",
                children: "لمكتب العمل · PDF جاهز للطباعة",
              }),
            ],
          }),
          a.jsx("span", {
            style: { display: "flex" },
            className: "fwd",
            children: a.jsx(K, { n: "back", size: 16, color: "var(--muted)" }),
          }),
        ],
      }),
      e
        ? e.length
          ? a.jsxs(a.Fragment, {
              children: [
                a.jsx("div", {
                  role: "group",
                  "aria-label": "الموظف",
                  className: "pills",
                  style: { flexWrap: "nowrap", overflowX: "auto" },
                  children: e.map((N) =>
                    a.jsx(
                      "button",
                      {
                        className: "pill",
                        "aria-pressed": r === N.id,
                        onClick: () => s(N.id),
                        children: N.name,
                      },
                      N.id,
                    ),
                  ),
                }),
                a.jsxs("div", {
                  className: "between",
                  children: [
                    a.jsx("button", {
                      className: "btn ghost sm",
                      onClick: () => E(-1),
                      children: "الشهر السابق",
                    }),
                    a.jsx("span", { className: "h2", children: bh(i) }),
                    a.jsx("button", {
                      className: "btn ghost sm",
                      disabled: i >= m.slice(0, 8) + "01",
                      onClick: () => E(1),
                      children: "التالي",
                    }),
                  ],
                }),
                l
                  ? a.jsxs(a.Fragment, {
                      children: [
                        a.jsxs("section", {
                          style: {
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: 10,
                          },
                          children: [
                            a.jsxs("div", {
                              className: "card stat",
                              children: [
                                a.jsx("span", {
                                  className: "sub",
                                  children: "أيام الحضور",
                                }),
                                a.jsxs("span", {
                                  children: [
                                    a.jsx(C, {
                                      style: { fontSize: 26, fontWeight: 300 },
                                      children: b,
                                    }),
                                    " ",
                                    a.jsxs("span", {
                                      className: "sub",
                                      children: [
                                        "من ",
                                        a.jsx(C, { children: x }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            a.jsxs("div", {
                              className: "card stat",
                              children: [
                                a.jsx("span", {
                                  className: "sub",
                                  children: "غياب",
                                }),
                                a.jsxs("span", {
                                  children: [
                                    a.jsx(C, {
                                      style: {
                                        fontSize: 26,
                                        fontWeight: 300,
                                        color: w.length
                                          ? "var(--coral-ink)"
                                          : void 0,
                                      },
                                      children: w.length,
                                    }),
                                    " ",
                                    a.jsx("span", {
                                      className: "sub",
                                      children: "يوم",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            a.jsxs("div", {
                              className: "card stat",
                              children: [
                                a.jsx("span", {
                                  className: "sub",
                                  children: "تأخير بعد المهلة",
                                }),
                                a.jsxs("span", {
                                  children: [
                                    a.jsx(C, {
                                      style: {
                                        fontSize: 26,
                                        fontWeight: 300,
                                        color: p ? "var(--coral-ink)" : void 0,
                                      },
                                      children: p,
                                    }),
                                    " ",
                                    a.jsxs("span", {
                                      className: "sub",
                                      children: ["د · ", h.length, " مرات"],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            a.jsxs("div", {
                              className: "card stat",
                              children: [
                                a.jsx("span", {
                                  className: "sub",
                                  children: "ساعات العمل",
                                }),
                                a.jsxs("span", {
                                  children: [
                                    a.jsx(C, {
                                      style: { fontSize: 26, fontWeight: 300 },
                                      children: Math.round(v / 60),
                                    }),
                                    " ",
                                    a.jsx("span", {
                                      className: "sub",
                                      children: "س",
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        a.jsxs("section", {
                          className: "card",
                          "aria-label": "تقويم الشهر",
                          style: {
                            display: "flex",
                            flexDirection: "column",
                            gap: 10,
                            padding: 16,
                          },
                          children: [
                            a.jsx("ol", {
                              className: "cal head",
                              children: [
                                "سبت",
                                "أحد",
                                "اثنين",
                                "ثلاثاء",
                                "أربعاء",
                                "خميس",
                                "جمعة",
                              ].map((N) => a.jsx("li", { children: N }, N)),
                            }),
                            a.jsxs("ol", {
                              className: "cal",
                              children: [
                                Array.from({ length: _ }, (N, D) =>
                                  a.jsx(
                                    "li",
                                    { "aria-hidden": "true" },
                                    "e" + D,
                                  ),
                                ),
                                f.map((N) => {
                                  const D = g.get(N),
                                    B = D == null ? void 0 : D[0],
                                    le = er(N)
                                      ? "off"
                                      : B
                                        ? D.some((q) => q.late_minutes > 0)
                                          ? "late"
                                          : B.shift
                                        : w.includes(N)
                                          ? "abs"
                                          : "none",
                                    W = er(N)
                                      ? "إ"
                                      : B
                                        ? Xx[B.shift]
                                        : w.includes(N)
                                          ? "غ"
                                          : "";
                                  return a.jsx(
                                    "li",
                                    {
                                      children: a.jsxs("button", {
                                        className:
                                          "cal-btn" + (u === N ? " on" : ""),
                                        "aria-label": ds(N),
                                        "aria-pressed": u === N,
                                        onClick: () => d(u === N ? null : N),
                                        children: [
                                          a.jsx("span", {
                                            className: "tiny",
                                            children: a.jsx(C, {
                                              children: Number(N.slice(8)),
                                            }),
                                          }),
                                          a.jsx("span", {
                                            className: "cal-d " + le,
                                            children: W,
                                          }),
                                        ],
                                      }),
                                    },
                                    N,
                                  );
                                }),
                              ],
                            }),
                            u &&
                              (() => {
                                const N = g.get(u) ?? [];
                                return a.jsxs("div", {
                                  className: "cal-pop",
                                  role: "dialog",
                                  "aria-label": ds(u),
                                  children: [
                                    a.jsxs("div", {
                                      className: "between",
                                      children: [
                                        a.jsx("span", {
                                          style: {
                                            fontSize: 15,
                                            fontWeight: 500,
                                          },
                                          children: ds(u),
                                        }),
                                        a.jsx("button", {
                                          className: "iconbtn",
                                          style: { width: 36, height: 36 },
                                          "aria-label": "إغلاق",
                                          onClick: () => d(null),
                                          children: a.jsx(K, {
                                            n: "x",
                                            size: 14,
                                          }),
                                        }),
                                      ],
                                    }),
                                    N.length
                                      ? N.map((D) =>
                                          a.jsxs(
                                            "div",
                                            {
                                              style: {
                                                display: "flex",
                                                flexDirection: "column",
                                                gap: 6,
                                              },
                                              children: [
                                                a.jsxs("span", {
                                                  className: "tiny",
                                                  children: [
                                                    "شفت ",
                                                    Mn[D.shift],
                                                    " · ",
                                                    Yl(D),
                                                  ],
                                                }),
                                                a.jsxs("div", {
                                                  className: "kv",
                                                  children: [
                                                    a.jsx("span", {
                                                      className: "sub",
                                                      children: "الدخول",
                                                    }),
                                                    a.jsx(C, {
                                                      style: { fontSize: 16 },
                                                      children: He(D.check_in),
                                                    }),
                                                  ],
                                                }),
                                                a.jsxs("div", {
                                                  className: "kv",
                                                  children: [
                                                    a.jsx("span", {
                                                      className: "sub",
                                                      children: "الخروج",
                                                    }),
                                                    a.jsx(C, {
                                                      style: { fontSize: 16 },
                                                      children: D.check_out
                                                        ? He(D.check_out)
                                                        : "ما سجّل خروج",
                                                    }),
                                                  ],
                                                }),
                                                D.check_out &&
                                                  a.jsxs("div", {
                                                    className: "kv",
                                                    children: [
                                                      a.jsx("span", {
                                                        className: "sub",
                                                        children: "مدة الدوام",
                                                      }),
                                                      a.jsxs("span", {
                                                        children: [
                                                          a.jsx(C, {
                                                            children:
                                                              Math.floor(
                                                                $i(
                                                                  D.check_in,
                                                                  D.check_out,
                                                                ) / 60,
                                                              ),
                                                          }),
                                                          " س ",
                                                          a.jsx(C, {
                                                            children:
                                                              $i(
                                                                D.check_in,
                                                                D.check_out,
                                                              ) % 60,
                                                          }),
                                                          " د",
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                D.late_minutes > 0 &&
                                                  a.jsxs("div", {
                                                    className: "kv",
                                                    children: [
                                                      a.jsx("span", {
                                                        className: "sub",
                                                        children: "تأخير",
                                                      }),
                                                      a.jsxs("span", {
                                                        style: {
                                                          color:
                                                            "var(--coral-ink)",
                                                        },
                                                        children: [
                                                          a.jsx(C, {
                                                            children:
                                                              D.late_minutes,
                                                          }),
                                                          " د",
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                D.early_minutes > 0 &&
                                                  a.jsxs("div", {
                                                    className: "kv",
                                                    children: [
                                                      a.jsx("span", {
                                                        className: "sub",
                                                        children: "خرج بدري",
                                                      }),
                                                      a.jsxs("span", {
                                                        style: {
                                                          color: "#8A5A00",
                                                        },
                                                        children: [
                                                          a.jsx(C, {
                                                            children:
                                                              D.early_minutes,
                                                          }),
                                                          " د",
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                D.note &&
                                                  a.jsx("span", {
                                                    className: "tiny",
                                                    children: D.note,
                                                  }),
                                              ],
                                            },
                                            D.id,
                                          ),
                                        )
                                      : a.jsx("span", {
                                          className: "sub",
                                          children: er(u)
                                            ? "إجازة (الاثنين)"
                                            : w.includes(u)
                                              ? "غياب — ما بصم هذا اليوم"
                                              : u > m
                                                ? "يوم لم يأتِ بعد"
                                                : "لا يوجد تسجيل",
                                        }),
                                  ],
                                });
                              })(),
                            a.jsxs("div", {
                              className: "cal-legend tiny",
                              children: [
                                a.jsxs("span", {
                                  children: [
                                    a.jsx("i", { className: "cal-d morning" }),
                                    "ص صباح",
                                  ],
                                }),
                                a.jsxs("span", {
                                  children: [
                                    a.jsx("i", { className: "cal-d evening" }),
                                    "ع عصر",
                                  ],
                                }),
                                a.jsxs("span", {
                                  children: [
                                    a.jsx("i", { className: "cal-d night" }),
                                    "ل ليل",
                                  ],
                                }),
                                a.jsxs("span", {
                                  children: [
                                    a.jsx("i", { className: "cal-d late" }),
                                    "تأخير",
                                  ],
                                }),
                                a.jsxs("span", {
                                  children: [
                                    a.jsx("i", { className: "cal-d abs" }),
                                    "غ غياب",
                                  ],
                                }),
                                a.jsxs("span", {
                                  children: [
                                    a.jsx("i", { className: "cal-d off" }),
                                    "إ إجازة",
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        h.length > 0 &&
                          a.jsx("section", {
                            className: "card list",
                            "aria-label": "التأخيرات",
                            children: h.map((N) =>
                              a.jsxs(
                                "div",
                                {
                                  className: "kv",
                                  style: { fontSize: 13 },
                                  children: [
                                    a.jsxs("span", {
                                      children: [
                                        ds(N.work_date),
                                        " · ",
                                        Mn[N.shift],
                                      ],
                                    }),
                                    a.jsxs("span", {
                                      className: "sub",
                                      children: [
                                        "دخول ",
                                        a.jsx(C, {
                                          children: He(N.check_in, !1),
                                        }),
                                        " · ",
                                        a.jsxs("span", {
                                          style: { color: "var(--coral-ink)" },
                                          children: [
                                            "+",
                                            a.jsx(C, {
                                              children: N.late_minutes,
                                            }),
                                            " د",
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                },
                                N.id,
                              ),
                            ),
                          }),
                        a.jsx("span", {
                          className: "tiny",
                          style: { textAlign: "center" },
                          children:
                            "التأخير داخل الربع ساعة ما يُحسب · الكشف للعرض، والخصم قرارك",
                        }),
                      ],
                    })
                  : a.jsx(ke, {}),
              ],
            })
          : a.jsx("div", {
              className: "banner info",
              children: "ما فيه سجلات حضور للحين.",
            })
        : a.jsx(ke, {}),
    ],
  });
}
function ab() {
  const t = ye(),
    [e, n] = j.useState(null),
    [r, s] = j.useState(!1),
    i = async () => {
      if (confirm("إصدار رابط جديد يوقف رابط شاشة الحضور القديم. متابعة؟")) {
        s(!0);
        try {
          const o = await I("sewar_issue_kiosk_key");
          n(`${location.origin}/kiosk?k=${o}`);
        } catch (o) {
          t({ text: J(o).message, bad: !0 });
        } finally {
          s(!1);
        }
      }
    };
  return a.jsxs("main", {
    className: "app",
    children: [
      a.jsx(ve, {
        title: "شاشة الحضور",
        sub: "كمبيوتر الاستقبال",
        onBack: () => oe("/admin"),
      }),
      a.jsxs("section", {
        className: "card",
        style: { display: "flex", flexDirection: "column", gap: 10 },
        children: [
          a.jsx("span", { className: "h2", children: "كيف تشغّلها" }),
          a.jsx("span", {
            className: "sub",
            children: "1. اضغط «إصدار رابط الشاشة» وانسخ الرابط.",
          }),
          a.jsx("span", {
            className: "sub",
            children:
              "2. افتحه على كمبيوتر الاستقبال (أو تابلت) وخلّه مفتوح على كامل الشاشة.",
          }),
          a.jsx("span", {
            className: "sub",
            children:
              "3. الموظف يوجّه كاميرا جواله على الكود، فيتسجل دخوله أو خروجه باسمه.",
          }),
          a.jsx("span", {
            className: "tiny",
            children:
              "الموظف لازم يكون فتح رابطه الخاص في سفاري على جواله مرة وحدة قبل.",
          }),
        ],
      }),
      e
        ? a.jsxs("section", {
            className: "card",
            style: { display: "flex", flexDirection: "column", gap: 10 },
            children: [
              a.jsx("span", { className: "h2", children: "رابط الشاشة" }),
              a.jsx("div", {
                className: "card",
                dir: "ltr",
                style: {
                  fontSize: 12,
                  wordBreak: "break-all",
                  fontFamily: "ui-monospace,monospace",
                },
                children: e,
              }),
              a.jsxs("div", {
                className: "row",
                children: [
                  a.jsx("button", {
                    className: "btn sm grow",
                    onClick: async () => {
                      (await navigator.clipboard.writeText(e),
                        t({ text: "تم النسخ" }));
                    },
                    children: "نسخ الرابط",
                  }),
                  a.jsx("a", {
                    className: "btn ghost sm grow",
                    href: e,
                    target: "_blank",
                    rel: "noreferrer",
                    children: "فتح",
                  }),
                ],
              }),
              a.jsx("span", {
                className: "tiny",
                children:
                  "لا ترسله لأحد غير جهاز الاستقبال. لو انتشر، أصدر رابط جديد ويتوقف القديم.",
              }),
            ],
          })
        : a.jsx("button", {
            className: "btn",
            disabled: r,
            onClick: i,
            children: "إصدار رابط الشاشة",
          }),
    ],
  });
}
function ob() {
  const t = j.useRef(null),
    [e, n] = j.useState("");
  return (
    j.useEffect(() => {
      let r = null,
        s = 0,
        i = !0;
      const o = document.createElement("canvas"),
        l = o.getContext("2d", { willReadFrequently: !0 });
      return (
        (async () => {
          try {
            const { default: c } = await Bp(async () => {
              const { default: d } = await import("./jsQR-UMIdgYmG.js").then(
                (f) => f.j,
              );
              return { default: d };
            }, []);
            if (
              ((r = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: { ideal: "environment" } },
                audio: !1,
              })),
              !i || !t.current)
            )
              return;
            ((t.current.srcObject = r), await t.current.play());
            const u = () => {
              var f;
              if (!i || !t.current || !l) return;
              const d = t.current;
              if (d.readyState >= 2 && d.videoWidth) {
                const g = Math.round((d.videoHeight / d.videoWidth) * 480);
                ((o.width = 480), (o.height = g), l.drawImage(d, 0, 0, 480, g));
                const y = c(l.getImageData(0, 0, 480, g).data, 480, g, {
                    inversionAttempts: "dontInvert",
                  }),
                  w = y == null ? void 0 : y.data.match(/\/p\/([^/?#\s]+)/);
                if (w) {
                  ((i = !1),
                    r == null || r.getTracks().forEach((x) => x.stop()),
                    (f = navigator.vibrate) == null || f.call(navigator, 60),
                    Q("/p/" + w[1], !0));
                  return;
                }
              }
              s = requestAnimationFrame(u);
            };
            u();
          } catch {
            n(
              "ما قدرنا نفتح الكاميرا. اسمح لسوار باستخدام الكاميرا من الإعدادات، أو افتح كاميرا الجوال ووجّهها على الكود.",
            );
          }
        })(),
        () => {
          ((i = !1),
            cancelAnimationFrame(s),
            r == null || r.getTracks().forEach((c) => c.stop()));
        }
      );
    }, []),
    a.jsxs("main", {
      className: "app",
      children: [
        a.jsx(ve, {
          title: "بصمة الحضور",
          sub: "وجّه الكاميرا على الكود اللي على الكمبيوتر",
          onBack: () => oe("/"),
        }),
        e
          ? a.jsx("div", { className: "banner bad", children: e })
          : a.jsxs("div", {
              className: "scan-box",
              children: [
                a.jsx("video", {
                  ref: t,
                  playsInline: !0,
                  muted: !0,
                  autoPlay: !0,
                  "aria-label": "الكاميرا",
                }),
                a.jsx("span", {
                  className: "scan-frame",
                  "aria-hidden": "true",
                }),
              ],
            }),
        a.jsx("p", {
          className: "sub",
          style: { textAlign: "center", margin: 0 },
          children: "يتسجل دخولك أو خروجك تلقائياً أول ما يقرأ الكود",
        }),
      ],
    })
  );
}
function qn() {
  const t = ye(),
    [e, n] = j.useState(!1);
  return {
    busy: e,
    act: async (r, s) => {
      n(!0);
      try {
        const i = await r();
        return (s && t({ text: s }), i);
      } catch (i) {
        t({ text: J(i).message, bad: !0 });
        return;
      } finally {
        n(!1);
      }
    },
  };
}
function lb() {
  const { me: t, reload: e } = Me(),
    { busy: n, act: r } = qn(),
    [s, i] = j.useState(null),
    [o, l] = j.useState(t.is_paused),
    [c, u] = j.useState(null),
    [d, f] = j.useState(null),
    [m, g] = j.useState(null),
    y = () =>
      I("sewar_staff_list")
        .then(i)
        .catch(() => {});
  j.useEffect(() => {
    y();
  }, []);
  const w = (s ?? []).filter((h) => h.role === "employee");
  async function x(h) {
    if (
      h.link_active &&
      !confirm(
        `إصدار رابط جديد يوقف الرابط الحالي ويخرج ${h.display_name} من أجهزته. متابعة؟`,
      )
    )
      return;
    const p = await r(
      () => I("sewar_issue_staff_link", { p_staff_id: h.id }),
      "تم إصدار الرابط",
    );
    p && (f({ name: h.display_name, url: `${location.origin}/l/${p}` }), y());
  }
  return a.jsxs("main", {
    className: "app",
    children: [
      a.jsxs("header", {
        className: "between",
        style: { padding: "0 4px" },
        children: [
          a.jsx("h1", {
            style: { margin: 0, fontSize: 22, fontWeight: 500 },
            children: "الإدارة",
          }),
          a.jsx("button", {
            className: "btn sm",
            style: { width: "auto", padding: "0 16px" },
            onClick: () => u(""),
            children: "+ موظف جديد",
          }),
        ],
      }),
      a.jsxs("div", {
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 8,
        },
        children: [
          a.jsxs("div", {
            className: "card",
            style: { padding: 12 },
            children: [
              a.jsx("span", {
                style: { fontSize: 20 },
                children: w.filter((h) => h.is_active).length,
              }),
              a.jsx("br", {}),
              a.jsx("span", { className: "tiny", children: "موظفين نشطين" }),
            ],
          }),
          a.jsxs("div", {
            className: "card",
            style: { padding: 12 },
            children: [
              a.jsx("span", {
                style: { fontSize: 20, color: "var(--cash)" },
                children: w.filter((h) => h.is_active && h.has_device).length,
              }),
              a.jsx("br", {}),
              a.jsx("span", {
                className: "tiny",
                children: "دخلوا من جوالاتهم",
              }),
            ],
          }),
          a.jsxs("div", {
            className: "card",
            style: { padding: 12 },
            children: [
              a.jsx("span", {
                style: { fontSize: 20, color: "var(--coral)" },
                children: w.filter((h) => h.is_active && !h.link_active).length,
              }),
              a.jsx("br", {}),
              a.jsx("span", { className: "tiny", children: "بدون رابط فعال" }),
            ],
          }),
        ],
      }),
      s
        ? a.jsxs("section", {
            className: "card list",
            children: [
              w.map((h) =>
                a.jsxs(
                  "div",
                  {
                    className: "item",
                    children: [
                      a.jsx("span", {
                        style: {
                          width: 46,
                          height: 46,
                          borderRadius: 16,
                          background: h.is_active
                            ? "linear-gradient(145deg,#E3F2F1,#D2EAE8)"
                            : "var(--soft)",
                          color: h.is_active ? "var(--teal)" : "var(--dim)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 600,
                        },
                        children: h.display_name.slice(0, 1),
                      }),
                      a.jsxs("span", {
                        className: "grow",
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          gap: 2,
                        },
                        children: [
                          a.jsx("span", {
                            style: {
                              fontSize: 15,
                              fontWeight: 500,
                              color: h.is_active ? void 0 : "var(--muted)",
                            },
                            children: h.display_name,
                          }),
                          a.jsx("span", {
                            className: "sub",
                            children: h.is_active
                              ? h.link_active
                                ? h.has_device
                                  ? "الرابط فعال · دخل من جواله"
                                  : "الرابط فعال · لم يُفتح بعد"
                                : "لا يوجد رابط فعال"
                              : "موقوف",
                          }),
                          h.is_active &&
                            (h.full_access || h.shift_start) &&
                            a.jsxs("span", {
                              className: "row",
                              style: { gap: 6, flexWrap: "wrap" },
                              children: [
                                h.full_access &&
                                  a.jsx("span", {
                                    className: "tag good",
                                    children: "كامل الصلاحيات",
                                  }),
                                h.shift_start &&
                                  h.shift_end &&
                                  a.jsxs("span", {
                                    className: "tiny",
                                    children: [
                                      "دوامه ",
                                      zr(h.shift_start, h.shift_end),
                                    ],
                                  }),
                              ],
                            }),
                        ],
                      }),
                      h.is_active
                        ? a.jsx("button", {
                            className: "btn ghost sm",
                            style: {
                              width: "auto",
                              padding: "0 12px",
                              height: 40,
                            },
                            onClick: () => g(h),
                            children: "إدارة",
                          })
                        : a.jsxs("span", {
                            className: "row",
                            style: { gap: 6, flex: "none" },
                            children: [
                              a.jsx("button", {
                                className: "btn ghost sm",
                                style: {
                                  width: "auto",
                                  padding: "0 12px",
                                  height: 40,
                                  color: "var(--teal)",
                                },
                                disabled: n,
                                onClick: async () => {
                                  (await r(
                                    () =>
                                      I("sewar_staff_set_active", {
                                        p_id: h.id,
                                        p_active: !0,
                                      }),
                                    "تم التفعيل",
                                  ),
                                    y());
                                },
                                children: "تفعيل",
                              }),
                              a.jsx("button", {
                                className: "btn danger sm",
                                style: {
                                  width: "auto",
                                  padding: "0 12px",
                                  height: 40,
                                },
                                disabled: n,
                                onClick: async () => {
                                  confirm(`حذف ${h.display_name} نهائياً؟
يختفي من كل القوائم ولا يمكن تفعيله مرة ثانية. عملياته القديمة تبقى باسمه في الحسابات.`) &&
                                    (await r(
                                      () =>
                                        I("sewar_staff_archive", {
                                          p_id: h.id,
                                        }),
                                      "تم حذف الموظف",
                                    ),
                                    y());
                                },
                                children: "حذف نهائي",
                              }),
                            ],
                          }),
                    ],
                  },
                  h.id,
                ),
              ),
              !w.length &&
                a.jsx("div", {
                  className: "kv sub",
                  children: "أضف أول موظف من زر «موظف جديد»",
                }),
            ],
          })
        : a.jsx(ke, {}),
      a.jsxs("section", {
        className: "card list",
        children: [
          a.jsxs("div", {
            className: "item",
            children: [
              a.jsxs("span", {
                className: "grow",
                style: { display: "flex", flexDirection: "column" },
                children: [
                  a.jsx("span", { children: "إيقاف النظام مؤقتاً" }),
                  a.jsx("span", {
                    className: "tiny",
                    children: "الموظفون يرون رسالة توقف",
                  }),
                ],
              }),
              a.jsx(Gs, {
                on: o,
                label: "إيقاف النظام مؤقتاً",
                onChange: async (h) => {
                  (await r(
                    () => I("sewar_set_paused", { p_paused: h }),
                    h ? "تم إيقاف النظام للموظفين" : "تم تشغيل النظام",
                  ),
                    l(h),
                    e());
                },
              }),
            ],
          }),
          [
            ["/reports", "التقارير"],
            ["/attendance/report", "سجل الحضور الرسمي (لمكتب العمل)"],
            ["/leaves", "الإجازات"],
            ["/kiosk-setup", "شاشة الحضور (كمبيوتر الاستقبال)"],
            ["/recurring", "المصروفات الثابتة الشهرية"],
            ["/categories", "بنود المصروفات الثابتة"],
            ["/opening", "الرصيد الافتتاحي"],
            ["/fiscal", "السنة المالية والإقفال"],
            ["/alerts", "التنبيهات"],
            ["/audit", "سجل التدقيق"],
            ["/account", "حسابي وتسجيل الخروج"],
          ].map(([h, p]) =>
            a.jsxs(
              "button",
              {
                className: "item",
                onClick: () => Q(h),
                children: [
                  a.jsx("span", { className: "grow", children: p }),
                  a.jsx(K, { n: "chev", size: 16, color: "var(--dim)" }),
                ],
              },
              h,
            ),
          ),
        ],
      }),
      c !== null &&
        a.jsxs(Ye, {
          label: "موظف جديد",
          onClose: () => u(null),
          children: [
            a.jsx("span", { className: "h2", children: "موظف جديد" }),
            a.jsxs("div", {
              className: "field",
              children: [
                a.jsx("label", {
                  htmlFor: "sn",
                  children: "الاسم (كما سيكتبه الموظف عند الدخول)",
                }),
                a.jsx("input", {
                  id: "sn",
                  className: "input",
                  autoFocus: !0,
                  value: c,
                  onChange: (h) => u(h.target.value),
                }),
              ],
            }),
            a.jsx("button", {
              className: "btn sm",
              disabled: n || !c.trim(),
              onClick: async () => {
                const h = await r(() =>
                  I("sewar_staff_save", {
                    p_id: null,
                    p_display_name: c.trim(),
                  }),
                );
                h &&
                  (u(null),
                  await y(),
                  await x({
                    id: h,
                    display_name: c.trim(),
                    role: "employee",
                    is_active: !0,
                    has_device: !1,
                    link_active: !1,
                  }));
              },
              children: "إضافة وإصدار رابط",
            }),
          ],
        }),
      m &&
        a.jsxs(Ye, {
          label: "إدارة " + m.display_name,
          onClose: () => g(null),
          children: [
            a.jsx("span", { className: "h2", children: m.display_name }),
            t.is_owner !== !1 &&
              a.jsxs("div", {
                className: "card item",
                style: {
                  padding: "10px 14px",
                  borderColor: m.full_access ? "var(--teal)" : void 0,
                },
                children: [
                  a.jsxs("span", {
                    className: "grow",
                    style: { display: "flex", flexDirection: "column", gap: 2 },
                    children: [
                      a.jsx("span", { children: "كامل الصلاحيات" }),
                      a.jsx("span", {
                        className: "tiny",
                        children:
                          "يشوف كل شي مثل المدير: الدخل والتقارير والحضور والإدارة، ويبصم عادي",
                      }),
                    ],
                  }),
                  a.jsx(Gs, {
                    on: !!m.full_access,
                    label: "كامل الصلاحيات",
                    onChange: async (h) => {
                      if (
                        h &&
                        !confirm(
                          `إعطاء ${m.display_name} كامل الصلاحيات؟ يقدر يشوف ويعدل كل شي مثلك.`,
                        )
                      )
                        return;
                      (await r(
                        () =>
                          I("sewar_staff_set_full_access", {
                            p_id: m.id,
                            p_on: h,
                          }),
                        h
                          ? `${m.display_name} صار عنده كامل الصلاحيات`
                          : "تم سحب الصلاحيات",
                      )) !== void 0 && (g({ ...m, full_access: h }), y());
                    },
                  }),
                ],
              }),
            a.jsxs("div", {
              className: "field",
              children: [
                a.jsx("label", { htmlFor: "rn", children: "تعديل الاسم" }),
                a.jsx("input", {
                  id: "rn",
                  className: "input",
                  defaultValue: m.display_name,
                  onBlur: async (h) => {
                    const p = h.target.value.trim();
                    p &&
                      p !== m.display_name &&
                      (await r(
                        () =>
                          I("sewar_staff_save", {
                            p_id: m.id,
                            p_display_name: p,
                          }),
                        "تم حفظ الاسم",
                      ),
                      y());
                  },
                }),
              ],
            }),
            a.jsx(vb, {
              s: m,
              busy: n,
              onSave: async (h) => {
                (await r(
                  () =>
                    I("sewar_staff_set_hr", {
                      p_id: m.id,
                      p_legal_name: h.legal_name,
                      p_id_number: h.id_number,
                      p_nationality: h.nationality,
                      p_job_title: h.job_title,
                    }),
                  "تم حفظ بيانات الموظف",
                )) !== void 0 && (g({ ...m, ...h }), y());
              },
            }),
            a.jsx(yb, {
              s: m,
              busy: n,
              onSave: async (h, p) => {
                (await r(
                  () =>
                    I("sewar_staff_set_shift", {
                      p_id: m.id,
                      p_start: h,
                      p_end: p,
                    }),
                  h ? "تم حفظ الدوام" : "رجع الدوام تلقائي",
                )) !== void 0 &&
                  (g({ ...m, shift_start: h, shift_end: p }), y());
              },
            }),
            a.jsx("button", {
              className: "btn sm",
              disabled: n,
              onClick: () => {
                const h = m;
                (g(null), x(h));
              },
              children: m.link_active
                ? "إصدار رابط جديد (يوقف القديم)"
                : "إصدار رابط",
            }),
            m.link_active &&
              a.jsx("button", {
                className: "btn ghost sm",
                disabled: n,
                onClick: async () => {
                  (await r(
                    () => I("sewar_revoke_staff_link", { p_staff_id: m.id }),
                    "تم إيقاف الرابط وإخراجه من أجهزته",
                  ),
                    g(null),
                    y());
                },
                children: "إيقاف الرابط فقط",
              }),
            a.jsx("button", {
              className: "btn danger sm",
              disabled: n,
              onClick: async () => {
                confirm(`إيقاف ${m.display_name} وإخراجه من كل أجهزته؟`) &&
                  (await r(
                    () =>
                      I("sewar_staff_set_active", { p_id: m.id, p_active: !1 }),
                    "تم إيقاف الموظف",
                  ),
                  g(null),
                  y());
              },
              children: "إيقاف الموظف",
            }),
          ],
        }),
      d &&
        a.jsxs(Ye, {
          label: "رابط الموظف",
          onClose: () => f(null),
          children: [
            a.jsxs("span", { className: "h2", children: ["رابط ", d.name] }),
            a.jsx("span", {
              className: "sub",
              children:
                "يظهر مرة واحدة فقط. أرسله للموظف: يفتحه ويكتب اسمه ثم يثبّت التطبيق.",
            }),
            a.jsx("div", {
              className: "card",
              dir: "ltr",
              style: {
                fontSize: 12,
                wordBreak: "break-all",
                fontFamily: "ui-monospace,monospace",
              },
              children: d.url,
            }),
            a.jsxs("div", {
              className: "row",
              children: [
                a.jsx("button", {
                  className: "btn sm grow",
                  onClick: async () => {
                    await navigator.clipboard.writeText(d.url);
                  },
                  children: "نسخ الرابط",
                }),
                a.jsx("a", {
                  className: "btn ghost sm grow",
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  },
                  target: "_blank",
                  rel: "noopener",
                  href: `https://wa.me/?text=${encodeURIComponent(`رابط دخولك على سوار:
${d.url}
افتحه واكتب اسمك: ${d.name}`)}`,
                  children: "إرسال واتساب",
                }),
              ],
            }),
          ],
        }),
      a.jsx(kn, { active: "/admin" }),
    ],
  });
}
function cb() {
  const { busy: t, act: e } = qn(),
    [n, r] = j.useState(Qe),
    [s, i] = j.useState("shortage"),
    [o, l] = j.useState(""),
    [c, u] = j.useState(""),
    [d, f] = j.useState(""),
    [m, g] = j.useState(""),
    [y, w] = j.useState(null);
  j.useEffect(() => {
    I("sewar_cash_balance")
      .then(w)
      .catch(() => {});
  }, []);
  const x = Ke(o),
    h = y !== null && x !== null ? y + (s === "overage" ? x : -x) : null;
  return a.jsxs("main", {
    className: "app has-footer",
    children: [
      a.jsx(ve, {
        title: "تسوية عجز / زيادة",
        sub: "للمدير فقط · لا تؤثر على الأرباح",
        onBack: () => oe("/"),
      }),
      a.jsx(Zt, {
        label: "نوع التسوية",
        value: s,
        onChange: i,
        options: [
          ["shortage", "عجز"],
          ["overage", "زيادة"],
        ],
      }),
      a.jsx(si, {
        value: o,
        onChange: l,
        label: s === "shortage" ? "مبلغ العجز" : "مبلغ الزيادة",
      }),
      a.jsxs("div", {
        className: "card",
        style: {
          display: "grid",
          gridTemplateColumns: "1fr auto 1fr",
          gap: 10,
          alignItems: "center",
        },
        children: [
          a.jsxs("div", {
            children: [
              a.jsx("span", {
                className: "tiny",
                children: "رصيد التطبيق الآن",
              }),
              a.jsx("br", {}),
              a.jsx(C, {
                style: { fontSize: 16 },
                children: y === null ? "…" : F(y),
              }),
            ],
          }),
          a.jsx(K, { n: "chev", size: 18, color: "var(--muted)" }),
          a.jsxs("div", {
            children: [
              a.jsx("span", { className: "tiny", children: "بعد التسوية" }),
              a.jsx("br", {}),
              a.jsx(C, {
                style: { fontSize: 16, color: "var(--teal)" },
                children: h === null ? "—" : F(h),
              }),
            ],
          }),
        ],
      }),
      a.jsxs("div", {
        className: "field",
        children: [
          a.jsx("label", { htmlFor: "an", children: "ملاحظة" }),
          a.jsx("input", {
            id: "an",
            className: "input",
            placeholder: "مثال: بلّغ أحمد بالجوال",
            value: c,
            onChange: (p) => u(p.target.value),
          }),
        ],
      }),
      a.jsx(ii, { when: d, setWhen: f, exc: m, setExc: g, needExc: !0 }),
      a.jsxs("div", {
        className: "banner info",
        children: [
          "لو طلع العجز مصروفاً لم يُسجل، سجّله ",
          a.jsx("a", {
            href: "/expense",
            onClick: (p) => {
              (p.preventDefault(), Q("/expense"));
            },
            children: "مصروفاً",
          }),
          " بدل التسوية.",
        ],
      }),
      a.jsx("div", {
        className: "footer",
        children: a.jsx("div", {
          className: "inner",
          children: a.jsx("button", {
            className: "btn",
            disabled: t || x === null,
            onClick: async () => {
              (await e(
                () =>
                  I("sewar_record_custody_adjustment", {
                    p_idempotency_key: n,
                    p_direction: s,
                    p_amount: x,
                    p_notes: c.trim() || null,
                    p_occurred_at: ai(d),
                    p_exceptional_reason: m.trim() || null,
                  }),
                "تم تسجيل التسوية",
              )) && (r(Qe()), oe("/"));
            },
            children: x
              ? `تسجيل ${s === "shortage" ? "العجز" : "الزيادة"} · ${F(x)} ر.س`
              : "تسجيل",
          }),
        }),
      }),
    ],
  });
}
function ub() {
  const { me: t, reload: e } = Me(),
    { busy: n, act: r } = qn(),
    [s] = j.useState(Qe),
    [i, o] = j.useState(""),
    l = Ke(i);
  return a.jsxs("main", {
    className: "app has-footer",
    children: [
      a.jsx(ve, {
        title: "الرصيد الافتتاحي",
        sub: "يُسجل مرة واحدة يوم التشغيل",
        onBack: () => oe("/admin"),
      }),
      t.opening_balance_set
        ? a.jsx("div", {
            className: "banner info",
            children:
              "الرصيد الافتتاحي مسجل مسبقاً. لتصحيحه ألغِه من «العمليات» ثم سجّله من جديد.",
          })
        : a.jsxs(a.Fragment, {
            children: [
              a.jsx(si, {
                value: i,
                onChange: o,
                label: "النقد الموجود فعلياً في الصندوق",
              }),
              a.jsx("div", {
                className: "footer",
                children: a.jsx("div", {
                  className: "inner",
                  children: a.jsx("button", {
                    className: "btn",
                    disabled: n || l === null,
                    onClick: async () => {
                      (await r(
                        () =>
                          I("sewar_set_opening_balance", {
                            p_idempotency_key: s,
                            p_amount: l,
                          }),
                        "تم تسجيل الرصيد الافتتاحي",
                      )) && (await e(), oe("/admin"));
                    },
                    children: "تسجيل الرصيد الافتتاحي",
                  }),
                }),
              }),
            ],
          }),
    ],
  });
}
function db() {
  const { categories: t, me: e } = Me(),
    { busy: n, act: r } = qn(),
    s = e.accounting_date.slice(0, 7),
    i = wm(e.accounting_date),
    o = [
      "محرم",
      "صفر",
      "ربيع الأول",
      "ربيع الآخر",
      "جمادى الأولى",
      "جمادى الآخرة",
      "رجب",
      "شعبان",
      "رمضان",
      "شوال",
      "ذو القعدة",
      "ذو الحجة",
    ],
    l = (p) => `${o[Number(p.slice(5)) - 1]} ${p.slice(0, 4)} هـ`,
    [c, u] = j.useState(null),
    [d, f] = j.useState([]),
    [m, g] = j.useState({}),
    [y, w] = j.useState(null),
    x = () => {
      (I("sewar_recurring_pending", { p_period: s, p_hijri_period: i }).then(u),
        I("sewar_recurring_templates").then(f));
    };
  j.useEffect(x, []);
  const h = (p) =>
    m[p.template_id] ?? {
      amount: String(p.default_amount),
      funding: p.funding_source ?? "owner",
      method: p.payment_method ?? "transfer",
      inv: p.has_invoice ?? void 0,
    };
  return a.jsxs("main", {
    className: "app",
    children: [
      a.jsx(ve, {
        title: "المصروفات الثابتة",
        sub: `شهر ${s}`,
        onBack: () => oe("/admin"),
      }),
      c
        ? a.jsxs(a.Fragment, {
            children: [
              a.jsx("span", {
                className: "h2",
                children: "بانتظار قرارك هذا الشهر",
              }),
              c.map((p) => {
                const v = h(p),
                  b = (_) => g({ ...m, [p.template_id]: { ...v, ..._ } });
                return a.jsxs(
                  "section",
                  {
                    className: "card",
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    },
                    children: [
                      a.jsxs("div", {
                        className: "between",
                        children: [
                          a.jsxs("span", {
                            style: {
                              display: "flex",
                              flexDirection: "column",
                              gap: 2,
                            },
                            children: [
                              a.jsx("span", {
                                className: "h2",
                                children: p.category,
                              }),
                              a.jsx("span", {
                                className: "tiny",
                                children:
                                  p.calendar === "hijri"
                                    ? "شهر " + l(p.period)
                                    : "شهر " + p.period,
                              }),
                            ],
                          }),
                          a.jsx("input", {
                            "aria-label": "المبلغ",
                            className: "input",
                            dir: "ltr",
                            inputMode: "decimal",
                            style: { width: 120, height: 42 },
                            value: v.amount,
                            onChange: (_) => b({ amount: _.target.value }),
                          }),
                        ],
                      }),
                      a.jsx(Zt, {
                        label: "المصدر",
                        value: v.funding,
                        onChange: (_) =>
                          b({
                            funding: _,
                            method: _ === "custody" ? "cash" : v.method,
                          }),
                        options: [
                          ["custody", "عهدة الصندوق"],
                          ["owner", "حساب المؤسسة"],
                        ],
                      }),
                      v.funding === "owner" &&
                        a.jsx("div", {
                          className: "pills",
                          children: ["cash", "card", "transfer"].map((_) =>
                            a.jsx(
                              "button",
                              {
                                className: "pill " + _,
                                "aria-pressed": v.method === _,
                                onClick: () => b({ method: _ }),
                                children: {
                                  cash: "كاش",
                                  card: "شبكة",
                                  transfer: "تحويل",
                                }[_],
                              },
                              _,
                            ),
                          ),
                        }),
                      a.jsx("div", {
                        className: "pills",
                        role: "radiogroup",
                        "aria-label": "الفاتورة",
                        children: [
                          [!0, "بفاتورة"],
                          [!1, "بدون فاتورة"],
                        ].map(([_, k]) =>
                          a.jsx(
                            "button",
                            {
                              role: "radio",
                              className: "pill",
                              "aria-checked": v.inv === _,
                              "aria-pressed": v.inv === _,
                              onClick: () => b({ inv: _ }),
                              children: k,
                            },
                            k,
                          ),
                        ),
                      }),
                      a.jsxs("div", {
                        className: "row",
                        children: [
                          a.jsx("button", {
                            className: "btn ghost sm grow",
                            disabled: n,
                            onClick: async () => {
                              (await r(
                                () =>
                                  I("sewar_recurring_decide", {
                                    p_idempotency_key: Qe(),
                                    p_template_id: p.template_id,
                                    p_period: p.period,
                                    p_action: "skipped",
                                  }),
                                "تم التجاهل",
                              ),
                                x());
                            },
                            children: "تجاهل هذا الشهر",
                          }),
                          a.jsx("button", {
                            className: "btn sm grow",
                            disabled:
                              n || Ke(v.amount) === null || v.inv === void 0,
                            onClick: async () => {
                              (await r(
                                () =>
                                  I("sewar_recurring_decide", {
                                    p_idempotency_key: Qe(),
                                    p_template_id: p.template_id,
                                    p_period: p.period,
                                    p_action: "added",
                                    p_amount: Ke(v.amount),
                                    p_funding_source: v.funding,
                                    p_payment_method: v.method,
                                    p_has_invoice: v.inv,
                                  }),
                                "تمت الإضافة",
                              ),
                                x());
                            },
                            children: "إضافة",
                          }),
                        ],
                      }),
                    ],
                  },
                  p.template_id,
                );
              }),
              !c.length &&
                a.jsx("div", {
                  className: "card sub",
                  children: "لا شيء بانتظارك هذا الشهر",
                }),
              a.jsxs("div", {
                className: "between",
                children: [
                  a.jsx("span", {
                    className: "h2",
                    children: "البنود الثابتة",
                  }),
                  a.jsx("button", {
                    className: "link",
                    onClick: () => w({ cat: "", amount: "" }),
                    children: "+ بند ثابت",
                  }),
                ],
              }),
              a.jsxs("section", {
                className: "card list",
                children: [
                  d.map((p) =>
                    a.jsxs(
                      "div",
                      {
                        className: "kv",
                        children: [
                          a.jsxs("span", {
                            className: p.is_active ? "" : "strike",
                            children: [
                              p.category,
                              p.calendar === "hijri" &&
                                a.jsxs("span", {
                                  className: "tiny",
                                  children: [
                                    " · كل شهر هجري",
                                    p.start_period
                                      ? " من " + l(p.start_period)
                                      : "",
                                  ],
                                }),
                              p.auto_add &&
                                a.jsx("span", {
                                  className: "tiny",
                                  children: " · يُضاف تلقائياً أول الشهر",
                                }),
                            ],
                          }),
                          a.jsxs("span", {
                            className: "row",
                            children: [
                              a.jsx(C, { children: F(p.default_amount) }),
                              a.jsx(Gs, {
                                on: p.is_active,
                                label: "تفعيل " + p.category,
                                onChange: async (v) => {
                                  (await r(() =>
                                    I("sewar_recurring_template_save", {
                                      p_id: p.id,
                                      p_category_id: p.category_id,
                                      p_default_amount: p.default_amount,
                                      p_is_active: v,
                                    }),
                                  ),
                                    x());
                                },
                              }),
                            ],
                          }),
                        ],
                      },
                      p.id,
                    ),
                  ),
                  !d.length &&
                    a.jsx("div", {
                      className: "kv sub",
                      children: "لا توجد بنود ثابتة",
                    }),
                ],
              }),
            ],
          })
        : a.jsx(ke, {}),
      y &&
        a.jsxs(Ye, {
          label: "بند ثابت جديد",
          onClose: () => w(null),
          children: [
            a.jsx("span", { className: "h2", children: "بند ثابت جديد" }),
            a.jsxs("div", {
              className: "field",
              children: [
                a.jsx("label", { htmlFor: "rc", children: "البند" }),
                a.jsxs("select", {
                  id: "rc",
                  className: "input",
                  value: y.cat,
                  onChange: (p) => w({ ...y, cat: p.target.value }),
                  children: [
                    a.jsx("option", { value: "", children: "اختر…" }),
                    t
                      .filter((p) => !p.is_system && p.is_active)
                      .map((p) =>
                        a.jsx(
                          "option",
                          { value: p.id, children: p.name_ar },
                          p.id,
                        ),
                      ),
                  ],
                }),
              ],
            }),
            a.jsxs("div", {
              className: "field",
              children: [
                a.jsx("label", { htmlFor: "ra", children: "المبلغ المعتاد" }),
                a.jsx("input", {
                  id: "ra",
                  className: "input",
                  dir: "ltr",
                  inputMode: "decimal",
                  value: y.amount,
                  onChange: (p) => w({ ...y, amount: p.target.value }),
                }),
              ],
            }),
            a.jsx("button", {
              className: "btn sm",
              disabled: n || !y.cat || Ke(y.amount) === null,
              onClick: async () => {
                (await r(
                  () =>
                    I("sewar_recurring_template_save", {
                      p_id: null,
                      p_category_id: y.cat,
                      p_default_amount: Ke(y.amount),
                    }),
                  "تمت الإضافة",
                )) && (w(null), x());
              },
              children: "حفظ",
            }),
          ],
        }),
    ],
  });
}
function hb() {
  const { reload: t } = Me(),
    { busy: e, act: n } = qn(),
    [r, s] = j.useState(null),
    [i, o] = j.useState(""),
    l = () => I("sewar_expense_categories").then(s);
  return (
    j.useEffect(() => {
      l();
    }, []),
    a.jsxs("main", {
      className: "app",
      children: [
        a.jsx(ve, { title: "بنود المصروفات", onBack: () => oe("/admin") }),
        a.jsxs("div", {
          className: "row",
          children: [
            a.jsx("input", {
              "aria-label": "اسم البند",
              className: "input",
              placeholder: "بند جديد، مثال: كهرباء",
              value: i,
              onChange: (c) => o(c.target.value),
            }),
            a.jsx("button", {
              className: "btn sm",
              style: { width: "auto", padding: "0 18px" },
              disabled: e || !i.trim(),
              onClick: async () => {
                (await n(
                  () =>
                    I("sewar_category_save", {
                      p_id: null,
                      p_name_ar: i.trim(),
                    }),
                  "تمت الإضافة",
                )) && (o(""), l(), t());
              },
              children: "إضافة",
            }),
          ],
        }),
        r
          ? a.jsx("section", {
              className: "card list",
              children: r.map((c) =>
                a.jsxs(
                  "div",
                  {
                    className: "kv",
                    children: [
                      a.jsxs("span", {
                        className: c.is_active ? "" : "strike",
                        children: [
                          c.name_ar,
                          c.is_system &&
                            a.jsx("span", {
                              className: "tag info",
                              style: { marginInlineStart: 6 },
                              children: "محمي",
                            }),
                        ],
                      }),
                      !c.is_system &&
                        a.jsx(Gs, {
                          on: c.is_active,
                          label: "تفعيل " + c.name_ar,
                          onChange: async (u) => {
                            (await n(() =>
                              I("sewar_category_save", {
                                p_id: c.id,
                                p_name_ar: c.name_ar,
                                p_name_en: c.name_en ?? null,
                                p_is_active: u,
                              }),
                            ),
                              l(),
                              t());
                          },
                        }),
                    ],
                  },
                  c.id,
                ),
              ),
            })
          : a.jsx(ke, {}),
      ],
    })
  );
}
function fb() {
  const { act: t } = qn(),
    [e, n] = j.useState(null),
    r = () => I("sewar_alerts", { p_unread_only: !1 }).then(n);
  j.useEffect(() => {
    r();
  }, []);
  const s = {
    card_difference: "فرق موازنة الشبكة",
    custody_shortage: "عجز عهدة",
    custody_overage: "زيادة عهدة",
    attendance_late: "تأخير حضور",
    attendance_missing: "ما بصم",
    leave_request: "طلب إجازة",
  };
  return a.jsxs("main", {
    className: "app",
    children: [
      a.jsx(ve, { title: "التنبيهات", onBack: () => oe("/") }),
      e
        ? a.jsxs("section", {
            className: "card list",
            children: [
              e.map((i) => {
                var o, l, c;
                return a.jsxs(
                  "button",
                  {
                    className: "item",
                    onClick: async () => {
                      (i.read_at ||
                        (await t(() =>
                          I("sewar_mark_alert_read", { p_id: i.id }),
                        ),
                        r()),
                        i.type === "card_difference" && Q("/card-reviews"),
                        i.type.startsWith("attendance") && Q("/attendance"),
                        i.type === "leave_request" && Q("/leaves"));
                    },
                    children: [
                      a.jsx("span", {
                        className: "ic " + (i.read_at ? "off" : "out"),
                        children: a.jsx(K, {
                          n: "bell",
                          size: 18,
                          color: i.read_at ? "var(--dim)" : "var(--coral)",
                        }),
                      }),
                      a.jsxs("span", {
                        className: "grow",
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          gap: 2,
                        },
                        children: [
                          a.jsx("span", {
                            style: { fontWeight: i.read_at ? 400 : 500 },
                            children: s[i.type] ?? i.type,
                          }),
                          a.jsxs("span", {
                            className: "sub",
                            children: [
                              Lr(i.created_at),
                              (o = i.details) != null && o.reconciled_by
                                ? " · " + String(i.details.reconciled_by)
                                : "",
                              i.type === "leave_request" &&
                              (l = i.details) != null &&
                              l.name
                                ? " · " +
                                  String(i.details.name) +
                                  " · من " +
                                  String(i.details.from) +
                                  " إلى " +
                                  String(i.details.to)
                                : "",
                              i.type.startsWith("attendance") &&
                              (c = i.details) != null &&
                              c.name
                                ? " · " +
                                  String(i.details.name) +
                                  (i.details.shift
                                    ? " · شفت " +
                                      (i.details.shift === "morning"
                                        ? "الصباح"
                                        : i.details.shift === "night"
                                          ? "الليل"
                                          : "العصر")
                                    : "")
                                : "",
                            ],
                          }),
                        ],
                      }),
                      i.type === "leave_request"
                        ? a.jsxs("span", {
                            className: "tag",
                            children: [
                              a.jsx(C, { children: Number(i.amount) }),
                              " يوم",
                            ],
                          })
                        : i.type === "attendance_missing"
                          ? null
                          : i.type === "attendance_late"
                            ? a.jsxs("span", {
                                className: "tag bad",
                                children: [
                                  a.jsx(C, { children: Number(i.amount) }),
                                  " د",
                                ],
                              })
                            : a.jsx(C, { children: F(i.amount) }),
                    ],
                  },
                  i.id,
                );
              }),
              !e.length &&
                a.jsx("div", {
                  className: "kv sub",
                  children: "لا توجد تنبيهات",
                }),
            ],
          })
        : a.jsx(ke, {}),
    ],
  });
}
function pb() {
  const [t, e] = j.useState(null),
    [n, r] = j.useState(null);
  j.useEffect(() => {
    (I("sewar_audit_log", { p_limit: 200 }).then(e),
      I("sewar_verify_audit_chain").then(r));
  }, []);
  const s = { INSERT: "إضافة", UPDATE: "تعديل" },
    i = {
      transactions: "عملية",
      expense_lines: "بند مصروف",
      staff: "موظف",
      staff_links: "رابط",
      app_settings: "إعدادات",
      card_reconciliations: "موازنة شبكة",
      expense_categories: "بند",
      recurring_expense_runs: "مصروف ثابت",
      fiscal_years: "سنة مالية",
      receipt_photos: "صورة إيصال",
    };
  return a.jsxs("main", {
    className: "app",
    children: [
      a.jsx(ve, {
        title: "سجل التدقيق",
        sub: "إضافة فقط · لا يمكن تعديله أو حذفه",
        onBack: () => oe("/admin"),
      }),
      n &&
        a.jsx("div", {
          className: "banner " + (n.ok ? "info" : "bad"),
          children: n.ok
            ? `سلسلة التدقيق سليمة (${n.checked} سطراً)`
            : "تنبيه: سلسلة التدقيق غير سليمة",
        }),
      t
        ? a.jsx("section", {
            className: "card list",
            children: t.map((o) =>
              a.jsxs(
                "div",
                {
                  className: "kv",
                  style: { fontSize: 13 },
                  children: [
                    a.jsxs("span", {
                      children: [
                        s[o.action] ?? o.action,
                        " ",
                        i[o.table_name] ?? o.table_name,
                        o.reason ? " · " + o.reason : "",
                        a.jsx("br", {}),
                        a.jsx("span", {
                          className: "tiny",
                          children: o.actor_name_snapshot,
                        }),
                      ],
                    }),
                    a.jsx("span", {
                      className: "tiny",
                      children: Lr(o.occurred_at),
                    }),
                  ],
                },
                o.id,
              ),
            ),
          })
        : a.jsx(ke, {}),
    ],
  });
}
function mb() {
  const { busy: t, act: e } = qn(),
    [n, r] = j.useState(null),
    s = () => I("sewar_fiscal_years").then(r);
  j.useEffect(() => {
    s();
  }, []);
  const i = new Date().getFullYear() - 1;
  return a.jsxs("main", {
    className: "app",
    children: [
      a.jsx(ve, {
        title: "السنة المالية",
        sub: "من 1 يناير إلى 31 ديسمبر",
        onBack: () => oe("/admin"),
      }),
      a.jsxs("div", {
        className: "card",
        style: { display: "flex", flexDirection: "column", gap: 10 },
        children: [
          a.jsxs("span", { className: "h2", children: ["إقفال سنة ", i] }),
          a.jsx("span", {
            className: "sub",
            children:
              "بعد الإقفال لا يُعدّل فيها شيء إلا تعديلاً استثنائياً بسبب. رصيد الصندوق يُرحّل كما هو.",
          }),
          a.jsxs("button", {
            className: "btn sm",
            disabled:
              t ||
              !!(
                n != null &&
                n.find((o) => o.year === i && o.status === "closed")
              ),
            onClick: async () => {
              confirm(`إقفال سنة ${i} نهائياً؟`) &&
                (await e(
                  () => I("sewar_close_year", { p_year: i }),
                  "تم الإقفال",
                ),
                s());
            },
            children: ["إقفال سنة ", i],
          }),
        ],
      }),
      n &&
        a.jsxs("section", {
          className: "card list",
          children: [
            n.map((o) =>
              a.jsxs(
                "div",
                {
                  className: "kv",
                  children: [
                    a.jsx("span", { children: o.year }),
                    a.jsx("span", {
                      className: "sub",
                      children:
                        o.status === "closed"
                          ? a.jsxs(a.Fragment, {
                              children: [
                                "مقفلة · رصيد الإقفال ",
                                a.jsx(C, {
                                  children: F(o.closing_cash_balance),
                                }),
                              ],
                            })
                          : "مفتوحة",
                    }),
                  ],
                },
                o.year,
              ),
            ),
            !n.length &&
              a.jsx("div", {
                className: "kv sub",
                children: "لا توجد سنوات مقفلة",
              }),
          ],
        }),
    ],
  });
}
function gb() {
  const [t, e] = j.useState(null);
  j.useEffect(() => {
    I("sewar_card_reconciliations", {}).then(e);
  }, []);
  const n = {
    matched: ["مطابقة", "good"],
    difference: ["فرق", "bad"],
    needs_recheck: ["تحتاج إعادة مراجعة", "bad"],
  };
  return a.jsxs("main", {
    className: "app",
    children: [
      a.jsx(ve, {
        title: "موازنات الشبكة",
        sub: "المتوقع مقابل الفعلي",
        onBack: () => oe("/card"),
      }),
      t
        ? t.map((r) =>
            a.jsxs(
              "section",
              {
                className: "card",
                style: { display: "flex", flexDirection: "column", gap: 10 },
                children: [
                  a.jsxs("div", {
                    className: "between",
                    children: [
                      a.jsxs("span", {
                        className: "h2",
                        children: ["دفعة ", Lr(r.window_start)],
                      }),
                      a.jsx("span", {
                        className: "tag " + n[r.status][1],
                        children: n[r.status][0],
                      }),
                    ],
                  }),
                  a.jsxs("div", {
                    style: {
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 10,
                    },
                    children: [
                      a.jsxs("div", {
                        children: [
                          a.jsx("span", {
                            className: "tiny",
                            children: "المتوقع · المسجّل",
                          }),
                          a.jsx("br", {}),
                          a.jsx(C, {
                            style: { fontSize: 20, fontWeight: 300 },
                            children: F(r.system_total),
                          }),
                        ],
                      }),
                      a.jsxs("div", {
                        children: [
                          a.jsx("span", {
                            className: "tiny",
                            children: "الفعلي · الجهاز",
                          }),
                          a.jsx("br", {}),
                          a.jsx(C, {
                            style: { fontSize: 20, fontWeight: 300 },
                            children: F(r.terminal_total),
                          }),
                        ],
                      }),
                    ],
                  }),
                  Number(r.difference) !== 0 &&
                    a.jsxs("div", {
                      className: "banner bad between",
                      children: [
                        a.jsx("span", { children: "الفرق" }),
                        a.jsx(C, {
                          style: { fontSize: 20 },
                          children:
                            (r.difference > 0 ? "+" : "−") +
                            F(Math.abs(r.difference)),
                        }),
                      ],
                    }),
                  a.jsxs("span", {
                    className: "tiny",
                    children: ["سجّلها ", r.reconciled_by_name_snapshot],
                  }),
                ],
              },
              r.id,
            ),
          )
        : a.jsx(ke, {}),
      t &&
        !t.length &&
        a.jsx("div", {
          className: "card sub",
          children: "لا توجد موازنات بعد",
        }),
    ],
  });
}
function yb({ s: t, busy: e, onSave: n }) {
  const [r, s] = j.useState(t.shift_start ?? ""),
    [i, o] = j.useState(t.shift_end ?? ""),
    l = r !== (t.shift_start ?? "") || i !== (t.shift_end ?? "");
  return a.jsxs("div", {
    className: "card",
    style: { display: "flex", flexDirection: "column", gap: 8, padding: 12 },
    children: [
      a.jsx("span", {
        style: { fontSize: 14, fontWeight: 500 },
        children: "وقت الدوام",
      }),
      a.jsxs("div", {
        className: "row",
        style: { gap: 8 },
        children: [
          a.jsxs("label", {
            className: "grow",
            style: { display: "flex", flexDirection: "column", gap: 4 },
            children: [
              a.jsx("span", { className: "tiny", children: "من" }),
              a.jsx("input", {
                className: "input",
                type: "time",
                dir: "ltr",
                value: r,
                onChange: (c) => s(c.target.value),
              }),
            ],
          }),
          a.jsxs("label", {
            className: "grow",
            style: { display: "flex", flexDirection: "column", gap: 4 },
            children: [
              a.jsx("span", { className: "tiny", children: "إلى" }),
              a.jsx("input", {
                className: "input",
                type: "time",
                dir: "ltr",
                value: i,
                onChange: (c) => o(c.target.value),
              }),
            ],
          }),
        ],
      }),
      a.jsx("span", {
        className: "tiny",
        children:
          r && i
            ? `دوامه ${zr(r, i)} · التأخير يُحسب من ${zr(r, i).split(" لين ")[0].replace("من ", "")}`
            : "بدون وقت محدد: البصمة تختار الشفت الأقرب (الليل / الصباح / العصر)",
      }),
      a.jsxs("div", {
        className: "row",
        style: { gap: 8 },
        children: [
          a.jsx("button", {
            className: "btn sm grow",
            disabled: e || !l || !r != !i,
            onClick: () => n(r || null, i || null),
            children: "حفظ الدوام",
          }),
          t.shift_start &&
            a.jsx("button", {
              className: "btn ghost sm",
              style: { width: "auto", paddingInline: 14 },
              disabled: e,
              onClick: () => {
                (s(""), o(""), n(null, null));
              },
              children: "تلقائي",
            }),
        ],
      }),
    ],
  });
}
function vb({ s: t, busy: e, onSave: n }) {
  const [r, s] = j.useState({
      legal_name: t.legal_name ?? "",
      id_number: t.id_number ?? "",
      nationality: t.nationality ?? "",
      job_title: t.job_title ?? "",
    }),
    i =
      r.legal_name !== (t.legal_name ?? "") ||
      r.id_number !== (t.id_number ?? "") ||
      r.nationality !== (t.nationality ?? "") ||
      r.job_title !== (t.job_title ?? ""),
    o = t.legal_name && t.id_number;
  return a.jsxs("details", {
    className: "card",
    open: !o,
    style: { padding: 12 },
    children: [
      a.jsxs("summary", {
        style: { fontSize: 14, fontWeight: 500 },
        children: [
          "بيانات السجل الرسمي ",
          o
            ? a.jsx("span", { className: "tiny", children: "· مكتملة" })
            : a.jsx("span", {
                className: "tiny",
                style: { color: "var(--coral)" },
                children: "· ناقصة",
              }),
        ],
      }),
      a.jsxs("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: 8,
          marginTop: 10,
        },
        children: [
          a.jsx("span", {
            className: "tiny",
            children:
              "تطلع في سجل الحضور لمكتب العمل. الدخول للتطبيق يظل بالاسم المختصر.",
          }),
          a.jsx("input", {
            className: "input",
            "aria-label": "الاسم الكامل",
            placeholder: "الاسم الكامل كما في الهوية",
            value: r.legal_name,
            onChange: (l) => s({ ...r, legal_name: l.target.value }),
          }),
          a.jsx("input", {
            className: "input",
            "aria-label": "رقم الهوية أو الإقامة",
            dir: "ltr",
            inputMode: "numeric",
            maxLength: 10,
            placeholder: "رقم الهوية / الإقامة",
            value: r.id_number,
            onChange: (l) =>
              s({ ...r, id_number: l.target.value.replace(/\D/g, "") }),
          }),
          a.jsxs("div", {
            className: "row",
            style: { gap: 8 },
            children: [
              a.jsx("input", {
                className: "input grow",
                "aria-label": "الجنسية",
                placeholder: "الجنسية",
                value: r.nationality,
                onChange: (l) => s({ ...r, nationality: l.target.value }),
              }),
              a.jsx("input", {
                className: "input grow",
                "aria-label": "المهنة",
                placeholder: "المهنة (مثل قوى)",
                value: r.job_title,
                onChange: (l) => s({ ...r, job_title: l.target.value }),
              }),
            ],
          }),
          a.jsx("button", {
            className: "btn sm",
            disabled: e || !i,
            onClick: () => n(r),
            children: "حفظ البيانات",
          }),
        ],
      }),
    ],
  });
}
const kh = {
    pending: ["بانتظار موافقة المدير", "warn"],
    approved: ["تمت الموافقة", "good"],
    rejected: ["مرفوض", "bad"],
    withdrawn: ["ألغيته", ""],
  },
  Kt = (t) =>
    new Intl.DateTimeFormat(Xc() ? "en-GB" : "ar-SA-u-ca-gregory-nu-latn", {
      timeZone: "UTC",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(t + "T00:00:00Z")),
  We = (t) => {
    const e = Number(t);
    return Number.isInteger(e) ? String(e) : e.toFixed(2).replace(/0$/, "");
  },
  Hm = (t, e) =>
    Math.round(
      (new Date(e + "T00:00:00Z").getTime() -
        new Date(t + "T00:00:00Z").getTime()) /
        864e5,
    ) + 1;
function Vm({ s: t, onCancel: e }) {
  const n = t.leaves.filter((r) => r.status === "active");
  return a.jsxs(a.Fragment, {
    children: [
      a.jsxs("section", {
        className: "hero",
        "aria-label": "رصيد الإجازات",
        style: { display: "flex", flexDirection: "column", gap: 10 },
        children: [
          a.jsx("span", {
            style: { fontSize: 13, opacity: 0.8 },
            children: "رصيد الإجازات المتبقي",
          }),
          a.jsxs("span", {
            children: [
              a.jsx(C, {
                style: { fontSize: 46, fontWeight: 300, letterSpacing: -1 },
                children: We(t.balance),
              }),
              " ",
              a.jsx("span", {
                style: { fontSize: 16, opacity: 0.85 },
                children: "يوم",
              }),
            ],
          }),
          a.jsx("div", {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 8,
            },
            children: [
              ["الرصيد السابق", t.opening_days],
              ["المستحق", t.accrued],
              ["المأخوذ", t.taken],
            ].map(([r, s]) =>
              a.jsxs(
                "div",
                {
                  style: {
                    background: "rgba(255,255,255,.12)",
                    borderRadius: 14,
                    padding: "8px 10px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  },
                  children: [
                    a.jsx("span", {
                      style: { fontSize: 11, opacity: 0.75 },
                      children: r,
                    }),
                    a.jsx(C, { style: { fontSize: 17 }, children: We(s) }),
                  ],
                },
                r,
              ),
            ),
          }),
          a.jsxs("span", {
            style: { fontSize: 12, opacity: 0.75 },
            children: [
              We(t.annual_days),
              " يوم في السنة · ",
              a.jsx(C, { children: We(t.monthly) }),
              " يوم يُضاف أول كل شهر من ",
              Kt(t.start_date),
            ],
          }),
        ],
      }),
      a.jsxs("section", {
        className: "card list",
        "aria-label": "الإجازات المأخوذة",
        children: [
          a.jsx("div", {
            style: { padding: "12px 0 6px" },
            className: "h2",
            children: "الإجازات المأخوذة",
          }),
          !t.leaves.length &&
            a.jsx("span", {
              className: "sub",
              style: { padding: "8px 0 12px" },
              children: "ما فيه إجازات مسجلة",
            }),
          t.leaves.map((r) =>
            a.jsxs(
              "div",
              {
                className: "item",
                style: {
                  minHeight: 56,
                  gap: 10,
                  opacity: r.status === "cancelled" ? 0.55 : 1,
                },
                children: [
                  a.jsxs("span", {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      gap: 2,
                      flex: 1,
                      minWidth: 0,
                    },
                    children: [
                      a.jsxs("span", {
                        className: r.status === "cancelled" ? "strike" : "",
                        style: { fontSize: 14 },
                        children: [
                          "أخذ ",
                          a.jsx(C, { children: We(r.days) }),
                          " ",
                          Number(r.days) <= 2 ? "يوم" : "أيام",
                          " · من ",
                          Kt(r.from),
                          " إلى ",
                          Kt(r.to),
                        ],
                      }),
                      (r.note || r.cancel_reason) &&
                        a.jsx("span", {
                          className: "tiny",
                          children:
                            r.status === "cancelled"
                              ? "ملغاة: " + r.cancel_reason
                              : r.note,
                        }),
                    ],
                  }),
                  e &&
                    r.status === "active" &&
                    a.jsx("button", {
                      className: "btn ghost sm",
                      style: {
                        height: 34,
                        flex: "none",
                        width: "auto",
                        paddingInline: 14,
                      },
                      onClick: () => e(r.id),
                      children: "إلغاء",
                    }),
                ],
              },
              r.id,
            ),
          ),
          n.length > 0 &&
            a.jsxs("div", {
              className: "kv",
              style: { fontSize: 13 },
              children: [
                a.jsx("span", { className: "sub", children: "المجموع" }),
                a.jsxs("span", {
                  children: [a.jsx(C, { children: We(t.taken) }), " يوم"],
                }),
              ],
            }),
        ],
      }),
    ],
  });
}
function wb() {
  var p;
  const t = ye(),
    e = jt().date,
    [n, r] = j.useState(null),
    [s, i] = j.useState(!1),
    [o, l] = j.useState(e),
    [c, u] = j.useState(e),
    [d, f] = j.useState(""),
    [m, g] = j.useState(!1),
    y = () =>
      I("sewar_leave_summary")
        .then(r)
        .catch(() => r(null));
  if (
    (j.useEffect(() => {
      y();
    }, []),
    !n)
  )
    return null;
  const w = async () => {
      g(!0);
      try {
        (await I("sewar_leave_request", {
          p_from: o,
          p_to: c,
          p_note: d.trim(),
        }),
          t({ text: "تم رفع الطلب للمدير" }),
          i(!1),
          f(""),
          y());
      } catch (v) {
        t({ text: J(v).message, bad: !0 });
      } finally {
        g(!1);
      }
    },
    x = async (v) => {
      if (confirm("إلغاء طلب الإجازة؟"))
        try {
          (await I("sewar_leave_withdraw", { p_id: v }), y());
        } catch (b) {
          t({ text: J(b).message, bad: !0 });
        }
    },
    h = c >= o ? Hm(o, c) : 0;
  return a.jsxs(a.Fragment, {
    children: [
      a.jsx(Vm, { s: n }),
      a.jsx("button", {
        className: "btn",
        onClick: () => i(!0),
        children: "طلب إجازة",
      }),
      !!((p = n.requests) != null && p.length) &&
        a.jsxs("section", {
          className: "card list",
          "aria-label": "طلباتي",
          children: [
            a.jsx("div", {
              style: { padding: "12px 0 6px" },
              className: "h2",
              children: "طلباتي",
            }),
            n.requests.map((v) =>
              a.jsxs(
                "div",
                {
                  className: "item",
                  style: { minHeight: 56, gap: 10 },
                  children: [
                    a.jsxs("span", {
                      style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 2,
                        flex: 1,
                        minWidth: 0,
                      },
                      children: [
                        a.jsxs("span", {
                          style: { fontSize: 14 },
                          children: [
                            "من ",
                            Kt(v.from),
                            " إلى ",
                            Kt(v.to),
                            " · ",
                            a.jsx(C, { children: We(v.days) }),
                            " ",
                            Number(v.days) <= 2 ? "يوم" : "أيام",
                          ],
                        }),
                        a.jsx("span", {
                          className: "tag " + kh[v.status][1],
                          style: { alignSelf: "flex-start" },
                          children: kh[v.status][0],
                        }),
                        v.decision_note &&
                          a.jsx("span", {
                            className: "tiny",
                            children: v.decision_note,
                          }),
                      ],
                    }),
                    v.status === "pending" &&
                      a.jsx("button", {
                        className: "btn ghost sm",
                        style: {
                          height: 34,
                          flex: "none",
                          width: "auto",
                          paddingInline: 14,
                        },
                        onClick: () => x(v.id),
                        children: "إلغاء الطلب",
                      }),
                  ],
                },
                v.id,
              ),
            ),
          ],
        }),
      s &&
        a.jsxs(Ye, {
          label: "طلب إجازة",
          onClose: () => i(!1),
          children: [
            a.jsx("span", { className: "h2", children: "طلب إجازة" }),
            a.jsxs("div", {
              className: "row",
              style: { gap: 10 },
              children: [
                a.jsxs("div", {
                  className: "field grow",
                  children: [
                    a.jsx("label", { htmlFor: "rf", children: "من" }),
                    a.jsx("input", {
                      id: "rf",
                      className: "input",
                      type: "date",
                      value: o,
                      onChange: (v) => {
                        (l(v.target.value),
                          c < v.target.value && u(v.target.value));
                      },
                    }),
                  ],
                }),
                a.jsxs("div", {
                  className: "field grow",
                  children: [
                    a.jsx("label", { htmlFor: "rt", children: "إلى" }),
                    a.jsx("input", {
                      id: "rt",
                      className: "input",
                      type: "date",
                      value: c,
                      min: o,
                      onChange: (v) => u(v.target.value),
                    }),
                  ],
                }),
              ],
            }),
            a.jsxs("span", {
              className: "sub",
              children: [
                "المدة: ",
                a.jsx(C, { children: h }),
                " ",
                h <= 2 ? "يوم" : "أيام",
                " · رصيدك الحالي ",
                a.jsx(C, { children: We(n.balance) }),
              ],
            }),
            a.jsxs("div", {
              className: "field",
              children: [
                a.jsx("label", { htmlFor: "rn", children: "ملاحظة (اختياري)" }),
                a.jsx("input", {
                  id: "rn",
                  className: "input",
                  value: d,
                  onChange: (v) => f(v.target.value),
                }),
              ],
            }),
            a.jsxs("div", {
              className: "row",
              children: [
                a.jsx("button", {
                  className: "btn ghost sm grow",
                  onClick: () => i(!1),
                  children: "إلغاء",
                }),
                a.jsx("button", {
                  className: "btn sm grow",
                  disabled: m || !o || !c || h <= 0,
                  onClick: w,
                  children: "رفع الطلب",
                }),
              ],
            }),
          ],
        }),
    ],
  });
}
function _b({ onChanged: t }) {
  const e = ye(),
    [n, r] = j.useState(null),
    [s, i] = j.useState(null),
    [o, l] = j.useState(""),
    [c, u] = j.useState(""),
    [d, f] = j.useState(!1),
    m = () =>
      I("sewar_leave_requests_pending")
        .then(r)
        .catch(() => r([]));
  if (
    (j.useEffect(() => {
      m();
    }, []),
    !(n != null && n.length))
  )
    return null;
  const g = async () => {
    if (s) {
      f(!0);
      try {
        (await I("sewar_leave_decide", {
          p_id: s.r.id,
          p_approve: s.approve,
          p_days: s.approve ? Number(o) : null,
          p_note: c.trim() || null,
        }),
          e({
            text: s.approve ? "تمت الموافقة وانخصمت من الرصيد" : "تم رفض الطلب",
          }),
          i(null),
          m(),
          t());
      } catch (y) {
        e({ text: J(y).message, bad: !0 });
      } finally {
        f(!1);
      }
    }
  };
  return a.jsxs("section", {
    className: "card list",
    "aria-label": "طلبات الإجازة",
    style: { borderColor: "var(--teal)" },
    children: [
      a.jsxs("div", {
        style: { padding: "12px 0 6px" },
        className: "h2",
        children: ["طلبات بانتظارك · ", a.jsx(C, { children: n.length })],
      }),
      n.map((y) =>
        a.jsxs(
          "div",
          {
            className: "item",
            style: {
              flexDirection: "column",
              alignItems: "stretch",
              gap: 8,
              padding: "12px 0",
            },
            children: [
              a.jsxs("span", {
                style: { fontSize: 15, fontWeight: 500 },
                children: [
                  y.name,
                  " · ",
                  a.jsx(C, { children: We(y.days) }),
                  " ",
                  Number(y.days) <= 2 ? "يوم" : "أيام",
                ],
              }),
              a.jsxs("span", {
                className: "sub",
                children: [
                  "من ",
                  Kt(y.from),
                  " إلى ",
                  Kt(y.to),
                  " · رصيده ",
                  a.jsx(C, { children: We(y.balance ?? 0) }),
                ],
              }),
              y.note && a.jsx("span", { className: "tiny", children: y.note }),
              a.jsxs("div", {
                className: "row",
                children: [
                  a.jsx("button", {
                    className: "btn ghost sm grow",
                    onClick: () => {
                      (i({ r: y, approve: !1 }), u(""));
                    },
                    children: "رفض",
                  }),
                  a.jsx("button", {
                    className: "btn sm grow",
                    onClick: () => {
                      (i({ r: y, approve: !0 }), l(String(y.days)), u(""));
                    },
                    children: "موافقة",
                  }),
                ],
              }),
            ],
          },
          y.id,
        ),
      ),
      s &&
        a.jsxs(Ye, {
          label: s.approve ? "موافقة" : "رفض",
          onClose: () => i(null),
          children: [
            a.jsxs("span", {
              className: "h2",
              children: [
                s.approve ? "موافقة على إجازة" : "رفض إجازة",
                " · ",
                s.r.name,
              ],
            }),
            a.jsxs("span", {
              className: "sub",
              children: ["من ", Kt(s.r.from), " إلى ", Kt(s.r.to)],
            }),
            s.approve &&
              a.jsxs("div", {
                className: "field",
                children: [
                  a.jsx("label", {
                    htmlFor: "ad",
                    children: "الأيام اللي تنخصم من الرصيد",
                  }),
                  a.jsx("input", {
                    id: "ad",
                    className: "input",
                    dir: "ltr",
                    inputMode: "decimal",
                    value: o,
                    onChange: (y) => l(y.target.value),
                  }),
                ],
              }),
            a.jsxs("div", {
              className: "field",
              children: [
                a.jsx("label", {
                  htmlFor: "an",
                  children: "ملاحظة للموظف (اختياري)",
                }),
                a.jsx("input", {
                  id: "an",
                  className: "input",
                  value: c,
                  onChange: (y) => u(y.target.value),
                }),
              ],
            }),
            a.jsxs("div", {
              className: "row",
              children: [
                a.jsx("button", {
                  className: "btn ghost sm grow",
                  onClick: () => i(null),
                  children: "رجوع",
                }),
                a.jsx("button", {
                  className: "btn sm grow" + (s.approve ? "" : " danger"),
                  disabled: d || (s.approve && !(Number(o) > 0)),
                  onClick: g,
                  children: s.approve ? "تأكيد الموافقة" : "تأكيد الرفض",
                }),
              ],
            }),
          ],
        }),
    ],
  });
}
function xb() {
  const t = ye(),
    [e, n] = j.useState(null),
    [r, s] = j.useState(null),
    i = () =>
      I("sewar_leave_overview")
        .then(n)
        .catch((l) => t({ text: J(l).message, bad: !0 }));
  j.useEffect(() => {
    i();
  }, []);
  const o = e == null ? void 0 : e.find((l) => l.staff_id === r);
  return o
    ? a.jsx(bb, {
        s: o,
        onBack: () => s(null),
        onChanged: (l) =>
          n(
            (c) =>
              (c == null
                ? void 0
                : c.map((u) => (u.staff_id === l.staff_id ? l : u))) ?? null,
          ),
      })
    : a.jsxs("main", {
        className: "app",
        children: [
          a.jsx(ve, {
            title: "الإجازات",
            sub: "21 يوم في السنة · 1.75 كل شهر",
            onBack: () => oe("/admin"),
          }),
          a.jsx(_b, { onChanged: i }),
          e
            ? e.length
              ? a.jsx("section", {
                  className: "card list",
                  children: e.map((l) =>
                    a.jsxs(
                      "button",
                      {
                        className: "item",
                        style: { minHeight: 60 },
                        onClick: () => s(l.staff_id),
                        children: [
                          a.jsx("span", {
                            className: "av",
                            children: l.name.slice(0, 1),
                          }),
                          a.jsxs("span", {
                            className: "grow",
                            style: {
                              display: "flex",
                              flexDirection: "column",
                              gap: 2,
                              textAlign: "start",
                            },
                            children: [
                              a.jsx("span", {
                                style: { fontSize: 15 },
                                children: l.name,
                              }),
                              a.jsxs("span", {
                                className: "tiny",
                                children: [
                                  "سابق ",
                                  We(l.opening_days),
                                  " · مستحق ",
                                  We(l.accrued),
                                  " · مأخوذ ",
                                  We(l.taken),
                                ],
                              }),
                            ],
                          }),
                          a.jsxs("span", {
                            style: {
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "flex-end",
                            },
                            children: [
                              a.jsx(C, {
                                style: { fontSize: 20 },
                                children: We(l.balance),
                              }),
                              a.jsx("span", {
                                className: "tiny",
                                children: "يوم",
                              }),
                            ],
                          }),
                        ],
                      },
                      l.staff_id,
                    ),
                  ),
                })
              : a.jsx("div", {
                  className: "banner info",
                  children: "ما فيه موظفين.",
                })
            : a.jsx(ke, {}),
        ],
      });
}
function bb({ s: t, onBack: e, onChanged: n }) {
  const r = ye(),
    s = jt().date,
    [i, o] = j.useState(!1),
    [l, c] = j.useState(String(t.opening_days)),
    [u, d] = j.useState(t.start_date),
    [f, m] = j.useState(!1),
    [g, y] = j.useState(s),
    [w, x] = j.useState(s),
    [h, p] = j.useState("1"),
    [v, b] = j.useState(""),
    [_, k] = j.useState(null),
    [S, E] = j.useState(""),
    [R, A] = j.useState(!1),
    N = async (B, le, W) => {
      A(!0);
      try {
        (n(await B()), r({ text: le }), W());
      } catch (q) {
        r({ text: J(q).message, bad: !0 });
      } finally {
        A(!1);
      }
    },
    D = (B, le) => {
      (y(B), x(le), B && le && le >= B && p(String(Hm(B, le))));
    };
  return a.jsxs("main", {
    className: "app",
    children: [
      a.jsx(ve, { title: t.name, sub: "رصيد الإجازات", onBack: e }),
      a.jsx(Vm, {
        s: t,
        onCancel: (B) => {
          (k(B), E(""));
        },
      }),
      a.jsxs("div", {
        className: "row",
        children: [
          a.jsx("button", {
            className: "btn sm grow",
            onClick: () => m(!0),
            children: "+ تسجيل إجازة",
          }),
          a.jsx("button", {
            className: "btn ghost sm grow",
            onClick: () => o(!0),
            children: "الرصيد السابق",
          }),
        ],
      }),
      i &&
        a.jsxs(Ye, {
          label: "الرصيد السابق",
          onClose: () => o(!1),
          children: [
            a.jsxs("span", {
              className: "h2",
              children: ["الرصيد السابق · ", t.name],
            }),
            a.jsxs("div", {
              className: "field",
              children: [
                a.jsx("label", {
                  htmlFor: "lo",
                  children: "الرصيد السابق (أيام)",
                }),
                a.jsx("input", {
                  id: "lo",
                  className: "input",
                  dir: "ltr",
                  inputMode: "decimal",
                  value: l,
                  onChange: (B) => c(B.target.value),
                }),
              ],
            }),
            a.jsxs("div", {
              className: "field",
              children: [
                a.jsx("label", {
                  htmlFor: "ls",
                  children: "يبدأ الاستحقاق الشهري من",
                }),
                a.jsx("input", {
                  id: "ls",
                  className: "input",
                  type: "date",
                  value: u,
                  onChange: (B) => d(B.target.value),
                }),
                a.jsx("span", {
                  className: "tiny",
                  children: "يُضاف 1.75 يوم أول كل شهر من هذا التاريخ.",
                }),
              ],
            }),
            a.jsxs("div", {
              className: "row",
              children: [
                a.jsx("button", {
                  className: "btn ghost sm grow",
                  onClick: () => o(!1),
                  children: "إلغاء",
                }),
                a.jsx("button", {
                  className: "btn sm grow",
                  disabled: R || l.trim() === "" || isNaN(Number(l)) || !u,
                  onClick: () =>
                    N(
                      () =>
                        I("sewar_leave_set", {
                          p_staff_id: t.staff_id,
                          p_opening_days: Number(Number(l).toFixed(2)),
                          p_start_date: u,
                        }),
                      "تم الحفظ",
                      () => o(!1),
                    ),
                  children: "حفظ",
                }),
              ],
            }),
          ],
        }),
      f &&
        a.jsxs(Ye, {
          label: "تسجيل إجازة",
          onClose: () => m(!1),
          children: [
            a.jsxs("span", {
              className: "h2",
              children: ["تسجيل إجازة · ", t.name],
            }),
            a.jsxs("div", {
              className: "row",
              style: { gap: 10 },
              children: [
                a.jsxs("div", {
                  className: "field grow",
                  children: [
                    a.jsx("label", { htmlFor: "lf", children: "من" }),
                    a.jsx("input", {
                      id: "lf",
                      className: "input",
                      type: "date",
                      value: g,
                      onChange: (B) =>
                        D(
                          B.target.value,
                          w < B.target.value ? B.target.value : w,
                        ),
                    }),
                  ],
                }),
                a.jsxs("div", {
                  className: "field grow",
                  children: [
                    a.jsx("label", { htmlFor: "lt", children: "إلى" }),
                    a.jsx("input", {
                      id: "lt",
                      className: "input",
                      type: "date",
                      value: w,
                      min: g,
                      onChange: (B) => D(g, B.target.value),
                    }),
                  ],
                }),
              ],
            }),
            a.jsxs("div", {
              className: "field",
              children: [
                a.jsx("label", { htmlFor: "ld", children: "عدد الأيام" }),
                a.jsx("input", {
                  id: "ld",
                  className: "input",
                  dir: "ltr",
                  inputMode: "decimal",
                  value: h,
                  onChange: (B) => p(B.target.value),
                }),
                a.jsx("span", {
                  className: "tiny",
                  children:
                    "يُحسب تلقائياً من التاريخين، وتقدر تعدّله (مثلاً لو فيه يوم إجازة أسبوعية بالنص).",
                }),
              ],
            }),
            a.jsxs("div", {
              className: "field",
              children: [
                a.jsx("label", { htmlFor: "ln", children: "ملاحظة (اختياري)" }),
                a.jsx("input", {
                  id: "ln",
                  className: "input",
                  value: v,
                  onChange: (B) => b(B.target.value),
                }),
              ],
            }),
            a.jsxs("div", {
              className: "row",
              children: [
                a.jsx("button", {
                  className: "btn ghost sm grow",
                  onClick: () => m(!1),
                  children: "إلغاء",
                }),
                a.jsx("button", {
                  className: "btn sm grow",
                  disabled: R || !g || !w || !(Number(h) > 0),
                  onClick: () =>
                    N(
                      () =>
                        I("sewar_leave_add", {
                          p_staff_id: t.staff_id,
                          p_from: g,
                          p_to: w,
                          p_days: Number(h),
                          p_note: v.trim(),
                        }),
                      "تم تسجيل الإجازة",
                      () => {
                        (m(!1), b(""));
                      },
                    ),
                  children: "حفظ الإجازة",
                }),
              ],
            }),
          ],
        }),
      _ &&
        a.jsxs(Ye, {
          label: "إلغاء الإجازة",
          onClose: () => k(null),
          children: [
            a.jsx("span", { className: "h2", children: "إلغاء الإجازة" }),
            a.jsx("span", {
              className: "sub",
              children: "ترجع أيامها للرصيد، وتبقى في السجل مشطوبة.",
            }),
            a.jsxs("div", {
              className: "field",
              children: [
                a.jsx("label", { htmlFor: "lr", children: "السبب (إلزامي)" }),
                a.jsx("input", {
                  id: "lr",
                  className: "input",
                  value: S,
                  onChange: (B) => E(B.target.value),
                }),
              ],
            }),
            a.jsxs("div", {
              className: "row",
              children: [
                a.jsx("button", {
                  className: "btn ghost sm grow",
                  onClick: () => k(null),
                  children: "رجوع",
                }),
                a.jsx("button", {
                  className: "btn danger sm grow",
                  disabled: R || !S.trim(),
                  onClick: () =>
                    N(
                      () =>
                        I("sewar_leave_cancel", {
                          p_id: _,
                          p_reason: S.trim(),
                        }),
                      "تم الإلغاء",
                      () => k(null),
                    ),
                  children: "تأكيد الإلغاء",
                }),
              ],
            }),
          ],
        }),
    ],
  });
}
function jb() {
  const { me: t } = Me(),
    e = ye();
  return a.jsxs("main", {
    className: "app",
    children: [
      a.jsx("header", {
        style: { padding: "0 4px" },
        children: a.jsx("h1", {
          style: { margin: 0, fontSize: 22, fontWeight: 500 },
          children: "حسابي",
        }),
      }),
      a.jsxs("section", {
        className: "card row",
        style: { gap: 14 },
        children: [
          a.jsx("span", {
            style: {
              width: 56,
              height: 56,
              borderRadius: 18,
              background: "linear-gradient(145deg,#E3F2F1,#D2EAE8)",
              color: "var(--teal)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              fontWeight: 600,
            },
            children: t.display_name.slice(0, 1),
          }),
          a.jsxs("div", {
            style: { display: "flex", flexDirection: "column", gap: 4 },
            children: [
              a.jsx("span", {
                style: { fontSize: 17, fontWeight: 500 },
                children: t.display_name,
              }),
              a.jsxs("span", {
                className: "sub",
                children: [
                  t.role === "manager" ? "المدير" : "موظف",
                  " · شفت ",
                  Za[t.shift],
                  " · اليوم المحاسبي ",
                  t.accounting_date,
                ],
              }),
            ],
          }),
        ],
      }),
      t.role !== "manager" && a.jsx(wb, {}),
      a.jsxs("section", {
        className: "card list",
        children: [
          a.jsxs("button", {
            className: "item",
            onClick: async () => {
              (await Vt.auth.signOut({ scope: "local" }), Q("/", !0));
            },
            children: [
              a.jsx("span", {
                className: "ic neutral",
                children: a.jsx(K, { n: "logout", color: "var(--teal)" }),
              }),
              a.jsx("span", {
                className: "grow",
                children: "تسجيل الخروج من هذا الجوال",
              }),
            ],
          }),
          a.jsxs("button", {
            className: "item",
            onClick: async () => {
              if (confirm("سيتم إخراجك من كل الأجهزة. متأكد؟")) {
                try {
                  await I("sewar_logout_all_devices");
                } catch {}
                (await Vt.auth.signOut({ scope: "local" }),
                  e({ text: "تم الخروج من كل الأجهزة" }),
                  Q("/", !0));
              }
            },
            children: [
              a.jsx("span", {
                className: "ic out",
                children: a.jsx(K, { n: "logout", color: "var(--coral)" }),
              }),
              a.jsx("span", {
                className: "grow",
                style: { color: "var(--coral-ink)" },
                children: "تسجيل الخروج من جميع الأجهزة",
              }),
            ],
          }),
        ],
      }),
      a.jsx("span", {
        className: "tiny",
        style: { textAlign: "center" },
        children: "سوار · الإصدار 1.0",
      }),
      a.jsx(kn, { active: t.role === "manager" ? "/admin" : "/account" }),
    ],
  });
}
const kb = (t) =>
    new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-latn", {
      timeZone: "UTC",
      weekday: "long",
    }).format(new Date(t + "T00:00:00Z")),
  Sh = (t) =>
    new Intl.DateTimeFormat("ar-SA-u-ca-gregory-nu-latn", {
      timeZone: "UTC",
      month: "long",
      year: "numeric",
    }).format(new Date(t + "T00:00:00Z")),
  Di = (t) =>
    t <= 0 ? "—" : `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`,
  Sb = { night: 480, morning: 480, evening: 480 };
function Eb(t, e, n, r) {
  const s = [];
  for (
    let c = new Date(e + "T00:00:00Z");
    c.toISOString().slice(0, 10) <= n;
    c.setUTCDate(c.getUTCDate() + 1)
  )
    s.push(c.toISOString().slice(0, 10));
  const i = (c) => t.leaves.some((u) => u.from <= c && c <= u.to),
    o = s.map((c) => {
      const u = t.records.filter((x) => x.work_date === c),
        d = u.reduce(
          (x, h) =>
            x +
            (h.check_out
              ? Math.max(
                  0,
                  Math.round(
                    (new Date(h.check_out).getTime() -
                      new Date(h.check_in).getTime()) /
                      6e4,
                  ),
                )
              : 0),
          0,
        ),
        f = u.length
          ? u.reduce(
              (x, h) =>
                x +
                (h.shift_end
                  ? Math.round(
                      (new Date(h.shift_end).getTime() -
                        new Date(h.shift_start).getTime()) /
                        6e4,
                    )
                  : Sb[h.shift]),
              0,
            )
          : 0,
        m = u.length && u.every((x) => x.check_out) ? Math.max(0, d - f) : 0,
        g = new Date(c + "T00:00:00Z").getUTCDay() === 1;
      let y = "";
      u.length
        ? (y = u.some((x) => !x.check_out) && c < r ? "لم يسجل خروج" : "")
        : i(c)
          ? (y = "إجازة")
          : g
            ? (y = "راحة أسبوعية")
            : c > r || !t.first_date || c < t.first_date
              ? (y = "")
              : (y = "غياب");
      const w = [];
      for (const x of u)
        ((x.in_source === "manager" || x.out_source === "manager") &&
          w.push(
            `تعديل يدوي${x.note ? ": " + x.note.replace(/^المدير:\s*/, "") : ""}`,
          ),
          x.late_minutes > 0 && w.push(`تأخير ${x.late_minutes} د`),
          x.early_minutes > 0 &&
            x.check_out &&
            w.push(`انصراف مبكر ${x.early_minutes} د`));
      return (
        g && u.length && w.push("عمل يوم الراحة"),
        { d: c, recs: u, worked: d, extra: m, status: y, notes: w.join(" · ") }
      );
    }),
    l = {
      present: o.filter((c) => c.recs.length).length,
      absent: o.filter((c) => c.status === "غياب").length,
      leave: o.filter((c) => c.status === "إجازة").length,
      rest: o.filter((c) => c.status === "راحة أسبوعية").length,
      minutes: o.reduce((c, u) => c + u.worked, 0),
      extra: o.reduce((c, u) => c + u.extra, 0),
    };
  return { rows: o, sum: l };
}
function Nb() {
  const t = ye(),
    e = jt().date,
    [n, r] = j.useState(e.slice(0, 8) + "01"),
    [s, i] = j.useState("all"),
    [o, l] = j.useState(null),
    [c, u] = j.useState(null),
    d = () => {
      (l(null),
        I("sewar_attendance_report", { p_month: n, p_staff_id: null })
          .then((w) => {
            (l(w), u({ name: w.est_name ?? "", number: w.est_number ?? "" }));
          })
          .catch((w) => t({ text: J(w).message, bad: !0 })));
    };
  j.useEffect(d, [n]);
  const f = j.useMemo(
      () =>
        ((o == null ? void 0 : o.staff) ?? []).filter(
          (w) => s === "all" || w.id === s,
        ),
      [o, s],
    ),
    m = (w) => {
      const x = new Date(n + "T00:00:00Z");
      (x.setUTCMonth(x.getUTCMonth() + w), r(x.toISOString().slice(0, 10)));
    },
    g = f.filter((w) => !w.legal_name || !w.id_number),
    y =
      o &&
      c &&
      (c.name !== (o.est_name ?? "") || c.number !== (o.est_number ?? ""));
  return a.jsxs("main", {
    className: "app labor",
    children: [
      a.jsxs("div", {
        className: "no-print",
        style: { display: "flex", flexDirection: "column", gap: 12 },
        children: [
          a.jsx(ve, {
            title: "سجل الحضور الرسمي",
            sub: "لمكتب العمل · المادة 17 من نظام العمل",
            onBack: () => oe("/attendance/month"),
          }),
          a.jsxs("div", {
            className: "between card",
            style: { padding: "8px 12px" },
            children: [
              a.jsx("button", {
                className: "iconbtn",
                "aria-label": "الشهر السابق",
                onClick: () => m(-1),
                children: a.jsx(K, { n: "back", size: 16 }),
              }),
              a.jsx("span", { style: { fontWeight: 500 }, children: Sh(n) }),
              a.jsx("button", {
                className: "iconbtn",
                "aria-label": "الشهر التالي",
                disabled: n >= e.slice(0, 8) + "01",
                onClick: () => m(1),
                children: a.jsx("span", {
                  className: "fwd",
                  style: { display: "flex" },
                  children: a.jsx(K, { n: "back", size: 16 }),
                }),
              }),
            ],
          }),
          o &&
            a.jsxs(a.Fragment, {
              children: [
                a.jsxs("select", {
                  "aria-label": "الموظف",
                  className: "input",
                  value: s,
                  onChange: (w) => i(w.target.value),
                  children: [
                    a.jsxs("option", {
                      value: "all",
                      children: ["كل الموظفين (", o.staff.length, ")"],
                    }),
                    o.staff.map((w) =>
                      a.jsx(
                        "option",
                        { value: w.id, children: w.legal_name ?? w.name },
                        w.id,
                      ),
                    ),
                  ],
                }),
                c &&
                  a.jsxs("details", {
                    className: "card",
                    open: !o.est_name,
                    children: [
                      a.jsxs("summary", {
                        className: "sub",
                        children: [
                          "بيانات المنشأة ",
                          o.est_name ? `· ${o.est_name}` : "· ناقصة",
                        ],
                      }),
                      a.jsxs("div", {
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          gap: 8,
                          marginTop: 10,
                        },
                        children: [
                          a.jsx("input", {
                            className: "input",
                            "aria-label": "اسم المنشأة",
                            placeholder: "اسم المنشأة كما في قوى",
                            value: c.name,
                            onChange: (w) => u({ ...c, name: w.target.value }),
                          }),
                          a.jsx("input", {
                            className: "input",
                            "aria-label": "الرقم الموحد",
                            dir: "ltr",
                            inputMode: "numeric",
                            placeholder: "الرقم الموحد 700…",
                            value: c.number,
                            onChange: (w) =>
                              u({ ...c, number: w.target.value }),
                          }),
                          a.jsx("button", {
                            className: "btn sm",
                            disabled: !y,
                            onClick: async () => {
                              try {
                                (await I("sewar_set_establishment", {
                                  p_name: c.name,
                                  p_number: c.number,
                                }),
                                  t({ text: "تم حفظ بيانات المنشأة" }),
                                  d());
                              } catch (w) {
                                t({ text: J(w).message, bad: !0 });
                              }
                            },
                            children: "حفظ",
                          }),
                        ],
                      }),
                    ],
                  }),
                !!g.length &&
                  a.jsxs("div", {
                    className: "banner bad",
                    children: [
                      "ناقص الاسم الكامل أو رقم الهوية لـ: ",
                      g.map((w) => w.name).join("، "),
                      ". كمّلها من الإدارة ← الموظف ← إدارة.",
                    ],
                  }),
                a.jsx("button", {
                  className: "btn",
                  disabled: !f.length,
                  onClick: () => print(),
                  children: "طباعة / حفظ PDF",
                }),
                a.jsx("span", {
                  className: "tiny",
                  style: { textAlign: "center" },
                  children:
                    "من شاشة الطباعة اختر «حفظ كـ PDF» عشان ترسله أو تحتفظ فيه",
                }),
              ],
            }),
        ],
      }),
      o
        ? f.length
          ? f.map((w) => {
              var p, v, b, _, k, S, E;
              const { rows: x, sum: h } = Eb(w, o.from, o.to, e);
              return a.jsxs(
                "article",
                {
                  className: "lr-page",
                  children: [
                    a.jsxs("header", {
                      className: "lr-head",
                      children: [
                        a.jsx("table", {
                          className: "lr-info",
                          children: a.jsxs("tbody", {
                            children: [
                              a.jsxs("tr", {
                                children: [
                                  a.jsx("th", { children: "المنشأة" }),
                                  a.jsx("td", {
                                    colSpan: 3,
                                    children: a.jsx("b", {
                                      children: o.est_name ?? "………………",
                                    }),
                                  }),
                                  a.jsx("th", { children: "الرقم الموحد" }),
                                  a.jsx("td", {
                                    children: a.jsx(C, {
                                      children: o.est_number ?? "—",
                                    }),
                                  }),
                                ],
                              }),
                              a.jsxs("tr", {
                                children: [
                                  a.jsx("th", { children: "السجل التجاري" }),
                                  a.jsx("td", {
                                    children: a.jsx(C, {
                                      children:
                                        ((p = o.est) == null ? void 0 : p.cr) ??
                                        "—",
                                    }),
                                  }),
                                  a.jsx("th", {
                                    children: "رقم المنشأة (الموارد البشرية)",
                                  }),
                                  a.jsx("td", {
                                    children: a.jsx(C, {
                                      children:
                                        ((v = o.est) == null
                                          ? void 0
                                          : v.hrsd) ?? "—",
                                    }),
                                  }),
                                  a.jsx("th", { children: "التأمينات" }),
                                  a.jsx("td", {
                                    children: a.jsx(C, {
                                      children:
                                        ((b = o.est) == null
                                          ? void 0
                                          : b.gosi) ?? "—",
                                    }),
                                  }),
                                ],
                              }),
                              (((_ = o.est) == null ? void 0 : _.address) ||
                                ((k = o.est) == null ? void 0 : k.owner)) &&
                                a.jsxs("tr", {
                                  children: [
                                    a.jsx("th", { children: "العنوان" }),
                                    a.jsx("td", {
                                      colSpan: 3,
                                      children:
                                        ((S = o.est) == null
                                          ? void 0
                                          : S.address) ?? "—",
                                    }),
                                    a.jsx("th", { children: "صاحب العمل" }),
                                    a.jsx("td", {
                                      children:
                                        ((E = o.est) == null
                                          ? void 0
                                          : E.owner) ?? "—",
                                    }),
                                  ],
                                }),
                            ],
                          }),
                        }),
                        a.jsxs("h2", {
                          children: ["سجل الحضور والانصراف · ", Sh(o.from)],
                        }),
                        a.jsx("table", {
                          className: "lr-info",
                          children: a.jsxs("tbody", {
                            children: [
                              a.jsxs("tr", {
                                children: [
                                  a.jsx("th", { children: "اسم العامل" }),
                                  a.jsx("td", {
                                    children: w.legal_name ?? w.name,
                                  }),
                                  a.jsx("th", {
                                    children: "رقم الهوية / الإقامة",
                                  }),
                                  a.jsx("td", {
                                    children: a.jsx(C, {
                                      children: w.id_number ?? "—",
                                    }),
                                  }),
                                ],
                              }),
                              a.jsxs("tr", {
                                children: [
                                  a.jsx("th", { children: "الجنسية" }),
                                  a.jsx("td", {
                                    children: w.nationality ?? "—",
                                  }),
                                  a.jsx("th", { children: "المهنة" }),
                                  a.jsx("td", { children: w.job_title ?? "—" }),
                                ],
                              }),
                              a.jsxs("tr", {
                                children: [
                                  a.jsx("th", { children: "الدوام المعتمد" }),
                                  a.jsxs("td", {
                                    colSpan: 3,
                                    children: [
                                      w.shift_start && w.shift_end
                                        ? zr(w.shift_start, w.shift_end)
                                        : "بالتناوب حسب الشفت (8 ساعات)",
                                      " · الراحة الأسبوعية: الاثنين",
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                    a.jsxs("table", {
                      className: "lr-table",
                      children: [
                        a.jsx("thead", {
                          children: a.jsxs("tr", {
                            children: [
                              a.jsx("th", { children: "التاريخ" }),
                              a.jsx("th", { children: "اليوم" }),
                              a.jsx("th", { children: "الحضور" }),
                              a.jsx("th", { children: "الانصراف" }),
                              a.jsx("th", { children: "ساعات العمل" }),
                              a.jsx("th", { children: "إضافي" }),
                              a.jsx("th", { children: "الحالة / ملاحظات" }),
                            ],
                          }),
                        }),
                        a.jsx("tbody", {
                          children: x.map((R) =>
                            a.jsxs(
                              "tr",
                              {
                                className:
                                  R.status === "راحة أسبوعية"
                                    ? "rest"
                                    : R.status === "غياب"
                                      ? "abs"
                                      : "",
                                children: [
                                  a.jsx("td", {
                                    children: a.jsxs(C, {
                                      children: [
                                        R.d.slice(8),
                                        "/",
                                        R.d.slice(5, 7),
                                      ],
                                    }),
                                  }),
                                  a.jsx("td", { children: kb(R.d) }),
                                  a.jsx("td", {
                                    children: a.jsx(C, {
                                      children: R.recs.length
                                        ? R.recs
                                            .map((A) => He(A.check_in))
                                            .join(" / ")
                                        : "",
                                    }),
                                  }),
                                  a.jsx("td", {
                                    children: a.jsx(C, {
                                      children: R.recs.length
                                        ? R.recs
                                            .map((A) =>
                                              A.check_out
                                                ? He(A.check_out)
                                                : "—",
                                            )
                                            .join(" / ")
                                        : "",
                                    }),
                                  }),
                                  a.jsx("td", {
                                    children: a.jsx(C, {
                                      children: R.recs.length
                                        ? Di(R.worked)
                                        : "",
                                    }),
                                  }),
                                  a.jsx("td", {
                                    children: a.jsx(C, {
                                      children: R.extra ? Di(R.extra) : "",
                                    }),
                                  }),
                                  a.jsx("td", {
                                    children: [R.status, R.notes]
                                      .filter(Boolean)
                                      .join(" · "),
                                  }),
                                ],
                              },
                              R.d,
                            ),
                          ),
                        }),
                      ],
                    }),
                    a.jsx("table", {
                      className: "lr-sum",
                      children: a.jsx("tbody", {
                        children: a.jsxs("tr", {
                          children: [
                            a.jsx("th", { children: "أيام الحضور" }),
                            a.jsx("td", {
                              children: a.jsx(C, { children: h.present }),
                            }),
                            a.jsx("th", { children: "غياب" }),
                            a.jsx("td", {
                              children: a.jsx(C, { children: h.absent }),
                            }),
                            a.jsx("th", { children: "إجازة" }),
                            a.jsx("td", {
                              children: a.jsx(C, { children: h.leave }),
                            }),
                            a.jsx("th", { children: "راحة أسبوعية" }),
                            a.jsx("td", {
                              children: a.jsx(C, { children: h.rest }),
                            }),
                            a.jsx("th", { children: "مجموع الساعات" }),
                            a.jsx("td", {
                              children: a.jsx(C, { children: Di(h.minutes) }),
                            }),
                            a.jsx("th", { children: "الساعات الإضافية" }),
                            a.jsx("td", {
                              children: a.jsx(C, { children: Di(h.extra) }),
                            }),
                          ],
                        }),
                      }),
                    }),
                    a.jsxs("footer", {
                      className: "lr-foot",
                      children: [
                        a.jsxs("span", {
                          children: [
                            "سجل إلكتروني صادر من نظام سوار. البصمة بكود متجدد على جهاز الاستقبال، وأي تعديل يدوي مذكور في الملاحظات مع سببه. تاريخ الإصدار: ",
                            a.jsx(C, {
                              children: new Date(o.generated_at).toLocaleString(
                                "en-GB",
                                { timeZone: "Asia/Riyadh" },
                              ),
                            }),
                          ],
                        }),
                        a.jsxs("div", {
                          className: "lr-sign",
                          children: [
                            a.jsx("span", {
                              children: "توقيع العامل: ……………………",
                            }),
                            a.jsx("span", {
                              children: "توقيع صاحب العمل / المفوض: ……………………",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                },
                w.id,
              );
            })
          : a.jsx("div", {
              className: "card sub",
              children: "لا يوجد موظفين لهذا الشهر",
            })
        : a.jsx(ke, {}),
    ],
  });
}
const ec = j.createContext(null),
  Me = () => j.useContext(ec);
function Cb() {
  const t = G_(),
    [e, n] = j.useState("loading"),
    [r, s] = j.useState(null),
    i = j.useCallback(async () => {
      const { data: c } = await Vt.auth.getSession();
      if (!c.session) {
        n("anon");
        return;
      }
      try {
        const u = await I("sewar_me");
        if (!u) {
          (await Vt.auth.signOut(), n("anon"));
          return;
        }
        if (u.is_paused && u.role === "employee") {
          (s({ me: u, apartments: [], categories: [] }), n("ready"));
          return;
        }
        const [d, f] = await Promise.all([
          I("sewar_apartments"),
          I("sewar_expense_categories"),
        ]);
        (s({ me: u, apartments: d, categories: f }), n("ready"));
      } catch (u) {
        const d = u.code;
        d === "sewar:not_authenticated"
          ? (await Vt.auth.signOut(), n("anon"))
          : n(d === "sewar:system_paused" ? "ready" : "anon");
      }
    }, []);
  if (
    (j.useEffect(() => {
      i();
      const { data: c } = Vt.auth.onAuthStateChange((u) => {
        u === "SIGNED_OUT" && n("anon");
      });
      return () => c.subscription.unsubscribe();
    }, [i]),
    t === "/kiosk")
  )
    return a.jsx(jh, {});
  if (t.startsWith("/l/"))
    return a.jsx(X_, {
      token: decodeURIComponent(t.slice(3)),
      onDone: () => {
        (Q("/", !0), i());
      },
    });
  if (e === "loading")
    return a.jsx("div", {
      className: "center",
      children: a.jsx("img", { src: "/logo.png", alt: "سوار", width: 56 }),
    });
  if (
    (e === "anon" || !r) &&
    (() => {
      try {
        return !!localStorage.getItem("sewar.kiosk");
      } catch {
        return !1;
      }
    })()
  )
    return a.jsx(jh, {});
  if (e === "anon" || !r)
    return a.jsx(Z_, {
      onLink: (c) => Q("/l/" + encodeURIComponent(c)),
      punch: t.startsWith("/p/"),
    });
  if (r.me.role === "employee" && r.me.is_paused)
    return a.jsx(ex, { onRetry: i });
  const o = r.me.role === "manager";
  let l;
  if (t.startsWith("/p/"))
    return a.jsx(ec.Provider, {
      value: { ...r, reload: i },
      children: a.jsx(eb, { token: decodeURIComponent(t.slice(3)) }),
    });
  switch (t) {
    case "/receipt":
      l = a.jsx(nx, {});
      break;
    case "/expense":
      l = a.jsx(rx, {});
      break;
    case "/rent-allowance":
      l = a.jsx(sx, {});
      break;
    case "/liquidation":
      l = a.jsx(ix, {});
      break;
    case "/topup":
      l = o ? a.jsx(TopUpScreen, {}) : null;
      break;
    case "/ledger":
      l = a.jsx(ax, {});
      break;
    case "/card":
      l = a.jsx(lx, {});
      break;
    case "/account":
      l = a.jsx(jb, {});
      break;
    case "/reports":
      l = o ? a.jsx(dx, {}) : null;
      break;
    case "/admin":
      l = o ? a.jsx(lb, {}) : null;
      break;
    case "/adjust":
      l = o ? a.jsx(cb, {}) : null;
      break;
    case "/recurring":
      l = o ? a.jsx(db, {}) : null;
      break;
    case "/categories":
      l = o ? a.jsx(hb, {}) : null;
      break;
    case "/alerts":
      l = o ? a.jsx(fb, {}) : null;
      break;
    case "/audit":
      l = o ? a.jsx(pb, {}) : null;
      break;
    case "/fiscal":
      l = o ? a.jsx(mb, {}) : null;
      break;
    case "/opening":
      l = o ? a.jsx(ub, {}) : null;
      break;
    case "/card-reviews":
      l = o ? a.jsx(gb, {}) : null;
      break;
    case "/attendance":
      l = o ? a.jsx(nb, {}) : null;
      break;
    case "/attendance/month":
      l = o ? a.jsx(ib, {}) : null;
      break;
    case "/attendance/report":
      l = o ? a.jsx(Nb, {}) : null;
      break;
    case "/kiosk-setup":
      l = o ? a.jsx(ab, {}) : null;
      break;
    case "/scan":
      l = a.jsx(ob, {});
      break;
    case "/leaves":
      l = o ? a.jsx(xb, {}) : null;
      break;
    default:
      l = o ? a.jsx(mh, {}) : a.jsx(ph, {});
  }
  return a.jsx(ec.Provider, {
    value: { ...r, reload: i },
    children: l ?? (o ? a.jsx(mh, {}) : a.jsx(ph, {})),
  });
}
function kn({ active: t }) {
  const { me: e } = Me(),
    [n, r] = j.useState(!1),
    s =
      e.role === "manager"
        ? [
            ["/", "chart", "اللوحة"],
            ["/ledger", "list", "العمليات"],
            ["/attendance", "check", "الحضور"],
            ["/admin", "users", "الإدارة"],
          ]
        : [
            ["/", "home", "الرئيسية"],
            ["/ledger", "list", "الحركة"],
            ["/account", "user", "حسابي"],
          ],
    i = ([o, l, c]) =>
      a.jsxs(
        "a",
        {
          href: o,
          className: t === o ? "on" : "",
          "aria-current": t === o ? "page" : void 0,
          onClick: (u) => {
            (u.preventDefault(), Q(o));
          },
          children: [
            a.jsx(K, {
              n: l,
              size: 22,
              color: t === o ? "var(--teal)" : "var(--muted)",
            }),
            c,
          ],
        },
        o,
      );
  return a.jsxs("nav", {
    "aria-label": "التنقل الرئيسي",
    className: "nav",
    style: {
      gridTemplateColumns: `repeat(${Math.min(2, s.length)},1fr) 88px repeat(${Math.max(0, s.length - 2)},1fr)`,
    },
    children: [
      s.slice(0, 2).map(i),
      a.jsx("button", {
        className: "fab",
        "aria-label": "عملية جديدة",
        onClick: () => r(!0),
        children: a.jsx(K, { n: "plus", size: 26, color: "#fff", w: 2.2 }),
      }),
      s.slice(2).map(i),
      n &&
        a.jsxs(Ye, {
          label: "عملية جديدة",
          onClose: () => r(!1),
          children: [
            a.jsx("span", {
              className: "h2",
              style: { textAlign: "center" },
              children: "وش تبي تسجل؟",
            }),
            a.jsxs("div", {
              style: {
                display: "grid",
                gridTemplateColumns: e.role === "manager" ? "1fr 1fr" : "1fr 1fr 1fr",
                gap: 10,
              },
              children: [
                a.jsxs("button", {
                  className: "card",
                  style: {
                    height: 110,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    fontSize: 17,
                    borderColor: "var(--cash)",
                  },
                  onClick: () => {
                    (r(!1), Q("/receipt"));
                  },
                  children: [
                    a.jsx("span", {
                      style: {
                        width: 44,
                        height: 44,
                        borderRadius: 14,
                        background: "var(--cash)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      },
                      children: a.jsx(K, {
                        n: "plus",
                        size: 22,
                        color: "#fff",
                        w: 2.2,
                      }),
                    }),
                    "قبض",
                  ],
                }),
                a.jsxs("button", {
                  className: "card",
                  style: {
                    height: 110,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    fontSize: 17,
                    borderColor: "var(--coral)",
                  },
                  onClick: () => {
                    (r(!1), Q("/expense"));
                  },
                  children: [
                    a.jsx("span", {
                      style: {
                        width: 44,
                        height: 44,
                        borderRadius: 14,
                        background: "var(--coral)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                        fontSize: 26,
                        lineHeight: 1,
                      },
                      children: "−",
                    }),
                    "مصروف",
                  ],
                }),
                a.jsxs("button", {
                  className: "card",
                  style: {
                    height: 110,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    fontSize: 17,
                    borderColor: "var(--card)",
                  },
                  onClick: () => {
                    (r(!1), Q("/card"));
                  },
                  children: [
                    a.jsx("span", {
                      style: {
                        width: 44,
                        height: 44,
                        borderRadius: 14,
                        background: "var(--card)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      },
                      children: a.jsx(K, {
                        n: "card",
                        size: 22,
                        color: "#fff",
                      }),
                    }),
                    "موازنة الشبكة",
                  ],
                }),
                e.role === "manager" &&
                  a.jsxs("button", {
                    className: "card",
                    style: {
                      height: 110,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      fontSize: 17,
                      borderColor: "var(--teal)",
                    },
                    onClick: () => {
                      (r(!1), Q("/topup"));
                    },
                    children: [
                      a.jsx("span", {
                        style: {
                          width: 44,
                          height: 44,
                          borderRadius: 14,
                          background: "var(--teal)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        },
                        children: a.jsx(K, { n: "up", size: 22, color: "#fff" }),
                      }),
                      "تغذية الصندوق",
                    ],
                  }),
              ],
            }),
          ],
        }),
    ],
  });
}
V_();
addEventListener("vite:preloadError", () => {
  try {
    if (sessionStorage.getItem("sewar.reloaded")) return;
    sessionStorage.setItem("sewar.reloaded", "1");
  } catch {}
  location.reload();
});
setTimeout(() => {
  try {
    sessionStorage.removeItem("sewar.reloaded");
  } catch {}
}, 1e4);
_v({
  immediate: !0,
  onRegisteredSW(t, e) {
    if (!e) return;
    const n = () => {
      navigator.onLine && e.update().catch(() => {});
    };
    (setInterval(n, 6e4),
      document.addEventListener("visibilitychange", () => {
        document.visibilityState === "visible" && n();
      }));
  },
});
Mp(document.getElementById("root")).render(
  a.jsx(j.StrictMode, { children: a.jsx(J_, { children: a.jsx(Cb, {}) }) }),
);
