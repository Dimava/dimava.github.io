// node_modules/.bun/@vue+shared@3.6.0-rc.17/node_modules/@vue/shared/dist/shared.esm-bundler.js
function makeMap(str) {
  const map = Object.create(null);
  for (const key of str.split(","))
    map[key] = 1;
  return (val) => (val in map);
}
var EMPTY_OBJ = {};
var EMPTY_ARR = [];
var NOOP = () => {};
var NO = () => false;
var isOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && (key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97);
var isNativeOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && key.charCodeAt(2) > 96 && key.charCodeAt(2) < 123;
var isModelListener = (key) => key.startsWith("onUpdate:");
var extend = Object.assign;
var remove = (arr, el) => {
  const i = arr.indexOf(el);
  if (i > -1)
    arr.splice(i, 1);
};
var hasOwnProperty = Object.prototype.hasOwnProperty;
var hasOwn = (val, key) => hasOwnProperty.call(val, key);
var isArray = Array.isArray;
var isMap = (val) => toTypeString(val) === "[object Map]";
var isSet = (val) => toTypeString(val) === "[object Set]";
var isFunction = (val) => typeof val === "function";
var isString = (val) => typeof val === "string";
var isSymbol = (val) => typeof val === "symbol";
var isObject = (val) => val !== null && typeof val === "object";
var isPromise = (val) => {
  return (isObject(val) || isFunction(val)) && isFunction(val.then) && isFunction(val.catch);
};
var objectToString = Object.prototype.toString;
var toTypeString = (value) => objectToString.call(value);
var toRawType = (value) => {
  return toTypeString(value).slice(8, -1);
};
var isPlainObject = (val) => toTypeString(val) === "[object Object]";
var isIntegerKey = (key) => isString(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
var isReservedProp = /* @__PURE__ */ makeMap(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted");
var STRING_CACHE_MAX_SIZE = 1e4;
var cacheStringFunction = (fn) => {
  let cache = Object.create(null);
  let size = 0;
  return (str) => {
    const hit = cache[str];
    if (hit !== undefined)
      return hit;
    if (++size > STRING_CACHE_MAX_SIZE) {
      cache = Object.create(null);
      size = 1;
    }
    return cache[str] = fn(str);
  };
};
var camelizeRE = /-(\w)/g;
var camelizeReplacer = (_, c) => c ? c.toUpperCase() : "";
var camelize = /* @__PURE__ */ cacheStringFunction((str) => str.replace(camelizeRE, camelizeReplacer));
var hyphenateRE = /\B([A-Z])/g;
var hyphenate = /* @__PURE__ */ cacheStringFunction((str) => str.replace(hyphenateRE, "-$1").toLowerCase());
var capitalize = /* @__PURE__ */ cacheStringFunction((str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
});
var toHandlerKey = /* @__PURE__ */ cacheStringFunction((str) => {
  return str ? `on${capitalize(str)}` : ``;
});
var getModifierPropName = (name) => {
  return `${name === "modelValue" || name === "model-value" ? "model" : name}Modifiers${name === "model" ? "$" : ""}`;
};
var hasChanged = (value, oldValue) => !Object.is(value, oldValue);
var invokeArrayFns = (fns, ...arg) => {
  for (let i = 0;i < fns.length; i++)
    fns[i](...arg);
};
var def = (obj, key, value, writable = false) => {
  Object.defineProperty(obj, key, {
    configurable: true,
    enumerable: false,
    writable,
    value
  });
};
var looseToNumber = (val) => {
  const n = parseFloat(val);
  return isNaN(n) ? val : n;
};
var toNumber = (val) => {
  const n = isString(val) ? Number(val) : NaN;
  return isNaN(n) ? val : n;
};
var _globalThis;
var getGlobalThis = () => {
  return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
};
function canSetValueDirectly(tagName) {
  return tagName !== "PROGRESS" && !tagName.includes("-");
}
function normalizeStyle(value) {
  if (isArray(value)) {
    const res = {};
    for (let i = 0;i < value.length; i++) {
      const item = value[i];
      const normalized = isString(item) ? parseStringStyle(item) : normalizeStyle(item);
      if (normalized)
        for (const key in normalized)
          res[key] = normalized[key];
    }
    return res;
  } else if (isString(value) || isObject(value))
    return value;
}
var listDelimiterRE = /;(?![^(]*\))/g;
var propertyDelimiterRE = /:([^]+)/;
var styleCommentRE = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function parseStringStyle(cssText) {
  const ret = {};
  cssText.replace(styleCommentRE, (match) => match.startsWith("/*") ? "" : match).split(listDelimiterRE).forEach((item) => {
    if (item) {
      const tmp = item.split(propertyDelimiterRE);
      tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
    }
  });
  return ret;
}
function normalizeClass(value) {
  let res = "";
  if (isString(value))
    res = value;
  else if (isArray(value))
    for (let i = 0;i < value.length; i++) {
      const normalized = normalizeClass(value[i]);
      if (normalized)
        res += normalized + " ";
    }
  else if (isObject(value)) {
    for (const name in value)
      if (value[name])
        res += name + " ";
  }
  return res.trim();
}
var isSpecialBooleanAttr = /* @__PURE__ */ makeMap("itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
function includeBooleanAttr(value) {
  return !!value || value === "";
}
var propsToAttrMap = /* @__PURE__ */ extend(Object.create(null), {
  acceptCharset: "accept-charset",
  className: "class",
  htmlFor: "for",
  httpEquiv: "http-equiv"
});
function shouldSetAsAttr(tagName, key) {
  if (key === "spellcheck" || key === "draggable" || key === "translate" || key === "autocorrect")
    return true;
  if (key === "form")
    return true;
  if (key === "list" && tagName === "INPUT")
    return true;
  if (key === "type" && tagName === "TEXTAREA")
    return true;
  if ((key === "width" || key === "height") && (tagName === "IMG" || tagName === "VIDEO" || tagName === "CANVAS" || tagName === "SOURCE"))
    return true;
  if (key === "sandbox" && tagName === "IFRAME")
    return true;
  return false;
}
var isRef = (val) => {
  return !!(val && val["__v_isRef"] === true);
};
var toDisplayString = (val) => {
  switch (typeof val) {
    case "string":
      return val;
    case "object":
      if (val) {
        if (isRef(val))
          return toDisplayString(val.value);
        else if (isArray(val) || val.toString === objectToString || !isFunction(val.toString))
          return JSON.stringify(val, replacer, 2);
      }
    default:
      return val == null ? "" : String(val);
  }
};
var replacer = (_key, val) => {
  if (isRef(val))
    return replacer(_key, val.value);
  else if (isMap(val))
    return { [`Map(${val.size})`]: [...val.entries()].reduce((entries, [key, val], i) => {
      entries[stringifySymbol(key, i) + " =>"] = val;
      return entries;
    }, {}) };
  else if (isSet(val))
    return { [`Set(${val.size})`]: [...val.values()].map((v) => stringifySymbol(v)) };
  else if (isSymbol(val))
    return stringifySymbol(val);
  else if (isObject(val) && !isArray(val) && !isPlainObject(val))
    return String(val);
  return val;
};
var stringifySymbol = (v, i = "") => {
  var _description;
  return isSymbol(v) ? `Symbol(${(_description = v.description) !== null && _description !== undefined ? _description : i})` : v;
};
function getSequence(arr) {
  const p = arr.slice();
  const result = [0];
  let i, j, u, v, c;
  const len = arr.length;
  for (i = 0;i < len; i++) {
    const arrI = arr[i];
    if (arrI !== 0) {
      j = result[result.length - 1];
      if (arr[j] < arrI) {
        p[i] = j;
        result.push(i);
        continue;
      }
      u = 0;
      v = result.length - 1;
      while (u < v) {
        c = u + v >> 1;
        if (arr[result[c]] < arrI)
          u = c + 1;
        else
          v = c;
      }
      if (arrI < arr[result[u]]) {
        if (u > 0)
          p[i] = result[u - 1];
        result[u] = i;
      }
    }
  }
  u = result.length;
  v = result[u - 1];
  while (u-- > 0) {
    result[u] = v;
    v = p[v];
  }
  return result;
}
function isVaporBranchStart(data) {
  if (data.length < 2 || data.charCodeAt(0) !== 91)
    return false;
  for (let i = 1;i < data.length; i++) {
    const c = data.charCodeAt(i);
    if (c < 48 || c > 57)
      return false;
  }
  return true;
}
function isVaporRangeStart(data) {
  return data === "[$" || isVaporBranchStart(data);
}
function isHydrationRangeStart(data) {
  return data === "[" || data === "[!" || isVaporRangeStart(data);
}

// node_modules/.bun/@vue+reactivity@3.6.0-rc.17/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var notifyBuffer = [];
var batchDepth = 0;
var activeSub = undefined;
var CHECKING = 512;
var globalVersion = 0;
var notifyIndex = 0;
var notifyBufferLength = 0;
function setActiveSub(sub) {
  try {
    return activeSub;
  } finally {
    activeSub = sub;
  }
}
function startBatch() {
  ++batchDepth;
}
function endBatch() {
  if (!--batchDepth && notifyBufferLength)
    flush();
}
function link(dep, sub) {
  const prevDep = sub.depsTail;
  if (prevDep !== undefined && prevDep.dep === dep)
    return;
  const nextDep = prevDep !== undefined ? prevDep.nextDep : sub.deps;
  if (nextDep !== undefined && nextDep.dep === dep) {
    nextDep.version = globalVersion;
    sub.depsTail = nextDep;
    return;
  }
  const prevSub = dep.subsTail;
  if (prevSub !== undefined && prevSub.version === globalVersion && prevSub.sub === sub)
    return;
  const newLink = sub.depsTail = dep.subsTail = {
    version: globalVersion,
    dep,
    sub,
    prevDep,
    nextDep,
    prevSub,
    nextSub: undefined
  };
  if (nextDep !== undefined)
    nextDep.prevDep = newLink;
  if (prevDep !== undefined)
    prevDep.nextDep = newLink;
  else
    sub.deps = newLink;
  if (prevSub !== undefined)
    prevSub.nextSub = newLink;
  else
    dep.subs = newLink;
}
function unlink(link, sub = link.sub) {
  const dep = link.dep;
  const prevDep = link.prevDep;
  const nextDep = link.nextDep;
  const nextSub = link.nextSub;
  const prevSub = link.prevSub;
  link.prevDep = link.nextDep = link.prevSub = link.nextSub = undefined;
  if (nextDep !== undefined)
    nextDep.prevDep = prevDep;
  else
    sub.depsTail = prevDep;
  if (prevDep !== undefined)
    prevDep.nextDep = nextDep;
  else
    sub.deps = nextDep;
  if (nextSub !== undefined)
    nextSub.prevSub = prevSub;
  else
    dep.subsTail = prevSub;
  if (prevSub !== undefined)
    prevSub.nextSub = nextSub;
  else if ((dep.subs = nextSub) === undefined && dep.flags & 1) {
    let toRemove = dep.deps;
    if (toRemove !== undefined) {
      do
        toRemove = unlink(toRemove, dep);
      while (toRemove !== undefined);
      dep.flags |= 16;
    }
  }
  return nextDep;
}
function propagate(link) {
  let next = link.nextSub;
  let stack;
  top:
    do {
      const sub = link.sub;
      let flags = sub.flags;
      if (flags & 3) {
        if (!(flags & 44))
          sub.flags = flags | 32;
        else if (!(flags & 12))
          flags = 0;
        else if (!(flags & 4))
          sub.flags = flags & -9 | 32;
        else if (!(flags & 48) && isValidLink(link, sub)) {
          sub.flags = flags | 40;
          flags = sub === activeSub || activeSub === undefined ? 0 : flags & 1;
        } else
          flags = 0;
        if (flags & 2)
          notifyBuffer[notifyBufferLength++] = sub;
        if (flags & 1) {
          const subSubs = sub.subs;
          if (subSubs !== undefined) {
            link = subSubs;
            if (subSubs.nextSub !== undefined) {
              stack = {
                value: next,
                prev: stack
              };
              next = link.nextSub;
            }
            continue;
          }
        }
      }
      if ((link = next) !== undefined) {
        next = link.nextSub;
        continue;
      }
      while (stack !== undefined) {
        link = stack.value;
        stack = stack.prev;
        if (link !== undefined) {
          next = link.nextSub;
          continue top;
        }
      }
      break;
    } while (true);
}
function startTracking(sub) {
  ++globalVersion;
  sub.depsTail = undefined;
  sub.flags = sub.flags & -569 | 4;
  return setActiveSub(sub);
}
function endTracking(sub, prevSub) {
  if (false)
    ;
  activeSub = prevSub;
  const depsTail = sub.depsTail;
  let toRemove = depsTail !== undefined ? depsTail.nextDep : sub.deps;
  while (toRemove !== undefined) {
    unlink(toRemove, sub);
    toRemove = depsTail !== undefined ? depsTail.nextDep : sub.deps;
  }
  if ((sub.flags &= -5) & 8)
    markRecursed(sub);
}
function flush() {
  let hasError = false;
  let error;
  while (notifyIndex < notifyBufferLength) {
    const effect = notifyBuffer[notifyIndex];
    notifyBuffer[notifyIndex++] = undefined;
    try {
      effect.notify();
    } catch (err) {
      if (!hasError) {
        hasError = true;
        error = err;
      }
    }
  }
  notifyIndex = 0;
  notifyBufferLength = 0;
  if (hasError)
    throw error;
}
function checkDirty(link, sub) {
  try {
    return walkDirty(link, sub);
  } catch (err) {
    markStale(sub);
    throw err;
  }
}
function walkDirty(link, sub) {
  const root = sub;
  let stack;
  let checkDepth = 0;
  let staleDepth = 0;
  let staleFloor = 0;
  top:
    do {
      const dep = link.dep;
      const depFlags = dep.flags;
      let dirty = false;
      if (sub.flags & 16)
        dirty = true;
      else if ((depFlags & 17) === 17) {
        if (dep.update()) {
          const subs = dep.subs;
          if (subs !== undefined && (subs !== link || subs.nextSub !== undefined))
            shallowPropagate(subs);
          dirty = true;
        }
      } else if ((depFlags & 33) === 33) {
        const depth = dep === root ? 0 : depFlags & CHECKING ? checkingDepth(dep, stack, checkDepth) : -1;
        if (depth < 0) {
          if (link.nextSub !== undefined || link.prevSub !== undefined)
            dep.flags = depFlags | CHECKING;
          stack = {
            value: link,
            prev: stack
          };
          link = dep.deps;
          sub = dep;
          ++checkDepth;
          continue;
        }
        if (depth < checkDepth) {
          staleFloor = staleDepth && staleFloor < depth ? staleFloor : depth;
          staleDepth = checkDepth;
        }
      }
      if (!dirty && link.nextDep !== undefined) {
        link = link.nextDep;
        continue;
      }
      while (checkDepth) {
        const stale = checkDepth === staleDepth;
        if (stale && --staleDepth === staleFloor)
          staleDepth = 0;
        --checkDepth;
        link = stack.value;
        stack = stack.prev;
        if (dirty) {
          if (sub.update()) {
            const subs = sub.subs;
            if (subs !== undefined && (subs !== link || subs.nextSub !== undefined))
              shallowPropagate(subs);
            sub = link.sub;
            continue;
          }
        } else if (stale)
          sub.flags = sub.flags & -545 | 16;
        else
          sub.flags &= -545;
        sub = link.sub;
        if (link.nextDep !== undefined) {
          link = link.nextDep;
          continue top;
        }
        dirty = false;
      }
      return (dirty || !!(sub.flags & 16)) && !!sub.flags;
    } while (true);
}
function checkingDepth(dep, stack, depth) {
  for (;stack !== undefined; stack = stack.prev, --depth)
    if (stack.value.dep === dep)
      return depth;
  return -1;
}
function markStale(sub) {
  const nodes = [sub];
  do {
    sub = nodes.pop();
    sub.flags = sub.flags & -33 | 16;
    for (let link = sub.deps;link !== undefined; link = link.nextDep)
      if (link.dep.flags & 32)
        nodes.push(link.dep);
  } while (nodes.length);
}
function shallowPropagate(link) {
  do {
    const sub = link.sub;
    const nextSub = link.nextSub;
    const subFlags = sub.flags;
    if ((subFlags & 48) === 32)
      sub.flags = subFlags | 16;
    link = nextSub;
  } while (link !== undefined);
}
function isValidLink(checkLink, sub) {
  let link = sub.depsTail;
  while (link !== undefined) {
    if (link === checkLink)
      return true;
    link = link.prevDep;
  }
  return false;
}
function markRecursed(sub) {
  const nodes = [sub];
  do {
    sub = nodes.pop();
    for (let link = sub.deps;link !== undefined; link = link.nextDep) {
      const dep = link.dep;
      if ((dep.flags & 40) === 32) {
        dep.flags |= 8;
        nodes.push(dep);
      }
    }
  } while (nodes.length);
}
var Dep = class {
  constructor(map, key) {
    this.map = map;
    this.key = key;
    this._subs = undefined;
    this.subsTail = undefined;
    this.flags = 0;
  }
  get subs() {
    return this._subs;
  }
  set subs(value) {
    this._subs = value;
    if (value === undefined && this.map)
      this.map.delete(this.key);
  }
};
function trackDep(dep, target = dep, key = "value") {
  if (activeSub !== undefined) {
    if (false)
      ;
    link(dep, activeSub);
  }
}
function triggerDep(dep, target = dep, key = "value", newValue, oldValue) {
  const subs = dep.subs;
  if (subs !== undefined) {
    if (false)
      ;
    propagate(subs);
    shallowPropagate(subs);
    if (false)
      ;
    if (!batchDepth)
      flush();
  }
}
var targetMap = /* @__PURE__ */ new WeakMap;
var ITERATE_KEY = Symbol("");
var MAP_KEY_ITERATE_KEY = Symbol("");
var ARRAY_ITERATE_KEY = Symbol("");
function track(target, type, key) {
  if (activeSub !== undefined) {
    let depsMap = targetMap.get(target);
    if (!depsMap)
      targetMap.set(target, depsMap = /* @__PURE__ */ new Map);
    let dep = depsMap.get(key);
    if (!dep)
      depsMap.set(key, dep = new Dep(depsMap, key));
    if (false)
      ;
    link(dep, activeSub);
  }
}
function trigger(target, type, key, newValue, oldValue, oldTarget) {
  const depsMap = targetMap.get(target);
  if (!depsMap)
    return;
  const run = (dep) => {
    if (dep !== undefined && dep.subs !== undefined) {
      propagate(dep.subs);
      shallowPropagate(dep.subs);
    }
  };
  startBatch();
  if (false)
    ;
  if (type === "clear")
    depsMap.forEach(run);
  else {
    const targetIsArray = isArray(target);
    const isArrayIndex = targetIsArray && isIntegerKey(key);
    if (targetIsArray && key === "length") {
      const newLength = Number(newValue);
      depsMap.forEach((dep, key) => {
        if (key === "length" || key === ARRAY_ITERATE_KEY || !isSymbol(key) && key >= newLength)
          run(dep);
      });
    } else {
      if (key !== undefined || depsMap.has(undefined))
        run(depsMap.get(key));
      if (isArrayIndex)
        run(depsMap.get(ARRAY_ITERATE_KEY));
      switch (type) {
        case "add":
          if (!targetIsArray) {
            run(depsMap.get(ITERATE_KEY));
            if (isMap(target))
              run(depsMap.get(MAP_KEY_ITERATE_KEY));
          } else if (isArrayIndex)
            run(depsMap.get("length"));
          break;
        case "delete":
          if (!targetIsArray) {
            run(depsMap.get(ITERATE_KEY));
            if (isMap(target))
              run(depsMap.get(MAP_KEY_ITERATE_KEY));
          }
          break;
        case "set":
          if (isMap(target))
            run(depsMap.get(ITERATE_KEY));
      }
    }
  }
  if (false)
    ;
  endBatch();
}
function getDepFromReactive(object, key) {
  const depMap = targetMap.get(object);
  return depMap && depMap.get(key);
}
function reactiveReadArray(array) {
  const raw = /* @__PURE__ */ toRaw(array);
  if (raw === array)
    return raw;
  track(raw, "iterate", ARRAY_ITERATE_KEY);
  if (/* @__PURE__ */ isShallow(array))
    return raw;
  if (!/* @__PURE__ */ isReadonly(array))
    return raw.map(toReactive);
  return /* @__PURE__ */ isReactive(array) ? raw.map((item) => toReadonly(toReactive(item))) : raw.map(toReadonly);
}
function shallowReadArray(arr) {
  track(arr = /* @__PURE__ */ toRaw(arr), "iterate", ARRAY_ITERATE_KEY);
  return arr;
}
function toWrapped(target, item) {
  if (/* @__PURE__ */ isReadonly(target))
    return /* @__PURE__ */ isReactive(target) ? toReadonly(toReactive(item)) : toReadonly(item);
  return toReactive(item);
}
var arrayInstrumentations = {
  __proto__: null,
  [Symbol.iterator]() {
    return iterator(this, Symbol.iterator, (item) => toWrapped(this, item));
  },
  concat(...args) {
    return reactiveReadArray(this).concat(...args.map((x) => isArray(x) ? reactiveReadArray(x) : x));
  },
  entries() {
    return iterator(this, "entries", (value) => {
      value[1] = toWrapped(this, value[1]);
      return value;
    });
  },
  every(fn, thisArg) {
    return apply(this, "every", fn, thisArg, undefined, arguments);
  },
  filter(fn, thisArg) {
    return apply(this, "filter", fn, thisArg, (v) => v.map((item) => toWrapped(this, item)), arguments);
  },
  find(fn, thisArg) {
    return apply(this, "find", fn, thisArg, (item) => toWrapped(this, item), arguments);
  },
  findIndex(fn, thisArg) {
    return apply(this, "findIndex", fn, thisArg, undefined, arguments);
  },
  findLast(fn, thisArg) {
    return apply(this, "findLast", fn, thisArg, (item) => toWrapped(this, item), arguments);
  },
  findLastIndex(fn, thisArg) {
    return apply(this, "findLastIndex", fn, thisArg, undefined, arguments);
  },
  forEach(fn, thisArg) {
    return apply(this, "forEach", fn, thisArg, undefined, arguments);
  },
  includes(...args) {
    return searchProxy(this, "includes", args);
  },
  indexOf(...args) {
    return searchProxy(this, "indexOf", args);
  },
  join(separator) {
    return reactiveReadArray(this).join(separator);
  },
  lastIndexOf(...args) {
    return searchProxy(this, "lastIndexOf", args);
  },
  map(fn, thisArg) {
    return apply(this, "map", fn, thisArg, undefined, arguments);
  },
  pop() {
    return noTracking(this, "pop");
  },
  push(...args) {
    return noTracking(this, "push", args);
  },
  reduce(fn, ...args) {
    return reduce(this, "reduce", fn, args);
  },
  reduceRight(fn, ...args) {
    return reduce(this, "reduceRight", fn, args);
  },
  shift() {
    return noTracking(this, "shift");
  },
  some(fn, thisArg) {
    return apply(this, "some", fn, thisArg, undefined, arguments);
  },
  splice(...args) {
    return noTracking(this, "splice", args);
  },
  toReversed() {
    return reactiveReadArray(this).toReversed();
  },
  toSorted(comparer) {
    return reactiveReadArray(this).toSorted(comparer);
  },
  toSpliced(...args) {
    return reactiveReadArray(this).toSpliced(...args);
  },
  unshift(...args) {
    return noTracking(this, "unshift", args);
  },
  values() {
    return iterator(this, "values", (item) => toWrapped(this, item));
  }
};
function iterator(self2, method, wrapValue) {
  const arr = shallowReadArray(self2);
  const methodFn = arr[method];
  const iter = methodFn.call(arr);
  if (arr !== self2 && !/* @__PURE__ */ isShallow(self2)) {
    if (iter[Symbol.toStringTag] === "Array Iterator") {
      const wrapped = Object.create(Object.getPrototypeOf(iter));
      wrapped.next = () => wrapResult(iter.next(), wrapValue);
      if (methodFn !== arrayProto[method])
        Object.defineProperties(wrapped, {
          return: { get() {
            const fn = iter.return;
            return typeof fn === "function" ? fn.bind(iter) : fn;
          } },
          throw: { get() {
            const fn = iter.throw;
            return typeof fn === "function" ? fn.bind(iter) : fn;
          } }
        });
      return wrapped;
    }
    iter._next = iter.next;
    iter.next = () => wrapResult(iter._next(), wrapValue);
  }
  return iter;
}
function wrapResult(result, wrapValue) {
  if (!result.done)
    result.value = wrapValue(result.value);
  return result;
}
var arrayProto = Array.prototype;
function apply(self2, method, fn, thisArg, wrappedRetFn, args) {
  const arr = shallowReadArray(self2);
  const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
  const methodFn = arr[method];
  if (methodFn !== arrayProto[method]) {
    const result = methodFn.apply(self2, args);
    return needsWrap ? toReactive(result) : result;
  }
  let wrappedFn = fn;
  if (arr !== self2) {
    if (needsWrap)
      wrappedFn = function(item, index) {
        return fn.call(this, toWrapped(self2, item), index, self2);
      };
    else if (fn.length > 2)
      wrappedFn = function(item, index) {
        return fn.call(this, item, index, self2);
      };
  }
  const result = methodFn.call(arr, wrappedFn, thisArg);
  return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
}
function reduce(self2, method, fn, args) {
  const arr = shallowReadArray(self2);
  const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
  let wrappedFn = fn;
  let wrapInitialAccumulator = false;
  if (arr !== self2) {
    if (needsWrap) {
      wrapInitialAccumulator = args.length === 0;
      wrappedFn = function(acc, item, index) {
        if (wrapInitialAccumulator) {
          wrapInitialAccumulator = false;
          acc = toWrapped(self2, acc);
        }
        return fn.call(this, acc, toWrapped(self2, item), index, self2);
      };
    } else if (fn.length > 3)
      wrappedFn = function(acc, item, index) {
        return fn.call(this, acc, item, index, self2);
      };
  }
  const result = arr[method](wrappedFn, ...args);
  return wrapInitialAccumulator ? toWrapped(self2, result) : result;
}
function searchProxy(self2, method, args) {
  const arr = /* @__PURE__ */ toRaw(self2);
  track(arr, "iterate", ARRAY_ITERATE_KEY);
  const res = arr[method](...args);
  if ((res === -1 || res === false) && /* @__PURE__ */ isProxy(args[0])) {
    args[0] = /* @__PURE__ */ toRaw(args[0]);
    return arr[method](...args);
  }
  return res;
}
function noTracking(self2, method, args = []) {
  startBatch();
  const prevSub = setActiveSub();
  const res = (/* @__PURE__ */ toRaw(self2))[method].apply(self2, args);
  setActiveSub(prevSub);
  endBatch();
  return res;
}
var isNonTrackableKeys = /* @__PURE__ */ makeMap(`__proto__,__v_isRef,__isVue`);
var builtInSymbols = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol));
function hasOwnProperty2(key) {
  if (!isSymbol(key))
    key = String(key);
  const obj = /* @__PURE__ */ toRaw(this);
  track(obj, "has", key);
  return obj.hasOwnProperty(key);
}
var BaseReactiveHandler = class {
  constructor(_isReadonly = false, _isShallow = false) {
    this._isReadonly = _isReadonly;
    this._isShallow = _isShallow;
  }
  get(target, key, receiver) {
    if (key === "__v_skip")
      return target["__v_skip"];
    const isReadonly = this._isReadonly, isShallow = this._isShallow;
    if (key === "__v_isReactive")
      return !isReadonly;
    else if (key === "__v_isReadonly")
      return isReadonly;
    else if (key === "__v_isShallow")
      return isShallow;
    else if (key === "__v_raw") {
      if (receiver === (isReadonly ? isShallow ? shallowReadonlyMap : readonlyMap : isShallow ? shallowReactiveMap : reactiveMap).get(target) || Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver))
        return target;
      return;
    }
    const targetIsArray = isArray(target);
    if (!isReadonly) {
      let fn;
      if (targetIsArray && (fn = arrayInstrumentations[key]))
        return fn;
      if (key === "hasOwnProperty")
        return hasOwnProperty2;
    }
    const wasRef = /* @__PURE__ */ isRef2(target);
    const res = Reflect.get(target, key, wasRef ? target : receiver);
    if (wasRef && key !== "value")
      return res;
    if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key))
      return res;
    if (!isReadonly)
      track(target, "get", key);
    if (isShallow)
      return res;
    if (/* @__PURE__ */ isRef2(res)) {
      const value = targetIsArray && isIntegerKey(key) ? res : res.value;
      return isReadonly && isObject(value) ? /* @__PURE__ */ readonly(value) : value;
    }
    if (isObject(res))
      return isReadonly ? /* @__PURE__ */ readonly(res) : /* @__PURE__ */ reactive(res);
    return res;
  }
};
var MutableReactiveHandler = class extends BaseReactiveHandler {
  constructor(isShallow = false) {
    super(false, isShallow);
  }
  set(target, key, value, receiver) {
    let oldValue = target[key];
    const isArrayWithIntegerKey = isArray(target) && isIntegerKey(key);
    if (!this._isShallow) {
      const isOldValueReadonly = /* @__PURE__ */ isReadonly(oldValue);
      if (!/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
        oldValue = /* @__PURE__ */ toRaw(oldValue);
        value = /* @__PURE__ */ toRaw(value);
      }
      if (!isArrayWithIntegerKey && /* @__PURE__ */ isRef2(oldValue) && !/* @__PURE__ */ isRef2(value)) {
        if (isOldValueReadonly) {
          if (false)
            ;
          return true;
        } else {
          oldValue.value = value;
          return true;
        }
      }
    }
    const hadKey = isArrayWithIntegerKey ? Number(key) < target.length : hasOwn(target, key);
    const result = Reflect.set(target, key, value, /* @__PURE__ */ isRef2(target) ? target : receiver);
    if (target === /* @__PURE__ */ toRaw(receiver) && result) {
      if (!hadKey)
        trigger(target, "add", key, value);
      else if (hasChanged(value, oldValue))
        trigger(target, "set", key, value, oldValue);
    }
    return result;
  }
  deleteProperty(target, key) {
    const hadKey = hasOwn(target, key);
    const oldValue = target[key];
    const result = Reflect.deleteProperty(target, key);
    if (result && hadKey)
      trigger(target, "delete", key, undefined, oldValue);
    return result;
  }
  has(target, key) {
    const result = Reflect.has(target, key);
    if (!isSymbol(key) || !builtInSymbols.has(key))
      track(target, "has", key);
    return result;
  }
  ownKeys(target) {
    track(target, "iterate", isArray(target) ? "length" : ITERATE_KEY);
    return Reflect.ownKeys(target);
  }
};
var ReadonlyReactiveHandler = class extends BaseReactiveHandler {
  constructor(isShallow = false) {
    super(true, isShallow);
  }
  set(target, key) {
    if (false)
      ;
    return true;
  }
  deleteProperty(target, key) {
    if (false)
      ;
    return true;
  }
};
var mutableHandlers = /* @__PURE__ */ new MutableReactiveHandler;
var readonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler;
var shallowReactiveHandlers = /* @__PURE__ */ new MutableReactiveHandler(true);
var shallowReadonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler(true);
var toShallow = (value) => value;
var getProto = (v) => Reflect.getPrototypeOf(v);
function createIterableMethod(method, isReadonly, isShallow) {
  return function(...args) {
    const target = this["__v_raw"];
    const rawTarget = /* @__PURE__ */ toRaw(target);
    const targetIsMap = isMap(rawTarget);
    const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
    const isKeyOnly = method === "keys" && targetIsMap;
    const innerIterator = target[method](...args);
    const wrap = isShallow ? toShallow : isReadonly ? toReadonly : toReactive;
    !isReadonly && track(rawTarget, "iterate", isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY);
    return extend(Object.create(innerIterator), { next() {
      const { value, done } = innerIterator.next();
      return done ? {
        value,
        done
      } : {
        value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
        done
      };
    } });
  };
}
function createReadonlyMethod(type) {
  return function(...args) {
    if (false) {}
    return type === "delete" ? false : type === "clear" ? undefined : this;
  };
}
function createInstrumentations(readonly, shallow) {
  const instrumentations = {
    get(key) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const rawKey = /* @__PURE__ */ toRaw(key);
      if (!readonly) {
        if (hasChanged(key, rawKey))
          track(rawTarget, "get", key);
        track(rawTarget, "get", rawKey);
      }
      const { has } = getProto(rawTarget);
      const wrap = shallow ? toShallow : readonly ? toReadonly : toReactive;
      if (has.call(rawTarget, key))
        return wrap(target.get(key));
      else if (has.call(rawTarget, rawKey))
        return wrap(target.get(rawKey));
      else if (target !== rawTarget)
        target.get(key);
    },
    get size() {
      const target = this["__v_raw"];
      !readonly && track(/* @__PURE__ */ toRaw(target), "iterate", ITERATE_KEY);
      return target.size;
    },
    has(key) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const rawKey = /* @__PURE__ */ toRaw(key);
      if (!readonly) {
        if (hasChanged(key, rawKey))
          track(rawTarget, "has", key);
        track(rawTarget, "has", rawKey);
      }
      return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
    },
    forEach(callback, thisArg) {
      const observed = this;
      const target = observed["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const wrap = shallow ? toShallow : readonly ? toReadonly : toReactive;
      !readonly && track(rawTarget, "iterate", ITERATE_KEY);
      return target.forEach((value, key) => {
        return callback.call(thisArg, wrap(value), wrap(key), observed);
      });
    }
  };
  extend(instrumentations, readonly ? {
    add: createReadonlyMethod("add"),
    set: createReadonlyMethod("set"),
    delete: createReadonlyMethod("delete"),
    clear: createReadonlyMethod("clear")
  } : {
    add(value) {
      const target = /* @__PURE__ */ toRaw(this);
      const proto = getProto(target);
      const rawValue = /* @__PURE__ */ toRaw(value);
      const valueToAdd = !shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value) ? rawValue : value;
      if (!(proto.has.call(target, valueToAdd) || hasChanged(value, valueToAdd) && proto.has.call(target, value) || hasChanged(rawValue, valueToAdd) && proto.has.call(target, rawValue))) {
        target.add(valueToAdd);
        trigger(target, "add", valueToAdd, valueToAdd);
      }
      return this;
    },
    set(key, value) {
      if (!shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value))
        value = /* @__PURE__ */ toRaw(value);
      const target = /* @__PURE__ */ toRaw(this);
      const { has, get } = getProto(target);
      let hadKey = has.call(target, key);
      if (!hadKey) {
        key = /* @__PURE__ */ toRaw(key);
        hadKey = has.call(target, key);
      } else if (false)
        ;
      const oldValue = get.call(target, key);
      target.set(key, value);
      if (!hadKey)
        trigger(target, "add", key, value);
      else if (hasChanged(value, oldValue))
        trigger(target, "set", key, value, oldValue);
      return this;
    },
    delete(key) {
      const target = /* @__PURE__ */ toRaw(this);
      const { has, get } = getProto(target);
      let hadKey = has.call(target, key);
      if (!hadKey) {
        key = /* @__PURE__ */ toRaw(key);
        hadKey = has.call(target, key);
      } else if (false)
        ;
      const oldValue = get ? get.call(target, key) : undefined;
      const result = target.delete(key);
      if (hadKey)
        trigger(target, "delete", key, undefined, oldValue);
      return result;
    },
    clear() {
      const target = /* @__PURE__ */ toRaw(this);
      const hadItems = target.size !== 0;
      const oldTarget = undefined;
      const result = target.clear();
      if (hadItems)
        trigger(target, "clear", undefined, undefined, oldTarget);
      return result;
    }
  });
  [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((method) => {
    instrumentations[method] = createIterableMethod(method, readonly, shallow);
  });
  return instrumentations;
}
function createInstrumentationGetter(isReadonly, shallow) {
  const instrumentations = createInstrumentations(isReadonly, shallow);
  return (target, key, receiver) => {
    if (key === "__v_isReactive")
      return !isReadonly;
    else if (key === "__v_isReadonly")
      return isReadonly;
    else if (key === "__v_isShallow")
      return shallow;
    else if (key === "__v_raw")
      return target;
    return Reflect.get(hasOwn(instrumentations, key) && key in target ? instrumentations : target, key, receiver);
  };
}
var mutableCollectionHandlers = { get: /* @__PURE__ */ createInstrumentationGetter(false, false) };
var shallowCollectionHandlers = { get: /* @__PURE__ */ createInstrumentationGetter(false, true) };
var readonlyCollectionHandlers = { get: /* @__PURE__ */ createInstrumentationGetter(true, false) };
var shallowReadonlyCollectionHandlers = { get: /* @__PURE__ */ createInstrumentationGetter(true, true) };
var reactiveMap = /* @__PURE__ */ new WeakMap;
var shallowReactiveMap = /* @__PURE__ */ new WeakMap;
var readonlyMap = /* @__PURE__ */ new WeakMap;
var shallowReadonlyMap = /* @__PURE__ */ new WeakMap;
function targetTypeMap(rawType) {
  switch (rawType) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function reactive(target) {
  if (/* @__PURE__ */ isReadonly(target))
    return target;
  return createReactiveObject(target, false, mutableHandlers, mutableCollectionHandlers, reactiveMap);
}
function shallowReactive(target) {
  return createReactiveObject(target, false, shallowReactiveHandlers, shallowCollectionHandlers, shallowReactiveMap);
}
function readonly(target) {
  return createReactiveObject(target, true, readonlyHandlers, readonlyCollectionHandlers, readonlyMap);
}
function shallowReadonly(target) {
  return createReactiveObject(target, true, shallowReadonlyHandlers, shallowReadonlyCollectionHandlers, shallowReadonlyMap);
}
function createReactiveObject(target, isReadonly, baseHandlers, collectionHandlers, proxyMap) {
  if (!isObject(target)) {
    if (false)
      ;
    return target;
  }
  if (target["__v_raw"] && !(isReadonly && target["__v_isReactive"]))
    return target;
  if (target["__v_skip"] || !Object.isExtensible(target))
    return target;
  const existingProxy = proxyMap.get(target);
  if (existingProxy)
    return existingProxy;
  const targetType = targetTypeMap(toRawType(target));
  if (targetType === 0)
    return target;
  const proxy = new Proxy(target, targetType === 2 ? collectionHandlers : baseHandlers);
  proxyMap.set(target, proxy);
  return proxy;
}
function isReactive(value) {
  if (/* @__PURE__ */ isReadonly(value))
    return /* @__PURE__ */ isReactive(value["__v_raw"]);
  return !!(value && value["__v_isReactive"]);
}
function isReadonly(value) {
  return !!(value && value["__v_isReadonly"]);
}
function isShallow(value) {
  return !!(value && value["__v_isShallow"]);
}
function isProxy(value) {
  return value ? !!value["__v_raw"] : false;
}
function toRaw(observed) {
  const raw = observed && observed["__v_raw"];
  return raw ? /* @__PURE__ */ toRaw(raw) : observed;
}
function markRaw(value) {
  if (!hasOwn(value, "__v_skip") && Object.isExtensible(value))
    def(value, "__v_skip", true);
  return value;
}
var toReactive = (value) => isObject(value) ? /* @__PURE__ */ reactive(value) : value;
var toReadonly = (value) => isObject(value) ? /* @__PURE__ */ readonly(value) : value;
function isRef2(r) {
  return r ? r["__v_isRef"] === true : false;
}
function ref(value) {
  return createRef(value, toReactive);
}
function shallowRef(value) {
  return createRef(value);
}
function createRef(rawValue, wrap) {
  if (/* @__PURE__ */ isRef2(rawValue))
    return rawValue;
  return new RefImpl(rawValue, wrap);
}
var RefImpl = class {
  constructor(value, wrap) {
    this.subs = undefined;
    this.subsTail = undefined;
    this.flags = 1;
    this.__v_isRef = true;
    this.__v_isShallow = false;
    this._oldValue = this._rawValue = wrap ? /* @__PURE__ */ toRaw(value) : value;
    this._value = wrap ? wrap(value) : value;
    this._wrap = wrap;
    this["__v_isShallow"] = !wrap;
  }
  get dep() {
    return this;
  }
  get value() {
    trackRef(this);
    if (this.flags & 16 && this.update()) {
      const subs = this.subs;
      if (subs !== undefined)
        shallowPropagate(subs);
    }
    return this._value;
  }
  set value(newValue) {
    const oldValue = this._rawValue;
    const useDirectValue = this["__v_isShallow"] || /* @__PURE__ */ isShallow(newValue) || /* @__PURE__ */ isReadonly(newValue);
    newValue = useDirectValue ? newValue : /* @__PURE__ */ toRaw(newValue);
    if (hasChanged(newValue, oldValue)) {
      this.flags |= 16;
      this._rawValue = newValue;
      this._value = !useDirectValue && this._wrap ? this._wrap(newValue) : newValue;
      const subs = this.subs;
      if (subs !== undefined) {
        if (false)
          ;
        propagate(subs);
        if (false)
          ;
        if (!batchDepth)
          flush();
      }
    }
  }
  update() {
    this.flags &= -17;
    return hasChanged(this._oldValue, this._oldValue = this._rawValue);
  }
};
function triggerRef(ref) {
  const dep = ref.dep;
  if (dep !== undefined && dep.subs !== undefined) {
    if (false)
      ;
    propagate(dep.subs);
    shallowPropagate(dep.subs);
    if (false)
      ;
    if (!batchDepth)
      flush();
  }
}
function trackRef(dep) {
  if (activeSub !== undefined) {
    if (false)
      ;
    link(dep, activeSub);
  }
}
function unref(ref) {
  return /* @__PURE__ */ isRef2(ref) ? ref.value : ref;
}
function toValue(source) {
  return isFunction(source) ? source() : unref(source);
}
var CustomRefImpl = class {
  constructor(factory) {
    this.subs = undefined;
    this.subsTail = undefined;
    this.flags = 0;
    this["__v_isRef"] = true;
    this._value = undefined;
    const { get, set } = factory(() => trackRef(this), () => triggerRef(this));
    this._get = get;
    this._set = set;
  }
  get dep() {
    return this;
  }
  get value() {
    return this._value = this._get();
  }
  set value(newVal) {
    this._set(newVal);
  }
};
function customRef(factory) {
  return new CustomRefImpl(factory);
}
function toRefs(object) {
  const ret = isArray(object) ? new Array(object.length) : {};
  for (const key in object)
    ret[key] = propertyToRef(object, key);
  return ret;
}
var ObjectRefImpl = class {
  constructor(_object, key, _defaultValue) {
    this._object = _object;
    this._defaultValue = _defaultValue;
    this["__v_isRef"] = true;
    this._value = undefined;
    this._key = isSymbol(key) ? key : String(key);
    this._raw = /* @__PURE__ */ toRaw(_object);
    let shallow = true;
    let obj = _object;
    if (!isArray(_object) || isSymbol(this._key) || !isIntegerKey(this._key))
      do
        shallow = !/* @__PURE__ */ isProxy(obj) || /* @__PURE__ */ isShallow(obj);
      while (shallow && (obj = obj["__v_raw"]));
    this._shallow = shallow;
  }
  get value() {
    let val = this._object[this._key];
    if (this._shallow)
      val = unref(val);
    return this._value = val === undefined ? this._defaultValue : val;
  }
  set value(newVal) {
    if (this._shallow && /* @__PURE__ */ isRef2(this._raw[this._key])) {
      const nestedRef = this._object[this._key];
      if (/* @__PURE__ */ isRef2(nestedRef)) {
        nestedRef.value = newVal;
        return;
      }
    }
    this._object[this._key] = newVal;
  }
  get dep() {
    return getDepFromReactive(this._raw, this._key);
  }
};
var GetterRefImpl = class {
  constructor(_getter) {
    this._getter = _getter;
    this["__v_isRef"] = true;
    this["__v_isReadonly"] = true;
    this._value = undefined;
  }
  get value() {
    return this._value = this._getter();
  }
};
function toRef(source, key, defaultValue) {
  if (/* @__PURE__ */ isRef2(source))
    return source;
  else if (isFunction(source))
    return new GetterRefImpl(source);
  else if (isObject(source) && arguments.length > 1)
    return propertyToRef(source, key, defaultValue);
  else
    return /* @__PURE__ */ ref(source);
}
function propertyToRef(source, key, defaultValue) {
  return new ObjectRefImpl(source, key, defaultValue);
}
var ReactiveEffect = class {
  fn() {}
  constructor(fn) {
    this.deps = undefined;
    this.depsTail = undefined;
    this.subs = undefined;
    this.subsTail = undefined;
    this.flags = 18;
    this.cleanups = undefined;
    this.cleanupsLength = 0;
    if (fn !== undefined)
      this.fn = fn;
    if (activeEffectScope)
      link(this, activeEffectScope);
  }
  get active() {
    return !(this.flags & 1024);
  }
  get running() {
    return !!(this.flags & 4);
  }
  pause() {
    this.flags |= 256;
  }
  resume() {
    if ((this.flags &= -257) & 48)
      this.notify();
  }
  notify() {
    if (!(this.flags & 256) && this.dirty)
      this.run();
  }
  run() {
    if (!this.active)
      return this.fn();
    cleanup(this);
    const prevSub = startTracking(this);
    try {
      return this.fn();
    } finally {
      endTracking(this, prevSub);
      const flags = this.flags;
      if ((flags & 136) === 136) {
        this.flags = flags & -9;
        this.notify();
      }
    }
  }
  stop() {
    if (!this.active)
      return;
    this.flags = 1024;
    let dep = this.deps;
    while (dep !== undefined)
      dep = unlink(dep, this);
    const sub = this.subs;
    if (sub !== undefined)
      unlink(sub);
    cleanup(this);
  }
  get dirty() {
    const flags = this.flags;
    if (flags & 16)
      return true;
    if (flags & 32) {
      if (checkDirty(this.deps, this)) {
        if (this.active)
          this.flags |= 16;
        return true;
      } else
        this.flags &= -33;
    }
    return false;
  }
};
if (false)
  ;
function cleanup(sub) {
  const l = sub.cleanupsLength;
  if (l) {
    const cleanups = sub.cleanups;
    for (let i = 0;i < l; i++)
      cleanups[i]();
    sub.cleanupsLength = 0;
  }
}
var activeEffectScope;
var EffectScope = class {
  constructor(detached = false) {
    this.deps = undefined;
    this.depsTail = undefined;
    this.subs = undefined;
    this.subsTail = undefined;
    this.flags = 0;
    this.cleanups = undefined;
    this.cleanupsLength = 0;
    if (!detached && activeEffectScope)
      link(this, activeEffectScope);
  }
  get active() {
    return !(this.flags & 1024);
  }
  pause() {
    if (!(this.flags & 256)) {
      this.flags |= 256;
      for (let link = this.deps;link !== undefined; link = link.nextDep) {
        const dep = link.dep;
        if ("pause" in dep)
          dep.pause();
      }
    }
  }
  resume() {
    const flags = this.flags;
    if (flags & 256) {
      this.flags = flags & -257;
      const deps = [];
      for (let link = this.deps;link !== undefined; link = link.nextDep)
        deps.push(link.dep);
      for (let i = 0;i < deps.length; i++) {
        const dep = deps[i];
        if ("resume" in dep)
          dep.resume();
      }
    }
  }
  run(fn) {
    const prevScope = activeEffectScope;
    try {
      activeEffectScope = this;
      return fn();
    } finally {
      activeEffectScope = prevScope;
    }
  }
  stop() {
    if (!this.active)
      return;
    this.flags = 1024;
    this.reset();
    this.cleanups = undefined;
    const sub = this.subs;
    if (sub !== undefined)
      unlink(sub);
  }
  reset() {
    let dep = this.deps;
    while (dep !== undefined) {
      const node = dep.dep;
      if ("stop" in node) {
        const prev = dep.prevDep;
        node.stop();
        const next = prev !== undefined ? prev.nextDep : this.deps;
        dep = next === dep ? dep.nextDep : next;
      } else
        dep = unlink(dep, this);
    }
    cleanup(this);
  }
};
function effectScope(detached) {
  return new EffectScope(detached);
}
function getCurrentScope() {
  return activeEffectScope;
}
function setCurrentScope(scope) {
  try {
    return activeEffectScope;
  } finally {
    activeEffectScope = scope;
  }
}
function onScopeDispose(fn, failSilently = false) {
  if (activeEffectScope !== undefined) {
    if (activeEffectScope.active)
      (activeEffectScope.cleanups || (activeEffectScope.cleanups = []))[activeEffectScope.cleanupsLength++] = fn;
    else
      fn();
  } else if (false)
    ;
}
var FAILED = 64;
var ComputedRefImpl = class {
  get effect() {
    return this;
  }
  get dep() {
    return this;
  }
  get _dirty() {
    const flags = this.flags;
    if (flags & 16)
      return true;
    if (flags & 32) {
      if (checkDirty(this.deps, this)) {
        this.flags = flags | 16;
        return true;
      } else
        this.flags = flags & -33;
    }
    return false;
  }
  set _dirty(v) {
    if (v)
      this.flags |= 16;
    else
      this.flags &= -49;
  }
  constructor(fn, setter) {
    this.fn = fn;
    this.setter = setter;
    this._value = undefined;
    this.subs = undefined;
    this.subsTail = undefined;
    this.deps = undefined;
    this.depsTail = undefined;
    this.flags = 17;
    this.scope = activeEffectScope;
    this.__v_isRef = true;
    this["__v_isReadonly"] = !setter;
  }
  get value() {
    const flags = this.flags;
    try {
      if (flags & 16 || flags & 32 && checkDirty(this.deps, this)) {
        if (this.update()) {
          const subs = this.subs;
          if (subs !== undefined)
            shallowPropagate(subs);
        }
      } else if (flags & 32)
        this.flags = flags & -33;
    } finally {
      if (activeSub !== undefined) {
        if (false)
          ;
        link(this, activeSub);
      } else if (activeEffectScope !== undefined || this.subs === undefined && this.scope !== undefined) {
        const scope = activeEffectScope || this.scope;
        if (scope.active)
          link(this, scope);
        else if (this.subs === undefined) {
          let dep = this.deps;
          if (dep !== undefined) {
            do
              dep = unlink(dep, this);
            while (dep !== undefined);
            this.flags |= 16;
          }
        }
      }
    }
    return this._value;
  }
  set value(newValue) {
    if (this.setter)
      this.setter(newValue);
    else if (false)
      ;
  }
  update() {
    const prevSub = startTracking(this);
    try {
      const oldValue = this._value;
      const newValue = this.fn(oldValue);
      if (hasChanged(oldValue, newValue) || this.flags & FAILED) {
        this._value = newValue;
        this.flags &= -65;
        return true;
      }
      return false;
    } catch (err) {
      this.flags |= FAILED;
      throw err;
    } finally {
      endTracking(this, prevSub);
    }
  }
};
if (false)
  ;
function computed(getterOrOptions, debugOptions, isSSR = false) {
  let getter;
  let setter;
  if (isFunction(getterOrOptions))
    getter = getterOrOptions;
  else {
    getter = getterOrOptions.get;
    setter = getterOrOptions.set;
  }
  const cRef = new ComputedRefImpl(getter, setter);
  if (false) {}
  return cRef;
}
var INITIAL_WATCHER_VALUE = {};
var activeWatcher = undefined;
function onWatcherCleanup(cleanupFn, failSilently = false, owner = activeWatcher) {
  if (owner) {
    const { call } = owner.options;
    const cleanup = call ? () => call(cleanupFn, 4) : cleanupFn;
    if (owner.cb)
      (owner.cbCleanups || (owner.cbCleanups = [])).push(cleanup);
    else
      (owner.cleanups || (owner.cleanups = []))[owner.cleanupsLength++] = cleanup;
  } else if (false)
    ;
}
var WatcherEffect = class extends ReactiveEffect {
  constructor(source, cb, options = EMPTY_OBJ) {
    const { deep, once, call, onWarn } = options;
    let getter;
    let forceTrigger = false;
    let isMultiSource = false;
    if (/* @__PURE__ */ isRef2(source)) {
      getter = () => source.value;
      forceTrigger = /* @__PURE__ */ isShallow(source);
    } else if (/* @__PURE__ */ isReactive(source)) {
      getter = () => reactiveGetter(source, deep);
      forceTrigger = true;
    } else if (isArray(source)) {
      isMultiSource = true;
      forceTrigger = source.some((s) => /* @__PURE__ */ isReactive(s) || /* @__PURE__ */ isShallow(s));
      getter = () => source.map((s) => {
        if (/* @__PURE__ */ isRef2(s))
          return s.value;
        else if (/* @__PURE__ */ isReactive(s))
          return reactiveGetter(s, deep);
        else if (isFunction(s))
          return call ? call(s, 2) : s();
      });
    } else if (isFunction(source)) {
      if (cb)
        getter = call ? () => call(source, 2) : source;
      else
        getter = () => {
          if (this.cleanupsLength) {
            const prevSub = setActiveSub();
            try {
              cleanup(this);
            } finally {
              setActiveSub(prevSub);
            }
          }
          const currentEffect = activeWatcher;
          activeWatcher = this;
          try {
            return call ? call(source, 3, [this.boundCleanup]) : source(this.boundCleanup);
          } finally {
            activeWatcher = currentEffect;
          }
        };
    } else {
      getter = NOOP;
    }
    if (cb && deep) {
      const baseGetter = getter;
      const depth = deep === true ? Infinity : deep;
      getter = () => traverse(baseGetter(), depth);
    }
    super(getter);
    this.cb = cb;
    this.options = options;
    this.boundCleanup = (fn) => onWatcherCleanup(fn, false, this);
    this.forceTrigger = forceTrigger;
    this.isMultiSource = isMultiSource;
    if (once && cb) {
      const _cb = cb;
      cb = (...args) => {
        try {
          return _cb(...args);
        } finally {
          this.stop();
        }
      };
    }
    this.cb = cb;
    this.oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
    if (false) {}
  }
  cleanupCallback() {
    const cleanups = this.cbCleanups;
    if (cleanups) {
      this.cbCleanups = undefined;
      for (let i = 0, l = cleanups.length;i < l; i++)
        cleanups[i]();
    }
  }
  stop() {
    if (this.active) {
      super.stop();
      this.cleanupCallback();
    }
  }
  run(initialRun = false) {
    const oldValue = this.oldValue;
    const newValue = this.oldValue = super.run();
    if (!this.cb)
      return;
    const { immediate, deep, call } = this.options;
    if (initialRun && !immediate)
      return;
    if (initialRun || deep || this.forceTrigger || (this.isMultiSource ? newValue.some((v, i) => hasChanged(v, oldValue[i])) : hasChanged(newValue, oldValue))) {
      const currentWatcher = activeWatcher;
      const prevSub = setActiveSub();
      try {
        this.cleanupCallback();
        activeWatcher = this;
        const args = [
          newValue,
          oldValue === INITIAL_WATCHER_VALUE ? undefined : this.isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
          this.boundCleanup
        ];
        call ? call(this.cb, 3, args) : this.cb(...args);
      } finally {
        activeWatcher = currentWatcher;
        setActiveSub(prevSub);
      }
    }
  }
};
function reactiveGetter(source, deep) {
  if (deep)
    return source;
  if (/* @__PURE__ */ isShallow(source) || deep === false || deep === 0)
    return traverse(source, 1);
  return traverse(source);
}
function watch(source, cb, options = EMPTY_OBJ) {
  const effect = new WatcherEffect(source, cb, options);
  effect.run(true);
  const stop = effect.stop.bind(effect);
  stop.pause = effect.pause.bind(effect);
  stop.resume = effect.resume.bind(effect);
  stop.stop = stop;
  return stop;
}
function traverse(value, depth = Infinity, seen) {
  if (depth <= 0 || !isObject(value) || value["__v_skip"])
    return value;
  seen = seen || /* @__PURE__ */ new Map;
  if ((seen.get(value) || 0) >= depth)
    return value;
  seen.set(value, depth);
  depth--;
  if (/* @__PURE__ */ isRef2(value))
    traverse(value.value, depth, seen);
  else if (isArray(value))
    for (let i = 0;i < value.length; i++)
      traverse(value[i], depth, seen);
  else if (isSet(value) || isMap(value))
    value.forEach((v) => {
      traverse(v, depth, seen);
    });
  else if (isPlainObject(value)) {
    for (const key in value)
      traverse(value[key], depth, seen);
    for (const key of Object.getOwnPropertySymbols(value))
      if (Object.prototype.propertyIsEnumerable.call(value, key))
        traverse(value[key], depth, seen);
  }
  return value;
}

// node_modules/.bun/@vue+runtime-core@3.6.0-rc.17/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function callWithErrorHandling(fn, instance, type, args) {
  try {
    return args ? fn(...args) : fn();
  } catch (err) {
    handleError(err, instance, type);
  }
}
var NO_ERROR = {};
var rethrownError = NO_ERROR;
function callWithErrorHandlingOnce(fn, instance, type, args) {
  rethrownError = NO_ERROR;
  try {
    return args ? fn(...args) : fn();
  } catch (err) {
    if (err === rethrownError)
      throw err;
    handleError(err, instance, type);
  }
}
function callWithAsyncErrorHandling(fn, instance, type, args) {
  if (isFunction(fn)) {
    const res = callWithErrorHandling(fn, instance, type, args);
    if (res && isPromise(res))
      res.catch((err) => {
        handleError(err, instance, type, undefined, true);
      });
    return res;
  }
  if (isArray(fn)) {
    const values = [];
    for (let i = 0;i < fn.length; i++)
      values.push(callWithAsyncErrorHandling(fn[i], instance, type, args));
    return values;
  } else if (false)
    ;
}
function handleError(err, instance, type, throwInDev = true, isAsyncError = false) {
  const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
  if (instance) {
    let cur = instance.parent;
    const exposedInstance = instance.proxy || instance;
    const errorInfo = `https://vuejs.org/error-reference/#runtime-${type}`;
    while (cur) {
      const errorCapturedHooks = cur.ec;
      if (errorCapturedHooks && !cur.isUnmounted && (!isAsyncError || cur.scope.active)) {
        for (let i = 0;i < errorCapturedHooks.length; i++)
          if (errorCapturedHooks[i](err, exposedInstance, errorInfo) === false)
            return;
      }
      cur = cur.parent;
    }
    if (errorHandler) {
      const prevSub = setActiveSub();
      callWithErrorHandling(errorHandler, null, 10, [
        err,
        exposedInstance,
        errorInfo
      ]);
      setActiveSub(prevSub);
      return;
    }
  }
  logError(err, type, instance, throwInDev, throwUnhandledErrorInProduction);
}
function logError(err, type, instance, throwInDev = true, throwInProd = false) {
  if (false) {} else if (throwInProd)
    throw rethrownError = err;
  else
    console.error(err);
}
var jobs = [];
var postJobs = [];
var activePostJobs = null;
var currentFlushPromise = null;
var jobsLength = 0;
var flushIndex = 0;
var postFlushIndex = 0;
var resolvedPromise = /* @__PURE__ */ Promise.resolve();
function nextTick(fn) {
  const p = currentFlushPromise || resolvedPromise;
  return fn ? p.then(this ? fn.bind(this) : fn) : p;
}
function findInsertionIndex(order, subOrder, queue, start, end) {
  while (start < end) {
    const middle = start + end >>> 1;
    if (sortsAtOrAfter(order, subOrder, queue[middle]))
      start = middle + 1;
    else
      end = middle;
  }
  return start;
}
function sortsAtOrAfter(order, subOrder, job) {
  const jobOrder = job.order;
  return order > jobOrder || order === jobOrder && subOrder >= (job.subOrder || 0);
}
function queueJob(job, id, isPre = false, subOrder = 0) {
  if (queueJobWorker(job, id === undefined ? isPre ? -2 : Infinity : isPre ? id * 2 : id * 2 + 1, jobs, jobsLength, flushIndex, subOrder)) {
    jobsLength++;
    queueFlush();
  }
}
function queueJobWorker(job, order, queue, length, flushIndex, subOrder = 0) {
  const flags = job.flags;
  if (!(flags & 1)) {
    job.flags = flags | 1;
    job.order = order;
    if (subOrder)
      job.subOrder = subOrder;
    if (flushIndex === length || sortsAtOrAfter(order, subOrder, queue[length - 1]))
      queue[length] = job;
    else
      queue.splice(findInsertionIndex(order, subOrder, queue, flushIndex, length), 0, job);
    return true;
  }
  return false;
}
var doFlushJobs = () => {
  try {
    flushJobs();
  } catch (e) {
    currentFlushPromise = null;
    if (jobsLength || postJobs.length)
      queueFlush();
    throw e;
  }
};
function queueFlush() {
  if (!currentFlushPromise)
    currentFlushPromise = resolvedPromise.then(doFlushJobs);
}
function queuePostFlushCb(jobs, id = Infinity) {
  if (!isArray(jobs)) {
    if (activePostJobs && id === -1)
      activePostJobs.splice(postFlushIndex, 0, jobs);
    else
      queueJobWorker(jobs, id, postJobs, postJobs.length, 0);
  } else
    for (let i = 0;i < jobs.length; i++)
      queueJobWorker(jobs[i], id, postJobs, postJobs.length, 0);
  queueFlush();
}
function flushPreFlushCbs(instance, minUid, seen) {
  if (false)
    ;
  for (let i = flushIndex;i < jobsLength; i++) {
    const cb = jobs[i];
    if (cb.order & 1 || cb.order === Infinity)
      continue;
    if (instance && cb.order !== instance.uid * 2 || minUid !== undefined && !(cb.order >= minUid * 2))
      continue;
    if (false)
      ;
    jobs.splice(i, 1);
    i = instance ? i - 1 : flushIndex - 1;
    jobsLength--;
    if (cb.flags & 2)
      cb.flags &= -2;
    try {
      cb();
    } finally {
      if (!(cb.flags & 2))
        cb.flags &= -2;
    }
  }
}
function flushPostFlushCbs(seen, skip, minUid = 0) {
  if (postJobs.length) {
    let cbs = postJobs;
    if (skip) {
      cbs = [];
      let kept = 0;
      for (let i = 0;i < postJobs.length; i++) {
        const cb = postJobs[i];
        if (cb.i !== undefined ? !cb.i || cb.i.uid < minUid : skip.has(cb))
          postJobs[kept++] = cb;
        else
          cbs.push(cb);
      }
      postJobs.length = kept;
    } else
      postJobs = [];
    if (activePostJobs) {
      for (let i = 0;i < cbs.length; i++)
        activePostJobs.push(cbs[i]);
      return;
    }
    activePostJobs = cbs;
    if (false)
      ;
    try {
      while (postFlushIndex < activePostJobs.length) {
        const cb = activePostJobs[postFlushIndex++];
        if (false)
          ;
        if (cb.flags & 2)
          cb.flags &= -2;
        if (!(cb.flags & 4))
          try {
            cb();
          } finally {
            if (!(cb.flags & 2))
              cb.flags &= -2;
          }
      }
    } finally {
      while (postFlushIndex < activePostJobs.length)
        activePostJobs[postFlushIndex++].flags &= -2;
      activePostJobs = null;
      postFlushIndex = 0;
    }
  }
}
var isFlushing = false;
function flushOnAppMount(fn, minUid) {
  if (isFlushing) {
    fn();
    return;
  }
  const queued = minUid === undefined ? undefined : new Set(postJobs);
  fn();
  isFlushing = true;
  try {
    flushPreFlushCbs(undefined, minUid);
    flushPostFlushCbs(undefined, queued, minUid);
  } finally {
    isFlushing = false;
  }
}
function flushJobs(seen) {
  if (false)
    ;
  try {
    while (flushIndex < jobsLength) {
      const job = jobs[flushIndex];
      jobs[flushIndex++] = undefined;
      if (!(job.flags & 4)) {
        if (false)
          ;
        if (job.flags & 2)
          job.flags &= -2;
        try {
          job();
        } catch (err) {
          handleError(err, job.i, job.i ? 15 : 14);
        } finally {
          if (!(job.flags & 2))
            job.flags &= -2;
        }
      }
    }
  } finally {
    while (flushIndex < jobsLength) {
      jobs[flushIndex].flags &= -2;
      jobs[flushIndex++] = undefined;
    }
    flushIndex = 0;
    jobsLength = 0;
    jobs.length = 0;
    flushPostFlushCbs(seen);
    if (jobsLength || postJobs.length)
      flushJobs(seen);
    else
      currentFlushPromise = null;
  }
}
var isHmrUpdating = false;
if (false)
  ;
var currentRenderingInstance = null;
var currentScopeId = null;
function invokeDirectiveHook(vnode, prevVNode, instance, name) {
  let hookVNode = vnode;
  if (name === "beforeMount")
    vnode._mount = vnode;
  else if (name === "beforeUpdate") {
    const mount = prevVNode && prevVNode._mount;
    if (mount) {
      mount._latest = vnode;
      vnode._mount = mount;
    }
  } else if (name === "mounted") {
    const latest = vnode._latest;
    vnode._mount = vnode._latest = undefined;
    if (latest) {
      hookVNode = latest;
      latest._mount = undefined;
    }
  }
  const bindings = hookVNode.dirs;
  const oldBindings = prevVNode && prevVNode.dirs;
  for (let i = 0;i < bindings.length; i++) {
    let binding = bindings[i];
    if (oldBindings)
      binding.oldValue = oldBindings[i].value;
    else if (name === "mounted" && binding.oldValue !== undefined)
      binding = extend({}, binding, { oldValue: undefined });
    let hook = binding.dir[name];
    if (hook) {
      const prevSub = setActiveSub();
      callWithAsyncErrorHandling(hook, instance, 8, [
        vnode.el,
        binding,
        hookVNode,
        prevVNode
      ]);
      setActiveSub(prevSub);
    }
  }
}
function provide(key, value) {
  if (false) {}
  if (currentInstance) {
    let provides = currentInstance.provides;
    const parentProvides = currentInstance.parent && currentInstance.parent.provides;
    if (parentProvides === provides)
      provides = currentInstance.provides = Object.create(parentProvides);
    provides[key] = value;
  }
}
function inject(key, defaultValue, treatDefaultAsFactory = false) {
  const instance = getCurrentGenericInstance();
  if (instance || currentApp) {
    let provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null || instance.ce ? instance.appContext && instance.appContext.provides : instance.parent.provides : undefined;
    if (provides && key in provides)
      return provides[key];
    else if (arguments.length > 1)
      return treatDefaultAsFactory && isFunction(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
    else if (false)
      ;
  } else if (false)
    ;
}
function hasInjectionContext() {
  return !!(currentApp || getCurrentGenericInstance());
}
var ssrContextKey = Symbol.for("v-scx");
var useSSRContext = () => {
  {
    const ctx = inject(ssrContextKey);
    if (!ctx)
      ;
    return ctx;
  }
};
function watchEffect(effect, options) {
  return doWatch(effect, null, options);
}
function watch2(source, cb, options) {
  if (false)
    ;
  return doWatch(source, cb, options);
}
var RenderWatcherEffect = class extends WatcherEffect {
  constructor(instance, source, cb, options, flush) {
    super(source, cb, options);
    this.flush = flush;
    const job = () => {
      if (this.dirty)
        this.run();
    };
    if (cb) {
      this.flags |= 128;
      job.flags |= 2;
    }
    job.i = instance;
    this.job = job;
    if (instance && getCurrentScope() !== instance.scope)
      instance.scope.run(() => {
        (this.ownerScope = new EffectScope).run(() => onScopeDispose(() => Promise.resolve().then(() => job.i = null)));
      });
  }
  stop() {
    super.stop();
    if (this.ownerScope)
      this.ownerScope.stop();
  }
  notify() {
    if (!(this.flags & 256)) {
      const flush = this.flush;
      const job = this.job;
      if (flush === "post")
        queuePostRenderEffect(job, undefined, job.i ? job.i.suspense : null);
      else if (flush === "pre")
        queueJob(job, job.i ? job.i.uid : undefined, true);
      else
        job();
    }
  }
};
function doWatch(source, cb, options = EMPTY_OBJ) {
  const { immediate, deep, flush = "pre", once } = options;
  if (false) {}
  const baseWatchOptions = extend({}, options);
  if (false)
    ;
  const runsImmediately = cb && immediate || !cb && flush !== "post";
  let ssrCleanup;
  if (isInSSRComponentSetup) {
    if (flush === "sync") {
      const ctx = useSSRContext();
      ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
    } else if (!runsImmediately) {
      const watchStopHandle = () => {};
      watchStopHandle.stop = NOOP;
      watchStopHandle.resume = NOOP;
      watchStopHandle.pause = NOOP;
      return watchStopHandle;
    }
  }
  const instance = currentInstance;
  baseWatchOptions.call = (fn, type, args) => callWithAsyncErrorHandling(fn, effect.job.i, type, args);
  const effect = new RenderWatcherEffect(instance, source, cb, baseWatchOptions, flush);
  if (cb)
    effect.run(true);
  else if (flush === "post")
    queuePostRenderEffect(effect.job, undefined, instance && instance.suspense);
  else
    effect.run(true);
  const stop = effect.stop.bind(effect);
  stop.pause = effect.pause.bind(effect);
  stop.resume = effect.resume.bind(effect);
  stop.stop = stop;
  if (isInSSRComponentSetup) {
    if (ssrCleanup)
      ssrCleanup.push(stop);
    else if (runsImmediately)
      stop();
  }
  return stop;
}
var isVaporInteropEnabled = false;
var TeleportEndKey = Symbol("_vte");
var isTeleport = (type) => type.__isTeleport;
var leaveCbKey = Symbol("_leaveCb");
var enterCbKey = Symbol("_enterCb");
function useTransitionState() {
  const state = {
    isMounted: false,
    isLeaving: false,
    isUnmounting: false,
    leavingNodes: /* @__PURE__ */ new Map
  };
  onMounted(() => {
    state.isMounted = true;
  });
  onBeforeUnmount(() => {
    state.isUnmounting = true;
  });
  return state;
}
var TransitionHookValidator = [Function, Array];
var BaseTransitionPropsValidators = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  onBeforeEnter: TransitionHookValidator,
  onEnter: TransitionHookValidator,
  onAfterEnter: TransitionHookValidator,
  onEnterCancelled: TransitionHookValidator,
  onBeforeLeave: TransitionHookValidator,
  onLeave: TransitionHookValidator,
  onAfterLeave: TransitionHookValidator,
  onLeaveCancelled: TransitionHookValidator,
  onBeforeAppear: TransitionHookValidator,
  onAppear: TransitionHookValidator,
  onAfterAppear: TransitionHookValidator,
  onAppearCancelled: TransitionHookValidator
};
var isTransitionEnabled = false;
function withTransitionEnabled(value) {
  isTransitionEnabled = true;
  return value;
}
function findNonCommentChild(children) {
  let child = children[0];
  if (children.length > 1) {
    let hasFound = false;
    for (const c of children)
      if (c.type !== Comment2) {
        if (false) {}
        child = c;
        hasFound = true;
        if (true)
          break;
      }
  }
  return child;
}
function getLeavingNodesForType(state, vnode) {
  const { leavingNodes } = state;
  let leavingVNodesCache = leavingNodes.get(vnode.type);
  if (!leavingVNodesCache) {
    leavingVNodesCache = Object.create(null);
    leavingNodes.set(vnode.type, leavingVNodesCache);
  }
  return leavingVNodesCache;
}
function resolveTransitionHooks(vnode, props, state, instance) {
  const key = String(vnode.key);
  const leavingVNodesCache = getLeavingNodesForType(state, vnode);
  const hooks = baseResolveTransitionHooks({
    setLeavingNodeCache: () => {
      leavingVNodesCache[key] = vnode;
    },
    unsetLeavingNodeCache: () => {
      if (leavingVNodesCache[key] === vnode)
        delete leavingVNodesCache[key];
    },
    earlyRemove: () => {
      const leavingVNode = leavingVNodesCache[key];
      if (leavingVNode && isSameVNodeType(vnode, leavingVNode)) {
        let leavingCb = leavingVNode.el[leaveCbKey];
        if (!leavingCb) {
          const leavingRoot = getTransitionRoot(leavingVNode);
          leavingCb = leavingRoot && leavingRoot.el[leaveCbKey];
        }
        if (leavingCb)
          leavingCb();
      }
    },
    cloneHooks: (vnode) => {
      return resolveTransitionHooks(vnode, props, state, instance);
    }
  }, props, state, instance);
  if (isVaporInteropEnabled && vnode.type === VaporSlot)
    extend(hooks, {
      __vapor: true,
      props,
      state,
      instance
    });
  return hooks;
}
function baseResolveTransitionHooks(context, props, state, instance) {
  const { setLeavingNodeCache, unsetLeavingNodeCache, earlyRemove, cloneHooks } = context;
  const { appear, mode, persisted = false, onBeforeEnter, onEnter, onAfterEnter, onEnterCancelled, onBeforeLeave, onLeave, onAfterLeave, onLeaveCancelled, onBeforeAppear, onAppear, onAfterAppear, onAppearCancelled } = props;
  const callHook = (hook, args) => {
    hook && callWithAsyncErrorHandling(hook, instance, 9, args);
  };
  const callAsyncHook = (hook, args) => {
    const done = args[1];
    callHook(hook, args);
    if (isArray(hook)) {
      if (hook.every((hook) => hook.length <= 1))
        done();
    } else if (hook.length <= 1)
      done();
  };
  const hooks = {
    mode,
    persisted,
    beforeEnter(el) {
      let hook = onBeforeEnter;
      if (!state.isMounted) {
        if (appear)
          hook = onBeforeAppear || onBeforeEnter;
        else
          return;
      }
      if (el[leaveCbKey])
        el[leaveCbKey](true);
      earlyRemove();
      callHook(hook, [el]);
    },
    enter(el) {
      if (!isHmrUpdating && el[leaveCbKey]) {
        if (hooks.delayedLeave)
          hooks.delayedLeave();
        return;
      }
      let hook = onEnter;
      let afterHook = onAfterEnter;
      let cancelHook = onEnterCancelled;
      if (!state.isMounted) {
        if (appear) {
          hook = onAppear || onEnter;
          afterHook = onAfterAppear || onAfterEnter;
          cancelHook = onAppearCancelled || onEnterCancelled;
        } else
          return;
      }
      let called = false;
      el[enterCbKey] = (cancelled) => {
        if (called)
          return;
        called = true;
        if (cancelled)
          callHook(cancelHook, [el]);
        else
          callHook(afterHook, [el]);
        if (hooks.delayedLeave)
          hooks.delayedLeave();
        el[enterCbKey] = undefined;
      };
      const done = el[enterCbKey].bind(null, false);
      if (hook)
        callAsyncHook(hook, [el, done]);
      else
        done();
    },
    leave(el, remove) {
      if (el[enterCbKey])
        el[enterCbKey](true);
      if (state.isUnmounting)
        return remove();
      callHook(onBeforeLeave, [el]);
      let called = false;
      el[leaveCbKey] = (cancelled) => {
        if (called)
          return;
        called = true;
        remove();
        if (cancelled)
          callHook(onLeaveCancelled, [el]);
        else
          callHook(onAfterLeave, [el]);
        el[leaveCbKey] = undefined;
        unsetLeavingNodeCache(el);
      };
      setLeavingNodeCache(el);
      const done = el[leaveCbKey].bind(null, false);
      if (onLeave)
        callAsyncHook(onLeave, [el, done]);
      else
        done();
    },
    clone(node) {
      if (!cloneHooks)
        return hooks;
      const cloned = cloneHooks(node);
      cloned.afterLeave = () => {
        if (hooks.afterLeave)
          hooks.afterLeave();
      };
      cloned.delayLeave = (el, earlyRemove, delayedLeave) => {
        if (hooks.delayLeave)
          hooks.delayLeave(el, earlyRemove, delayedLeave);
        else
          delayedLeave();
      };
      cloned.delayedLeave = () => {
        if (hooks.delayedLeave)
          hooks.delayedLeave();
      };
      return cloned;
    }
  };
  return hooks;
}
function getInnerChild$1(vnode) {
  if (!isKeepAlive(vnode)) {
    if (isTeleport(vnode.type) && vnode.children)
      return findNonCommentChild(vnode.children);
    return vnode;
  }
  if (vnode.component)
    return vnode.component.subTree;
  const { shapeFlag, children } = vnode;
  if (children) {
    if (shapeFlag & 16)
      return children[0];
    if (shapeFlag & 32 && isFunction(children.default))
      return children.default();
  }
}
function setTransitionHooks(vnode, hooks) {
  if (vnode.shapeFlag & 6 && vnode.component) {
    vnode.transition = hooks;
    if (isVaporInteropEnabled && isVaporComponent(vnode.type))
      getVaporInterface(vnode.component, vnode).setTransitionHooks(vnode.component, hooks);
    else {
      const subTree = vnode.component.subTree;
      return setTransitionHooks(isTeleport(subTree.type) ? getInnerChild$1(subTree) || subTree : subTree, hooks);
    }
  } else if (vnode.shapeFlag & 128) {
    const suspense = vnode.suspense;
    if (suspense) {
      const branch = suspense.isHydrating ? suspense.pendingBranch : suspense.activeBranch;
      if (branch)
        return setTransitionHooks(branch, hooks.clone(branch));
    } else {
      vnode.ssContent.transition = hooks.clone(vnode.ssContent);
      vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
    }
  } else {
    vnode.transition = hooks;
    if (vnode.type === Fragment && isArray(vnode.children)) {
      const child = filterSingleRoot(vnode.children, false);
      if (child)
        setTransitionHooks(child, hooks);
    }
  }
  return hooks;
}
function getTransitionRawChildren(children, keepComment = false, parentKey) {
  let ret = [];
  let keyedFragmentCount = 0;
  for (let i = 0;i < children.length; i++) {
    let child = children[i];
    const key = parentKey == null ? child.key : String(parentKey) + String(child.key != null ? child.key : i);
    if (child.type === Fragment) {
      if (child.patchFlag & 128)
        keyedFragmentCount++;
      ret = ret.concat(getTransitionRawChildren(child.children, keepComment, key));
    } else if (keepComment || child.type !== Comment2)
      ret.push(key != null ? cloneVNode(child, { key }) : child);
  }
  if (keyedFragmentCount > 1)
    for (let i = 0;i < ret.length; i++)
      ret[i].patchFlag = -2;
  return ret;
}
function getTransitionRoot(vnode) {
  if (vnode.component && (!isVaporInteropEnabled || !isVaporComponent(vnode.type)))
    return getTransitionRoot(vnode.component.subTree);
  if (vnode.type === Fragment) {
    const child = isArray(vnode.children) && filterSingleRoot(vnode.children, false);
    return child ? getTransitionRoot(child) : undefined;
  }
  if (vnode.type !== Comment2)
    return vnode;
}
function defineComponent(options, extraOptions) {
  return isFunction(options) ? /* @__PURE__ */ (() => extend({ name: options.name }, extraOptions, { setup: options }))() : options;
}
function markAsyncBoundary(instance) {
  instance.ids = [
    instance.ids[0] + instance.ids[2]++ + "-",
    0,
    0
  ];
}
var isHydratingEnabled = false;
var isHydrating = false;
var hasLoggedMismatchError = false;
var logMismatchError = () => {
  if (hasLoggedMismatchError)
    return;
  console.error("Hydration completed but contains mismatches.");
  hasLoggedMismatchError = true;
};
var isComment = (node) => node.nodeType === 8;
function collectHydrationElements(node, roots) {
  let depth = 0;
  while (node) {
    if (node.nodeType === 1)
      roots.push(node);
    else if (isComment(node)) {
      const data = node.data;
      if (isHydrationRangeStart(data))
        depth++;
      else if (data === "]")
        depth--;
    }
    if (depth < 1)
      break;
    node = node.nextSibling;
  }
}
var resourceProps = /* @__PURE__ */ new Set([
  "src",
  "srcset",
  "href",
  "poster"
]);
function isUnchangedResourceProp(el, key, clientValue) {
  if (!resourceProps.has(key))
    return false;
  return el.getAttribute(key) === (clientValue == null ? null : `${clientValue}`);
}
var allowMismatchAttr = "data-allow-mismatch";
var MismatchTypeString = {
  [0]: "text",
  [1]: "children",
  [2]: "class",
  [3]: "style",
  [4]: "attribute"
};
function isMismatchAllowed(el, allowedType) {
  if (allowedType === 0 || allowedType === 1)
    while (el && !el.hasAttribute(allowMismatchAttr))
      el = el.parentElement;
  return isMismatchAllowedByAttr(el && el.getAttribute(allowMismatchAttr), allowedType);
}
function isMismatchAllowedByAttr(allowedAttr, allowedType) {
  if (allowedAttr == null)
    return false;
  else if (allowedAttr === "")
    return true;
  else {
    const list = allowedAttr.split(",");
    if (allowedType === 0 && list.includes("children"))
      return true;
    return list.includes(MismatchTypeString[allowedType]);
  }
}
var isAsyncWrapper = (i) => !!i.type.__asyncLoader;
var isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
function injectHook(type, hook, target = currentInstance, prepend = false) {
  if (target) {
    const hooks = target[type] || (target[type] = []);
    const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
      const prevSub = setActiveSub();
      const prev = setCurrentInstance(target);
      try {
        return callWithAsyncErrorHandling(hook, target, type, args);
      } finally {
        restoreCurrentInstance(prev);
        setActiveSub(prevSub);
      }
    });
    if (prepend)
      hooks.unshift(wrappedHook);
    else
      hooks.push(wrappedHook);
    return wrappedHook;
  } else if (false)
    ;
}
var createHook = (lifecycle) => (hook, target = currentInstance) => {
  if (!isInSSRComponentSetup || lifecycle === "sp")
    injectHook(lifecycle, (...args) => hook(...args), target);
};
var onBeforeMount = /* @__PURE__ */ createHook("bm");
var onMounted = /* @__PURE__ */ createHook("m");
var onBeforeUpdate = /* @__PURE__ */ createHook("bu");
var onUpdated = /* @__PURE__ */ createHook("u");
var onBeforeUnmount = /* @__PURE__ */ createHook("bum");
var onUnmounted = /* @__PURE__ */ createHook("um");
var NULL_DYNAMIC_COMPONENT = Symbol.for("v-ndc");
var rawVaporSlotKey = Symbol(`rawVaporSlot`);
if (false)
  ;
function createAppContext() {
  return {
    app: null,
    config: {
      isNativeTag: NO,
      performance: false,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: undefined,
      warnHandler: undefined,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap,
    propsCache: /* @__PURE__ */ new WeakMap,
    emitsCache: /* @__PURE__ */ new WeakMap
  };
}
var uid$1 = 0;
function createAppAPI(mount, unmount, getPublicInstance, render) {
  return function createApp(rootComponent, rootProps = null) {
    if (!isFunction(rootComponent))
      rootComponent = extend({}, rootComponent);
    if (rootProps != null && !isObject(rootProps)) {
      rootProps = null;
    }
    const context = createAppContext();
    const installedPlugins = /* @__PURE__ */ new WeakSet;
    const pluginCleanupFns = [];
    let isMounted = false;
    const app = context.app = {
      _uid: uid$1++,
      _component: rootComponent,
      _props: rootProps,
      _container: null,
      _context: context,
      _instance: null,
      version,
      get config() {
        return context.config;
      },
      set config(v) {
        if (false)
          ;
      },
      use(plugin, ...options) {
        if (installedPlugins.has(plugin))
          ;
        else if (plugin && isFunction(plugin.install)) {
          installedPlugins.add(plugin);
          plugin.install(app, ...options);
        } else if (isFunction(plugin)) {
          installedPlugins.add(plugin);
          plugin(app, ...options);
        } else if (false)
          ;
        return app;
      },
      mixin(mixin) {
        if (false) {} else if (false)
          ;
        return app;
      },
      component(name, component) {
        if (false)
          ;
        if (!component)
          return context.components[name];
        if (false)
          ;
        context.components[name] = component;
        return app;
      },
      directive(name, directive) {
        if (false)
          ;
        if (!directive)
          return context.directives[name];
        if (false)
          ;
        context.directives[name] = directive;
        return app;
      },
      mount(rootContainer, isHydrate, namespace) {
        if (!isMounted) {
          if (false)
            ;
          const instance = mount(app, rootContainer, isHydrate, namespace);
          if (false) {}
          isMounted = true;
          app._container = rootContainer;
          rootContainer.__vue_app__ = app;
          return getPublicInstance(instance);
        } else if (false)
          ;
      },
      onUnmount(cleanupFn) {
        if (false)
          ;
        pluginCleanupFns.push(cleanupFn);
      },
      unmount() {
        if (isMounted) {
          callWithAsyncErrorHandling(pluginCleanupFns, app._instance, 16);
          unmount(app);
          if (false) {}
          delete app._container.__vue_app__;
        } else if (false)
          ;
      },
      provide(key, value) {
        if (false) {}
        context.provides[key] = value;
        return app;
      },
      runWithContext(fn) {
        const lastApp = currentApp;
        currentApp = app;
        try {
          return fn();
        } finally {
          currentApp = lastApp;
        }
      }
    };
    return app;
  };
}
var currentApp = null;
var getModelModifiers = (props, modelName, getter) => {
  return getter(props, getModifierPropName(modelName)) || getter(props, `${camelize(modelName)}Modifiers`) || getter(props, `${hyphenate(modelName)}Modifiers`);
};
function baseEmit(instance, props, getter, event, ...rawArgs) {
  if (instance.isUnmounted)
    return;
  if (false) {}
  let args = rawArgs;
  const isModelListener = event.startsWith("update:");
  const modifiers = isModelListener && getModelModifiers(props, event.slice(7), getter);
  if (modifiers) {
    if (modifiers.trim)
      args = rawArgs.map((a) => isString(a) ? a.trim() : a);
    if (modifiers.number)
      args = args.map(looseToNumber);
  }
  if (false)
    ;
  if (false) {}
  let handlerName;
  let handler = getter(props, handlerName = toHandlerKey(event)) || getter(props, handlerName = toHandlerKey(camelize(event)));
  if (!handler && isModelListener)
    handler = getter(props, handlerName = toHandlerKey(hyphenate(event)));
  if (handler)
    callWithAsyncErrorHandling(handler, instance, 6, args);
  const onceHandler = getter(props, handlerName + `Once`);
  if (onceHandler) {
    if (!instance.emitted)
      instance.emitted = {};
    else if (instance.emitted[handlerName])
      return;
    instance.emitted[handlerName] = true;
    callWithAsyncErrorHandling(onceHandler, instance, 6, args);
  }
}
function defaultPropGetter(props, key) {
  return props[key];
}
function isEmitListener(options, key) {
  if (!options || !isOn(key))
    return false;
  key = key.slice(2);
  key = key === "Once" ? key : key.replace(/Once$/, "");
  return hasOwn(options, key[0].toLowerCase() + key.slice(1)) || hasOwn(options, hyphenate(key)) || hasOwn(options, key);
}
function filterSingleRoot(children, recurse = true) {
  let singleRoot;
  for (let i = 0;i < children.length; i++) {
    const child = children[i];
    if (isVNode(child)) {
      if (child.type !== Comment2 || child.children === "v-if") {
        if (singleRoot)
          return;
        else {
          singleRoot = child;
          if (false)
            ;
        }
      }
    } else
      return;
  }
  return singleRoot;
}
var isFunctionalFallthroughKey = (key) => key === "class" || key === "style" || isOn(key);
var getFunctionalFallthrough = (attrs) => {
  let res;
  for (const key in attrs)
    if (isFunctionalFallthroughKey(key))
      (res || (res = {}))[key] = attrs[key];
  return res;
};
var filterModelListeners = (attrs, props) => {
  const res = {};
  for (const key in attrs)
    if (!isModelListener(key) || !(key.slice(9) in props))
      res[key] = attrs[key];
  return res;
};
function updateHOCHostEl({ vnode, parent, suspense }, el) {
  while (parent && !parent.vapor) {
    const root = parent.subTree;
    if (root.suspense && root.suspense.activeBranch === vnode) {
      root.suspense.vnode.el = root.el = el;
      vnode = root;
    }
    if (root === vnode) {
      (vnode = parent.vnode).el = el;
      if (isVaporInteropEnabled && vnode.iu)
        queuePostRenderEffect(vnode.iu, undefined, parent.suspense);
      parent = parent.parent;
    } else
      break;
  }
  if (suspense && suspense.activeBranch === vnode)
    suspense.vnode.el = el;
}
var internalObjectProto = {};
var isInternalObject = (obj) => Object.getPrototypeOf(obj) === internalObjectProto;
function resolvePropValue(options, key, value, instance, resolveDefault, isAbsent = false) {
  const opt = options[key];
  if (opt != null) {
    const hasDefault = hasOwn(opt, "default");
    if (hasDefault && value === undefined) {
      const defaultValue = opt.default;
      if (opt.type !== Function && !opt.skipFactory && isFunction(defaultValue)) {
        const cachedDefaults = instance.propsDefaults || (instance.propsDefaults = {});
        if (hasOwn(cachedDefaults, key))
          value = cachedDefaults[key];
        else
          value = cachedDefaults[key] = resolveDefault(defaultValue, instance, key);
      } else
        value = defaultValue;
      if (instance.ce)
        instance.ce._setProp(key, value);
    }
    if (opt[0]) {
      if (isAbsent && !hasDefault)
        value = false;
      else if (opt[1] && (value === "" || value === hyphenate(key)))
        value = true;
    }
  }
  return value;
}
function baseNormalizePropsOptions(raw, normalized, needCastKeys) {
  if (isArray(raw))
    for (let i = 0;i < raw.length; i++) {
      if (false)
        ;
      const normalizedKey = camelize(raw[i]);
      if (validatePropName(normalizedKey))
        normalized[normalizedKey] = EMPTY_OBJ;
    }
  else if (raw) {
    if (false)
      ;
    for (const key in raw) {
      const normalizedKey = camelize(key);
      if (validatePropName(normalizedKey)) {
        const opt = raw[key];
        const prop = normalized[normalizedKey] = isArray(opt) || isFunction(opt) ? { type: opt } : extend({}, opt);
        const propType = prop.type;
        let shouldCast = false;
        let shouldCastTrue = true;
        if (isArray(propType))
          for (let index = 0;index < propType.length; ++index) {
            const type = propType[index];
            const typeName = isFunction(type) && type.name;
            if (typeName === "Boolean") {
              shouldCast = true;
              break;
            } else if (typeName === "String")
              shouldCastTrue = false;
          }
        else
          shouldCast = isFunction(propType) && propType.name === "Boolean";
        prop[0] = shouldCast;
        prop[1] = shouldCastTrue;
        if (shouldCast || hasOwn(prop, "default"))
          needCastKeys.push(normalizedKey);
      }
    }
  }
}
function validatePropName(key) {
  if (key[0] !== "$" && !isReservedProp(key))
    return true;
  else if (false)
    ;
  return false;
}
var initialized = false;
function initFeatureFlags() {
  if (initialized)
    return;
  const needWarn = [];
  if (false) {}
  if (false) {}
  if (false) {}
  if (false) {}
  initialized = true;
}
var queuePostRenderEffect = queueEffectWithSuspense;
function needTransition(parentSuspense, transition) {
  return (!parentSuspense || parentSuspense && !parentSuspense.pendingBranch) && transition && !transition.persisted;
}
function invalidateMount(hooks) {
  if (hooks)
    for (let i = 0;i < hooks.length; i++)
      hooks[i].flags |= 4;
}
function performTransitionEnter(el, transition, insert, parentSuspense, force = false) {
  if (force && transition.persisted && !el[leaveCbKey]) {
    insert();
    return;
  }
  if (force || needTransition(parentSuspense, transition)) {
    transition.beforeEnter(el);
    insert();
    queuePostRenderEffect(() => transition.enter(el), undefined, parentSuspense);
  } else
    insert();
}
function performTransitionLeave(el, transition, remove, isElement = true, force = false) {
  const performRemove = () => {
    remove();
    if (transition && (force || !transition.persisted) && transition.afterLeave)
      transition.afterLeave();
  };
  if (force || isElement && transition && !transition.persisted) {
    const { leave, delayLeave } = transition;
    const performLeave = () => {
      const wasLeaving = el._isLeaving || !!el[leaveCbKey];
      if (el._isLeaving && force)
        el[leaveCbKey](true);
      if (force && transition.persisted && !wasLeaving)
        remove();
      else
        leave(el, performRemove);
    };
    if (delayLeave)
      delayLeave(el, performRemove, performLeave);
    else
      performLeave();
  } else
    performRemove();
}
function getVaporInterface(instance, vnode) {
  const ctx = instance ? instance.appContext : vnode.appContext;
  const res = ctx && ctx.vapor;
  if (false)
    ;
  return res;
}
function isVaporComponent(type) {
  if (false)
    ;
  return type.__vapor;
}
var isSuspense = (type) => type.__isSuspense;
var deferredEnterKey = Symbol("_deferredEnter");
function queueEffectWithSuspense(fn, id, suspense) {
  if (suspense && suspense.pendingBranch) {
    if (isArray(fn))
      suspense.effects.push(...fn);
    else
      suspense.effects.push(fn);
  } else
    queuePostFlushCb(fn, id);
}
var Fragment = Symbol.for("v-fgt");
var Text2 = Symbol.for("v-txt");
var Comment2 = Symbol.for("v-cmt");
var Static = Symbol.for("v-stc");
var VaporSlot = Symbol.for("v-vps");
var currentBlock = null;
var isBlockTreeEnabled = 1;
function setBlockTracking(value, inVOnce = false) {
  isBlockTreeEnabled += value;
  if (value < 0 && currentBlock && inVOnce)
    currentBlock.hasOnce = true;
}
function isVNode(value) {
  return value ? value.__v_isVNode === true : false;
}
function isSameVNodeType(n1, n2) {
  if (false) {}
  return n1.type === n2.type && n1.key === n2.key;
}
var normalizeKey = ({ key }) => key != null ? key : null;
var normalizeRef = ({ ref, ref_key, ref_for }, i = currentRenderingInstance) => {
  if (typeof ref === "number")
    ref = "" + ref;
  return ref != null ? isString(ref) || isRef2(ref) || isFunction(ref) ? {
    i,
    r: ref,
    k: ref_key,
    f: !!ref_for
  } : ref : null;
};
function createBaseVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, shapeFlag = type === Fragment ? 0 : 1, isBlockNode = false, needFullChildrenNormalization = false) {
  const vnode = {
    __v_isVNode: true,
    __v_skip: true,
    type,
    props,
    key: props && normalizeKey(props),
    ref: props && normalizeRef(props),
    scopeId: currentScopeId,
    slotScopeIds: null,
    children,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag,
    patchFlag,
    dynamicProps,
    dynamicChildren: null,
    appContext: null,
    ctx: currentRenderingInstance
  };
  if (needFullChildrenNormalization) {
    normalizeChildren(vnode, children);
    if (shapeFlag & 128)
      type.normalize(vnode);
  } else if (children)
    vnode.shapeFlag |= isString(children) ? 8 : 16;
  if (false)
    ;
  if (false) {}
  if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock && (vnode.patchFlag > 0 || shapeFlag & 6) && vnode.patchFlag !== 32)
    currentBlock.push(vnode);
  return vnode;
}
var createVNode = _createVNode;
function _createVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, isBlockNode = false) {
  if (!type || type === NULL_DYNAMIC_COMPONENT) {
    if (false)
      ;
    type = Comment2;
  }
  if (isVNode(type)) {
    const cloned = cloneVNode(type, props, true);
    if (children)
      normalizeChildren(cloned, children);
    if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock) {
      if (cloned.shapeFlag & 6)
        currentBlock[currentBlock.indexOf(type)] = cloned;
      else
        currentBlock.push(cloned);
    }
    cloned.patchFlag = -2;
    return cloned;
  }
  if (isClassComponent(type))
    type = type.__vccOpts;
  if (props) {
    props = guardReactiveProps(props);
    let { class: klass, style } = props;
    if (klass && !isString(klass))
      props.class = normalizeClass(klass);
    if (isObject(style)) {
      if (isProxy(style) && !isArray(style))
        style = extend({}, style);
      props.style = normalizeStyle(style);
    }
  }
  const shapeFlag = isString(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject(type) ? 4 : isFunction(type) ? 2 : 0;
  if (false) {}
  return createBaseVNode(type, props, children, patchFlag, dynamicProps, shapeFlag, isBlockNode, true);
}
function guardReactiveProps(props) {
  if (!props)
    return null;
  if (isProxy(props))
    return extend({}, props);
  return isInternalObject(props) ? extend({}, props[rawAttrsKey] || props) : props;
}
function cloneVNode(vnode, extraProps, mergeRef = false, cloneTransition = false) {
  const { props, ref, patchFlag, children, transition } = vnode;
  const mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props;
  const cloned = {
    __v_isVNode: true,
    __v_skip: true,
    type: vnode.type,
    props: mergedProps,
    key: mergedProps && normalizeKey(mergedProps),
    ref: extraProps && extraProps.ref ? mergeRef && ref ? isArray(ref) ? ref.concat(normalizeRef(extraProps)) : [ref, normalizeRef(extraProps)] : normalizeRef(extraProps) : ref,
    scopeId: vnode.scopeId,
    slotScopeIds: vnode.slotScopeIds,
    children,
    target: vnode.target,
    targetStart: vnode.targetStart,
    targetAnchor: vnode.targetAnchor,
    staticCount: vnode.staticCount,
    shapeFlag: vnode.shapeFlag,
    patchFlag: extraProps && vnode.type !== Fragment ? patchFlag === -1 ? 16 : patchFlag | 16 : patchFlag,
    dynamicProps: vnode.dynamicProps,
    dynamicChildren: vnode.dynamicChildren,
    appContext: vnode.appContext,
    dirs: vnode.dirs,
    transition,
    component: vnode.component,
    suspense: vnode.suspense,
    ssContent: vnode.ssContent && cloneVNode(vnode.ssContent),
    ssFallback: vnode.ssFallback && cloneVNode(vnode.ssFallback),
    placeholder: vnode.placeholder,
    el: vnode.el,
    anchor: vnode.anchor,
    ctx: vnode.ctx,
    ce: vnode.ce,
    vi: vnode.vi,
    vs: cloneVaporSlotMeta(vnode, extraProps),
    vb: vnode.vb,
    ibu: vnode.ibu,
    iu: vnode.iu,
    cacheIndex: vnode.cacheIndex
  };
  if (transition && cloneTransition)
    setTransitionHooks(cloned, transition.clone(cloned));
  return cloned;
}
function cloneVaporSlotMeta(vnode, extraProps) {
  const vaporSlot = vnode.vs;
  if (!vaporSlot)
    return vaporSlot;
  const cloned = {
    slot: vaporSlot.slot,
    name: vaporSlot.name,
    outlets: vaporSlot.outlets,
    props: vaporSlot.props,
    attrs: vaporSlot.attrs && vaporSlot.attrs === EMPTY_OBJ ? {} : vaporSlot.attrs,
    group: vaporSlot.group
  };
  const attrs = cloned.attrs;
  if (extraProps && vaporSlot.props) {
    let extraSlotProps;
    for (const key in extraProps)
      if (attrs ? !isReservedProp(key) : key !== "key") {
        if (!extraSlotProps)
          extraSlotProps = {};
        extraSlotProps[key] = extraProps[key];
      }
    if (extraSlotProps) {
      if (attrs)
        cloned.attrs = mergeProps(attrs, extraSlotProps);
      else
        cloned.props = mergeProps(vaporSlot.props, extraSlotProps);
    }
  }
  if (vnode.el) {
    cloned.state = vaporSlot.state;
    cloned.ref = vaporSlot.ref;
    cloned.scope = vaporSlot.scope;
  }
  return cloned;
}
function createTextVNode(text = " ", flag = 0) {
  return createVNode(Text2, null, text, flag);
}
var deferElementSlots = false;
function normalizeChildren(vnode, children) {
  let type = 0;
  const { shapeFlag } = vnode;
  if (children == null)
    children = null;
  else if (isArray(children))
    type = 16;
  else if (typeof children === "object") {
    if (shapeFlag & 65) {
      const slot = children.default;
      if (deferElementSlots && slot && slot._c && shapeFlag & 1) {
        vnode.children = children;
        vnode.shapeFlag |= 32;
        return;
      }
      if (slot) {
        slot._c && (slot._d = false);
        normalizeChildren(vnode, slot());
        slot._c && (slot._d = true);
      }
      return;
    } else {
      type = 32;
      const slotFlag = children._;
      if (!slotFlag && !isInternalObject(children))
        children._ctx = currentRenderingInstance;
      else if (slotFlag === 3 && currentRenderingInstance) {
        if (currentRenderingInstance.slots._ === 1)
          children._ = 1;
        else {
          children._ = 2;
          vnode.patchFlag |= 1024;
        }
      }
    }
  } else if (isFunction(children)) {
    if (shapeFlag & 65) {
      normalizeChildren(vnode, { default: children });
      return;
    }
    children = {
      default: children,
      _ctx: currentRenderingInstance
    };
    type = 32;
  } else {
    children = String(children);
    if (shapeFlag & 64) {
      type = 16;
      children = [createTextVNode(children)];
    } else
      type = 8;
  }
  vnode.children = children;
  vnode.shapeFlag |= type;
}
function mergeProps(...args) {
  const ret = {};
  for (let i = 0;i < args.length; i++) {
    const toMerge = args[i];
    for (const key in toMerge)
      if (key === "class") {
        if (ret.class !== toMerge.class)
          ret.class = normalizeClass([ret.class, toMerge.class]);
      } else if (key === "style")
        ret.style = normalizeStyle([ret.style, toMerge.style]);
      else if (isOn(key)) {
        const existing = ret[key];
        const incoming = toMerge[key];
        if (incoming && existing !== incoming && !(isArray(existing) && existing.includes(incoming)))
          ret[key] = existing ? [].concat(existing, incoming) : incoming;
        else if (incoming == null && existing == null && !isModelListener(key))
          ret[key] = incoming;
      } else if (key !== "")
        ret[key] = toMerge[key];
  }
  return ret;
}
function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
  callWithAsyncErrorHandling(hook, instance, 7, [vnode, prevVNode]);
}
var currentInstance = null;
var getCurrentGenericInstance = () => currentInstance || currentRenderingInstance;
var getCurrentInstance = () => currentInstance && !currentInstance.vapor ? currentInstance : currentRenderingInstance;
var isInSSRComponentSetup = false;
var setInSSRSetupState;
var simpleSetCurrentInstance;
{
  const g = getGlobalThis();
  const registerGlobalSetter = (key, setter) => {
    let setters;
    if (!(setters = g[key]))
      setters = g[key] = [];
    setters.push(setter);
    return (v) => {
      if (setters.length > 1)
        setters.forEach((set) => set(v));
      else
        setters[0](v);
    };
  };
  simpleSetCurrentInstance = registerGlobalSetter(`__VUE_INSTANCE_SETTERS__`, (v) => currentInstance = v);
  setInSSRSetupState = registerGlobalSetter(`__VUE_SSR_SETTERS__`, (v) => isInSSRComponentSetup = v);
}
var setCurrentInstance = (instance, scope = instance !== null ? instance.scope : undefined) => {
  try {
    return [currentInstance, setCurrentScope(scope)];
  } finally {
    simpleSetCurrentInstance(instance);
  }
};
var restoreCurrentInstance = (prev) => {
  setCurrentScope(prev[1]);
  simpleSetCurrentInstance(prev[0]);
};
var uid = 0;
function getNextUid() {
  return uid;
}
function nextUid() {
  return uid++;
}
var rawAttrsKey = Symbol();
function expose(instance, exposed) {
  if (false) {}
  instance.exposed = exposed || {};
}
function isClassComponent(value) {
  return isFunction(value) && "__vccOpts" in value;
}
var computed2 = (getterOrOptions, debugOptions) => {
  return computed(getterOrOptions, debugOptions, isInSSRComponentSetup);
};
function h(type, propsOrChildren, children) {
  try {
    setBlockTracking(-1);
    const l = arguments.length;
    if (l === 2) {
      if (isObject(propsOrChildren) && !isArray(propsOrChildren)) {
        if (isVNode(propsOrChildren))
          return createVNode(type, null, [propsOrChildren]);
        return createVNode(type, propsOrChildren);
      } else
        return createVNode(type, null, propsOrChildren);
    } else {
      if (l > 3)
        children = Array.prototype.slice.call(arguments, 2);
      else if (l === 3 && isVNode(children))
        children = [children];
      return createVNode(type, propsOrChildren, children);
    }
  } finally {
    setBlockTracking(1);
  }
}
var version = "3.6.0-rc.17";

// node_modules/.bun/@vue+runtime-dom@3.6.0-rc.17/node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var policy = undefined;
var tt = typeof window !== "undefined" && window.trustedTypes;
if (tt)
  try {
    policy = /* @__PURE__ */ tt.createPolicy("vue", { createHTML: (val) => val });
  } catch (e) {}
var unsafeToTrustedHTML = policy ? (val) => policy.createHTML(val) : (val) => val;
var svgNS = "http://www.w3.org/2000/svg";
var TRANSITION = "transition";
var ANIMATION = "animation";
var vtcKey = Symbol("_vtc");
var DOMTransitionPropsValidators = {
  name: String,
  type: String,
  css: {
    type: Boolean,
    default: true
  },
  duration: [
    String,
    Number,
    Object
  ],
  enterFromClass: String,
  enterActiveClass: String,
  enterToClass: String,
  appearFromClass: String,
  appearActiveClass: String,
  appearToClass: String,
  leaveFromClass: String,
  leaveActiveClass: String,
  leaveToClass: String
};
var TransitionPropsValidators = /* @__PURE__ */ extend({}, BaseTransitionPropsValidators, DOMTransitionPropsValidators);
var callHook = (hook, args = []) => {
  if (isArray(hook))
    hook.forEach((h) => h(...args));
  else if (hook)
    hook(...args);
};
var hasExplicitCallback = (hook) => {
  return hook ? isArray(hook) ? hook.some((h) => h.length > 1) : hook.length > 1 : false;
};
function resolveTransitionProps(rawProps) {
  const baseProps = {};
  for (const key in rawProps)
    if (!(key in DOMTransitionPropsValidators))
      baseProps[key] = rawProps[key];
  if (rawProps.css === false)
    return baseProps;
  const { name = "v", type, duration, enterFromClass = `${name}-enter-from`, enterActiveClass = `${name}-enter-active`, enterToClass = `${name}-enter-to`, appearFromClass = enterFromClass, appearActiveClass = enterActiveClass, appearToClass = enterToClass, leaveFromClass = `${name}-leave-from`, leaveActiveClass = `${name}-leave-active`, leaveToClass = `${name}-leave-to` } = rawProps;
  const durations = normalizeDuration(duration);
  const enterDuration = durations && durations[0];
  const leaveDuration = durations && durations[1];
  const { onBeforeEnter, onEnter, onEnterCancelled, onLeave, onLeaveCancelled, onBeforeAppear = onBeforeEnter, onAppear = onEnter, onAppearCancelled = onEnterCancelled } = baseProps;
  const finishEnter = (el, isAppear, done, isCancelled) => {
    el._enterResolve = undefined;
    el._enterCancelled = isCancelled;
    removeTransitionClass(el, isAppear ? appearToClass : enterToClass);
    removeTransitionClass(el, isAppear ? appearActiveClass : enterActiveClass);
    done && done();
  };
  const finishLeave = (el, done) => {
    el._leaveResolve = undefined;
    el._isLeaving = false;
    removeTransitionClass(el, leaveFromClass);
    removeTransitionClass(el, leaveToClass);
    removeTransitionClass(el, leaveActiveClass);
    done && done();
  };
  const makeEnterHook = (isAppear) => {
    return (el, done) => {
      const hook = isAppear ? onAppear : onEnter;
      const resolve = () => {
        if (el._enterResolve === resolve)
          finishEnter(el, isAppear, done);
      };
      el._enterResolve = resolve;
      callHook(hook, [el, resolve]);
      nextFrame(() => {
        removeTransitionClass(el, isAppear ? appearFromClass : enterFromClass);
        if (el._enterResolve !== resolve)
          return;
        addTransitionClass(el, isAppear ? appearToClass : enterToClass);
        if (!hasExplicitCallback(hook))
          whenTransitionEnds(el, type, enterDuration, resolve);
      });
    };
  };
  return extend(baseProps, {
    onBeforeEnter(el) {
      callHook(onBeforeEnter, [el]);
      addTransitionClass(el, enterFromClass);
      addTransitionClass(el, enterActiveClass);
    },
    onBeforeAppear(el) {
      callHook(onBeforeAppear, [el]);
      addTransitionClass(el, appearFromClass);
      addTransitionClass(el, appearActiveClass);
    },
    onEnter: makeEnterHook(false),
    onAppear: makeEnterHook(true),
    onLeave(el, done) {
      el._isLeaving = true;
      const resolve = () => {
        if (el._leaveResolve === resolve)
          finishLeave(el, done);
      };
      el._leaveResolve = resolve;
      addTransitionClass(el, leaveFromClass);
      if (!el._enterCancelled) {
        forceReflow(el);
        addTransitionClass(el, leaveActiveClass);
      } else {
        addTransitionClass(el, leaveActiveClass);
        forceReflow(el);
      }
      nextFrame(() => {
        if (el._leaveResolve !== resolve)
          return;
        removeTransitionClass(el, leaveFromClass);
        addTransitionClass(el, leaveToClass);
        if (!hasExplicitCallback(onLeave))
          whenTransitionEnds(el, type, leaveDuration, resolve);
      });
      callHook(onLeave, [el, resolve]);
    },
    onEnterCancelled(el) {
      finishEnter(el, false, undefined, true);
      callHook(onEnterCancelled, [el]);
    },
    onAppearCancelled(el) {
      finishEnter(el, true, undefined, true);
      callHook(onAppearCancelled, [el]);
    },
    onLeaveCancelled(el) {
      finishLeave(el);
      callHook(onLeaveCancelled, [el]);
    }
  });
}
function normalizeDuration(duration) {
  if (duration == null)
    return null;
  else if (isObject(duration))
    return [NumberOf(duration.enter), NumberOf(duration.leave)];
  else {
    const n = NumberOf(duration);
    return [n, n];
  }
}
function NumberOf(val) {
  const res = toNumber(val);
  if (false)
    ;
  return res;
}
function addTransitionClass(el, cls) {
  cls.split(/\s+/).forEach((c) => c && el.classList.add(c));
  (el[vtcKey] || (el[vtcKey] = /* @__PURE__ */ new Set)).add(cls);
}
function removeTransitionClass(el, cls) {
  cls.split(/\s+/).forEach((c) => c && el.classList.remove(c));
  const _vtc = el[vtcKey];
  if (_vtc) {
    _vtc.delete(cls);
    if (!_vtc.size)
      el[vtcKey] = undefined;
  }
}
function nextFrame(cb) {
  requestAnimationFrame(() => {
    requestAnimationFrame(cb);
  });
}
var endId = 0;
function whenTransitionEnds(el, expectedType, explicitTimeout, resolve) {
  const id = el._endId = ++endId;
  const resolveIfNotStale = () => {
    if (id === el._endId)
      resolve();
  };
  if (explicitTimeout != null)
    return setTimeout(resolveIfNotStale, explicitTimeout);
  const { type, timeout, propCount } = getTransitionInfo(el, expectedType);
  if (!type)
    return resolve();
  const endEvent = type + "end";
  let ended = 0;
  const end = () => {
    el.removeEventListener(endEvent, onEnd);
    resolveIfNotStale();
  };
  const onEnd = (e) => {
    if (e.target === el && ++ended >= propCount)
      end();
  };
  setTimeout(() => {
    if (ended < propCount)
      end();
  }, timeout + 1);
  el.addEventListener(endEvent, onEnd);
}
function getTransitionInfo(el, expectedType) {
  const styles = window.getComputedStyle(el);
  const getStyleProperties = (key) => (styles[key] || "").split(", ");
  const transitionDelays = getStyleProperties(`${TRANSITION}Delay`);
  const transitionDurations = getStyleProperties(`${TRANSITION}Duration`);
  const transitionTimeout = getTimeout(transitionDelays, transitionDurations);
  const animationDelays = getStyleProperties(`${ANIMATION}Delay`);
  const animationDurations = getStyleProperties(`${ANIMATION}Duration`);
  const animationTimeout = getTimeout(animationDelays, animationDurations);
  let type = null;
  let timeout = 0;
  let propCount = 0;
  if (expectedType === TRANSITION) {
    if (transitionTimeout > 0) {
      type = TRANSITION;
      timeout = transitionTimeout;
      propCount = transitionDurations.length;
    }
  } else if (expectedType === ANIMATION) {
    if (animationTimeout > 0) {
      type = ANIMATION;
      timeout = animationTimeout;
      propCount = animationDurations.length;
    }
  } else {
    timeout = Math.max(transitionTimeout, animationTimeout);
    type = timeout > 0 ? transitionTimeout > animationTimeout ? TRANSITION : ANIMATION : null;
    propCount = type ? type === TRANSITION ? transitionDurations.length : animationDurations.length : 0;
  }
  const hasTransform = type === TRANSITION && /\b(?:transform|all)(?:,|$)/.test(getStyleProperties(`${TRANSITION}Property`).toString());
  return {
    type,
    timeout,
    propCount,
    hasTransform
  };
}
function getTimeout(delays, durations) {
  while (delays.length < durations.length)
    delays = delays.concat(delays);
  return Math.max(...durations.map((d, i) => toMs(d) + toMs(delays[i])));
}
function toMs(s) {
  if (s === "auto")
    return 0;
  return Number(s.slice(0, -1).replace(",", ".")) * 1000;
}
function forceReflow(el) {
  return (el ? el.ownerDocument : document).body.offsetHeight;
}
function patchClass(el, value, isSVG) {
  const transitionClasses = el[vtcKey];
  if (transitionClasses)
    value = (value ? [value, ...transitionClasses] : [...transitionClasses]).join(" ");
  if (value == null)
    el.removeAttribute("class");
  else if (isSVG)
    el.setAttribute("class", value);
  else
    el.className = value;
}
var vShowOriginalDisplay = Symbol("_vod");
var vShowHidden = Symbol("_vsh");
var CSS_VAR_TEXT = Symbol("");
var TELEPORT_KEY = Symbol("");
var displayRE = /(?:^|;)\s*display\s*:/;
function patchStyle(el, prev, next) {
  const style = el.style;
  const isCssString = isString(next);
  let hasControlledDisplay = false;
  if (next && !isCssString) {
    if (prev) {
      if (!isString(prev)) {
        for (const key in prev)
          if (next[key] == null)
            setStyle(style, key, "");
      } else
        for (const prevStyle of prev.split(";")) {
          const key = prevStyle.slice(0, prevStyle.indexOf(":")).trim();
          if (next[key] == null)
            setStyle(style, key, "");
        }
    }
    for (const key in next) {
      if (key === "display")
        hasControlledDisplay = true;
      const value = next[key];
      if (value != null) {
        if (!shouldPreserveTextareaResizeStyle(el, key, !isString(prev) && prev ? prev[key] : undefined, value))
          setStyle(style, key, value);
      } else
        setStyle(style, key, "");
    }
  } else if (isCssString) {
    if (prev !== next) {
      const cssVarText = style[CSS_VAR_TEXT];
      if (cssVarText)
        next += ";" + cssVarText;
      style.cssText = next;
      hasControlledDisplay = displayRE.test(next);
    }
  } else if (prev) {
    const cssVarText = style[CSS_VAR_TEXT];
    if (cssVarText)
      style.cssText = cssVarText;
    else
      el.removeAttribute("style");
  }
  if (vShowOriginalDisplay in el) {
    if (!isCssString || prev !== next)
      el[vShowOriginalDisplay] = hasControlledDisplay ? style.display : "";
    if (el[vShowHidden])
      style.display = "none";
  }
}
var importantRE = /\s*!important$/;
function setStyle(style, name, rawVal) {
  if (isArray(rawVal))
    rawVal.forEach((v) => setStyle(style, name, v));
  else {
    const val = rawVal == null ? "" : String(rawVal);
    if (false) {}
    if (name.startsWith("--")) {
      if (importantRE.test(val))
        style.setProperty(name, val.replace(importantRE, ""), "important");
      else
        style.setProperty(name, val);
    } else {
      const prefixed = autoPrefix(style, name);
      if (importantRE.test(val))
        style.setProperty(hyphenate(prefixed), val.replace(importantRE, ""), "important");
      else
        style[prefixed] = val;
    }
  }
}
var prefixes = [
  "Webkit",
  "Moz",
  "ms"
];
var prefixCache = {};
function autoPrefix(style, rawName) {
  const cached = prefixCache[rawName];
  if (cached)
    return cached;
  let name = camelize(rawName);
  if (name !== "filter" && name in style)
    return prefixCache[rawName] = name;
  name = capitalize(name);
  for (let i = 0;i < prefixes.length; i++) {
    const prefixed = prefixes[i] + name;
    if (prefixed in style)
      return prefixCache[rawName] = prefixed;
  }
  return rawName;
}
function shouldPreserveTextareaResizeStyle(el, key, prev, next) {
  return el.tagName === "TEXTAREA" && (key === "width" || key === "height") && isString(next) && prev === next;
}
var xlinkNS = "http://www.w3.org/1999/xlink";
function addEventListener(el, event, handler, options) {
  el.addEventListener(event, handler, options);
}
var veiKey = Symbol("_vei");
var optionsModifierRE = /(Once|Passive|Capture)$/;
var optionsModifierEventRE = /^on:?(?:Once|Passive|Capture)$/;
function parseEventName(name) {
  let options;
  let m;
  while ((m = name.match(optionsModifierRE)) && !optionsModifierEventRE.test(name)) {
    if (!options)
      options = {};
    name = name.slice(0, name.length - m[1].length);
    options[m[1].toLowerCase()] = true;
  }
  return [name[2] === ":" ? name.slice(3) : hyphenate(name.slice(2)), options];
}
function shouldSetAsProp(el, key, value, isSVG) {
  if (isSVG) {
    if (key === "innerHTML" || key === "textContent")
      return true;
    if (key in el && isNativeOn(key) && isFunction(value))
      return true;
    return false;
  }
  if (shouldSetAsAttr(el.tagName, key))
    return false;
  if (isNativeOn(key) && isString(value))
    return false;
  return key in el;
}
function shouldSetAsPropForVueCE(el, key) {
  const props = el._def.props;
  if (!props)
    return false;
  const camelKey = camelize(key);
  return Array.isArray(props) ? props.some((prop) => camelize(prop) === camelKey) : Object.keys(props).some((prop) => camelize(prop) === camelKey);
}
var positionMap = /* @__PURE__ */ new WeakMap;
var newPositionMap = /* @__PURE__ */ new WeakMap;
var moveCbKey = Symbol("_moveCb");
var enterCbKey2 = Symbol("_enterCb");
var pendingGroups = /* @__PURE__ */ new WeakMap;
var decorate = (t) => {
  delete t.props.mode;
  return t;
};
var TransitionGroup = /* @__PURE__ */ withTransitionEnabled(/* @__PURE__ */ decorate({
  name: "TransitionGroup",
  props: /* @__PURE__ */ extend({}, TransitionPropsValidators, {
    tag: String,
    moveClass: String
  }),
  setup(props, { slots }) {
    const instance = getCurrentInstance();
    const state = useTransitionState();
    const group = {
      props: {},
      state,
      instance
    };
    let prevChildren;
    let children;
    let origins;
    let moves;
    const willMove = () => {
      if (moves === undefined)
        moves = prevChildren.length > 0 && hasCSSTransform(prevChildren[0].el, instance.vnode.el, resolveMoveClass(props));
      return moves;
    };
    onUpdated(() => {
      pendingGroups.delete(instance);
      if (!willMove()) {
        prevChildren = [];
        origins = undefined;
        return;
      }
      const moveClass = resolveMoveClass(props);
      prevChildren.forEach((vnode) => callPendingCbs(vnode.el));
      const shift = origins && getOriginShift(origins, instance.vnode.el);
      origins = undefined;
      prevChildren.forEach((c) => recordPosition(c, shift));
      const movedChildren = prevChildren.filter(applyTranslation);
      forceReflow(instance.vnode.el);
      movedChildren.forEach((c) => {
        const el = c.el;
        handleMovedChildren(el, moveClass);
      });
      prevChildren = [];
    });
    return () => {
      const rawProps = toRaw(props);
      const cssTransitionProps = group.props = resolveTransitionProps(rawProps);
      let tag = rawProps.tag || Fragment;
      prevChildren = [];
      moves = undefined;
      if (children)
        for (let i = 0;i < children.length; i++) {
          const child = children[i];
          if (child.el && child.el instanceof Element && !child.el[vShowHidden]) {
            prevChildren.push(child);
            setTransitionHooks(child, resolveTransitionHooks(child, cssTransitionProps, state, instance));
            positionMap.set(child, getPosition(child.el));
          } else if (isVaporInteropEnabled && child.vs && child.vb)
            instance.appContext.vapor.forEachGroupChild(child, (el) => {
              const row = { el };
              prevChildren.push(row);
              positionMap.set(row, getPosition(el));
            });
        }
      children = slots.default ? getTransitionRawChildren(slots.default()) : [];
      for (let i = 0;i < children.length; i++) {
        const child = children[i];
        if (isVaporInteropEnabled && child.vs)
          child.vs.group = group;
        else if (child.key != null)
          setTransitionHooks(child, resolveTransitionHooks(child, cssTransitionProps, state, instance));
        else if (false)
          ;
      }
      if (prevChildren.length) {
        const root = instance.vnode.el;
        origins = getOrigins(instance, root);
        pendingGroups.set(instance, {
          root,
          willMove
        });
      }
      return createVNode(tag, null, children);
    };
  }
}));
function callPendingCbs(el) {
  if (el[moveCbKey])
    el[moveCbKey]();
  if (el[enterCbKey2])
    el[enterCbKey2]();
}
function resolveMoveClass(props) {
  return props.moveClass || `${props.name || "v"}-move`;
}
function recordPosition(c, shift) {
  newPositionMap.set(c, getPosition(c.el, shift));
}
function applyTranslation(c) {
  if (baseApplyTranslation(positionMap.get(c), newPositionMap.get(c), c.el))
    return c;
}
function baseApplyTranslation(oldPos, newPos, el) {
  const dx = oldPos.left - newPos.left;
  const dy = oldPos.top - newPos.top;
  if (dx || dy) {
    const s = el.style;
    const rect = el.getBoundingClientRect();
    let scaleX = 1;
    let scaleY = 1;
    if (el.offsetWidth)
      scaleX = rect.width / el.offsetWidth;
    if (el.offsetHeight)
      scaleY = rect.height / el.offsetHeight;
    if (!Number.isFinite(scaleX) || scaleX === 0)
      scaleX = 1;
    if (!Number.isFinite(scaleY) || scaleY === 0)
      scaleY = 1;
    if (Math.abs(scaleX - 1) < 0.01)
      scaleX = 1;
    if (Math.abs(scaleY - 1) < 0.01)
      scaleY = 1;
    s.transform = s.webkitTransform = `translate(${dx / scaleX}px,${dy / scaleY}px)`;
    s.transitionDuration = "0s";
    return true;
  }
  return false;
}
function getPosition(el, shift) {
  const rect = el.getBoundingClientRect();
  return {
    left: rect.left - (shift ? shift.left : 0),
    top: rect.top - (shift ? shift.top : 0)
  };
}
function getOrigins(instance, root) {
  let origins;
  for (let group = instance.parent;group; group = group.parent) {
    const pending = pendingGroups.get(group);
    if (pending) {
      const item = findItem(pending.root, root);
      if (item)
        (origins || (origins = [])).push(extend(getPosition(item), {
          item,
          willMove: pending.willMove
        }));
    }
  }
  return origins;
}
function findItem(root, node) {
  const container = root.nodeType === 1 ? root : root.parentNode;
  while (node && node.parentNode !== container)
    node = node.parentNode;
  if (node && node.nodeType === 1)
    return node;
}
function getOriginShift(origins, root) {
  const origin = origins.find((o) => o.willMove() && o.item.contains(root));
  return origin && getPosition(origin.item, origin);
}
function hasCSSTransform(el, root, moveClass) {
  const clone = el.cloneNode();
  const _vtc = el[vtcKey];
  if (_vtc)
    _vtc.forEach((cls) => {
      cls.split(/\s+/).forEach((c) => c && clone.classList.remove(c));
    });
  moveClass.split(/\s+/).forEach((c) => c && clone.classList.add(c));
  clone.style.display = "none";
  const container = root.nodeType === 1 ? root : root.parentNode;
  container.appendChild(clone);
  const { hasTransform } = getTransitionInfo(clone);
  container.removeChild(clone);
  return hasTransform;
}
var handleMovedChildren = (el, moveClass) => {
  const style = el.style;
  addTransitionClass(el, moveClass);
  style.transform = style.webkitTransform = style.transitionDuration = "";
  const cb = el[moveCbKey] = (e) => {
    if (e && e.target !== el)
      return;
    if (!e || e.propertyName.endsWith("transform")) {
      el.removeEventListener("transitionend", cb);
      el[moveCbKey] = null;
      removeTransitionClass(el, moveClass);
    }
  };
  el.addEventListener("transitionend", cb);
};
function onCompositionStart(e) {
  e.target.composing = true;
}
function onCompositionEnd(e) {
  const target = e.target;
  if (target.composing) {
    target.composing = false;
    target.dispatchEvent(new Event("input"));
  }
}
var assignKey = Symbol("_assign");
var initialValueKey = Symbol("_initialValue");
function castValue(value, trim, number) {
  if (trim)
    value = value.trim();
  if (number)
    value = looseToNumber(value);
  return value;
}
var vModelTextInit = (el, trim, number, lazy, set) => {
  addEventListener(el, lazy ? "change" : "input", (e) => {
    if (e.target.composing)
      return;
    (set || el[assignKey])(castValue(el.value, trim, number || el.type === "number"));
  });
  if (trim || number || el.type === "number")
    addEventListener(el, "change", () => {
      el.value = castValue(el.value, trim, number || el.type === "number");
    });
  if (!lazy) {
    addEventListener(el, "compositionstart", onCompositionStart);
    addEventListener(el, "compositionend", onCompositionEnd);
    addEventListener(el, "change", onCompositionEnd);
  }
};
var vModelTextUpdate = (el, oldValue, value, trim, number, lazy) => {
  if (el.composing)
    return;
  const elValue = (number || el.type === "number") && !/^0\d/.test(el.value) ? looseToNumber(el.value) : el.value;
  const newValue = value == null ? "" : value;
  if (elValue === newValue)
    return;
  const rootNode = el.getRootNode();
  if ((rootNode instanceof Document || rootNode instanceof ShadowRoot) && rootNode.activeElement === el && el.type !== "range") {
    if (lazy && value === oldValue)
      return;
    if (trim && el.value.trim() === newValue)
      return;
  }
  el.value = newValue;
};
function normalizeContainer(container) {
  if (isString(container)) {
    const res = document.querySelector(container);
    if (false)
      ;
    return res;
  }
  if (false)
    ;
  return container;
}

// node_modules/.bun/@vue+runtime-vapor@3.6.0-rc.17+3c70402844d4d149/node_modules/@vue/runtime-vapor/dist/runtime-vapor.esm-bundler.js
var insertionParent;
var insertionAnchor;
var insertionIndex;
function setInsertionState(parent, anchor) {
  insertionParent = parent;
  if (typeof anchor === "number") {
    insertionAnchor = undefined;
    insertionIndex = anchor;
  } else {
    insertionAnchor = anchor;
    insertionIndex = undefined;
  }
}
function resetInsertionState() {
  insertionParent = insertionAnchor = insertionIndex = undefined;
}
var isHydrating$1 = false;
function setHydrating(value) {
  const prev = isHydrating$1;
  isHydrating$1 = value;
  return prev;
}
var SVG_NS = "http://www.w3.org/2000/svg";
var MATHML_NS = "http://www.w3.org/1998/Math/MathML";
function createElement(tagName, ns) {
  return ns ? document.createElementNS(ns === 1 ? SVG_NS : MATHML_NS, tagName) : document.createElement(tagName);
}
var t;
function parseTemplate(html, ns) {
  t = t || document.createElement("template");
  if (ns) {
    const tag = ns === 1 ? "svg" : "math";
    t.innerHTML = `<${tag}>${html}</${tag}>`;
    return /* @__PURE__ */ _child(/* @__PURE__ */ _child(t.content));
  }
  t.innerHTML = html;
  return /* @__PURE__ */ _child(t.content);
}
function createTextNode(value = "") {
  return document.createTextNode(value);
}
function createComment(data) {
  return document.createComment(data);
}
function parentNode(node) {
  return node.parentNode;
}
function txt(node) {
  if (isHydrating$1) {
    let n = /* @__PURE__ */ _child(node);
    if (!n)
      return node.appendChild(/* @__PURE__ */ createTextNode());
    return n;
  }
  return /* @__PURE__ */ _child(node);
}
function child(node, isText) {
  if (isHydrating$1) {
    const n = locateChildByLogicalIndex(node, 0);
    return isText ? resolveBlankTextTarget(n, node) : n;
  }
  return /* @__PURE__ */ _child(node);
}
function next(node, isText) {
  if (isHydrating$1) {
    let result = nextLogicalSibling(node);
    const parent = node.parentNode;
    if (isText)
      result = resolveBlankTextTarget(result, parent);
    if (parent)
      updateLastLocatedLogicalChild(parent, node, result, 1);
    return result;
  }
  return /* @__PURE__ */ _next(node);
}
function _child(node) {
  return node.firstChild;
}
function _next(node) {
  return node.nextSibling;
}
var cachedParents = [];
function setLastLocatedLogicalChild(parent, child, logicalIndex) {
  if (parent.$llc === undefined)
    cachedParents.push(parent);
  parent.$llc = child;
  parent.$lli = logicalIndex;
}
function releaseLocatorCache() {
  for (let i = 0;i < cachedParents.length; i++)
    cachedParents[i].$llc = undefined;
  cachedParents.length = 0;
}
function locateChildByLogicalIndex(parent, logicalIndex) {
  let child;
  let fromIndex;
  if (parent.$llc) {
    child = parent.$llc;
    fromIndex = parent.$lli;
  } else {
    child = skipUntrackedAnchors(parent.firstChild);
    fromIndex = 0;
  }
  if (logicalIndex < fromIndex) {
    child = skipUntrackedAnchors(parent.firstChild);
    fromIndex = 0;
  }
  while (child) {
    if (fromIndex === logicalIndex) {
      setLastLocatedLogicalChild(parent, child, logicalIndex);
      return child;
    }
    child = nextLogicalSibling(child);
    fromIndex++;
  }
  return null;
}
function updateLastLocatedLogicalChild(parent, from, to, logicalIndexOffset = 0) {
  const insertionParent = parent;
  if (insertionParent.$llc === from) {
    insertionParent.$llc = to;
    insertionParent.$lli += logicalIndexOffset;
  }
}
var currentRenderContext = {
  slotOwner: null,
  slotBoundary: null,
  slotScopeIds: null,
  suspense: null,
  nested: null
};
function setRenderContext(ctx) {
  const prev = currentRenderContext;
  currentRenderContext = ctx;
  return prev;
}
function withRenderContext(ctx, fn) {
  if (ctx === currentRenderContext)
    return fn();
  const prev = setRenderContext(ctx);
  try {
    return fn();
  } finally {
    currentRenderContext = prev;
  }
}
function deriveRenderContext(base, slotOwner, slotBoundary, slotScopeIds, suspense, nested = base.nested) {
  return slotOwner === base.slotOwner && slotBoundary === base.slotBoundary && slotScopeIds === base.slotScopeIds && suspense === base.suspense && nested === base.nested ? base : {
    slotOwner,
    slotBoundary,
    slotScopeIds,
    suspense,
    nested
  };
}
function deriveSlotOwner(base, slotOwner) {
  return deriveRenderContext(base, slotOwner, base.slotBoundary, base.slotScopeIds, base.suspense);
}
function deriveSuspense(base, suspense) {
  return deriveRenderContext(base, base.slotOwner, base.slotBoundary, base.slotScopeIds, suspense);
}
function deriveNested(base, nested) {
  return deriveRenderContext(base, base.slotOwner, base.slotBoundary, base.slotScopeIds, base.suspense, nested);
}
function setElementScopeIds(el, scopeIds) {
  for (let i = 0;i < scopeIds.length; i++)
    el.setAttribute(scopeIds[i], "");
}
function setElementScopeIdsDeep(el, scopeIds) {
  setElementScopeIds(el, scopeIds);
  let child = el.firstElementChild;
  while (child) {
    setElementScopeIdsDeep(child, scopeIds);
    child = child.nextElementSibling;
  }
}
var stampedTemplates = /* @__PURE__ */ new WeakMap;
function cloneStampedTemplate(prototype, scopeIds) {
  if (prototype.nodeType !== 1)
    return prototype.cloneNode(true);
  let variants = stampedTemplates.get(prototype);
  if (!variants)
    stampedTemplates.set(prototype, variants = /* @__PURE__ */ new WeakMap);
  let stamped = variants.get(scopeIds);
  if (!stamped) {
    stamped = prototype.cloneNode(true);
    setElementScopeIdsDeep(stamped, scopeIds);
    variants.set(scopeIds, stamped);
  }
  return stamped.cloneNode(true);
}
var START_TAG_RE = /^<([^\s/>]+)/;
var isHydratingEnabled$1 = false;
var currentHydrationNode = null;
function setIsHydrating(value) {
  if (!isHydratingEnabled$1 && !isHydrating && !isHydratingEnabled)
    return false;
  return setHydrating(value);
}
var deferredHydrationBoundaryDepth = 0;
function isInDeferredHydrationBoundary() {
  return deferredHydrationBoundaryDepth > 0;
}
function withDeferredHydrationBoundary(fn) {
  deferredHydrationBoundaryDepth++;
  try {
    return fn();
  } finally {
    deferredHydrationBoundaryDepth--;
  }
}
function runWithoutHydration(fn) {
  const prev = setIsHydrating(false);
  try {
    return fn();
  } finally {
    setIsHydrating(prev);
  }
}
var isOptimized$1 = false;
var hydrationDepth = 0;
var afterHydration;
function queueAfterHydration(cb) {
  if (hydrationDepth)
    (afterHydration || (afterHydration = [])).push(cb);
  else
    cb();
}
function performHydration(fn, setup, cleanup) {
  if (!isOptimized$1) {
    adoptTemplate = adoptTemplateImpl;
    locateHydrationNode = locateHydrationNodeImpl;
    parseAdoptTarget = parseAdoptTargetImpl;
    Comment.prototype.$fe = undefined;
    Comment.prototype.$cc = undefined;
    Node.prototype.$llc = undefined;
    Node.prototype.$lli = undefined;
    Node.prototype.$vha = 0;
    Node.prototype.$rcn = undefined;
    isOptimized$1 = true;
  }
  const prev = setIsHydrating(true);
  const prevHydrationNode = currentHydrationNode;
  currentHydrationNode = null;
  hydrationDepth++;
  try {
    setup();
    return fn();
  } finally {
    cleanup();
    currentHydrationNode = prevHydrationNode;
    setIsHydrating(prev);
    if (--hydrationDepth === 0) {
      currentMismatch = null;
      releaseLocatorCache();
      const cbs = afterHydration;
      if (cbs) {
        afterHydration = undefined;
        for (let i = 0;i < cbs.length; i++)
          cbs[i]();
      }
      if (false) {}
    }
  }
}
function hydrateNode(node, fn, boundary) {
  const boundaryFlags = boundary ? boundary.$vha : undefined;
  const setup = () => {
    blockDepth++;
    if (boundary)
      claimAnchor(boundary);
    setCurrentHydrationNode(node);
  };
  const cleanup = () => {
    blockDepth--;
    if (boundary)
      boundary.$vha = boundaryFlags;
  };
  return performHydration(fn, setup, cleanup);
}
var adoptTemplate;
var locateHydrationNode;
var parseAdoptTarget;
var isRangeStart = (node) => node.nodeType === 8 && isHydrationRangeStart(node.data);
var isRangeEnd = (node) => isComment2(node, "]");
var isComponentClose = (node) => !!node.$cc;
function pairRange(open, close) {
  open.$fe = close;
  if (open.data === "[$")
    close.$cc = 1;
}
var isComment2 = (node, data) => node.nodeType === 8 && node.data === data;
var isBoundaryMarker = (node) => isRangeStart(node) || isRangeEnd(node) || isComment2(node, "teleport start") || isComment2(node, "teleport end");
function createFragmentClaim() {
  return { start: null };
}
function claimFragmentStart(claim) {
  const node = currentHydrationNode;
  if (node && (isComment2(node, "[") || isComment2(node, "[!"))) {
    claim.start = node;
    setCurrentHydrationNode(node.nextSibling);
  }
}
var currentComponentRange = null;
var blockDepth = 0;
function enterComponentRange(range) {
  range.depth = blockDepth;
  range.prev = currentComponentRange;
  currentComponentRange = range;
}
function exitComponentRange(range) {
  currentComponentRange = range.prev;
}
function isSingleRootHere(single) {
  const range = currentComponentRange;
  return range && range.single !== undefined ? range.single : single;
}
function releaseSharedRange() {
  const range = locateSharedRange();
  const node = currentHydrationNode;
  const open = range && node && node.previousSibling;
  if (open && isComment2(open, "[$") && open.$fe === range.close) {
    range.close = null;
    range.unit = open;
    setCurrentHydrationNode(open);
  }
}
function locateSharedRange() {
  for (let range = currentComponentRange;range; range = range.prev) {
    if (range.close)
      return range;
    if (range.unit)
      break;
  }
  return null;
}
function isCurrentComponentClose(node) {
  for (let range = currentComponentRange;range; range = range.prev)
    if (range.close)
      return range.close === node;
  return false;
}
function collectHydratingRoots(instance, roots) {
  let range = currentComponentRange;
  while (range) {
    if (range.instance === instance)
      return collectHydrationElements(range.cursor.start, roots);
    range = range.prev;
  }
}
function locateComponentRoot() {
  const range = currentComponentRange;
  if (range && range.unit && range.depth === blockDepth && currentHydrationNode !== range.unit) {
    const unit = range.unit;
    const parent = unit.parentNode;
    if (!isRecreatedNode(unit))
      warnHydrationNodeMismatch(unit, `more root nodes`);
    const open = /* @__PURE__ */ createComment("[$");
    const close = claimAnchor(/* @__PURE__ */ createComment("]"));
    markRecreatedNode(open);
    markRecreatedNode(close);
    parent.insertBefore(close, nextLogicalSibling(unit));
    parent.insertBefore(open, unit);
    pairRange(open, close);
    updateLastLocatedLogicalChild(parent, unit, open);
    replaceComponentUnit(unit, open, range.prev);
    range.unit = null;
    range.close = close;
    setCurrentHydrationNode(close);
  }
}
function replaceComponentUnit(from, to, range = currentComponentRange) {
  for (;range; range = range.prev)
    if (range.unit === from)
      range.unit = to;
}
function setCurrentHydrationNode(node) {
  currentHydrationNode = skipUntrackedAnchors(node);
}
function advanceHydrationNode(node) {
  let next = skipUntrackedAnchors(node.nextSibling);
  if (next && currentHydrationNode === next)
    return;
  while (!next) {
    const parent = node.parentNode;
    if (!parent)
      break;
    node = parent;
    next = skipUntrackedAnchors(node.nextSibling);
  }
  if (currentHydrationNode !== next)
    currentHydrationNode = next;
}
function enterHydrationCursor(claim, isBlankText) {
  const cursor = captureHydrationCursor();
  locateHydrationNode(claim, isBlankText);
  cursor.start = currentHydrationNode;
  return cursor;
}
function captureHydrationCursor() {
  if (false)
    ;
  const cursor = {
    start: null,
    resume: insertionParent ? currentHydrationNode : undefined
  };
  if (insertionParent)
    blockDepth++;
  return cursor;
}
function exitHydrationCursor(cursor) {
  if (!cursor)
    return;
  if (false) {}
  if (cursor.resume !== undefined) {
    blockDepth--;
    setCurrentHydrationNode(cursor.resume);
  }
}
function adoptTemplateImpl(node, template, ns, nested = false, target = parseAdoptTargetImpl(template)) {
  if (target.blank)
    node = resolveBlankTextTarget(node, /* @__PURE__ */ parentNode(node));
  else if (!matchesAdoptTarget(node, target))
    node = handleMismatch(node, template, ns, target, nested);
  else if (target.type === 3)
    hydrateTextNode(node, template);
  advanceHydrationNode(node);
  return node;
}
function locateUnitEnd(node) {
  if (node.nodeType === 8) {
    const data = node.data;
    if (isHydrationRangeStart(data))
      return locateEndAnchor(node);
    else if (data === "teleport start")
      return locateEndAnchor(node, data, "teleport end");
  }
  return node;
}
function nextLogicalSibling(node) {
  return skipUntrackedAnchors(locateUnitEnd(node).nextSibling);
}
function skipUntrackedAnchors(node) {
  while (node !== null && node.$vha & 2)
    node = node.nextSibling;
  return node;
}
function locateHydrationNodeImpl(claim, isBlankText) {
  let node;
  if (insertionAnchor)
    node = insertionAnchor;
  else if (insertionParent) {
    node = locateChildByLogicalIndex(insertionParent, insertionIndex || 0);
    if (!node) {
      if (isBlankText)
        node = resolveBlankTextTarget(null, insertionParent);
      else
        node = insertionParent.appendChild(/* @__PURE__ */ createComment(""));
      setLastLocatedLogicalChild(insertionParent, node, insertionIndex || 0);
    }
  } else {
    locateComponentRoot();
    node = currentHydrationNode;
  }
  if (false)
    ;
  resetInsertionState();
  setCurrentHydrationNode(node);
  if (claim)
    claimFragmentStart(claim);
}
function locateEndAnchor(node, open, close = "]") {
  if (node.$fe)
    return node.$fe;
  const stack = [node];
  while ((node = /* @__PURE__ */ _next(node)) && stack.length > 0)
    if (node.nodeType === 8) {
      const data = node.data;
      if (open ? data === open : isHydrationRangeStart(data)) {
        if (node.$fe)
          node = node.$fe;
        else
          stack.push(node);
      } else if (data === close) {
        pairRange(stack.pop(), node);
        if (stack.length === 0)
          return node;
      }
    }
  return null;
}
function locateClaimedEnd(start) {
  if (start.$fe)
    return start.$fe;
  const node = currentHydrationNode;
  if (node && isRangeEnd(node) && !isClaimedAnchor(node))
    return start.$fe = node;
  return locateEndAnchor(start);
}
function insertMissingRange(open, close, expected) {
  const node = currentHydrationNode;
  const parent = node.parentNode;
  if (!isRecreatedNode(node))
    warnHydrationNodeMismatch(node, expected);
  const isBoundary = isClaimedAnchor(node) || isRangeEnd(node);
  const next = isBoundary ? node : removeHydrationNode(node);
  const start = /* @__PURE__ */ createComment(open);
  const end = /* @__PURE__ */ createComment(close);
  markRecreatedNode(start);
  markRecreatedNode(end);
  parent.insertBefore(start, next);
  parent.insertBefore(end, next);
  start.$fe = end;
  if (!isBoundary) {
    updateLastLocatedLogicalChild(parent, node, start);
    replaceComponentUnit(node, start);
  }
  setCurrentHydrationNode(start);
}
function hydrateChainBranch(claim, index) {
  const node = currentHydrationNode;
  if (claim.start || !node || node.nodeType !== 8 || !isVaporBranchStart(node.data))
    return null;
  const start = node;
  if (+start.data.slice(1) === index) {
    claim.start = start;
    setCurrentHydrationNode(start.nextSibling);
    return null;
  }
  warnHydrationNodeMismatch(start, `branch ${index} of the v-if chain`);
  const close = locateEndAnchor(start);
  removeFragmentNodes(start, close);
  advanceHydrationNode(close);
  return claimAnchor(close);
}
function renderChainBranch(frag, close, render, key, noScope) {
  frag.anchor = close;
  runWithoutHydration(() => frag.update(render, key, noScope));
}
function handleMismatch(node, template, ns, target, nested) {
  const container = /* @__PURE__ */ parentNode(node);
  if (!isRecreatedNode(container) && !isRecreatedNode(node))
    warnHydrationNodeMismatch(node, template);
  const shouldPreserveAnchor = isClaimedAnchor(node) || isRangeEnd(node);
  const next = shouldPreserveAnchor ? node : removeHydrationNode(node);
  let newNode;
  if (template[0] !== "<")
    newNode = /* @__PURE__ */ createTextNode(template);
  else {
    const { bare } = target;
    newNode = bare ? /* @__PURE__ */ createElement(bare, bare === "svg" ? 1 : bare === "math" ? 2 : ns) : parseTemplate(template, ns).cloneNode(true);
    if (newNode.nodeType === 1) {
      if (nested) {
        const descendants = newNode.querySelectorAll("*");
        for (let i = 0;i < descendants.length; i++)
          markRecreatedNode(descendants[i]);
      }
      const slotScopeIds = currentRenderContext.slotScopeIds;
      if (slotScopeIds)
        setElementScopeIdsDeep(newNode, slotScopeIds);
    }
  }
  markRecreatedNode(newNode);
  container.insertBefore(newNode, next);
  if (!shouldPreserveAnchor) {
    updateLastLocatedLogicalChild(container, node, newNode);
    replaceComponentUnit(node, newNode);
  }
  if (!nested) {
    currentMismatch = newNode;
    setIsHydrating(false);
  }
  return newNode;
}
function parseAdoptTargetImpl(template, isStatic = false) {
  let type;
  let tag = null;
  let tagUpper = null;
  let blank = false;
  let bare = null;
  if (template[0] !== "<") {
    type = 3;
    blank = !isStatic && (template === " " || template === "");
  } else if (template[1] === "!")
    type = 8;
  else {
    type = 1;
    const match = START_TAG_RE.exec(template);
    if (match) {
      tag = match[1].toLowerCase();
      tagUpper = match[1].toUpperCase();
      if (template === `<${match[1]}/>`)
        bare = match[1];
    }
  }
  return {
    type,
    tag,
    tagUpper,
    blank,
    bare
  };
}
function matchesAdoptTarget(node, target) {
  if (node.nodeType !== target.type)
    return false;
  if (target.type !== 1)
    return !isClaimedAnchor(node) && (target.type === 3 || !isBoundaryMarker(node));
  const tagName = node.tagName;
  return !target.tag || tagName === target.tagUpper || tagName === target.tag || tagName.toLowerCase() === target.tag;
}
function hydrateTextNode(text, expected) {
  if (text.data === expected)
    return;
  const parent = text.parentElement;
  if (parent && !isMismatchAllowed(parent, 0)) {
    logMismatchError();
  }
  text.data = expected;
}
function warnHydrationNodeMismatch(node, expected, parent = node.parentElement) {
  if (!isMismatchAllowed(parent, 1)) {
    logMismatchError();
  }
}
function removeFragmentNodes(node, end) {
  const parent = /* @__PURE__ */ parentNode(node);
  if (!parent)
    return;
  while (true) {
    const next = /* @__PURE__ */ _next(node);
    if (next && next !== end)
      remove2(next, parent);
    else
      break;
  }
}
function removeHydrationNode(node, close = null) {
  const parent = /* @__PURE__ */ parentNode(node);
  if (!parent)
    return null;
  const last = locateUnitEnd(node);
  const end = last !== node ? last : null;
  const next = /* @__PURE__ */ _next(end || node);
  if (end) {
    removeFragmentNodes(node, end);
    if (end !== close)
      remove2(end, parent);
  }
  remove2(node, parent);
  return next;
}
function cleanupHydrationTail(node, container, close = null) {
  if (close) {
    let cur = node;
    let hasRemovableNode = false;
    while (cur && cur !== close) {
      if (!isClaimedAnchor(cur))
        hasRemovableNode = true;
      cur = nextLogicalSibling(cur);
    }
    if (!cur)
      return;
    if (!hasRemovableNode) {
      setCurrentHydrationNode(close);
      return;
    }
  }
  const mismatchContainer = container || node.parentElement;
  if (mismatchContainer instanceof Element)
    warnHydrationChildrenMismatch(mismatchContainer);
  if (!container && !close) {
    removeHydrationNode(node);
    return;
  }
  let current = node;
  while (current && current !== close && (!container || current.parentNode === container)) {
    const next = nextLogicalSibling(current);
    if (!isClaimedAnchor(current))
      removeHydrationNode(current, close);
    current = next;
  }
  if (close)
    setCurrentHydrationNode(close);
}
function claimAnchor(node) {
  node.$vha = 1;
  return node;
}
function claimUntrackedAnchor(node) {
  node.$vha = 3;
  return node;
}
function isClaimedAnchor(node) {
  return !!node && !!(node.$vha & 1);
}
var currentMismatch = null;
function hydrateBlock(fn, close) {
  blockDepth++;
  try {
    return finishMismatchRecovery(fn(), close);
  } finally {
    blockDepth--;
    currentMismatch = null;
    setIsHydrating(true);
  }
}
function hydrateBlockWithErrorHandling(fn, instance, type, args) {
  try {
    return finishMismatchRecovery(callWithErrorHandlingOnce(fn, instance, type, args));
  } finally {
    currentMismatch = null;
    setIsHydrating(true);
  }
}
function finishMismatchRecovery(block, close) {
  const root = currentMismatch;
  if (root && block) {
    const parent = root.parentNode;
    const next = root.nextSibling;
    const roots = isArray(block) ? block : [block];
    let i = roots.indexOf(root) + 1;
    if (false)
      ;
    for (;i < roots.length; i++)
      insert(roots[i], parent, next);
    for (let n = root.nextSibling;n && n !== next; n = n.nextSibling)
      n.$vha |= 2;
    if (close)
      trimHydrationBoundary(close);
  }
  return block;
}
function markRecreatedNode(node) {
  node.$rcn = 1;
}
function isRecreatedNode(node) {
  return !!node && node.$rcn === 1;
}
function resolveBlankTextTarget(node, parent) {
  node = skipUntrackedAnchors(node);
  if (node && node.nodeType === 3 && !isClaimedAnchor(node))
    return node;
  const text = /* @__PURE__ */ createTextNode();
  parent.insertBefore(text, node);
  if (node)
    updateLastLocatedLogicalChild(parent, node, text);
  return text;
}
function warnHydrationChildrenMismatch(container) {
  if (container && !isMismatchAllowed(container, 1)) {
    logMismatchError();
  }
}
function enterHydrationBoundary(close) {
  return () => trimHydrationBoundary(close);
}
function trimHydrationBoundary(close) {
  const node = currentHydrationNode;
  if (close && node && node !== close && !(close.compareDocumentPosition(node) & 4))
    cleanupHydrationTail(node, undefined, close);
}
var isInteropEnabled = false;
var interopKey = Symbol(`interop`);
var interopSlotsKey = Symbol(`interopSlots`);
function normalizeEmitsOptions(comp) {
  const cached = comp.__emitsOptions;
  if (cached)
    return cached;
  const raw = comp.emits;
  if (!raw)
    return null;
  let normalized;
  if (isArray(raw)) {
    normalized = {};
    for (const key of raw)
      normalized[key] = null;
  } else
    normalized = raw;
  return comp.__emitsOptions = normalized;
}
function emit(instance, event, ...rawArgs) {
  const vnode = isInteropEnabled && instance.interopVNode;
  baseEmit(instance, vnode ? vnode.props || EMPTY_OBJ : instance.rawValues, defaultPropGetter, event, ...rawArgs);
}
var inOnce = false;
function withOnce(fn, value = true) {
  if (inOnce === value)
    return fn();
  const prev = inOnce;
  try {
    inOnce = value;
    return fn();
  } finally {
    inOnce = prev;
  }
}
var isSuspenseEnabled$1 = false;
var currentUnmountSuspense;
function setCurrentUnmountSuspense(suspense) {
  try {
    return currentUnmountSuspense;
  } finally {
    currentUnmountSuspense = suspense;
  }
}
function runWithUnmountSuspense(suspense, fn) {
  const prev = setCurrentUnmountSuspense(suspense);
  try {
    return fn();
  } finally {
    setCurrentUnmountSuspense(prev);
  }
}
function resolveUnmountSuspense(fallback) {
  return currentUnmountSuspense === undefined ? fallback : currentUnmountSuspense;
}
var deferredEnters = /* @__PURE__ */ new WeakMap;
function deferEnter(suspense, target) {
  const container = suspense.hiddenContainer;
  const targets = deferredEnters.get(container);
  if (targets)
    targets.add(target);
  else
    deferredEnters.set(container, /* @__PURE__ */ new Set([target]));
}
var vdomOwners = /* @__PURE__ */ new WeakMap;
function runVdomOwned() {
  const state = vdomOwners.get(this.i);
  const prev = state.updating;
  state.updating = true;
  try {
    RenderEffect.prototype.run.call(this);
  } finally {
    state.updating = prev;
  }
}
function notifyVdomOwner() {
  RenderEffect.prototype.notify.call(this);
  if (this.flags & 256)
    return;
  const owner = this.i;
  const state = vdomOwners.get(owner);
  if (owner.isMounted && !state.updating) {
    state.stale = true;
    queueJob(state.update, owner.uid);
  }
}
function adoptVdomOwnedEffect(effect, owner) {
  if (vdomOwners.has(owner)) {
    effect.notify = notifyVdomOwner;
    effect.run = runVdomOwned;
  }
}
var RenderEffect = class extends ReactiveEffect {
  constructor(render, noLifecycle = false) {
    super(noLifecycle ? render : undefined);
    this.render = render;
    const instance = currentInstance;
    const vdomOwner = isInteropEnabled && instance && !instance.vapor ? instance : null;
    if (vdomOwner && !vdomOwner.effectCount)
      vdomOwner.effectCount = 1;
    this.order = instance ? instance.effectCount++ : 0;
    if (false)
      ;
    if (false) {}
    this.i = instance;
    this.job = undefined;
    this.flags |= 128;
    if (vdomOwner)
      adoptVdomOwnedEffect(this, vdomOwner);
  }
  createJob() {
    const job = () => {
      if (!(this.flags & 256) && this.dirty) {
        const deferred = isSuspenseEnabled$1 && this.i && this.i.deferredRootUpdates;
        if (deferred) {
          if (isDeferredRootUpdatesLive(deferred)) {
            deferred.effects.push(job);
            return;
          }
          settleDeferredRootUpdates(deferred, job);
          return;
        }
        if (this.i && this.i.selectUpdates)
          queueSelectUpdates(this.i);
        this.run();
      }
    };
    if (this.i)
      job.i = this.i;
    job.flags |= 2;
    return this.job = job;
  }
  fn() {
    const instance = this.i;
    const scope = this.subs ? this.subs.sub : undefined;
    const hasUpdateHooks = instance && (instance.bu || instance.u || instance.hasVNodeHooks);
    let measuring = false;
    if (false) {}
    const prev = setCurrentInstance(instance, scope);
    try {
      if (hasUpdateHooks && instance.isMounted && !instance.isUpdating) {
        instance.isUpdating = true;
        try {
          instance.bu && invokeArrayFns(instance.bu);
          instance.hasVNodeHooks && invokeComponentVNodeHook(instance, "onVnodeBeforeUpdate");
          this.render();
        } catch (err) {
          instance.isUpdating = false;
          throw err;
        }
        let updateJob = this.updateJob;
        if (!updateJob)
          updateJob = this.updateJob = () => {
            instance.isUpdating = false;
            instance.u && invokeArrayFns(instance.u);
            instance.hasVNodeHooks && invokeComponentVNodeHook(instance, "onVnodeUpdated");
          };
        queuePostRenderEffect(updateJob, undefined, instance.suspense);
      } else
        this.render();
    } finally {
      restoreCurrentInstance(prev);
      if (false) {}
    }
  }
  notify() {
    if (!(this.flags & 256))
      queueJob(this.job || this.createJob(), this.i ? this.i.uid : undefined, false, this.order);
  }
};
function renderEffect(fn, noLifecycle = false) {
  if (inOnce)
    return fn();
  new RenderEffect(fn, noLifecycle).run();
}
function registerSelectUpdate(update) {
  const instance = currentInstance;
  if (isInteropEnabled && !instance.vapor) {
    let active = true;
    const hook = () => {
      if (active)
        update();
    };
    const hooks = instance.u || (instance.u = []);
    hooks.unshift(hook);
    onScopeDispose(() => {
      active = false;
      remove(hooks, hook);
    });
    return hook;
  } else {
    const updates = instance.selectUpdates || (instance.selectUpdates = /* @__PURE__ */ new Set);
    updates.add(update);
    onScopeDispose(() => updates.delete(update));
    return update;
  }
}
function queueSelectUpdates(instance) {
  if (instance.selectUpdates.size)
    queuePostRenderEffect(instance.selectUpdateJob || (instance.selectUpdateJob = () => {
      for (const update of instance.selectUpdates)
        update();
    }), instance.uid, instance.suspense);
}
var isAsyncComponentEnabled = false;
var isKeepAliveEnabled$1 = false;
function getKeepAliveContext(instance) {
  let owner = instance;
  while (isAsyncComponentEnabled && owner && owner.vapor && isAsyncWrapper(owner))
    owner = owner.parent;
  return owner && owner.vapor && isKeepAlive(owner) ? owner.ctx : null;
}
function _typeof(o) {
  "@babel/helpers - typeof";
  return _typeof = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(o) {
    return typeof o;
  } : function(o) {
    return o && typeof Symbol == "function" && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
function toPrimitive(t, r) {
  if (_typeof(t) != "object" || !t)
    return t;
  var e = t[Symbol.toPrimitive];
  if (e !== undefined) {
    var i = e.call(t, r || "default");
    if (_typeof(i) != "object")
      return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (r === "string" ? String : Number)(t);
}
function toPropertyKey(t) {
  var i = toPrimitive(t, "string");
  return _typeof(i) == "symbol" ? i : i + "";
}
function _defineProperty(e, r, t) {
  return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
    value: t,
    enumerable: true,
    configurable: true,
    writable: true
  }) : e[r] = t, e;
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread2(e) {
  for (var r = 1;r < arguments.length; r++) {
    var t = arguments[r] != null ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function(r) {
      _defineProperty(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
}
var fallthroughOnlyKey = Symbol("");
function resolveSource(source) {
  return isFunction(source) ? resolveFunctionSource(source) : source;
}
function resolveFunctionSource(source) {
  if (source._cache)
    return source._cache.value;
  const parent = currentInstance && currentInstance.parent;
  if (parent) {
    const prev = setCurrentInstance(parent, getCurrentScope());
    let cache;
    try {
      cache = source._cache = computed((oldValue) => {
        const prevInner = setCurrentInstance(parent);
        try {
          return stabilizeDynamicSourceValue(oldValue, source());
        } finally {
          restoreCurrentInstance(prevInner);
        }
      });
      onScopeDispose(() => source._cache = undefined);
    } finally {
      restoreCurrentInstance(prev);
    }
    return cache.value;
  }
  return source();
}
function readSource(source) {
  return isFunction(source) ? source() : source;
}
function normalizePropValue(key, value, prevValue) {
  if (key === "class")
    return value && !isString(value) ? normalizeClass(value) : value;
  return key === "style" && isObject(value) ? stabilizeDynamicSourceValue(prevValue, normalizeStyle([value])) : value;
}
function stabilizeDynamicSourceValue(oldValue, value) {
  if (!isPlainObject(oldValue) || !isPlainObject(value))
    return value;
  const oldKeys = Object.keys(oldValue);
  const newKeys = Object.keys(value);
  if (oldKeys.length !== newKeys.length)
    return value;
  for (let i = 0;i < newKeys.length; i++) {
    const key = newKeys[i];
    if (!hasOwn(oldValue, key) || !Object.is(oldValue[key], value[key]))
      return value;
  }
  return oldValue;
}
function getPropsProxyHandlers(comp) {
  if (comp.__propsHandlers)
    return comp.__propsHandlers;
  const propsOptions = normalizePropsOptions(comp)[0];
  const emitsOptions = normalizeEmitsOptions(comp);
  const isProp = propsOptions ? (key) => isString(key) && hasOwn(propsOptions, camelize(key)) : NO;
  const isAttr = propsOptions || emitsOptions ? (key) => isString(key) && key !== "$" && !isReservedProp(key) && !isProp(key) && !isEmitListener(emitsOptions, key) : (key) => isString(key) && !isReservedProp(key);
  const getProp = (target, key) => {
    if (key === "__v_isReactive" || key === "__v_isShallow")
      return true;
    if (isProp(key)) {
      const instance = target.i;
      trackPropsValue(instance, key);
      return instance.propsValues[key];
    }
    return Object.prototype[key];
  };
  const propsHandlers = propsOptions ? {
    get: getProp,
    has: (_, key) => isProp(key),
    ownKeys: () => Object.keys(propsOptions),
    getOwnPropertyDescriptor(target, key) {
      if (isProp(key))
        return {
          configurable: true,
          enumerable: true,
          get: () => getProp(target, key)
        };
    }
  } : null;
  if (false)
    ;
  const getAttr = (target, key) => {
    if (isAttr(key)) {
      const instance = target.i;
      trackPropsValue(instance, key);
      if (hasOwn(instance.propsValues, key))
        return instance.propsValues[key];
    }
    return Object.prototype[key];
  };
  const hasAttr = (target, key) => {
    if (!isAttr(key))
      return false;
    const instance = target.i;
    trackPropsValue(instance, key);
    return hasOwn(instance.propsValues, key);
  };
  const attrsHandlers = {
    get: getAttr,
    has: hasAttr,
    ownKeys(target) {
      const instance = target.i;
      trackPropsValue(instance, ATTR_KEYS);
      return Object.keys(instance.propsValues).filter(isAttr);
    },
    getOwnPropertyDescriptor(target, key) {
      if (hasAttr(target, key))
        return {
          configurable: true,
          enumerable: true,
          get: () => getAttr(target, key)
        };
    }
  };
  if (false)
    ;
  const readAttrs = (instance) => {
    trackPropsValue(instance, ATTR_KEYS);
    const values = instance.propsValues;
    let attrs;
    for (const key in values)
      if (isAttr(key)) {
        trackPropsValue(instance, key);
        (attrs || (attrs = Object.create(null)))[key] = values[key];
      }
    return attrs || EMPTY_OBJ;
  };
  return comp.__propsHandlers = [
    propsHandlers,
    attrsHandlers,
    readAttrs
  ];
}
function normalizePropsOptions(comp) {
  const cached = comp.__propsOptions;
  if (cached)
    return cached;
  const raw = comp.props;
  if (!raw)
    return EMPTY_ARR;
  const normalized = {};
  const needCastKeys = [];
  baseNormalizePropsOptions(raw, normalized, needCastKeys);
  return comp.__propsOptions = [normalized, needCastKeys];
}
function resolveDefault(factory, instance) {
  const prev = setCurrentInstance(instance);
  try {
    return factory.call(null, instance.props);
  } finally {
    restoreCurrentInstance(prev);
  }
}
function hasFallthroughAttrs(comp, rawProps) {
  if (rawProps) {
    if (rawProps.$ || isInteropEnabled && rawProps[interopKey])
      return true;
    const propsOptions = comp.props ? normalizePropsOptions(comp)[0] : null;
    const emitsOptions = normalizeEmitsOptions(comp);
    for (const key in rawProps)
      if (!(propsOptions && hasOwn(propsOptions, camelize(key))) && !isReservedProp(key) && !isEmitListener(emitsOptions, key))
        return true;
  }
  return false;
}
var RAW_VALUES_KEY = Symbol("");
var ATTR_KEYS = Symbol("");
var INITIAL_RAW_VALUES = {};
function trackPropsValue(instance, key) {
  if (!instance.hasDynamicProps || activeSub === undefined)
    return;
  const deps = instance.propsDeps || (instance.propsDeps = /* @__PURE__ */ new Map);
  let dep = deps.get(key);
  if (!dep)
    deps.set(key, dep = new Dep(deps, key));
  trackDep(dep, instance.propsValues, key);
}
function triggerPropsValue(instance, key, newValue, oldValue) {
  const deps = instance.propsDeps;
  if (deps) {
    const dep = deps.get(key);
    if (dep)
      triggerDep(dep, instance.propsValues, key, newValue, oldValue);
  }
}
function initInputs(instance, once = false) {
  const scope = isKeepAliveEnabled$1 && instance.inputScope || instance.scope;
  const prevEffect = isKeepAliveEnabled$1 && instance.inputEffect;
  if (prevEffect)
    prevEffect.stop();
  const parent = instance.parent || instance;
  const rawProps = instance.rawProps;
  const cells = instance.slotSources;
  const prev = setCurrentInstance(parent, scope);
  try {
    const dynamicSources = rawProps.$;
    const isInterop = isInteropEnabled && !!rawProps[interopKey];
    const canRebind = isKeepAliveEnabled$1 && !!instance.inputScope;
    const hasGetters = hasDynamicPropsSource(rawProps);
    if (once || !cells && (isInterop || !canRebind && !hasGetters)) {
      instance.hasDynamicProps = !once && isInterop;
      deliverInputs(instance, isInterop ? rawProps : collectInputs(rawProps, cells), cells);
      return;
    }
    instance.hasDynamicProps = canRebind || hasGetters;
    const hasStaticKeys = !dynamicSources;
    let hasDelivered = false;
    const effect = new RenderEffect(() => {
      const prevRawValues = instance.rawValues;
      const prevInner = setCurrentInstance(parent, scope);
      let rawValues;
      let propsToUpdate;
      try {
        if (!hasDelivered || instance.hasDynamicProps) {
          if (hasDelivered && hasStaticKeys)
            propsToUpdate = collectPropsToUpdate(rawProps, prevRawValues);
          else {
            rawValues = collectProps(rawProps, prevRawValues.style);
            if (hasDelivered && stabilizeDynamicSourceValue(prevRawValues, rawValues) === prevRawValues)
              rawValues = undefined;
          }
        }
        if (cells)
          collectSlotSources(cells);
      } finally {
        restoreCurrentInstance(prevInner);
      }
      if (effect.active) {
        hasDelivered = false;
        deliverInputs(instance, rawValues, cells, propsToUpdate);
        hasDelivered = true;
      }
    }, true);
    if (canRebind)
      instance.inputEffect = effect;
    if (!prevEffect) {
      effect.run();
      if (!effect.deps && !canRebind) {
        effect.stop();
        instance.hasDynamicProps = false;
      }
    } else {
      if (scope.flags & 256)
        effect.pause();
      effect.notify();
    }
  } finally {
    restoreCurrentInstance(prev);
  }
}
function collectInputs(rawProps, cells) {
  const prevSub = setActiveSub();
  try {
    const rawValues = collectProps(rawProps);
    if (cells)
      collectSlotSources(cells);
    return rawValues;
  } finally {
    setActiveSub(prevSub);
  }
}
function deliverInputs(instance, rawValues, cells, propsToUpdate) {
  let changed = false;
  const prevSub = setActiveSub();
  startBatch();
  try {
    if (instance && (rawValues || propsToUpdate))
      changed = updateProps(instance, rawValues || instance.rawValues, propsToUpdate);
    if (cells)
      changed = commitSlotSources(cells) || changed;
  } finally {
    try {
      endBatch();
    } finally {
      setActiveSub(prevSub);
    }
  }
  return changed;
}
function collectSlotSources(cells) {
  for (let i = 0;i < cells.length; i++) {
    const cell = cells[i];
    cell.next = cell.source();
  }
}
function commitSlotSources(cells) {
  let changed = false;
  for (let i = 0;i < cells.length; i++) {
    const cell = cells[i];
    const next = stabilizeDynamicSourceValue(cell.committed, cell.next);
    cell.next = undefined;
    if (hasChanged(next, cell.committed)) {
      changed = true;
      cell.committed = next;
      triggerDep(cell);
    }
  }
  return changed;
}
function hasDynamicPropsSource(rawProps) {
  if (rawProps.$)
    return true;
  for (const key in rawProps)
    if (isFunction(rawProps[key]))
      return true;
  return false;
}
function collectProps(rawProps, prevStyle) {
  const rawValues = Object.create(null);
  const dynamicSources = rawProps.$ || EMPTY_ARR;
  const attrs = rawProps[fallthroughOnlyKey] ? dynamicSources[0]() : undefined;
  const isMerging = attrs ? attrs !== EMPTY_OBJ : dynamicSources.length > 0;
  for (let i = -1;i < dynamicSources.length; i++) {
    const source = i < 0 ? rawProps : dynamicSources[i];
    const isDynamic = isFunction(source);
    const resolved = attrs && i === 0 ? attrs : isDynamic ? source() : source;
    for (const key in resolved) {
      if (i < 0 && key === "$")
        continue;
      const value = isDynamic ? resolved[key] : readSource(resolved[key]);
      if (!isMerging)
        rawValues[key] = value;
      else if (key === "class") {
        if (rawValues.class !== value)
          rawValues.class = normalizeClass([rawValues.class, value]);
      } else if (key === "style")
        rawValues.style = normalizeStyle([rawValues.style, value]);
      else if (isOn(key)) {
        const existing = rawValues[key];
        if (value && existing !== value && !(isArray(existing) && existing.includes(value)))
          rawValues[key] = existing ? [].concat(existing, value) : value;
        else if (value == null && existing == null && !isModelListener(key))
          rawValues[key] = value;
      } else if (key !== "")
        rawValues[key] = value;
    }
  }
  if (isMerging) {
    if (rawValues.style)
      rawValues.style = stabilizeDynamicSourceValue(prevStyle, rawValues.style);
  } else {
    if (rawValues.class)
      rawValues.class = normalizePropValue("class", rawValues.class);
    if (rawValues.style)
      rawValues.style = normalizePropValue("style", rawValues.style, prevStyle);
  }
  return rawValues;
}
function collectPropsToUpdate(rawProps, prevRawValues) {
  let propsToUpdate;
  for (const key in rawProps) {
    const source = rawProps[key];
    if (isFunction(source)) {
      const prevValue = prevRawValues[key];
      const value = normalizePropValue(key, source(), prevValue);
      if (hasChanged(value, prevValue))
        (propsToUpdate || (propsToUpdate = [])).push(key, value);
    }
  }
  return propsToUpdate;
}
function updateProps(instance, rawValues, propsToUpdate) {
  const propsValues = instance.propsValues;
  const [options, needCastKeys] = normalizePropsOptions(instance.type);
  const emitsOptions = normalizeEmitsOptions(instance.type);
  const prevRawValues = instance.rawValues;
  const isInitial = prevRawValues === INITIAL_RAW_VALUES;
  if (propsToUpdate)
    for (let i = 0;i < propsToUpdate.length; i += 2)
      rawValues[propsToUpdate[i]] = propsToUpdate[i + 1];
  else if (!isInitial)
    rawValues = stabilizeDynamicSourceValue(prevRawValues, rawValues);
  instance.rawValues = rawValues;
  if (propsToUpdate || !isInitial && rawValues !== prevRawValues)
    triggerPropsValue(instance, RAW_VALUES_KEY);
  const vnode = isInteropEnabled && instance.interopVNode;
  if (vnode && vnode.vi)
    vnode.props = _objectSpread2({}, rawValues);
  const present = propsToUpdate || isInitial ? undefined : Object.create(null);
  let rawCastValues;
  const keys = propsToUpdate || Object.keys(rawValues);
  for (let i = 0;i < keys.length; i += propsToUpdate ? 2 : 1) {
    let key = keys[i];
    if (isReservedProp(key)) {
      if (isOn(key) && !(isAsyncComponentEnabled && isAsyncWrapper(instance)))
        instance.hasVNodeHooks = true;
      continue;
    }
    const value = rawValues[key];
    const camelKey = camelize(key);
    if (options && hasOwn(options, camelKey)) {
      key = camelKey;
      if (needCastKeys && needCastKeys.includes(key)) {
        if (!rawCastValues)
          rawCastValues = Object.create(null);
        rawCastValues[key] = value;
        continue;
      }
    } else if (isEmitListener(emitsOptions, key))
      continue;
    if (present)
      present[key] = true;
    setPropValue(instance, key, value, isInitial);
  }
  if (needCastKeys && (rawCastValues || !propsToUpdate))
    for (let i = 0;i < needCastKeys.length; i++) {
      const key = needCastKeys[i];
      const isAbsent = !rawCastValues || !hasOwn(rawCastValues, key);
      if (isAbsent && propsToUpdate)
        continue;
      setPropValue(instance, key, resolvePropValue(options, key, isAbsent ? undefined : rawCastValues[key], instance, resolveDefault, isAbsent), isInitial);
      if (present)
        present[key] = true;
    }
  if (!propsToUpdate) {
    for (const key in options)
      if (present ? !present[key] : !hasOwn(propsValues, key)) {
        setPropValue(instance, key, resolvePropValue(options, key, undefined, instance, resolveDefault, true), isInitial);
        if (present)
          present[key] = true;
      }
    if (present) {
      for (const key in propsValues)
        if (!present[key]) {
          const oldValue = propsValues[key];
          delete propsValues[key];
          triggerPropsValue(instance, key, undefined, oldValue);
          triggerPropsValue(instance, ATTR_KEYS);
        }
    }
  }
  if (false) {}
  return !!propsToUpdate || rawValues !== prevRawValues;
}
function setPropValue(instance, key, value, isInitial) {
  const propsValues = instance.propsValues;
  if (isInitial) {
    propsValues[key] = value;
    return;
  }
  const hadKey = hasOwn(propsValues, key);
  const oldValue = propsValues[key];
  propsValues[key] = value;
  if (!hadKey) {
    triggerPropsValue(instance, key, value);
    triggerPropsValue(instance, ATTR_KEYS);
  } else if (hasChanged(value, oldValue))
    triggerPropsValue(instance, key, value, oldValue);
}
var SLOT_ROOT = 2048;
function addEventListener2(el, event, handler, options) {
  el.addEventListener(event, handler, options);
  return () => el.removeEventListener(event, handler, options);
}
function on(el, event, handler, options) {
  if (isArray(handler))
    handler.forEach((fn) => on(el, event, fn, options));
  else {
    if (!handler)
      return;
    el.addEventListener(event, createInvoker(handler), options);
  }
}
function setListener(el, key, value) {
  const invokers = el.$vei || (el.$vei = {});
  const invoker = invokers[key] || (invokers[key] = {
    own: null,
    attrs: null,
    handlers: null,
    remove: undefined,
    fired: false
  });
  invoker[isApplyingFallthroughProps ? "attrs" : "own"] = value;
  if (composeHandlers(invoker).length) {
    if (!invoker.remove && !invoker.fired)
      attachInvoker(el, key, invoker);
  } else if (invoker.remove) {
    invoker.remove();
    invoker.remove = undefined;
  }
}
function composeHandlers(invoker) {
  const { own, attrs } = invoker;
  const handlers = invoker.handlers = [];
  if (isArray(own)) {
    for (const fn of own)
      if (fn)
        handlers.push(fn);
  } else if (own)
    handlers.push(own);
  if (attrs) {
    const ownCount = handlers.length;
    for (const fn of isArray(attrs) ? attrs : [attrs])
      if (fn) {
        const at = handlers.indexOf(fn);
        if (at < 0 || at >= ownCount)
          handlers.push(fn);
      }
  }
  return handlers;
}
function attachInvoker(el, key, invoker) {
  const [event, options] = parseEventName(key);
  const once = !!options && options.once;
  const i = currentInstance;
  invoker.remove = addEventListener2(el, event, (e) => {
    if (once)
      invoker.fired = true;
    const handlers = invoker.handlers || composeHandlers(invoker);
    if (handlers.length > 1) {
      const originalStop = e.stopImmediatePropagation;
      e.stopImmediatePropagation = () => {
        originalStop.call(e);
        e._stopped = true;
      };
    }
    const args = [e];
    for (const handler of handlers) {
      if (e._stopped)
        break;
      callWithAsyncErrorHandling(handler, i, 5, args);
    }
  }, options);
}
function createInvoker(handler) {
  const i = currentInstance;
  return (...args) => callWithAsyncErrorHandling(handler, i, 5, args);
}
var applyTransitionHooks;
var deferBranchUpdateDuringLeave;
var removeBranchWithLeave;
var deferSlotRootFlip;
var isTransitionEnabled$1 = false;
var isTransitionDefined = false;
function isVaporTransitionHooks(hooks) {
  return !!hooks && hooks.__vapor === true;
}
var displayName = "VaporTransition";
function isVaporTransition(component) {
  return component.displayName === displayName;
}
var groupName = "VaporTransitionGroup";
function isVaporTransitionGroup(component) {
  return component.name === groupName;
}
var isTeleportEnabled = false;
function isVaporTeleport(value) {
  return !!(value && value.__isTeleport && value.__vapor);
}
function isTeleportFragment(value) {
  return !!(value && value.__vf & 32);
}
var waitingTeleports = 0;
var earlyHost;
function connectTeleports(node, parent) {
  const list = node.$tp;
  node.$tp = undefined;
  const host = earlyHost || (parent.isConnected ? undefined : parent.getRootNode());
  if (host) {
    const hostList = host.$tp || (host.$tp = []);
    for (const teleport of list) {
      teleport.connectHost = host;
      hostList.push(teleport);
    }
  } else
    for (const teleport of list)
      teleport.connect();
}
var shouldSkipFallthroughKey = (el, key) => {
  const instance = currentInstance;
  return !isApplyingFallthroughProps && el.$root && instance.hasFallthrough && instance.type.inheritAttrs !== false && key in instance.attrs && (!shouldUseFunctionalFallthrough(instance.type) || isFunctionalFallthroughKey(key));
};
function setProp(el, key, value) {
  if (key in el)
    setDOMProp(el, key, value);
  else
    setAttr(el, key, value);
}
function setAttr(el, key, value, isSVG = false, forceHydrate = true) {
  if (shouldSkipFallthroughKey(el, key))
    return;
  if (key === "true-value")
    el._trueValue = value;
  else if (key === "false-value")
    el._falseValue = value;
  const cacheKey = `$a$${key}`;
  if (isHydrating$1 && !isRecreatedNode(el)) {
    if (skipHydratedWrite(el, key, value, forceHydrate)) {
      el[cacheKey] = value;
      return;
    }
  }
  if (value !== el[cacheKey]) {
    el[cacheKey] = value;
    if (isSVG && key.startsWith("xlink:")) {
      if (value != null)
        el.setAttributeNS(xlinkNS, key, value);
      else
        el.removeAttributeNS(xlinkNS, key.slice(6, key.length));
    } else {
      const isBoolean = isSpecialBooleanAttr(key);
      if (value == null || isBoolean && !includeBooleanAttr(value))
        el.removeAttribute(key);
      else
        el.setAttribute(key, isBoolean ? "" : isSymbol(value) ? String(value) : value);
    }
  }
}
function setDOMProp(el, key, value, forceHydrate = true, attrName) {
  if (shouldSkipFallthroughKey(el, key))
    return;
  const cacheKey = `$p$${key}`;
  if (isHydrating$1 && !isRecreatedNode(el)) {
    if (skipHydratedWrite(el, key, value, forceHydrate)) {
      el[cacheKey] = value;
      return;
    }
  }
  if (value === el[cacheKey] && cacheKey in el)
    return;
  el[cacheKey] = value;
  let needRemove = false;
  if (value === "" || value == null) {
    const type = typeof el[key];
    if (type === "boolean")
      value = includeBooleanAttr(value);
    else if (value == null && type === "string") {
      value = "";
      needRemove = true;
    } else if (type === "number") {
      value = 0;
      needRemove = true;
    }
  }
  try {
    el[key] = value;
  } catch (e) {
    if (false)
      ;
  }
  needRemove && el.removeAttribute(attrName || key);
  if ((key === "checked" || key === "selected") && !el.tagName.includes("-"))
    includeBooleanAttr(value) ? el.setAttribute(key, "") : el.removeAttribute(key);
}
function setClass(el, value, isSVG = false, isNormalized = false) {
  if (el.$clsFlags !== undefined)
    el.$clsFlags = undefined;
  if (el.$root)
    setClassIncremental(el, value, isNormalized);
  else {
    if (!isNormalized)
      value = normalizeClass(value);
    if (isHydrating$1 && !isRecreatedNode(el)) {
      if (false) {}
      el.$cls = value;
      return;
    }
    if (value !== el.$cls) {
      el.$cls = value;
      if (isTransitionEnabled$1)
        patchClass(el, value, isSVG);
      else if (value === undefined)
        el.removeAttribute("class");
      else if (isSVG)
        el.setAttribute("class", value);
      else
        el.className = value;
    }
  }
}
function setClassName(el, flags, cls, prefix = "", suffix = "") {
  if (flags === el.$clsFlags)
    return;
  let value = prefix;
  if (isString(cls)) {
    if (flags & 1)
      value += cls;
  } else
    for (let i = 0, bit = 1;i < cls.length; i++, bit <<= 1)
      if (flags & bit)
        value += cls[i];
  if (!prefix && value.charCodeAt(0) === 32)
    value = value.slice(1);
  if (suffix)
    value = value ? `${value} ${suffix}` : suffix;
  if (el.$root || isHydrating$1)
    setClass(el, value, false, true);
  else {
    el.$cls = value;
    if (isTransitionEnabled$1)
      patchClass(el, value, false);
    else
      el.className = value;
  }
  el.$clsFlags = flags;
}
function setClassIncremental(el, value, isNormalized = false) {
  const cacheKey = isApplyingFallthroughProps ? "$clsi$" : "$clsi";
  const normalizedValue = isNormalized ? value : normalizeClass(value);
  if (isHydrating$1 && !isRecreatedNode(el)) {
    el[cacheKey] = normalizedValue;
    return;
  }
  const prev = el[cacheKey];
  if ((value = el[cacheKey] = normalizedValue) !== prev) {
    const nextList = value ? value.split(/\s+/) : EMPTY_ARR;
    if (value)
      el.classList.add(...nextList);
    if (prev) {
      let kept;
      for (const cls of prev.split(/\s+/))
        if (!nextList.includes(cls) && !(kept || (kept = keptClasses(el))).includes(cls))
          el.classList.remove(cls);
    }
    if (value === undefined && !el.classList.length && el.$clsi$ === undefined)
      el.removeAttribute("class");
  }
}
function keptClasses(el) {
  const other = isApplyingFallthroughProps ? el.$clsi : el.$clsi$;
  return other !== undefined ? other.split(/\s+/) : el.$root.cls || EMPTY_ARR;
}
function setStyle2(el, value) {
  if (isHydrating$1 && isReactive(value))
    for (const key in value)
      value[key];
  if (el.$root)
    setStyleIncremental(el, value);
  else {
    const normalizedValue = normalizeStyle(value);
    if (isHydrating$1 && !isRecreatedNode(el)) {
      if (false) {}
      el.$sty = normalizedValue;
      hydrateVShowDisplay(el, normalizedValue);
      return;
    }
    patchStyle(el, el.$sty, el.$sty = normalizedValue);
  }
}
function setStyleIncremental(el, value) {
  const normalizedValue = isString(value) ? parseStringStyle(value) : normalizeStyle(value);
  el[isApplyingFallthroughProps ? "$styi$" : "$styi"] = normalizedValue;
  let next = normalizedValue;
  if ("$styi$" in el) {
    const base = el.$styi !== undefined ? el.$styi : el.$root.sty;
    next = base ? extend({}, base, el.$styi$) : el.$styi$ || {};
  }
  if (isHydrating$1 && !isRecreatedNode(el)) {
    if (false)
      ;
    el.$sty = next;
    hydrateVShowDisplay(el, next);
    return;
  }
  patchStyle(el, el.$sty, el.$sty = next);
}
function hydrateVShowDisplay(el, style) {
  if (vShowOriginalDisplay in el) {
    let display = isString(style) ? parseStringStyle(style).display : style && style.display;
    if (isArray(display))
      display = display[display.length - 1];
    el[vShowOriginalDisplay] = display == null ? "" : String(display).replace(/\s*!important$/, "");
  }
}
function setValue(el, value, forceHydrate = true) {
  if (shouldSkipFallthroughKey(el, "value"))
    return;
  const { tagName } = el;
  if (!inOnce && tagName === "SELECT") {
    if (el.$valueBound === undefined) {
      const update = () => {
        if (el.$valueBound && !("_modelValue" in el)) {
          const value = el._value == null ? "" : String(el._value);
          if (el.value !== value)
            el.value = value;
        }
      };
      const registered = registerSelectUpdate(update);
      const instance = currentInstance;
      if (instance.isMounted) {
        if (isInteropEnabled && !instance.vapor)
          queuePostRenderEffect(registered, instance.uid, instance.suspense);
        else
          queueSelectUpdates(instance);
      }
    }
    el.$valueBound = true;
  }
  const valueDep = el._valueDep;
  const oldRawValue = valueDep && ("_value" in el ? el._value : el.value);
  el._value = value;
  if (valueDep && hasChanged(value, oldRawValue))
    triggerDep(valueDep, el, "_value", value, oldRawValue);
  if (isHydrating$1 && !isRecreatedNode(el)) {
    if (skipHydratedWrite(el, "value", value, forceHydrate))
      return;
  }
  const oldValue = tagName === "OPTION" ? el.getAttribute("value") : el.value;
  const newValue = value == null ? "" : String(value);
  if (oldValue !== newValue)
    el.value = newValue;
  if (value == null)
    el.removeAttribute("value");
  else
    el.setAttribute("value", newValue);
}
function setText(el, value) {
  const parent = isHydrating$1 && !isRecreatedNode(el) ? el.parentNode : null;
  if (parent && !isRecreatedNode(parent)) {
    const clientText = getClientText(parent, value);
    if (el.nodeValue == clientText) {
      el.$txt = clientText;
      return;
    }
    if (parent.nodeType === 1 && !isMismatchAllowed(parent, 0)) {
      logMismatchError();
    }
  }
  if (el.$txt !== value)
    el.nodeValue = el.$txt = value;
}
function setElementText(el, value, forceHydrate = true) {
  value = toDisplayString(value);
  if (isHydrating$1 && !isRecreatedNode(el)) {
    let clientText = getClientText(el, value);
    if (el.textContent === clientText) {
      el.$txt = clientText;
      return;
    }
    if (!isMismatchAllowed(el, 0)) {
      logMismatchError();
    }
    if (skipHydratedWrite(el, "textContent", value, forceHydrate)) {
      el.$txt = value;
      return;
    }
  }
  if (el.$txt !== value)
    el.textContent = el.$txt = value;
}
function setHtml(el, value, forceHydrate = true) {
  value = value == null ? "" : unsafeToTrustedHTML(value);
  if (isHydrating$1 && !isRecreatedNode(el) && skipHydratedWrite(el, "innerHTML", value, forceHydrate)) {
    el.$html = value;
    return;
  }
  if (el.$html !== value)
    el.innerHTML = el.$html = value;
}
function patchDynamicProps(el, props, isSVG, staticKeys) {
  if (el._isVueCE) {
    el._beginPatch();
    try {
      doPatchDynamicProps(el, props, isSVG, staticKeys);
    } finally {
      el._endPatch();
    }
  } else
    doPatchDynamicProps(el, props, isSVG, staticKeys);
}
function doPatchDynamicProps(el, props, isSVG, staticKeys) {
  const cacheKey = `$dprops${isApplyingFallthroughProps ? "$" : ""}`;
  const prevProps = el[cacheKey];
  const nextProps = Object.create(null);
  if (prevProps) {
    for (const key in prevProps)
      if (!(key in props)) {
        if (key === "class" && !isApplyingFallthroughProps)
          setClass(el, undefined, isSVG, true);
        else
          setDynamicProp(el, key, null, isSVG);
        if ((key === "value" || key === ".value") && el.tagName === "SELECT" && !shouldSkipFallthroughKey(el, "value"))
          el.$valueBound = false;
      }
  }
  const hydratedKeys = isHydrating$1 ? staticKeys : undefined;
  for (const key of Object.keys(props)) {
    if (isReservedProp(key))
      continue;
    const value = props[key];
    nextProps[key] = value;
    if (key === "value")
      continue;
    if (prevProps && key in prevProps && !isOn(key) && (value == null || typeof value !== "object") && Object.is(prevProps[key], value))
      continue;
    setDynamicProp(el, key, value, isSVG, hydratedKeys && hydratedKeys.includes(key));
  }
  if ("value" in nextProps)
    setDynamicProp(el, "value", nextProps.value, isSVG, hydratedKeys && hydratedKeys.includes("value"));
  el[cacheKey] = nextProps;
}
function setDynamicProp(el, key, value, isSVG = false, forceHydrate = false) {
  const rawKey = key;
  if (key === "class") {
    const isSet = hasOwn(el, el.$root ? "$clsi" : "$cls");
    const cls = normalizeClass(value);
    setClass(el, cls, isSVG, true);
    if (!cls && !isApplyingFallthroughProps && (value === "" || isSet) && (!isHydrating$1 || isRecreatedNode(el)) && !el.hasAttribute("class"))
      el.setAttribute("class", "");
  } else if (key === "style")
    setStyle2(el, value);
  else if (isOn(key))
    setListener(el, key, value);
  else if (key[0] === "." ? (key = key.slice(1), forceHydrate = true) : key[0] === "^" ? (key = key.slice(1), false) : shouldSetAsProp(el, key, value, isSVG)) {
    if (key === "innerHTML")
      setHtml(el, value, forceHydrate);
    else if (key === "textContent")
      setElementText(el, value, forceHydrate);
    else if (key === "value" && canSetValueDirectly(el.tagName))
      setValue(el, value, forceHydrate);
    else {
      if (isNativeOn(rawKey))
        el[`$a$${key}`] = value;
      setDOMProp(el, key, value, forceHydrate);
    }
  } else if (el._isVueCE && (shouldSetAsPropForVueCE(el, key) || el._def.__asyncLoader && (/[A-Z]/.test(key) || !isString(value))))
    setDOMProp(el, camelize(key), value, forceHydrate, key);
  else {
    if (isNativeOn(rawKey))
      el[`$p$${key}`] = value;
    setAttr(el, key, value, isSVG, forceHydrate);
  }
  return value;
}
function adoptRoot(el, attrs) {
  if (el.$root)
    return;
  const isHydrated = isHydrating$1 && !isRecreatedNode(el);
  const tpl = isHydrated ? el.$tpl : undefined;
  const hydrated = attrs && isHydrated && !tpl ? attrs : undefined;
  const meta = {};
  if (hasOwn(el, "$cls"))
    el.$clsi = el.$cls;
  else if (tpl)
    meta.cls = tpl.cls;
  else if (el.classList.length) {
    meta.cls = Array.from(el.classList);
    if (hydrated && hydrated.class) {
      const merged = hydrated.class.split(/\s+/);
      meta.cls = meta.cls.filter((cls) => !merged.includes(cls));
    }
  }
  if (hasOwn(el, "$sty"))
    el.$styi = isString(el.$sty) ? parseStringStyle(el.$sty) : el.$sty;
  else if (tpl)
    meta.sty = tpl.sty;
  else {
    const style = el.getAttribute("style");
    if (style !== null) {
      const sty = meta.sty = parseStringStyle(style);
      if (hydrated && hydrated.style)
        for (const key in hydrated.style)
          delete sty[key.startsWith("--") ? key : hyphenate(key)];
      if (vShowOriginalDisplay in el) {
        const display = el[vShowOriginalDisplay];
        if (display)
          sty.display = display;
        else
          delete sty.display;
      }
    }
  }
  el.$root = meta;
}
var isOptimized = false;
function optimizePropertyLookup() {
  if (isOptimized)
    return;
  isOptimized = true;
  const proto = Element.prototype;
  proto.$transition = undefined;
  proto.$key = undefined;
  proto.$evtclick = undefined;
  proto.$vei = undefined;
  proto.$root = false;
  proto.$clsFlags = undefined;
  proto.$cls = proto.$sty = "";
  proto.$html = undefined;
  Text.prototype.$txt = undefined;
}
function getClientText(el, value) {
  if (value.indexOf("\r") !== -1)
    value = value.replace(/\r\n?/g, `
`);
  if (value[0] === `
` && (el.tagName === "PRE" || el.tagName === "TEXTAREA"))
    value = value.slice(1);
  return value;
}
function skipHydratedWrite(el, key, value, forceHydrate) {
  return !forceHydrate && !shouldForceHydrate(el, key) || isUnchangedResourceProp(el, key, value);
}
function shouldForceHydrate(el, key) {
  const { tagName } = el;
  return (tagName === "INPUT" || tagName === "OPTION") && (key.endsWith("value") || key === "indeterminate") || tagName.includes("-");
}
var currentSlotClaim = null;
function locateSlotEndAnchor() {
  const claim = currentSlotClaim;
  return claim && claim.start ? locateEndAnchor(claim.start) : null;
}
function insertUntrackedAnchor(parentNode$1, nextNode, anchor) {
  parentNode$1.insertBefore(anchor, nextNode && /* @__PURE__ */ parentNode(nextNode) === parentNode$1 ? nextNode : null);
}
function isReusableAnchorCandidate(node, frag) {
  return !!node && (isComment2(node, "") || false);
}
function reuseOrCreateAfterAnchor(node, resetNodes) {
  const parent = /* @__PURE__ */ parentNode(node);
  return isClaimedAnchor(node) && parent ? {
    kind: "create",
    parent,
    next: node.nextSibling,
    resetNodes
  } : {
    kind: "reuse",
    node,
    resetNodes
  };
}
function prepareDeferredHydrationAnchor(frag, hasRender) {
  const isRevivingDeferredBranch = isInDeferredHydrationBoundary() && hasRender && !(frag.__vf & 4) && !isValidBlock(frag.nodes);
  const reusingDeferredAnchor = isRevivingDeferredBranch && !!frag.anchor && !!frag.anchor.parentNode;
  if (isRevivingDeferredBranch) {
    const node = currentHydrationNode;
    const anchor = frag.anchor || (node && isRangeEnd(node) && node === locateSlotEndAnchor() ? node : null);
    if (anchor)
      setCurrentHydrationNode(claimAnchor(anchor));
  }
  return reusingDeferredAnchor;
}
function planReuseInjectedAnchor(frag) {
  if (frag.__vf & 512 && isClaimedAnchor(currentHydrationNode) && /* @__PURE__ */ parentNode(currentHydrationNode))
    return {
      kind: "reuse",
      node: currentHydrationNode
    };
}
function planReuseOwnClose(frag) {
  const claim = frag.__vf & 4 ? currentSlotClaim : frag.hydrationClaim;
  const close = claim && claim.start ? locateClaimedEnd(claim.start) : null;
  if (close)
    return reuseOrCreateAfterAnchor(close);
}
function planEmptyBranch(frag) {
  const flags = frag.__vf;
  if (isReusableAnchorCandidate(currentHydrationNode, frag))
    return reuseOrCreateAfterAnchor(currentHydrationNode);
  if (!(flags & 512) && currentHydrationNode && isComment2(currentHydrationNode, "teleport anchor")) {
    const parentNode$2 = /* @__PURE__ */ parentNode(currentHydrationNode);
    if (parentNode$2)
      return {
        kind: "create",
        parent: parentNode$2,
        next: currentHydrationNode,
        mark: currentHydrationNode
      };
  }
  if (!(flags & 4) && currentHydrationNode && !isRangeEnd(currentHydrationNode)) {
    const parentNode$3 = /* @__PURE__ */ parentNode(currentHydrationNode);
    if (flags & 512 && parentNode$3)
      return {
        kind: "create-cleanup",
        parent: parentNode$3,
        next: null,
        cleanupStart: currentHydrationNode,
        cleanupUntil: null,
        cleanupContainer: parentNode$3
      };
    if (parentNode$3) {
      const anchor = nextLogicalSibling(currentHydrationNode);
      if (isReusableAnchorCandidate(anchor, frag) && /* @__PURE__ */ parentNode(anchor))
        return reuseOrCreateAfterAnchor(anchor, true);
      return planTrimFromCursor(parentNode$3, anchor);
    }
  }
}
function planTrimFromCursor(parent, next) {
  return {
    kind: "create-cleanup",
    parent,
    next,
    cleanupStart: currentHydrationNode,
    cleanupUntil: next
  };
}
function planRestartFromRuntimeComment(frag) {
  if (isValidBlock(frag.nodes) || !(frag.nodes instanceof Comment))
    return;
  if (isReusableAnchorCandidate(frag.nodes, frag) && /* @__PURE__ */ parentNode(frag.nodes))
    return reuseOrCreateAfterAnchor(frag.nodes, true);
  if (!/* @__PURE__ */ parentNode(frag.nodes) && currentHydrationNode) {
    const parentNode$4 = /* @__PURE__ */ parentNode(currentHydrationNode);
    if (parentNode$4)
      return planTrimFromCursor(parentNode$4, nextLogicalSibling(currentHydrationNode));
  }
}
function planFromBlockBoundary(frag, parentNode, nextNode, close) {
  if (!isValidBlock(frag.nodes) && close && isRangeEnd(close))
    return {
      kind: "create",
      parent: close.parentNode,
      next: close
    };
  if (nextNode && isComponentClose(nextNode) && isFragmentBlock(frag.nodes) && !isCurrentComponentClose(nextNode))
    return {
      kind: "reuse",
      node: nextNode
    };
  return {
    kind: "create",
    parent: parentNode,
    next: nextNode
  };
}
function resolveDynamicAnchor(frag, isEmpty) {
  const { parentNode: parentNode$5, nextNode } = findBlockBoundary(frag.nodes);
  const canUseCursor = !parentNode$5 || currentHydrationNode && /* @__PURE__ */ parentNode(currentHydrationNode) === parentNode$5;
  return (canUseCursor ? planReuseInjectedAnchor(frag) : undefined) || planReuseOwnClose(frag) || (isEmpty && canUseCursor ? planEmptyBranch(frag) : undefined) || planRestartFromRuntimeComment(frag) || planFromBlockBoundary(frag, parentNode$5, nextNode, canUseCursor ? currentHydrationNode : null);
}
function executeAnchorPlan(frag, plan) {
  let advanceAfterRestore = null;
  let exitHydrationBoundary;
  const createRuntimeAnchor = () => {
    var _frag$anchorLabel;
    return frag.anchor = claimUntrackedAnchor(/* @__PURE__ */ createTextNode());
  };
  try {
    switch (plan.kind) {
      case "reuse":
        if (plan.resetNodes)
          frag.nodes = EMPTY_BLOCK;
        frag.anchor = claimAnchor(plan.node);
        if (currentHydrationNode === frag.anchor)
          advanceHydrationNode(frag.anchor);
        else {
          exitHydrationBoundary = enterHydrationBoundary(frag.anchor);
          advanceAfterRestore = frag.anchor;
        }
        break;
      case "create":
        if (plan.resetNodes)
          frag.nodes = EMPTY_BLOCK;
        if (plan.mark)
          claimAnchor(plan.mark);
        insertUntrackedAnchor(plan.parent, plan.next, createRuntimeAnchor());
        break;
      case "create-cleanup": {
        frag.nodes = EMPTY_BLOCK;
        const cleanupParent = /* @__PURE__ */ parentNode(plan.cleanupStart);
        if (cleanupParent)
          updateLastLocatedLogicalChild(cleanupParent, plan.cleanupStart, plan.cleanupUntil, 1);
        if (plan.cleanupUntil)
          exitHydrationBoundary = enterHydrationBoundary(plan.cleanupUntil);
        else {
          cleanupHydrationTail(plan.cleanupStart, plan.cleanupContainer);
          setCurrentHydrationNode(null);
        }
        insertUntrackedAnchor(plan.parent, plan.next, createRuntimeAnchor());
        replaceComponentUnit(plan.cleanupStart, frag.anchor);
        break;
      }
    }
  } finally {
    exitHydrationBoundary && exitHydrationBoundary();
    if (advanceAfterRestore && currentHydrationNode === advanceAfterRestore)
      advanceHydrationNode(advanceAfterRestore);
  }
}
function hydrateDynamicFragmentAnchor(frag, isEmpty = false) {
  executeAnchorPlan(frag, resolveDynamicAnchor(frag, isEmpty));
}
var slotOwnerKey = Symbol("");
var slotWrappersKey = Symbol("");
function normalizeRawSlots(rawSlots) {
  if (!rawSlots)
    return rawSlots;
  if (rawSlots === EMPTY_OBJ)
    return;
  const normalized = isFunction(rawSlots) ? { default: rawSlots } : rawSlots;
  if (normalized[slotOwnerKey] === undefined)
    normalized[slotOwnerKey] = getScopeOwner();
  return normalized;
}
var SlotSourceCell = class extends Dep {
  constructor(source) {
    super();
    this.source = source;
    this.committed = undefined;
    this.next = undefined;
  }
  get value() {
    trackDep(this);
    return this.committed;
  }
};
function isolateSlotSources(rawSlots) {
  const dynamicSources = rawSlots.$;
  if (!dynamicSources)
    return;
  let count = 0;
  for (let i = 0;i < dynamicSources.length; i++)
    if (isFunction(dynamicSources[i]))
      count++;
  if (!count)
    return;
  const cells = new Array(count);
  const isolatedSources = dynamicSources.slice();
  for (let i = 0, n = 0;i < dynamicSources.length; i++) {
    const source = dynamicSources[i];
    if (isFunction(source)) {
      const cell = cells[n++] = new SlotSourceCell(source);
      isolatedSources[i] = isolateSlotSource(cell);
    }
  }
  return [extend({}, rawSlots, { $: isolatedSources }), cells];
}
function isolateSlotSource(cell) {
  const isolated = () => cell.value;
  isolated._cache = cell;
  return isolated;
}
function initSlots(instance) {
  const isolated = isolateSlotSources(instance.rawSlots);
  if (isolated) {
    instance.rawSlots = isolated[0];
    instance.slotSources = isolated[1];
    instance.slots = new Proxy(isolated[0], dynamicSlotsProxyHandlers);
  }
}
function getRawSlotsOwner(slots) {
  return slots ? slots[slotOwnerKey] : undefined;
}
function withSlotOwner(slots, fn) {
  const owner = slots[slotOwnerKey];
  if (owner === undefined)
    return fn();
  const outlet = currentInstance;
  const prev = outlet && outlet.slotOwner;
  if (outlet)
    outlet.slotOwner = owner;
  try {
    return withRenderContext(deriveSlotOwner(currentRenderContext, owner), fn);
  } finally {
    if (outlet)
      outlet.slotOwner = prev;
  }
}
function getOwnedSlot(slots, key, slot) {
  if (slots[slotOwnerKey] === undefined)
    return slot;
  let wrappers = slots[slotWrappersKey];
  if (!wrappers)
    slots[slotWrappersKey] = wrappers = /* @__PURE__ */ new Map;
  const cached = wrappers.get(key);
  if (cached && cached.slot === slot)
    return cached.wrapped;
  const wrapped = (...args) => withSlotOwner(slots, () => slot(...args));
  wrapped._ = slot._;
  wrappers.set(key, {
    slot,
    wrapped
  });
  return wrapped;
}
var dynamicSlotsProxyHandlers = {
  get: (target, key) => key === slotOwnerKey ? undefined : getSlot(target, key) || Object.prototype[key],
  has: (target, key) => !!getSlot(target, key),
  getOwnPropertyDescriptor(target, key) {
    const slot = getSlot(target, key);
    if (slot)
      return {
        configurable: true,
        enumerable: true,
        value: slot
      };
  },
  ownKeys(target) {
    const keys = new Set(Object.keys(target).filter((k) => k !== "$"));
    const dynamicSources = target.$;
    if (dynamicSources)
      for (const source of dynamicSources)
        if (isFunction(source)) {
          const slot = withSlotOwner(target, () => source());
          if (slot) {
            if (isArray(slot))
              for (const s of slot)
                keys.add(String(s.name));
            else
              keys.add(String(slot.name));
          }
        } else
          for (const key of Object.keys(source))
            keys.add(key);
    return [...keys];
  },
  set: (_, key) => key === slotOwnerKey,
  deleteProperty: NO
};
function getSlot(target, key, resolveDynamicSource) {
  const slot = resolveSlot(target, key, resolveDynamicSource);
  if (slot)
    return getOwnedSlot(target, key, isFunction(slot) ? slot : slot.fn);
}
function resolveSlot(target, key, resolveDynamicSource) {
  if (key === "$")
    return;
  const dynamicSources = target.$;
  if (dynamicSources) {
    let i = dynamicSources.length;
    let source;
    while (i--) {
      source = dynamicSources[i];
      if (isFunction(source)) {
        const slot = withSlotOwner(target, () => resolveDynamicSource ? resolveDynamicSource(source) : source());
        if (slot) {
          if (isArray(slot)) {
            for (let j = slot.length - 1;j >= 0; j--)
              if (String(slot[j].name) === key)
                return slot[j];
          } else if (String(slot.name) === key)
            return slot;
        }
      } else if (hasOwn(source, key))
        return source[key];
    }
  }
  if (hasOwn(target, key))
    return target[key];
}
function getScopeOwner() {
  return currentRenderContext.slotOwner || currentInstance;
}
function getCurrentScopeId() {
  const scopeOwner = getScopeOwner();
  return scopeOwner ? scopeOwner.type.__scopeId : undefined;
}
function registerScopeIdOwner(instance, frag) {
  const owners = frag.scopeIdOwners || (frag.scopeIdOwners = []);
  if (!owners.includes(instance))
    owners.push(instance);
}
function resolveScopeIdRoot(instance, onComponent) {
  return getRootElement(instance.block, {
    onDynamicFragment: (frag) => registerScopeIdOwner(instance, frag),
    onComponent,
    excludeSlotOutlets: true
  });
}
function applyScopeIdOwners(owners) {
  for (let i = 0;i < owners.length; i++)
    applyRootScopeIds(owners[i]);
}
var publishInteropScopeIds = null;
function pushOwnRootScopeIds(instance, ids) {
  const { scopeId, slotScopeIds } = instance;
  if (scopeId)
    (ids || (ids = [])).push(scopeId);
  if (slotScopeIds)
    (ids || (ids = [])).push(...slotScopeIds);
  return ids;
}
function hasOwnRootScopeIds(instance) {
  return !!(instance.parent && (instance.scopeId || instance.slotScopeIds));
}
function collectRootScopeIds(instance) {
  let ids = pushOwnRootScopeIds(instance, null);
  let current = instance;
  while (current.parent && isVaporComponent2(current.parent) && isRootChainChild(current.parent, current)) {
    current = current.parent;
    ids = pushOwnRootScopeIds(current, ids);
  }
  return ids;
}
function isRootChainChild(parent, child) {
  return parent.block === child || !!parent.block && getRootChainComponent(parent.block) === child;
}
function applyRootScopeIds(instance) {
  let delegated = false;
  const root = resolveScopeIdRoot(instance, (nested) => {
    if (hasOwnRootScopeIds(nested))
      delegated = true;
  });
  if (delegated)
    return;
  const scopeIds = collectRootScopeIds(instance);
  if (!scopeIds)
    return;
  if (root)
    setElementScopeIds(root, scopeIds);
  if (isInteropEnabled && publishInteropScopeIds)
    publishInteropScopeIds(instance.block, scopeIds);
}
function applyComponentScopeIds(instance) {
  if (!hasOwnRootScopeIds(instance))
    return;
  applyRootScopeIds(instance);
}
function hydrateComponentScopeIds(instance) {
  if (!hasOwnRootScopeIds(instance))
    return;
  const root = resolveScopeIdRoot(instance);
  const stampRoot = root && isRecreatedNode(root) ? root : undefined;
  const publish = isInteropEnabled && publishInteropScopeIds;
  if (!stampRoot && !publish)
    return;
  const scopeIds = collectRootScopeIds(instance);
  if (!scopeIds)
    return;
  if (stampRoot)
    setElementScopeIds(stampRoot, scopeIds);
  if (publish)
    publish(instance.block, scopeIds);
}
var VaporFragment = class {
  constructor(nodes, flags = 1) {
    this.nodes = nodes;
    this.__vf = flags;
  }
};
var RenderContextFragment = class extends VaporFragment {
  constructor(nodes, flags = 1, insertionParent) {
    super(nodes, flags);
    this.renderInstance = currentInstance;
    this.ctx = isTransitionEnabled$1 && insertionParent ? nestedContentContext() : currentRenderContext;
    if (isKeepAliveEnabled$1) {
      const keepAliveCtx = this.keepAliveCtx = getKeepAliveContext(currentInstance);
      if (keepAliveCtx && (insertionParent || keepAliveCtx.inUncachedBranch))
        this.uncached = true;
    }
  }
  get slotBoundary() {
    return this.ctx.slotBoundary;
  }
  get slotScopeIds() {
    return this.ctx.slotScopeIds;
  }
  runWithRenderCtx(fn, scope) {
    return runWithRenderCtx(this, fn, scope);
  }
};
function inTransitionContent() {
  if (!currentInstance)
    return false;
  const type = currentInstance.type;
  return isVaporTransition(type) || isVaporTransitionGroup(type);
}
function nestedContentContext() {
  return inTransitionContent() ? deriveNested(currentRenderContext, currentInstance) : currentRenderContext;
}
function isTransitionChildRoot(insertionParent) {
  return !insertionParent && !!currentInstance && isVaporTransition(currentInstance.type) && currentRenderContext.nested !== currentInstance;
}
function runWithRenderCtx(fragment, fn, scope) {
  if (isKeepAliveEnabled$1 && fragment.uncached) {
    const keepAliveCtx = fragment.keepAliveCtx;
    if (!keepAliveCtx.inUncachedBranch) {
      keepAliveCtx.inUncachedBranch = true;
      try {
        return runWithRenderCtx(fragment, fn, scope);
      } finally {
        keepAliveCtx.inUncachedBranch = false;
      }
    }
  }
  if (scope === undefined && currentInstance === fragment.renderInstance)
    return withRenderContext(fragment.ctx, fn);
  const prevInstance = setCurrentInstance(fragment.renderInstance, scope);
  try {
    return withRenderContext(fragment.ctx, fn);
  } finally {
    restoreCurrentInstance(prevInstance);
  }
}
var ForFragment = class extends VaporFragment {
  constructor(nodes) {
    super(nodes, 8);
  }
  onReset(fn) {
    (this.resetListeners || (this.resetListeners = [])).push(fn);
  }
};
var ForBlock = class extends VaporFragment {
  constructor(nodes, scope, item, key, index, renderKey) {
    super(nodes, 16);
    this.scope = scope;
    this.itemRef = item;
    this.keyRef = key;
    this.indexRef = index;
    this.key = renderKey;
  }
};
function isBranchHeld(frag) {
  return frag.__vf & 1024 ? frag.boundary.isHolding() : !!(frag.__vf & 2048) && frag.slotBoundary.isHolding();
}
var DynamicFragment = class extends RenderContextFragment {
  constructor(flags = 0, anchorLabel, keyed = false, slotRoot = false, adoptAnchor, insertionParent) {
    super(EMPTY_BLOCK, 2 | flags | (slotRoot && currentRenderContext.slotBoundary ? SLOT_ROOT : 0), insertionParent);
    this.everUpdated = false;
    if (keyed)
      this.keyed = true;
    if (false)
      ;
    if (!isHydrating$1)
      this.anchor = resolveFragmentAnchor(adoptAnchor, anchorLabel);
  }
  get autoHydrate() {
    return true;
  }
  update(render, key = render, noScope = false, branchKey) {
    const everUpdated = this.everUpdated;
    this.everUpdated = true;
    if (key === this.current) {
      if (isHydrating$1 && this.autoHydrate)
        hydrateDynamicFragmentAnchor(this, true);
      return;
    }
    const transition = isTransitionEnabled$1 ? this.$transition : undefined;
    const prevKey = this.current;
    const wasMounted = prevKey !== undefined;
    this.current = key;
    const prevSub = setActiveSub();
    let reusingDeferredAnchor = false;
    try {
      const liveParent = isHydrating$1 ? null : this.anchor.parentNode;
      const parent = liveParent && isTransitionEnabled$1 && isBranchHeld(this) ? null : liveParent;
      const isUpdate = wasMounted || everUpdated && !!parent;
      if (isUpdate) {
        if (this.__vf & 2048)
          this.wasValid = isValidSlot(this);
        const bu = this.bu;
        if (bu)
          for (let i = 0;i < bu.length; i++)
            bu[i](this.nodes);
      }
      if (transition && parent && deferBranchUpdateDuringLeave(this, render, key, noScope, branchKey, prevKey))
        return;
      let removePrevious;
      if (isTransitionEnabled$1 && this.leaving) {
        this.leaving = false;
        this.pending = undefined;
      } else if (wasMounted) {
        const scope = this.scope;
        const previous = this.nodes;
        const removeBranch = () => remove2(previous, liveParent || undefined);
        let deferRemoval = false;
        if (scope) {
          if (this.keepAliveCtx)
            deferRemoval = this.keepAliveCtx.prepareBranchRemoval(this, scope, prevKey);
          else
            scope.stop();
        }
        if (transition && parent && removeBranchWithLeave(this, transition, parent, render, key, noScope, branchKey))
          return;
        if (deferRemoval)
          removePrevious = removeBranch;
        else
          removeBranch();
      }
      reusingDeferredAnchor = isHydrating$1 ? prepareDeferredHydrationAnchor(this, !!render) : false;
      this.renderBranch(render, transition && this.$transition, parent, key, noScope, isUpdate, removePrevious, branchKey);
    } finally {
      setActiveSub(prevSub);
    }
    if (isHydrating$1 && this.autoHydrate && !reusingDeferredAnchor)
      hydrateDynamicFragmentAnchor(this, render == null);
  }
  renderBranch(render, transition, parent, key, noScope, notifyUpdated, removePrevious, branchKey) {
    this.branchKey = this.keyed ? key : branchKey;
    if (render) {
      const keepAliveCtx = isKeepAliveEnabled$1 ? this.keepAliveCtx : null;
      const useScope = !noScope || !!this.fallthrough;
      if (keepAliveCtx)
        keepAliveCtx.runBranchRender(this, () => this.renderNodes(render, useScope, parent, transition), useScope, removePrevious);
      else {
        this.scope = useScope ? new EffectScope : undefined;
        this.renderNodes(render, useScope, parent, transition);
      }
      if (this.scopeIdOwners)
        applyScopeIdOwners(this.scopeIdOwners);
      if (parent) {
        insert(this.nodes, parent, this.anchor, this.ctx.suspense);
        if (keepAliveCtx && (removePrevious || transition))
          keepAliveCtx.cacheBlock(this);
      }
    } else {
      this.scope = undefined;
      this.nodes = EMPTY_BLOCK;
      if (removePrevious)
        removePrevious();
    }
    if (notifyUpdated) {
      if (this.__vf & 2048 && isValidSlot(this) !== this.wasValid && !(isTransitionEnabled$1 && this.$transition && deferSlotRootFlip(this)))
        this.slotBoundary.markDirty();
      const u = this.u;
      if (u)
        for (let i = 0;i < u.length; i++)
          u[i](this.nodes);
    }
  }
  renderNodes(render, useScope, parent, transition) {
    const run = isHydrating$1 ? () => hydrateBlock(render) : render;
    try {
      this.nodes = this.runWithRenderCtx(() => {
        const nodes = (useScope ? this.scope.run(run) : run()) || EMPTY_BLOCK;
        if (parent && this.fallthrough)
          this.fallthrough(nodes);
        return nodes;
      });
    } finally {
      if (isTransitionEnabled$1 && transition)
        this.$transition = applyTransitionHooks(this.nodes, transition, this);
    }
    const bm = this.bm;
    if (bm)
      for (let i = 0;i < bm.length; i++)
        bm[i](this.nodes);
  }
};
function resolveFragmentAnchor(adopt, anchorLabel) {
  if (adopt && adopt.nodeType === 8) {
    if (false)
      ;
    return claimUntrackedAnchor(adopt);
  }
  return claimUntrackedAnchor(/* @__PURE__ */ createTextNode());
}
function isAdoptedPlaceholder(fragmentAnchor, insertionAnchor) {
  return !!insertionAnchor && fragmentAnchor === insertionAnchor;
}
function finishBlockCreation(block, anchor, cursor, insertionParent, insertionAnchor, force) {
  if (isHydrating$1)
    exitHydrationCursor(cursor);
  else if (insertionParent && (force || !isAdoptedPlaceholder(anchor, insertionAnchor)))
    insert(block, insertionParent, insertionAnchor);
  if (insertionParent)
    registerNestedVDOMCleanup(block);
}
function isFragment(val) {
  return !!(val && val.__vf);
}
function isInteropFragment(val) {
  return !!(val && val.__vf & 64);
}
function isSlotOutletFragment(val) {
  return !!(val && val.__vf & 128);
}
function endsRootChain(frag) {
  const vf = frag.__vf;
  return !!(vf & 128) && (vf & 4100) !== 4100;
}
function isDynamicFragment(val) {
  return !!(val && val.__vf & 2);
}
var EMPTY_BLOCK = EMPTY_ARR;
function isBlock(val) {
  return val instanceof Node || isArray(val) || isVaporComponent2(val) || isFragment(val);
}
function isValidBlock(block, componentAsValid = false) {
  if (!block)
    return false;
  else if (block instanceof Node)
    return !(block instanceof Comment) && !isClaimedAnchor(block);
  else if (isVaporComponent2(block))
    return componentAsValid || isValidBlock(block.block, componentAsValid);
  else if (isArray(block))
    return block.length > 0 && block.some((block) => isValidBlock(block, componentAsValid));
  else {
    if (isInteropEnabled && block.isBlockValid)
      return block.isBlockValid(componentAsValid);
    if (isTransitionEnabled$1 && block.leaving) {
      const pending = block.pending;
      if (pending && !pending.render)
        return false;
    }
    return isValidBlock(block.nodes, componentAsValid);
  }
}
function isValidSlot(block) {
  return isValidBlock(block, true);
}
function insert(block, parent, anchor = null, parentSuspense) {
  if (block instanceof Node) {
    insertNode(block, parent, anchor, parentSuspense);
    return;
  }
  if (isVaporComponent2(block)) {
    if (block.isMounted && !block.isDeactivated)
      insert(block.block, parent, anchor, parentSuspense);
    else
      mountComponent(block, parent, anchor);
  } else if (isArray(block))
    for (const b of block)
      insert(b, parent, anchor, parentSuspense);
  else
    insertFragment(block, parent, anchor, parentSuspense);
}
function insertNode(block, parent, anchor = null, parentSuspense) {
  if (!isHydrating$1) {
    const transition = isTransitionEnabled$1 && block instanceof Element ? block.$transition : undefined;
    if (transition) {
      const insert = () => parent.insertBefore(block, anchor);
      if (isVShowMountEnter(block, transition)) {
        block.$vshow &= -5;
        transition.beforeEnter(block);
        insert();
        queuePostRenderEffect(() => transition.enter(block), undefined, parentSuspense);
      } else {
        if (isSuspenseEnabled$1 && parentSuspense && parentSuspense.pendingBranch && !transition.persisted)
          deferEnter(parentSuspense, block);
        performTransitionEnter(block, transition, insert, parentSuspense);
      }
    } else if (block !== anchor)
      parent.insertBefore(block, anchor);
    if (isTeleportEnabled && waitingTeleports && block.$tp)
      connectTeleports(block, parent);
  }
}
function isVShowMountEnter(el, transition) {
  const flags = el.$vshow;
  return transition.persisted && !!(flags & 1) && (!el[vShowHidden] || !!(flags & 4));
}
function insertFragment(block, parent, anchor = null, parentSuspense) {
  const blockAnchor = block.anchor;
  if (blockAnchor) {
    insertNode(blockAnchor, parent, anchor, parentSuspense);
    anchor = blockAnchor;
  }
  if (isTransitionEnabled$1 && block.leaving)
    return;
  if (block.insert) {
    if (isSuspenseEnabled$1 && isInteropEnabled && parentSuspense && parentSuspense.pendingBranch && isInteropFragment(block))
      deferEnter(parentSuspense, block);
    block.insert(parent, anchor, parentSuspense, block.$transition);
  } else
    insert(block.nodes, parent, anchor, parentSuspense);
}
function move(block, parent, anchor = null, moveType = 1, parentComponent, parentSuspense) {
  if (block instanceof Node) {
    if (isTransitionEnabled$1 && !block.parentNode)
      return;
    if (isTransitionEnabled$1 && block instanceof Element && block.$transition && moveType !== 2) {
      if (moveType === 0)
        performTransitionEnter(block, block.$transition, () => parent.insertBefore(block, anchor), parentSuspense, true);
      else
        performTransitionLeave(block, block.$transition, () => {
          if (moveType === 1 && parentComponent && parentComponent.isUnmounted)
            block.remove();
          else if (!anchor || anchor.parentNode === parent)
            parent.insertBefore(block, anchor);
        }, true, true);
    } else
      parent.insertBefore(block, anchor);
  } else if (isVaporComponent2(block)) {
    if (block.isMounted)
      move(block.block, parent, anchor, moveType, parentComponent, parentSuspense);
    else if (block.asyncDepRegistered && moveType !== 0)
      insert(block.pendingBlock || block.block, parent, anchor);
    else if (!isTransitionEnabled$1 || block.asyncDepRegistered)
      mountComponent(block, parent, anchor);
  } else if (isArray(block))
    for (const b of block)
      move(b, parent, anchor, moveType, parentComponent, parentSuspense);
  else {
    if (block.anchor) {
      move(block.anchor, parent, anchor, moveType, parentComponent, parentSuspense);
      anchor = block.anchor;
    }
    if (isTransitionEnabled$1 && block.leaving)
      return;
    if (block.move)
      block.move(parent, anchor, moveType, parentComponent, parentSuspense, block.$transition);
    else
      move(block.nodes, parent, anchor, moveType, parentComponent, parentSuspense);
  }
}
function remove2(block, parent) {
  if (block instanceof Node)
    removeNode(block, parent);
  else if (isVaporComponent2(block))
    unmountComponent(block, parent, isSuspenseEnabled$1 && isInteropEnabled ? resolveUnmountSuspense(block.suspense) : block.suspense);
  else if (isArray(block))
    for (let i = 0;i < block.length; i++)
      remove2(block[i], parent);
  else
    removeFragment(block, parent);
}
function leaveHooks(block) {
  const hooks = block.$transition;
  return hooks && isInteropEnabled && block.$rendered || hooks;
}
function removeNode(block, parent) {
  if (isTransitionEnabled$1 && block.$transition && block instanceof Element && block.parentNode) {
    const el = block;
    if (el.$removing)
      return;
    const hooks = leaveHooks(el);
    el.$removing = hooks;
    const flags = block.$vshow;
    if (block[vShowHidden] || flags & 8) {
      block.$vshow = flags & -9;
      block[vShowHidden] = true;
      block.style.display = "none";
    }
    performTransitionLeave(block, hooks, () => {
      el.$removing = undefined;
      const current = block.parentNode;
      if (parent && current)
        current.removeChild(block);
    });
  } else if (parent) {
    const current = block.parentNode;
    if (current)
      current.removeChild(block);
  }
}
function removeFragment(block, parent) {
  const bum = block.bum;
  if (bum)
    for (let i = 0;i < bum.length; i++)
      bum[i]();
  if (block.remove)
    block.remove(parent, leaveHooks(block));
  else
    remove2(block.nodes, parent);
  if (block.anchor)
    removeNode(block.anchor, parent);
  if (block.scope)
    block.scope.stop();
}
function registerNestedVDOMCleanup(block) {
  if (isInteropEnabled && !(block instanceof Node) && !isVaporComponent2(block))
    onScopeDispose(() => unmountVDOM(block), true);
}
function unmountVDOM(block) {
  if (!block || block instanceof Node || isVaporComponent2(block))
    return;
  if (isArray(block))
    for (let i = 0;i < block.length; i++)
      unmountVDOM(block[i]);
  else if (isInteropFragment(block))
    block.remove();
  else
    unmountVDOM(block.nodes);
}
function getBlockFirstNode(block) {
  if (block instanceof Node)
    return block;
  else if (isArray(block)) {
    for (let i = 0;i < block.length; i++) {
      const anchor = getBlockFirstNode(block[i]);
      if (anchor)
        return anchor;
    }
    return;
  } else if (isVaporComponent2(block)) {
    const physicalBlock = getComponentPhysicalBlock(block);
    return physicalBlock ? getBlockFirstNode(physicalBlock) : undefined;
  } else {
    if (isTeleportEnabled && isTeleportFragment(block)) {
      const marker = block.placeholder || block.anchor;
      if (marker)
        return marker;
    }
    if (isTransitionEnabled$1 && block.leaving)
      return block.anchor;
    const anchor = block.anchor;
    if (block.getContent) {
      const content = block.getContent();
      if (content !== block.nodes) {
        const first = getBlockFirstNode(content);
        if (first && (!anchor || first.parentNode === anchor.parentNode)) {
          const fallback = getBlockFirstNode(block.nodes);
          return fallback && fallback.parentNode === first.parentNode && first.compareDocumentPosition(fallback) & 2 ? fallback : first;
        }
      }
    }
    const node = getBlockFirstNode(block.nodes);
    return node && (!anchor || node.parentNode === anchor.parentNode) ? node : anchor;
  }
}
function findBlockBoundary(block) {
  const boundaryBlock = isVaporComponent2(block) ? getComponentPhysicalBlock(block) : block;
  const lastChild = findLastChild(boundaryBlock);
  if (!lastChild)
    return {
      parentNode: null,
      nextNode: null
    };
  let { parentNode, nextSibling: nextNode } = lastChild;
  if (nextNode && isRangeEnd(nextNode) && !isComponentClose(nextNode) && isFragmentBlock(boundaryBlock) && !isRangeEnd(lastChild) && !isComment2(lastChild, "teleport end") && !(lastChild.nodeType === 3 && !lastChild.data))
    nextNode = nextNode.nextSibling;
  return {
    parentNode,
    nextNode
  };
}
function findLastChild(node) {
  if (node && node instanceof Node)
    return node;
  else if (isArray(node))
    for (let i = node.length - 1;i >= 0; i--) {
      const last = findLastChild(node[i]);
      if (last)
        return last;
    }
  else if (isVaporComponent2(node))
    return findLastChild(getComponentPhysicalBlock(node));
  else {
    if (node.anchor)
      return node.anchor;
    return findLastChild(node.nodes);
  }
}
function getComponentPhysicalBlock(instance) {
  return isSuspenseEnabled$1 && instance.pendingBlock || instance.block;
}
function isFragmentBlock(block) {
  if (isArray(block))
    return true;
  else if (isVaporComponent2(block))
    return isFragmentBlock(getComponentPhysicalBlock(block));
  else if (isFragment(block))
    return isFragmentBlock(block.nodes);
  return false;
}
function useVdomInterop(component, appContext) {
  return !!appContext.vdom && !component.__vapor;
}
function resolveFallthroughOwner(isSingleRoot, insertionParent) {
  if (isInteropEnabled && isSingleRoot === 2) {
    const boundary = currentRenderContext.slotBoundary;
    const owner = boundary && boundary.fallthroughOwner;
    if (owner && owner.instance === currentInstance)
      return owner;
  }
  const instance = currentInstance;
  if (isVaporComponent2(instance) && (isSingleRoot === true || isSingleRoot === 3 || isTransitionEnabled$1 && isTransitionChildRoot(insertionParent) || isKeepAliveEnabled$1 && isSingleRoot === 2 && isKeepAlive(instance) && currentRenderContext.slotOwner === getRawSlotsOwner(instance.rawSlots)) && instance.type.inheritAttrs !== false && instance.hasFallthrough)
    return instance;
}
function createComponent(component, rawProps, rawSlots, isSingleRoot, once, appContext = currentInstance && currentInstance.appContext || emptyContext, managedMount = false, ce) {
  if (false) {}
  const wasInOnce = inOnce;
  if (wasInOnce && !managedMount)
    once = true;
  const _insertionParent = insertionParent;
  const _insertionAnchor = insertionAnchor;
  let hydration = null;
  let pendingAsyncHydration = false;
  if (isHydrating$1) {
    const wraps = wrapsComponent(component);
    const vdom = isInteropEnabled && useVdomInterop(component, appContext);
    hydration = enterComponentHydration(!wraps && !vdom, isSingleRoot === true, wraps);
    if (vdom && hydration.shared)
      releaseSharedRange();
  } else
    resetInsertionState();
  const prevCtx = currentRenderContext;
  try {
    if (isSuspenseEnabled$1 && !prevCtx.suspense && currentInstance && currentInstance.suspense)
      setRenderContext(deriveSuspense(prevCtx, currentInstance.suspense));
    const owner = !(isInteropEnabled && rawProps && rawProps[interopKey]) && resolveFallthroughOwner(isSingleRoot, _insertionParent);
    if (owner) {
      const sources = rawProps && rawProps.$;
      const source = () => resolveFallthroughAttrs(owner, !sources);
      if (rawProps && rawProps !== EMPTY_OBJ)
        rawProps = extend({}, rawProps, sources ? { $: sources.concat(source) } : {
          $: [source],
          [fallthroughOnlyKey]: true
        });
      else
        rawProps = {
          $: [source],
          [fallthroughOnlyKey]: true
        };
    }
    const key = (isKeepAliveEnabled$1 || isTransitionEnabled$1) && rawProps ? resolveSource(rawProps.key) : undefined;
    const keepAliveCtx = isKeepAliveEnabled$1 && !_insertionParent && currentInstance && currentInstance.vapor && isKeepAlive(currentInstance) && !currentInstance.ctx.inUncachedBranch ? currentInstance.ctx : null;
    if (keepAliveCtx) {
      const cached = !managedMount && keepAliveCtx.getCachedComponent(component, key);
      if (cached) {
        if (isVaporComponent2(cached) && cached.inputScope) {
          cached.rawProps = rawProps || EMPTY_OBJ;
          initInputs(cached);
        }
        const scope = getCurrentScope();
        if (isVaporComponent2(cached) && cached.unmountScope !== scope) {
          cached.unmountScope = scope;
          registerUnmount(cached);
        }
        return cached;
      }
    }
    let asyncBoundary = false;
    if (isAsyncComponentEnabled && !isHydrating$1) {
      const resolved = component.__asyncResolved;
      if (resolved && !(isInteropEnabled && useVdomInterop(resolved, appContext))) {
        component = resolved;
        asyncBoundary = true;
      }
    }
    if (isTeleportEnabled && isVaporTeleport(component)) {
      const frag = component.process(rawProps, normalizeRawSlots(rawSlots), _insertionAnchor);
      if (key !== undefined)
        frag.$key = key;
      if (false)
        ;
      if (_insertionParent) {
        onScopeDispose(() => {
          if (false)
            ;
          frag.disposeTarget();
        }, true);
        registerNestedVDOMCleanup(frag);
      } else
        onScopeDispose(() => {
          if (false)
            ;
          frag.scheduleTargetDispose();
        }, true);
      if (!isHydrating$1) {
        if (_insertionParent)
          insert(frag, _insertionParent, _insertionAnchor, currentRenderContext.suspense);
      } else
        frag.hydrate();
      return frag;
    }
    let inputScope;
    if (keepAliveCtx && !once && !managedMount)
      inputScope = new EffectScope(true);
    if (currentInstance)
      ensureSetupBoundary(currentInstance);
    if (isInteropEnabled && useVdomInterop(component, appContext)) {
      const frag = appContext.vdom.mount(component, currentInstance, rawProps, normalizeRawSlots(rawSlots), once, inputScope);
      if (key !== undefined) {
        frag.$key = key;
        frag.setKey(key);
      }
      if (_insertionParent)
        registerNestedVDOMCleanup(frag);
      if (!isHydrating$1) {
        if (_insertionParent)
          insert(frag, _insertionParent, _insertionAnchor, currentRenderContext.suspense);
      } else
        frag.hydrate();
      return frag;
    }
    const instance = new VaporComponentInstance(component, rawProps, rawSlots, appContext, ce);
    if (hydration)
      hydration.instance = instance;
    if (key !== undefined)
      instance.$key = key;
    if (inputScope) {
      instance.inputScope = inputScope;
      instance.hasFallthrough = true;
    }
    if (asyncBoundary)
      markAsyncBoundary(instance);
    const outerCtx = currentRenderContext;
    setRenderContext(deriveRenderContext(outerCtx, null, outerCtx.slotBoundary, null, outerCtx.suspense));
    let hasWarningContext = false;
    let hasInitMeasure = false;
    try {
      if (false) {}
      try {
        initSlots(instance);
        initInputs(instance, once);
      } catch (error) {
        if (false)
          ;
        instance.scope.stop();
        if (inputScope)
          inputScope.stop();
        throw error;
      }
      if (isHydrating$1 && isAsyncComponentEnabled && isAsyncWrapper(instance) && component.__asyncHydrate) {
        if (hydration.shared)
          releaseSharedRange();
        const setup = () => setupComponent(instance, component);
        component.__asyncHydrate(currentHydrationNode, instance, wasInOnce ? () => withOnce(setup, false) : setup);
      } else {
        if (wasInOnce)
          withOnce(() => setupComponent(instance, component), false);
        else
          setupComponent(instance, component);
        if (isHydrating$1 && isSuspenseEnabled$1 && instance.suspense && instance.asyncDep) {
          const pendingBlock = [];
          let node = hydration.cursor.start;
          if (hydration.shared) {
            releaseSharedRange();
            node = currentHydrationNode;
          }
          const hydrationNext = nextLogicalSibling(node);
          do {
            pendingBlock.push(node);
            node = node.nextSibling;
          } while (node !== hydrationNext);
          instance.pendingBlock = pendingBlock.length === 1 ? pendingBlock[0] : pendingBlock;
          advanceHydrationNode(pendingBlock[pendingBlock.length - 1]);
          pendingAsyncHydration = true;
        }
      }
    } finally {
      if (false) {}
    }
    if (isKeepAliveEnabled$1 && getKeepAliveContext(currentInstance))
      instance.unmountScope = getCurrentScope();
    registerUnmount(instance);
    if (!managedMount && (_insertionParent || isHydrating$1))
      mountComponent(instance, _insertionParent, _insertionAnchor);
    return instance;
  } finally {
    setRenderContext(prevCtx);
    if (hydration)
      exitComponentHydration(hydration, !pendingAsyncHydration);
  }
}
function enterComponentHydration(claims, single, wraps) {
  const cursor = enterHydrationCursor();
  const start = cursor.start;
  let close = null;
  let unit = null;
  single = isSingleRootHere(single);
  const shared = single && !!locateSharedRange();
  if (shared)
    cursor.start = start.previousSibling;
  if (claims && !shared && start) {
    if (isComment2(start, "[$")) {
      setCurrentHydrationNode(start.nextSibling);
      if (close = locateEndAnchor(start))
        claimAnchor(close);
    } else if (!isClaimedAnchor(start) && !isRangeEnd(start))
      unit = start;
  }
  const hydration = {
    cursor,
    close,
    unit,
    single: wraps ? single : undefined,
    depth: 0,
    prev: null,
    shared,
    instance: null
  };
  enterComponentRange(hydration);
  return hydration;
}
function wrapsComponent(component) {
  return isAsyncComponentEnabled && !!component.__asyncLoader || isKeepAliveEnabled$1 && !!component.__isKeepAlive || isTransitionDefined && isVaporTransition(component);
}
function exitComponentHydration(hydration, finalizeBoundary) {
  exitComponentRange(hydration);
  const close = hydration.close;
  if (finalizeBoundary) {
    trimHydrationBoundary(close);
    if (close && currentHydrationNode === close)
      advanceHydrationNode(close);
  }
  exitHydrationCursor(hydration.cursor);
}
function setupComponent(instance, component) {
  const prevInstance = setCurrentInstance(instance);
  const prevSub = setActiveSub();
  const setupFn = isFunction(component) ? component : component.setup;
  const setupResult = setupFn ? (isHydrating$1 ? hydrateBlockWithErrorHandling(setupFn, instance, 0, [instance.props, instance]) : callWithErrorHandlingOnce(setupFn, instance, 0, [instance.props, instance])) || EMPTY_OBJ : component.__cssModules || EMPTY_OBJ;
  const isAsyncSetup = isPromise(setupResult);
  if (isAsyncSetup || instance.sp)
    markSetupBoundary(instance);
  if (isAsyncSetup) {
    instance.asyncDep = setupResult;
    if (false) {
      var _getComponentName;
    }
  } else
    handleSetupResult(setupResult, component, instance);
  setActiveSub(prevSub);
  restoreCurrentInstance(prevInstance);
}
function markSetupBoundary(instance) {
  if (!instance.setupBoundaryMarked && !(isAsyncComponentEnabled && isAsyncWrapper(instance))) {
    markAsyncBoundary(instance);
    instance.setupBoundaryMarked = true;
  }
}
function ensureSetupBoundary(parent) {
  if (parent.sp && isVaporComponent2(parent))
    markSetupBoundary(parent);
}
var isApplyingFallthroughProps = false;
function shouldUseFunctionalFallthrough(component) {
  return isFunction(component) && !component.props && !(isTransitionEnabled$1 && isVaporTransition(component));
}
function resolveFallthroughAttrs(instance, forProps = false) {
  const all = isVaporComponent2(instance) ? getPropsProxyHandlers(instance.type)[2](instance) : instance.attrs;
  const attrs = shouldUseFunctionalFallthrough(instance.type) ? getFunctionalFallthrough(all) || EMPTY_OBJ : all;
  if (forProps && !Object.keys(attrs).length)
    return EMPTY_OBJ;
  const propsOptions = normalizePropsOptions(instance.type)[0];
  if (propsOptions) {
    for (const key in attrs)
      if (isModelListener(key))
        return filterModelListeners(attrs, propsOptions);
  }
  return attrs;
}
function applyFallthroughProps(el, attrs) {
  isApplyingFallthroughProps = true;
  try {
    patchDynamicProps(el, attrs, el.namespaceURI === svgNS);
  } finally {
    isApplyingFallthroughProps = false;
  }
}
function callRender(render, instance, setupState) {
  const args = [
    setupState,
    instance.props,
    instance.emit,
    instance.attrs,
    instance.slots
  ];
  return isHydrating$1 ? hydrateBlockWithErrorHandling(render, instance, 1, args) : callWithErrorHandlingOnce(render, instance, 1, args);
}
var emptyContext = {
  app: null,
  config: {},
  provides: /* @__PURE__ */ Object.create(null)
};
var VaporComponentInstance = class {
  constructor(comp, rawProps, rawSlots, appContext, ce) {
    this.effectCount = 0;
    this.vapor = true;
    this.uid = nextUid();
    this.type = comp;
    this.parent = currentInstance;
    if (currentInstance) {
      this.root = currentInstance.root;
      this.appContext = currentInstance.appContext;
      this.provides = currentInstance.provides;
      this.ids = currentInstance.ids;
    } else {
      this.root = this;
      this.appContext = appContext || emptyContext;
      this.provides = Object.create(this.appContext.provides);
      this.ids = [
        "",
        0,
        0
      ];
    }
    this.block = null;
    this.scope = new EffectScope(true);
    this.emit = emit.bind(null, this);
    this.expose = exposeVapor.bind(null, this);
    this.refs = EMPTY_OBJ;
    this.emitted = this.exposed = this.exposeProxy = this.propsDefaults = null;
    this.suspense = null;
    this.suspenseId = 0;
    if (isSuspenseEnabled$1) {
      const suspense = this.suspense = currentRenderContext.suspense;
      this.suspenseId = suspense ? suspense.pendingId : 0;
    }
    this.asyncDep = null;
    this.asyncResolved = false;
    this.isMounted = this.isUnmounted = this.isUpdating = this.isDeactivated = false;
    this.propsValues = Object.create(null);
    this.rawValues = INITIAL_RAW_VALUES;
    this.propsDeps = undefined;
    this.hasDynamicProps = true;
    this.hasVNodeHooks = false;
    this.rawProps = rawProps || EMPTY_OBJ;
    this.hasFallthrough = !!ce || hasFallthroughAttrs(comp, this.rawProps);
    const [propsHandlers, attrsHandlers] = getPropsProxyHandlers(comp);
    const target = { i: this };
    this.attrs = new Proxy(target, attrsHandlers);
    this.props = comp.props ? new Proxy(target, propsHandlers) : isFunction(comp) ? this.attrs : EMPTY_OBJ;
    const normalizedRawSlots = normalizeRawSlots(rawSlots);
    this.rawSlots = normalizedRawSlots || EMPTY_OBJ;
    this.slots = normalizedRawSlots ? new Proxy(normalizedRawSlots, dynamicSlotsProxyHandlers) : EMPTY_OBJ;
    this.scopeId = getCurrentScopeId();
    this.slotScopeIds = currentRenderContext.slotScopeIds;
    if (ce)
      ce(this);
    if (false) {}
  }
  rawKeys() {
    const vnode = isInteropEnabled && this.interopVNode;
    return Object.keys(vnode ? vnode.props || EMPTY_OBJ : this.rawValues);
  }
  rootEls(roots) {
    if (this.block)
      collectRootElements(this.block, roots);
    else if (isHydrating$1)
      collectHydratingRoots(this, roots);
  }
  hydrating() {
    return isHydrating$1 && !this.isMounted;
  }
};
function isVaporComponent2(value) {
  return value instanceof VaporComponentInstance;
}
function collectRootElements(block, roots) {
  if (block instanceof Element)
    roots.push(block);
  else if (isVaporComponent2(block))
    collectRootElements(block.block, roots);
  else if (isArray(block))
    for (let i = 0;i < block.length; i++)
      collectRootElements(block[i], roots);
  else if (isFragment(block) && !(isTeleportEnabled && isTeleportFragment(block)))
    collectRootElements(block.nodes, roots);
}
function mountComponent(instance, parent, anchor) {
  if (isSuspenseEnabled$1 && instance.suspense && instance.asyncDep && !instance.asyncResolved) {
    if (instance.asyncDepRegistered) {
      if (instance.pendingBlock)
        insert(instance.pendingBlock, parent, anchor);
      else if (instance.block)
        insert(instance.block, parent, anchor);
      if (isKeepAliveEnabled$1 && instance.shapeFlag & 512) {
        instance.isDeactivated = false;
        if (instance.inputScope)
          instance.inputScope.resume();
      }
      return;
    }
    const suspense = instance.suspense;
    let deferred;
    const hydrating = isHydrating$1;
    if (!hydrating) {
      instance.block = /* @__PURE__ */ createComment("");
      insert(instance.block, parent, anchor);
    }
    instance.asyncDepRegistered = true;
    const component = instance.type;
    let asyncSetupFinished = false;
    const finishAsyncSetup = (setupResult) => {
      if (asyncSetupFinished)
        return;
      asyncSetupFinished = true;
      instance.asyncResolved = true;
      const handleResult = () => {
        const prevInstance = setCurrentInstance(instance);
        const prevSub = setActiveSub();
        try {
          handleSetupResult(setupResult, component, instance);
        } finally {
          setActiveSub(prevSub);
          restoreCurrentInstance(prevInstance);
        }
      };
      try {
        const pendingBlock = hydrating ? instance.pendingBlock : instance.block;
        const { parentNode, nextNode } = findBlockBoundary(pendingBlock);
        const renderAndMount = () => {
          handleResult();
          mountComponent(instance, parentNode, nextNode);
        };
        if (hydrating)
          hydrateNode(getBlockFirstNode(pendingBlock), () => {
            const hydration = enterComponentHydration(true, false, false);
            hydration.instance = instance;
            try {
              withDeferredHydrationBoundary(renderAndMount);
            } finally {
              exitComponentHydration(hydration, true);
            }
          }, isInteropEnabled ? getInteropHydrationBoundary(instance, parentNode) : null);
        else {
          renderAndMount();
          remove2(pendingBlock, parentNode);
        }
      } finally {
        if (hydrating)
          instance.pendingBlock = undefined;
      }
    };
    suspense.registerDep(instance, (setupResult) => {
      if (deferred) {
        if (deferred.pendingRoot === instance)
          deferred.pendingRoot = undefined;
        if (!deferred.flushQueued) {
          deferred.flushQueued = true;
          queuePostRenderEffect(deferred.flushJob, undefined, deferred.suspense);
        }
      }
      finishAsyncSetup(setupResult);
    });
    queueAfterHydration(() => {
      const state = deferred = deferRootChainRenderEffects(instance);
      if (!state)
        return;
      instance.asyncDep.catch(NOOP).then((setupResult) => {
        if (asyncSetupFinished)
          return;
        if (!instance.isUnmounted && !suspense.isUnmounted && !suspense.pendingBranch)
          finishAsyncSetup(setupResult);
        if (!state.flushQueued && state.pendingRoot === instance)
          settleDeferredRootUpdates(state);
      });
    });
    return;
  }
  if (isKeepAliveEnabled$1 && instance.shapeFlag & 512 && instance.isMounted) {
    instance.parent.ctx.activate(instance, parent, anchor);
    return;
  }
  const { root, type } = instance;
  if (root && root.ce && root.ce._hasShadowRoot())
    root.ce._injectChildStyle(type, instance.parent ? instance.parent.type : undefined);
  if (false)
    ;
  if (instance.bm)
    invokeArrayFns(instance.bm);
  if (instance.hasVNodeHooks)
    invokeComponentVNodeHook(instance, "onVnodeBeforeMount");
  if (!isHydrating$1) {
    applyComponentScopeIds(instance);
    insert(instance.block, parent, anchor, instance.suspense);
  } else
    hydrateComponentScopeIds(instance);
  if (instance.m)
    queuePostRenderEffect(instance.m, undefined, instance.suspense);
  if (instance.hasVNodeHooks)
    queuePostRenderEffect(() => invokeComponentVNodeHook(instance, "onVnodeMounted"), undefined, instance.suspense);
  if (isKeepAliveEnabled$1 && instance.shapeFlag & 256 || isInteropEnabled && instance.a && isKeptAliveAsyncWrapper(instance.parent))
    instance.a && queuePostRenderEffect(instance.a, undefined, instance.suspense);
  instance.isMounted = true;
  if (false)
    ;
  if (false)
    ;
}
function isKeptAliveAsyncWrapper(parent) {
  return !!(parent && isAsyncWrapper(parent) && (parent.vapor ? parent.shapeFlag : parent.vnode.shapeFlag) & 256);
}
function invokeComponentVNodeHook(instance, name) {
  const hook = instance.rawValues[name];
  if (hook) {
    let vnode = isInteropEnabled && instance.interopVNode;
    if (isInteropEnabled && isAsyncComponentEnabled) {
      let parent = instance.parent;
      while (!vnode && parent && parent.vapor && isAsyncWrapper(parent)) {
        vnode = parent.interopVNode;
        parent = parent.parent;
      }
    }
    callWithAsyncErrorHandling(hook, instance.parent, 7, vnode ? [vnode] : undefined);
  }
}
function registerUnmount(instance) {
  const scope = instance.unmountScope;
  onScopeDispose(() => {
    if (scope && instance.unmountScope === scope)
      instance.unmountScope = undefined;
    unmountComponent(instance, undefined, isInteropEnabled ? resolveUnmountSuspense(instance.suspense) : instance.suspense);
  }, true);
}
function unmountComponent(instance, parentNode, parentSuspense = instance.suspense) {
  if (isSuspenseEnabled$1 && isInteropEnabled && currentUnmountSuspense !== parentSuspense) {
    runWithUnmountSuspense(parentSuspense, () => unmountComponent(instance, parentNode, parentSuspense));
    return;
  }
  if (isKeepAliveEnabled$1 && instance.shapeFlag & 256 && instance.parent && instance.parent.vapor && instance.parent.ctx) {
    if (parentNode)
      instance.parent.ctx.deactivate(instance, parentSuspense);
    return;
  }
  const pendingAsyncSetup = !!instance.asyncDep && !instance.asyncResolved;
  if (!instance.isUnmounted) {
    const hasLifecycle = instance.isMounted || pendingAsyncSetup;
    if (false)
      ;
    if (hasLifecycle) {
      invalidateMount(instance.m);
      invalidateMount(instance.a);
      if (instance.hasVNodeHooks)
        invokeComponentVNodeHook(instance, "onVnodeBeforeUnmount");
      if (instance.bum)
        invokeArrayFns(instance.bum);
    }
    if (isKeepAliveEnabled$1) {
      const inputScope = instance.inputScope;
      if (inputScope)
        inputScope.stop();
    }
    instance.scope.stop();
    if (isInteropEnabled)
      unmountVDOM(instance.block);
    if (hasLifecycle && instance.um)
      queuePostRenderEffect(instance.um, undefined, parentSuspense);
    if (hasLifecycle && instance.hasVNodeHooks)
      queuePostRenderEffect(() => invokeComponentVNodeHook(instance, "onVnodeUnmounted"), undefined, parentSuspense);
    instance.isUnmounted = true;
    if (false)
      ;
  }
  if (isSuspenseEnabled$1 && pendingAsyncSetup) {
    if (instance.pendingBlock) {
      if (parentNode) {
        const pendingBlock = instance.pendingBlock;
        const { parentNode: blockParent } = findBlockBoundary(pendingBlock);
        if (blockParent)
          remove2(pendingBlock, blockParent);
        instance.pendingBlock = undefined;
      }
    } else if (instance.block instanceof Comment) {
      const blockParent = instance.block.parentNode;
      if (blockParent)
        remove2(instance.block, blockParent);
    }
  } else if (parentNode) {
    if (instance.block)
      remove2(instance.block, parentNode);
  }
}
function exposeVapor(instance, exposed) {
  instance.exposeProxy = null;
  expose(instance, exposed);
}
var exposeProxyHandlers = {
  get: (target, key) => unref(target[key]),
  set: (target, key, value, receiver) => {
    const oldValue = target[key];
    if (isRef2(oldValue) && !isRef2(value)) {
      oldValue.value = value;
      return true;
    }
    return Reflect.set(target, key, value, receiver);
  }
};
function getExposed(instance) {
  return instance.exposeProxy || (instance.exposeProxy = new Proxy(markRaw(instance.exposed || {}), exposeProxyHandlers));
}
function getRootElement(block, visitor) {
  if (block instanceof Element)
    return block;
  if (isVaporComponent2(block)) {
    if (visitor) {
      if (visitor.onComponent && visitor.onComponent(block))
        return;
      if (visitor.stopAtComponent)
        return;
    }
    return getRootElement(block.block, visitor);
  }
  if (isFragment(block) && !(isTeleportEnabled && isTeleportFragment(block))) {
    if (visitor) {
      if (visitor.excludeSlotOutlets && endsRootChain(block))
        return;
      if (isDynamicFragment(block) && visitor.onDynamicFragment && visitor.onDynamicFragment(block))
        return;
      if (isInteropEnabled && visitor.onInteropFragment && isInteropFragment(block) && visitor.onInteropFragment(block))
        return;
    }
    return getRootElement(block.nodes, visitor);
  }
  if (isArray(block)) {
    const single = singleRootOf(block);
    return single === undefined ? undefined : getRootElement(single, visitor);
  }
}
var staleRootHooks = /* @__PURE__ */ new WeakSet;
function registerRootHook(hooks, hook) {
  if (hooks.includes(hook))
    return;
  const i = isKeepAliveEnabled$1 ? hooks.findIndex((h) => staleRootHooks.has(h)) : -1;
  if (i < 0)
    hooks.push(hook);
  else
    hooks[i] = hook;
}
function singleRootOf(nodes) {
  let single;
  let hasComment = false;
  for (const b of nodes) {
    if (b instanceof Comment) {
      hasComment = true;
      continue;
    }
    if (single !== undefined)
      return;
    single = b;
  }
  return hasComment ? single : undefined;
}
function getRootChainComponent(block) {
  while (true) {
    if (isVaporComponent2(block))
      return block;
    if (isFragment(block) && !(isTeleportEnabled && isTeleportFragment(block))) {
      if (endsRootChain(block))
        return;
      block = block.nodes;
      continue;
    }
    if (isArray(block)) {
      const single = singleRootOf(block);
      if (single === undefined)
        return;
      block = single;
      continue;
    }
    return;
  }
}
function handleSetupResult(setupResult, component, instance) {
  if (false)
    ;
  if (isBlock(setupResult))
    instance.block = setupResult;
  else if (isFunction(setupResult) && instance.asyncDep)
    instance.block = (isHydrating$1 ? hydrateBlockWithErrorHandling(setupResult, instance, 1) : callWithErrorHandlingOnce(setupResult, instance, 1)) || [];
  else if (isFunction(component)) {
    if (false)
      ;
    instance.block = [];
  } else if (!component.render) {
    if (false)
      ;
    instance.block = [];
  } else {
    if (false)
      ;
    if (false) {} else
      instance.block = callRender(component.render, instance, setupResult) || [];
  }
  applyComponentFallthrough(instance);
  if (false)
    ;
}
function applyComponentFallthrough(instance) {
  if (instance.hasFallthrough && instance.type.inheritAttrs !== false)
    applyFallthroughAttrs(instance.block, instance, undefined);
}
function applyFallthroughAttrs(block, instance, scope) {
  const flattenSlots = isTransitionEnabled$1 && isVaporTransition(instance.type);
  const state = new FallthroughResolveState(scope);
  const root = resolveFallthroughRoot(block, state);
  const { fragments, innermost, hasSlotOutlet } = state;
  if (fragments)
    for (const frag of fragments)
      registerDynamicFragmentFallthroughAttrs(frag, instance);
  if (root && !hasSlotOutlet) {
    if (flattenSlots)
      adoptRoot(root);
    else if (isInteropEnabled && instance.adoptRoot)
      instance.adoptRoot(root);
    let ownerScope = scope;
    if (innermost)
      ownerScope = flattenSlots && innermost.nodes === innermost.activeFallback ? innermost.fallbackScope : innermost.scope || (innermost.scope = state.parentScope ? state.parentScope.run(() => new EffectScope) : new EffectScope);
    const applyEffect = () => renderEffect(() => applyFallthroughProps(root, resolveFallthroughAttrs(instance)));
    ownerScope ? ownerScope.run(applyEffect) : applyEffect();
  } else if (false) {}
}
var FallthroughResolveState = class {
  constructor(parentScope) {
    this.stopAtComponent = true;
    this.parentScope = parentScope;
  }
  onDynamicFragment(frag) {
    if (endsRootChain(frag)) {
      this.hasSlotOutlet = true;
      return true;
    }
    (this.fragments || (this.fragments = [])).push(frag);
    if (this.innermost && this.innermost.scope)
      this.parentScope = this.innermost.scope;
    this.innermost = frag;
  }
  onInteropFragment(frag) {
    if (isInteropEnabled) {
      if (isSlotOutletFragment(frag)) {
        if (!(isTransitionEnabled$1 && frag.__vf & 4096))
          this.hasSlotOutlet = true;
        return true;
      }
      return !!frag.vnode;
    }
    return false;
  }
};
function resolveFallthroughRoot(block, state) {
  const root = getRootElement(block, state);
  const { innermost } = state;
  if (false) {}
  return root;
}
function registerDynamicFragmentFallthroughAttrs(frag, instance) {
  if (frag.fallthrough)
    return;
  frag.fallthrough = (nodes, scope = frag.scope) => applyFallthroughAttrs(nodes, instance, scope);
}
function isDeferredRootUpdatesLive(state) {
  const suspense = state.suspense;
  if (suspense.isUnmounted || state.pendingId !== suspense.pendingId)
    return false;
  if (state.flushQueued)
    return true;
  const root = state.pendingRoot;
  return !!root && !root.isUnmounted;
}
function settleDeferredRootUpdates(state, currentJob) {
  const { effects, owners } = state;
  state.effects = [];
  state.owners = [];
  state.pendingRoot = undefined;
  for (let i = 0;i < owners.length; i++)
    if (owners[i].deferredRootUpdates === state)
      owners[i].deferredRootUpdates = undefined;
  if (currentJob && !effects.includes(currentJob))
    effects.push(currentJob);
  if (effects.length > 1)
    effects.sort((a, b) => a.order - b.order || (a.subOrder || 0) - (b.subOrder || 0));
  for (let i = 0;i < effects.length; i++) {
    const job = effects[i];
    callWithErrorHandling(job, job.i, job.i ? 15 : 14);
  }
}
function deferRootChainRenderEffects(instance) {
  const suspense = instance.suspense;
  const owners = [];
  let child = instance;
  let owner = instance.parent;
  while (owner && owner.vapor && owner.suspense === suspense) {
    const vaporOwner = owner;
    let root = vaporOwner.block;
    while (isDynamicFragment(root) && !(root.__vf & 4))
      root = root.nodes;
    if (root !== child)
      break;
    owners.push(vaporOwner);
    child = vaporOwner;
    owner = vaporOwner.parent;
  }
  if (!owners.length)
    return;
  const holder = owners[owners.length - 1];
  let deferred = holder.deferredRootUpdates;
  if (!deferred || deferred.suspense !== suspense || deferred.pendingId !== instance.suspenseId) {
    const flushJob = () => {
      state.flushQueued = false;
      if (holder.deferredRootUpdates !== state || state.pendingRoot)
        return;
      settleDeferredRootUpdates(state);
    };
    flushJob.flags = 24;
    const state = {
      effects: [],
      owners: [],
      suspense,
      pendingId: instance.suspenseId,
      pendingRoot: instance,
      flushQueued: false,
      flushJob
    };
    deferred = state;
  } else
    deferred.pendingRoot = instance;
  for (let i = 0;i < owners.length; i++) {
    const owner = owners[i];
    if (owner.deferredRootUpdates !== deferred) {
      owner.deferredRootUpdates = deferred;
      deferred.owners.push(owner);
    }
  }
  return deferred;
}
function getInteropHydrationBoundary(instance, parent) {
  let owner = instance;
  while (owner && owner.vapor) {
    const vnode = owner.interopVNode;
    if (vnode) {
      const anchor = vnode.anchor;
      return anchor.parentNode === parent ? anchor : null;
    }
    owner = owner.parent;
  }
  return null;
}
var _createApp;
var rootInstances = /* @__PURE__ */ new WeakMap;
var createRootComponent = (app) => {
  const prev = setCurrentInstance(null);
  try {
    return createComponent(app._component, app._props, null, false, false, app._context, true);
  } finally {
    restoreCurrentInstance(prev);
  }
};
var mountApp = (app, container) => {
  optimizePropertyLookup();
  if (container.nodeType === 1) {
    if (false)
      ;
    container.textContent = "";
  }
  let instance;
  const mount = () => {
    instance = app._ceComponent || createRootComponent(app);
    mountComponent(instance, container);
  };
  if (app._ceComponent)
    mount();
  else
    flushOnAppMount(mount, getNextUid());
  rootInstances.set(app, instance);
  return instance;
};
var unmountApp = (app) => {
  const instance = rootInstances.get(app);
  flushOnAppMount(() => {
    unmountComponent(instance, app._container);
  }, getNextUid());
  rootInstances.delete(app);
};
function prepareApp() {
  initFeatureFlags();
  const target = getGlobalThis();
  target.__VUE__ = true;
  if (false)
    ;
}
function postPrepareApp(app) {
  app.vapor = true;
  const mount = app.mount;
  app.mount = (container, ...args) => {
    container = normalizeContainer(container);
    if (!container)
      return;
    const proxy = mount(container, ...args);
    if (container instanceof Element) {
      container.removeAttribute("v-cloak");
      container.setAttribute("data-v-app", "");
    }
    return proxy;
  };
}
var createVaporApp = (comp, props) => {
  prepareApp();
  if (!_createApp)
    _createApp = createAppAPI(mountApp, unmountApp, getExposed);
  const app = _createApp(comp, props);
  postPrepareApp(app);
  return app;
};
function defineVaporComponent(comp, extraOptions) {
  if (isFunction(comp))
    return /* @__PURE__ */ (() => extend({ name: comp.name }, extraOptions, {
      setup: comp,
      __vapor: true
    }))();
  comp.__vapor = true;
  return comp;
}
function resolveVNodeRange(vnode) {
  const { type, shapeFlag, el, anchor } = vnode;
  if (shapeFlag & 64 && el && anchor && anchor !== el)
    return [el, anchor];
  if ((type === Static || type === Fragment) && anchor)
    return el && anchor !== el ? [el, anchor] : [anchor, anchor];
}
function resolveVNodeNodes(vnode, liveSlot) {
  if (vnode.component && isVaporComponent2(vnode.component)) {
    const block = vnode.component.block;
    if (block) {
      const anchor = vnode.anchor;
      if (anchor)
        return [block, anchor];
      return block;
    }
  }
  if (vnode.type === VaporSlot && vnode.vb) {
    const { el, anchor, vb } = vnode;
    if (!anchor)
      return vb;
    return el && el !== anchor ? [
      el,
      vb,
      anchor
    ] : [vb, anchor];
  }
  if (vnode.shapeFlag & 6) {
    const subTree = vnode.component && vnode.component.subTree;
    if (subTree)
      return resolveVNodeNodes(subTree);
  }
  const vnodeRange = resolveVNodeRange(vnode);
  if (vnodeRange) {
    if (vnode.type === Fragment && vnodeRange[0] !== vnodeRange[1] && (liveSlot === undefined ? hasVaporSlot(vnode) : liveSlot)) {
      const blocks = [vnodeRange[0]];
      const children = vnode.children;
      for (let i = 0;i < children.length; i++)
        blocks.push(resolveVNodeNodes(children[i]));
      blocks.push(vnodeRange[1]);
      return blocks;
    }
    const nodeRange = [];
    let n = vnodeRange[0];
    while (n) {
      nodeRange.push(n);
      if (n === vnodeRange[1])
        break;
      n = n.nextSibling;
    }
    return nodeRange;
  }
  return vnode.el;
}
var vShowMountPending = Symbol("vShowMountPending");
function isInteropVShowPending(el) {
  return !!(el[vShowMountPending] & 1);
}
var interopVShow = {
  beforeMount(el, { value: { frag, apply } }, { shapeFlag, transition }) {
    if (shapeFlag & 1) {
      el[vShowMountPending] = 1;
      {
        const instance = frag.vnode.component;
        const suspense = instance ? instance.suspense : frag.getMountSuspense();
        if (suspense && suspense.pendingBranch) {
          const release = () => {
            el[vShowMountPending] &= -2;
          };
          release.flags = 8;
          queuePostRenderEffect(release, undefined, suspense);
        }
      }
    }
    frag.nodes = resolveVNodeNodes(frag.vnode);
    apply(el);
    if (shapeFlag & 1 && transition && transition.persisted && !el[vShowHidden]) {
      el[vShowMountPending] |= 2;
      transition.beforeEnter(el);
    }
  },
  mounted(el, _binding, { shapeFlag, transition }) {
    if (!(shapeFlag & 1))
      return;
    const prepared = el[vShowMountPending] & 2;
    delete el[vShowMountPending];
    if (transition && transition.persisted && !el[vShowHidden]) {
      if (!prepared)
        transition.beforeEnter(el);
      transition.enter(el);
    }
  }
};
function setInteropVShow(frag, apply) {
  const vnode = frag.vnode;
  const dirs = vnode.dirs;
  const owner = dirs && dirs.find((binding) => binding.dir === interopVShow && binding.value.frag === frag);
  if (owner) {
    if (staleRootHooks.has(owner.value.apply))
      owner.value.apply = apply;
    return;
  }
  const binding = {
    dir: interopVShow,
    instance: null,
    value: {
      frag,
      apply
    },
    oldValue: undefined,
    modifiers: EMPTY_OBJ
  };
  vnode.dirs = dirs ? dirs.concat(binding) : [binding];
  const instance = vnode.component;
  if (instance && !isVaporComponent2(instance))
    instance.subTree = cloneVShowRoot(instance.subTree, binding);
}
function cloneVShowRoot(vnode, binding) {
  const cloned = cloneVNode(vnode, null, false, true);
  if (false) {}
  cloned.dirs = cloned.dirs ? cloned.dirs.concat(binding) : [binding];
  const instance = cloned.component;
  if (instance) {
    if (isVaporComponent2(instance))
      ensureVNodeHookState(instance, cloned);
    else {
      instance.vnode = cloned;
      instance.subTree = cloneVShowRoot(instance.subTree, binding);
    }
  }
  return cloned;
}
function hasVaporSlot(vnode) {
  return !!vnode.vs || vnode.type === Fragment && isArray(vnode.children) && vnode.children.some(hasVaporSlot);
}
function resolveInteropRootEl(instance) {
  return getRootElement(instance, {
    onDynamicFragment: (frag) => registerInteropRootSync(instance, frag),
    onComponent: (comp) => registerInteropComponentRootSync(instance, comp)
  });
}
function syncVNodeEl(vnode, instance) {
  setVNodeEl(vnode, instance, resolveInteropRootEl(instance));
  updateHOCHostEl({
    vnode,
    parent: instance.parent,
    suspense: instance.suspense
  }, vnode.el);
}
var componentStartAnchors = /* @__PURE__ */ new WeakMap;
function setVNodeEl(vnode, instance, rootEl) {
  let startAnchor = componentStartAnchors.get(instance);
  if (rootEl) {
    if (startAnchor) {
      componentStartAnchors.delete(instance);
      const parent = startAnchor.parentNode;
      if (parent)
        remove2(startAnchor, parent);
    }
    vnode.el = rootEl;
    return;
  }
  if (!startAnchor)
    componentStartAnchors.set(instance, startAnchor = /* @__PURE__ */ createTextNode());
  if (vnode.el !== startAnchor) {
    const anchor = vnode.anchor;
    const parent = anchor.parentNode;
    const first = getBlockFirstNode(instance);
    if (parent)
      parent.insertBefore(startAnchor, first && first.parentNode === parent ? first : anchor);
    vnode.el = startAnchor;
  }
}
function syncInteropRoot(instance) {
  const state = vnodeHookStateMap.get(instance);
  if (!state)
    return;
  syncVNodeEl(state.vnode, instance);
}
function invokeInteropDirsHook(instance, el, vnode, name, prevVNode = null) {
  if (!vnode.dirs)
    return;
  invokeDirectiveHook(extend({}, vnode, { el }), prevVNode, instance.parent, name);
}
function isPendingInteropSetup(comp) {
  return isSuspenseEnabled$1 && !!comp.asyncDep && !comp.asyncResolved;
}
function innerInteropDirsOwner(state, comp, visit) {
  const owners = state.dirsOwners;
  let owner;
  if (!owners)
    return;
  getRootElement(comp, {
    onDynamicFragment: endsRootChain,
    onInteropFragment: endsInteropDirsChain,
    onComponent: (comp) => {
      const next = owners.get(comp);
      if (next) {
        owner = next;
        if (visit)
          visit(next);
      }
    }
  });
  return owner;
}
function isInteropDirsUpdating(state, owner) {
  return !!owner.updating && innerInteropDirsOwner(state, owner.updating) === owner;
}
function beforeInteropDirsSelfUpdate(instance, state, source) {
  const owners = state.dirsOwners;
  const self2 = owners && owners.get(source);
  if (!self2)
    return;
  if (state.pendingVNodeUpdate && (source === instance || isOnInteropRootChain(instance, source)))
    return;
  const owner = self2.el ? self2 : innerInteropDirsOwner(state, source);
  if (!owner || !owner.el || isInteropDirsUpdating(state, owner))
    return;
  owner.updating = source;
  self2.patching = owner;
  invokeInteropDirsHook(instance, owner.el, owner.vnode, "beforeUpdate", owner.pending || owner.carried);
}
function afterInteropDirsSelfUpdate(instance, state, source) {
  const owners = state.dirsOwners;
  const self2 = owners && owners.get(source);
  const owner = self2 && self2.patching;
  if (!owner)
    return;
  self2.patching = null;
  if (owner.updating !== source)
    return;
  owner.updating = null;
  if (owner.el && innerInteropDirsOwner(state, source) === owner) {
    const prevVNode = owner.pending || owner.carried;
    owner.pending = null;
    owner.carried = owner.vnode;
    invokeInteropDirsHook(instance, owner.el, owner.vnode, "updated", prevVNode);
  }
}
function invokeInteropVNodeHook(instance, hook, vnode, prevVNode = null) {
  if (hook)
    invokeVNodeHook(hook, instance.parent, vnode, prevVNode);
}
function invokeInteropVNodeBeforeUpdate(instance, vnode, prevVNode) {
  invokeInteropVNodeHook(instance, vnode.props && vnode.props.onVnodeBeforeUpdate, vnode, prevVNode);
  if (vnode.ibu)
    vnode.ibu();
}
function invokeInteropVNodeUpdated(instance, vnode, prevVNode) {
  invokeInteropVNodeHook(instance, vnode.props && vnode.props.onVnodeUpdated, vnode, prevVNode);
  if (vnode.iu)
    vnode.iu();
}
var vnodeHookStateMap = /* @__PURE__ */ new WeakMap;
function ensureVNodeHookState(instance, vnode) {
  instance.interopVNode = vnode;
  let state = vnodeHookStateMap.get(instance);
  if (!state) {
    state = {
      vnode,
      pendingVNodeUpdate: null,
      dirsOwners: null,
      dirsReceived: null
    };
    vnodeHookStateMap.set(instance, state);
    (instance.bu || (instance.bu = [])).push(() => {
      if (state.pendingVNodeUpdate)
        return;
      invokeInteropVNodeBeforeUpdate(instance, state.vnode, state.vnode);
      beforeInteropDirsSelfUpdate(instance, state, instance);
    });
    (instance.u || (instance.u = [])).unshift(() => {
      syncInteropRoot(instance);
      afterInteropDirsSelfUpdate(instance, state, instance);
    });
    instance.u.push(() => {
      if (state.pendingVNodeUpdate) {
        state.pendingVNodeUpdate = null;
        return;
      }
      invokeInteropVNodeUpdated(instance, state.vnode, state.vnode);
    });
  } else
    state.vnode = vnode;
  return state;
}
var interopRootSyncProducers = /* @__PURE__ */ new WeakMap;
function registerInteropRootSync(instance, frag) {
  if (interopRootSyncProducers.get(frag) === instance)
    return;
  interopRootSyncProducers.set(frag, instance);
  (frag.u || (frag.u = [])).push(() => syncInteropRoot(instance));
  if (frag.__vf & 128)
    (frag.bm || (frag.bm = [])).push((nodes) => {
      const hooks = isTransitionEnabled$1 && frag.$transition;
      const el = hooks && !isVaporTransitionHooks(hooks) && getRootElement(nodes);
      const state = el && vnodeHookStateMap.get(instance);
      if (state)
        state.vnode.el = el;
    });
}
function registerInteropComponentRootSync(instance, comp) {
  if (interopRootSyncProducers.get(comp) === instance)
    return;
  interopRootSyncProducers.set(comp, instance);
  if (false)
    ;
  if (isPendingInteropSetup(comp))
    (comp.bm || (comp.bm = [])).push(() => syncInteropRoot(instance));
}
function endsInteropDirsChain(frag) {
  return isSlotOutletFragment(frag) && !(isTransitionEnabled$1 && frag.rootDirs && frag.slotState.activeFallback);
}
function isOnInteropRootChain(from, producer) {
  let found = false;
  getRootElement(from, {
    onDynamicFragment: (frag) => endsRootChain(frag) || frag === producer && (found = true),
    onInteropFragment: endsInteropDirsChain,
    onComponent: (comp) => comp === producer && (found = true)
  });
  return found;
}
function cloneTemplate(n) {
  const scopeIds = currentRenderContext.slotScopeIds;
  return scopeIds ? cloneStampedTemplate(n, scopeIds) : n.cloneNode(true);
}
function template(html, flags = 0, ns) {
  const root = !!(flags & 1);
  const isStatic = !!(flags & 2);
  let node;
  let adoptTarget;
  let rootMeta;
  const createRootMeta = () => {
    let cls;
    let sty;
    let resolved = false;
    const resolve = () => {
      resolved = true;
      if (html.includes(" class=") || html.includes(" style=")) {
        const el = node || (node = parseTemplate(html, ns));
        if (el.classList.length)
          cls = Array.from(el.classList);
        const style = el.getAttribute("style");
        if (style)
          sty = parseStringStyle(style);
      }
    };
    return {
      get cls() {
        resolved || resolve();
        return cls;
      },
      get sty() {
        resolved || resolve();
        return sty;
      }
    };
  };
  return () => {
    let hydrationCursor = null;
    if (insertionParent) {
      if (isHydrating$1)
        hydrationCursor = enterHydrationCursor(undefined, (adoptTarget || (adoptTarget = parseAdoptTarget(html, isStatic))).blank);
      else
        resetInsertionState();
    }
    if (isHydrating$1) {
      if (!hydrationCursor)
        locateComponentRoot();
      let adopted;
      const target = isStatic && html === "" ? currentHydrationNode : null;
      if (target && !isClaimedAnchor(target) && !isBoundaryMarker(target)) {
        adopted = target;
        if (!node)
          node = adopted.cloneNode(true);
        advanceHydrationNode(adopted);
      } else
        adopted = adoptTemplate(currentHydrationNode, html, ns, !!hydrationCursor, adoptTarget || (adoptTarget = parseAdoptTarget(html, isStatic)));
      if (root)
        adopted.$root = rootMeta || (rootMeta = createRootMeta());
      else if (isInteropEnabled && html) {
        const boundary = currentRenderContext.slotBoundary;
        if (boundary && boundary.fallthroughOwner)
          adopted.$tpl = rootMeta || (rootMeta = createRootMeta());
      }
      exitHydrationCursor(hydrationCursor);
      return adopted;
    }
    if (!node && html[0] !== "<")
      return /* @__PURE__ */ createTextNode(html);
    const ret = cloneTemplate(node || (node = parseTemplate(html, ns)));
    if (root)
      ret.$root = rootMeta || (rootMeta = createRootMeta());
    return ret;
  };
}
var nextChainPosition = 0;
function createIf(condition, b1, b2, flags = 1) {
  const _insertionParent = insertionParent;
  const _insertionAnchor = insertionAnchor;
  if (!isHydrating$1)
    resetInsertionState();
  let position = 0;
  let inChain = false;
  if (isHydrating$1) {
    position = nextChainPosition;
    nextChainPosition = 0;
    inChain = position > 0 || !!b2;
  }
  let hydrationCursor = null;
  let branchShape;
  let anchor;
  let frag;
  if (flags & 16) {
    const ok = condition();
    let claim;
    let otherBranch = null;
    if (isHydrating$1) {
      branchShape = decodeIfShape(flags, ok);
      claim = branchShape === 2 ? createFragmentClaim() : undefined;
      hydrationCursor = enterHydrationCursor(claim);
      if (branchShape === 3)
        nextChainPosition = position + 1;
      else if (inChain)
        otherBranch = hydrateChainBranch(claim || (claim = createFragmentClaim()), ok ? position : position + 1);
    }
    if (isHydrating$1 && !ok && !b2) {
      if (otherBranch)
        frag = [otherBranch];
      else {
        const placeholder = new DynamicFragment(256, undefined);
        placeholder.hydrationClaim = claim;
        hydrateDynamicFragmentAnchor(placeholder, true);
        frag = [placeholder.anchor];
      }
    } else {
      const render = ok ? b1 : b2;
      frag = !render ? [claimUntrackedAnchor(/* @__PURE__ */ createTextNode())] : otherBranch ? runWithoutHydration(() => {
        const block = render();
        insert(block, otherBranch.parentNode, otherBranch);
        return block;
      }) : isHydrating$1 ? hydrateBlock(render) : render();
    }
    if (isHydrating$1 && claim && claim.start) {
      const close = locateClaimedEnd(claim.start);
      trimHydrationBoundary(close);
      advanceHydrationNode(close);
    }
  } else {
    const index = flags >> 8;
    const keyed = index > 0;
    const keyBase = keyed ? (index - 1) * 2 : 0;
    const trackSlotBoundary = !!(flags & 128);
    const dynamicFragment = new DynamicFragment(256, undefined, keyed, trackSlotBoundary, _insertionAnchor, _insertionParent);
    anchor = dynamicFragment.anchor;
    frag = dynamicFragment;
    renderEffect(() => {
      const ok = condition();
      let otherBranch = null;
      if (isHydrating$1) {
        branchShape = decodeIfShape(flags, ok);
        dynamicFragment.hydrationClaim = branchShape === 2 ? createFragmentClaim() : undefined;
        hydrationCursor = enterHydrationCursor(dynamicFragment.hydrationClaim);
        if (branchShape === 3)
          nextChainPosition = position + 1;
        else if (inChain)
          otherBranch = hydrateChainBranch(dynamicFragment.hydrationClaim || (dynamicFragment.hydrationClaim = createFragmentClaim()), ok ? position : position + 1);
      }
      const render = ok ? b1 : b2;
      const key = keyed ? keyBase + (ok ? 0 : 1) : undefined;
      const noScope = isNoScopeBranch(flags, ok);
      if (otherBranch)
        renderChainBranch(dynamicFragment, otherBranch, render, key, noScope);
      else
        dynamicFragment.update(render, key, noScope);
    });
  }
  if (isHydrating$1 && branchShape === 0 && hydrationCursor) {
    const start = hydrationCursor.start;
    if (start && currentHydrationNode === start && isComment2(start, ""))
      advanceHydrationNode(start);
  }
  finishBlockCreation(frag, anchor, hydrationCursor, _insertionParent, _insertionAnchor);
  hydrationCursor = null;
  return frag;
}
function decodeIfShape(shape, ok) {
  return shape >> (ok ? 0 : 2) & 3;
}
function isNoScopeBranch(flags, ok) {
  return !!(flags & (ok ? 32 : 64));
}
function createKeyedFragment(key, render, trackSlotBoundary = false) {
  const _insertionParent = insertionParent;
  const _insertionAnchor = insertionAnchor;
  if (!isHydrating$1)
    resetInsertionState();
  const hydrationCursor = isHydrating$1 ? captureHydrationCursor() : null;
  const frag = new DynamicFragment(0, undefined, true, trackSlotBoundary, _insertionAnchor, _insertionParent);
  if (isHydrating$1)
    locateHydrationNode();
  renderEffect(() => frag.update(render, key()));
  finishBlockCreation(frag, frag.anchor, hydrationCursor, _insertionParent, _insertionAnchor);
  return frag;
}
var createFor = (src, renderItem, getKey, flags = 0) => {
  const _insertionParent = insertionParent;
  const _insertionAnchor = insertionAnchor;
  const _insertionIndex = insertionIndex;
  let hydrationCursor = null;
  let hydrationClaim;
  if (isHydrating$1) {
    hydrationClaim = createFragmentClaim();
    hydrationCursor = enterHydrationCursor(hydrationClaim);
  } else
    resetInsertionState();
  let isMounted = false;
  let oldBlocks = [];
  let newBlocks;
  let newKeys;
  let parent;
  let held = false;
  let parentAnchor;
  if (!isHydrating$1) {
    parentAnchor = resolveFragmentAnchor(_insertionAnchor, "for");
    if (parentAnchor === _insertionAnchor)
      parent = parentAnchor.parentNode;
  }
  const slotBoundary = flags & 32 ? currentRenderContext.slotBoundary : null;
  const frag = new ForFragment(oldBlocks);
  const instance = currentInstance;
  const isComponent = !!(flags & 2);
  const canUseFastRemove = !!(flags & 1) && !isComponent;
  const isSingleNode = !!(flags & 8);
  const isFragment = !!(flags & 16);
  const wrappedRows = !!(flags & 64);
  const ctx = isTransitionEnabled$1 && _insertionParent ? nestedContentContext() : currentRenderContext;
  if (false)
    ;
  onScopeDispose(() => {
    stopBlockScopes(oldBlocks);
    if (newBlocks && newBlocks !== oldBlocks)
      stopBlockScopes(newBlocks);
    oldBlocks = [];
    newBlocks = [];
  }, true);
  const renderList = () => {
    const source = normalizeSource(src());
    const sourceKeys = source.keys;
    const newLength = source.values.length;
    const oldLength = oldBlocks.length;
    newBlocks = new Array(newLength);
    newKeys = undefined;
    if (getKey) {
      newKeys = new Array(newLength);
      for (let i = 0;i < newLength; i++) {
        const value = getItemValue(source, i);
        newKeys[i] = sourceKeys ? getKey(value, sourceKeys[i], i) : getKey(value, i, undefined);
      }
    }
    const prevSub = setActiveSub();
    const wasMounted = isMounted;
    let wasValid;
    if (wasMounted && slotBoundary)
      wasValid = isValidSlot(frag);
    if (wasMounted && frag.bu)
      for (let i = 0;i < frag.bu.length; i++)
        frag.bu[i](frag.nodes);
    if (!wasMounted) {
      isMounted = true;
      if (isHydrating$1)
        hydrateList(source, newLength);
      else
        mountAll(source, newLength);
    } else {
      parent = parentAnchor.parentNode;
      held = isTransitionEnabled$1 && !!slotBoundary && slotBoundary.isHolding();
      if (!oldLength)
        mountAll(source, newLength);
      else if (!newLength) {
        if (frag.resetListeners)
          for (const fn of frag.resetListeners)
            fn();
        const doRemove = !canUseFastRemove;
        for (let i = 0;i < oldLength; i++)
          unmount(oldBlocks[i], doRemove);
        if (canUseFastRemove) {
          parent.textContent = "";
          parent.appendChild(parentAnchor);
        }
      } else if (!getKey) {
        const commonLength = Math.min(newLength, oldLength);
        for (let i = 0;i < commonLength; i++)
          updateAt(newBlocks[i] = oldBlocks[i], source, i);
        for (let i = oldLength;i < newLength; i++)
          mount(source, i, parentAnchor);
        for (let i = newLength;i < oldLength; i++)
          unmount(oldBlocks[i]);
      } else {
        if (false) {}
        const commonLength = Math.min(oldLength, newLength);
        let endOffset = 0;
        while (endOffset < commonLength) {
          const index = newLength - endOffset - 1;
          const key = newKeys[index];
          const existingBlock = oldBlocks[oldLength - endOffset - 1];
          if (existingBlock.key !== key)
            break;
          updateAt(existingBlock, source, index);
          newBlocks[index] = existingBlock;
          endOffset++;
        }
        const e1 = commonLength - endOffset;
        const e2 = oldLength - endOffset;
        const e3 = newLength - endOffset;
        const queuedIndices = [];
        const oldKeyIndexMap = /* @__PURE__ */ new Map;
        for (let i = 0;i < e1; i++) {
          const currentKey = newKeys[i];
          const oldBlock = oldBlocks[i];
          if (oldBlock.key === currentKey)
            updateAt(newBlocks[i] = oldBlock, source, i);
          else {
            queuedIndices.push(i);
            oldKeyIndexMap.set(oldBlock.key, i);
          }
        }
        for (let i = e1;i < e2; i++)
          oldKeyIndexMap.set(oldBlocks[i].key, i);
        for (let i = e1;i < e3; i++)
          queuedIndices.push(i);
        let queuedLength = queuedIndices.length;
        let sources = EMPTY_ARR;
        let mountCounter = 0;
        let pureInsert = false;
        if (oldKeyIndexMap.size === 0) {
          mountCounter = queuedLength;
          pureInsert = true;
        } else {
          sources = new Array(queuedLength);
          for (let q = queuedLength - 1;q >= 0; q--) {
            const index = queuedIndices[q];
            const key = newKeys[index];
            const oldIndex = oldKeyIndexMap.get(key);
            if (oldIndex !== undefined) {
              oldKeyIndexMap.delete(key);
              const reusedBlock = newBlocks[index] = oldBlocks[oldIndex];
              updateAt(reusedBlock, source, index);
              sources[q] = oldIndex + 1;
            } else {
              sources[q] = 0;
              mountCounter++;
            }
          }
        }
        const useFastRemove = mountCounter === newLength;
        if (useFastRemove && frag.resetListeners)
          for (const fn of frag.resetListeners)
            fn();
        if (oldKeyIndexMap.size)
          for (const leftoverIndex of oldKeyIndexMap.values())
            unmount(oldBlocks[leftoverIndex], !(useFastRemove && canUseFastRemove));
        if (useFastRemove && canUseFastRemove) {
          parent.textContent = "";
          parent.appendChild(parentAnchor);
        }
        let sequence;
        const hasReuse = mountCounter !== queuedLength;
        if (hasReuse) {
          sequence = planMoves(queuedIndices, sources, e2, e3);
          queuedLength = queuedIndices.length;
        }
        const allKept = hasReuse && sequence === undefined;
        let sequenceEnd = sequence ? sequence.length - 1 : -1;
        let scanFrom = newLength;
        let cachedAnchor;
        for (let q = queuedLength - 1;q >= 0; q--) {
          const index = queuedIndices[q];
          let isKept = allKept && sources[q] !== 0;
          if (sequenceEnd >= 0 && sequence[sequenceEnd] === q) {
            sequenceEnd--;
            isKept = sources[q] !== 0;
          }
          if (isKept)
            continue;
          let anchorNode;
          for (let i = index + 1;i < scanFrom; i++) {
            const node = getBlockFirstNode(newBlocks[i].nodes);
            if (node && node.parentNode === parent) {
              anchorNode = node;
              break;
            }
          }
          if (anchorNode === undefined) {
            if (cachedAnchor === undefined)
              cachedAnchor = parentAnchor;
            anchorNode = cachedAnchor;
          }
          scanFrom = index + 1;
          cachedAnchor = anchorNode;
          if (pureInsert) {
            for (let i = 0;i < queuedLength; i++)
              mount(source, queuedIndices[i], anchorNode);
            break;
          }
          const block = newBlocks[index];
          if (block !== undefined) {
            if (!held)
              move(block.nodes, parent, anchorNode, 2);
          } else
            mount(source, index, anchorNode);
        }
      }
    }
    oldBlocks = newBlocks;
    frag.nodes = parentAnchor ? [newBlocks, parentAnchor] : [newBlocks];
    if (wasMounted && slotBoundary && isValidSlot(frag) !== wasValid)
      slotBoundary.markDirty();
    if (wasMounted && frag.u)
      for (const fn of frag.u)
        fn(frag.nodes);
    setActiveSub(prevSub);
  };
  const needKey = renderItem.length > 1;
  const needIndex = renderItem.length > 2;
  const suspense = ctx.suspense;
  const insertForBlock = isSingleNode ? (block, anchor) => insertNode(block.nodes, parent, anchor, suspense) : isFragment ? (block, anchor) => insertFragment(block.nodes, parent, anchor, suspense) : (block, anchor) => insert(block.nodes, parent, anchor, suspense);
  const removeForBlock = isSingleNode ? (block) => removeNode(block.nodes, parent) : isFragment ? (block) => removeFragment(block.nodes, parent) : (block) => remove2(block.nodes, parent);
  const mount = (source, idx, anchor) => {
    const keys = source.keys;
    const itemRef = createItemRef(getItemValue(source, idx));
    const keyRef = needKey ? shallowRef(keys ? keys[idx] : idx) : undefined;
    const indexRef = needIndex ? shallowRef(keys ? idx : undefined) : undefined;
    let nodes;
    const scope = new EffectScope(true);
    const prevScope = setCurrentScope(scope);
    let ok = false;
    try {
      nodes = renderItem(itemRef, keyRef, indexRef);
      ok = true;
    } finally {
      setCurrentScope(prevScope);
      if (!ok)
        scope.stop();
    }
    const block = newBlocks[idx] = new ForBlock(nodes, scope, itemRef, keyRef, indexRef, newKeys ? newKeys[idx] : undefined);
    if (isTransitionEnabled$1 && frag.$transition) {
      const hooks = frag.$transition;
      if (hooks.applyGroup)
        hooks.applyGroup(block, hooks.props, hooks.state, hooks.instance);
      else
        applyTransitionHooks(block.nodes, hooks);
    }
    const bm = frag.bm;
    if (bm)
      for (let i = 0;i < bm.length; i++)
        bm[i](block.nodes);
    if (parent && !held)
      insertForBlock(block, anchor);
    return block;
  };
  const mountAll = (source, newLength) => {
    for (let i = 0;i < newLength; i++)
      mount(source, i, parentAnchor);
  };
  const updateAt = (block, source, idx) => {
    const keys = source.keys;
    update(block, getItemValue(source, idx), keys ? keys[idx] : idx, keys ? idx : undefined);
  };
  function hydrateList(source, newLength) {
    const claim = hydrationClaim;
    let row = 0;
    const mountRow = () => mount(source, row, parentAnchor).nodes;
    if (!claim.start) {
      insertMissingRange("[", "]", `v-for fragment`);
      claimFragmentStart(claim);
    }
    for (let i = 0;i < newLength; i++) {
      const node = currentHydrationNode;
      let nextNode = null;
      let rowStart = null;
      if (node.nodeType === 8) {
        const data = node.data;
        if (data === "]")
          nextNode = claimAnchor(node);
        else if (wrappedRows && data === "[") {
          rowStart = node;
          setCurrentHydrationNode(node.nextSibling);
        }
      }
      row = i;
      hydrateBlock(mountRow);
      if (rowStart) {
        const close = locateClaimedEnd(rowStart);
        trimHydrationBoundary(close);
        nextNode = close.nextSibling;
      }
      if (nextNode)
        setCurrentHydrationNode(nextNode);
    }
    parentAnchor = claimAnchor(locateClaimedEnd(claim.start));
    if (_insertionParent) {
      const idx = _insertionAnchor ? _insertionParent.$llc === _insertionAnchor ? _insertionParent.$lli : undefined : _insertionIndex || 0;
      if (idx !== undefined)
        setLastLocatedLogicalChild(_insertionParent, parentAnchor, idx);
    }
    trimHydrationBoundary(parentAnchor);
  }
  const update = ({ itemRef, keyRef, indexRef }, newItem, newKey, newIndex) => {
    if (newItem !== itemRef.value)
      itemRef.value = newItem;
    if (keyRef && newKey !== undefined && newKey !== keyRef.value)
      keyRef.value = newKey;
    if (indexRef && newIndex !== indexRef.value)
      indexRef.value = newIndex;
  };
  const unmount = (block, doRemove = true) => {
    if (!isComponent)
      block.scope.stop();
    if (doRemove)
      removeForBlock(block);
    else if (isInteropEnabled)
      unmountVDOM(block);
    if (isComponent)
      block.scope.stop();
  };
  if (flags & 4)
    withRenderContext(ctx, renderList);
  else
    renderEffect(() => withRenderContext(ctx, renderList));
  if (isHydrating$1 && currentHydrationNode === parentAnchor)
    advanceHydrationNode(parentAnchor);
  finishBlockCreation(frag, parentAnchor, hydrationCursor, _insertionParent, _insertionAnchor);
  hydrationClaim = undefined;
  return frag;
};
function createSelector(source) {
  const operMap = /* @__PURE__ */ new Map;
  let activeKey = source();
  let activeOpers;
  let pendingKey = activeKey;
  let pending = false;
  let generation = 0;
  watch(source, (newValue) => {
    pendingKey = newValue;
    if (pending)
      return;
    pending = true;
    if (activeOpers !== undefined)
      for (const oper of activeOpers)
        oper();
    queuePostFlushCb(() => {
      pending = false;
      activeKey = pendingKey;
      activeOpers = operMap.get(activeKey);
      if (activeOpers !== undefined)
        for (const oper of activeOpers)
          oper();
    });
  });
  const register = (key, oper) => {
    oper();
    let opers = operMap.get(key);
    if (opers !== undefined)
      opers.push(oper);
    else {
      opers = [oper];
      operMap.set(key, opers);
      if (key === activeKey)
        activeOpers = opers;
    }
    const myGen = generation;
    onScopeDispose(() => {
      if (myGen !== generation)
        return;
      const list = operMap.get(key);
      if (list === undefined)
        return;
      if (list.length === 1) {
        operMap.delete(key);
        if (key === activeKey)
          activeOpers = undefined;
      } else {
        const idx = list.indexOf(oper);
        if (idx !== -1)
          list.splice(idx, 1);
      }
    }, true);
  };
  register.reset = () => {
    operMap.clear();
    activeOpers = undefined;
    generation++;
  };
  return register;
}
function planMoves(queuedIndices, sources, e2, e3) {
  let queuedLength = queuedIndices.length;
  const denseLength = e3 - queuedIndices[0];
  const isDense = queuedLength * 2 >= denseLength;
  let moved = false;
  let maxSource = 0;
  if (isDense) {
    let read = queuedLength - 1;
    queuedIndices.length = sources.length = denseLength;
    for (let write = denseLength - 1, index = e3 - 1;write >= 0; write--, index--) {
      if (read >= 0 && queuedIndices[read] === index)
        sources[write] = sources[read--];
      else
        sources[write] = index + 1;
      queuedIndices[write] = index;
    }
    queuedLength = denseLength;
    for (let q = 0;q < queuedLength; q++) {
      const value = sources[q];
      if (value !== 0) {
        if (value < maxSource)
          moved = true;
        else
          maxSource = value;
      }
    }
  } else {
    let seg = 0;
    while (seg < queuedLength) {
      let segEnd = seg;
      while (segEnd + 1 < queuedLength && queuedIndices[segEnd + 1] === queuedIndices[segEnd] + 1)
        segEnd++;
      const lowerBound = queuedIndices[seg] - 1;
      const nextIndex = queuedIndices[segEnd] + 1;
      const upperBound = nextIndex < e3 ? nextIndex : e2;
      for (let q = seg;q <= segEnd; q++) {
        const value = sources[q];
        const oldIndex = value - 1;
        if (oldIndex <= lowerBound || oldIndex >= upperBound)
          sources[q] = 0;
        else if (value < maxSource)
          moved = true;
        else
          maxSource = value;
      }
      seg = segEnd + 1;
    }
  }
  return moved ? getSequence(sources) : undefined;
}
function stopBlockScopes(blocks) {
  for (let i = 0;i < blocks.length; i++) {
    const block = blocks[i];
    if (block) {
      const scope = block.scope;
      if (scope)
        scope.stop();
    }
  }
}
function normalizeSource(source) {
  let values = source;
  let needsWrap = false;
  let isReadonlySource = false;
  let keys;
  if (isArray(source)) {
    if (isReactive(source)) {
      needsWrap = !isShallow(source);
      values = shallowReadArray(source);
      isReadonlySource = isReadonly(source);
    }
  } else if (isString(source))
    values = source.split("");
  else if (typeof source === "number") {
    if (!Number.isInteger(source) || source < 0) {
      if (false)
        ;
      values = [];
    } else {
      values = new Array(source);
      for (let i = 0;i < source; i++)
        values[i] = i + 1;
    }
  } else if (isObject(source)) {
    if (source[Symbol.iterator])
      values = Array.from(source);
    else {
      keys = Object.keys(source);
      values = new Array(keys.length);
      for (let i = 0, l = keys.length;i < l; i++)
        values[i] = source[keys[i]];
    }
  } else
    values = [];
  return {
    values,
    needsWrap,
    isReadonlySource,
    keys
  };
}
function getItemValue({ values, needsWrap, isReadonlySource }, idx) {
  return needsWrap ? isReadonlySource ? toReadonly(toReactive(values[idx])) : toReactive(values[idx]) : values[idx];
}
function createItemRef(item) {
  let itemRef = shallowRef(item);
  if (itemRef === item) {
    itemRef = shallowRef();
    itemRef.value = item;
  }
  return itemRef;
}
function applyVShow(target, source) {
  let value;
  let transition;
  let unresolved = false;
  let slotRoot = false;
  let ran = false;
  let updating;
  let pendingSetups;
  let disposed = false;
  const visitor = {
    onComponent(instance) {
      if (false)
        ;
      if (isSuspenseEnabled$1 && instance.asyncDep && !instance.asyncResolved) {
        if (!(pendingSetups || (pendingSetups = /* @__PURE__ */ new WeakSet)).has(instance)) {
          pendingSetups.add(instance);
          (instance.bm || (instance.bm = [])).push(() => apply(instance.block));
        }
        unresolved = true;
        return true;
      }
      if (instance.isDeactivated)
        updating = true;
    },
    onDynamicFragment(frag) {
      if (endsRootChain(frag))
        return slotRoot = true;
      registerRootHook(frag.bm || (frag.bm = []), apply);
    }
  };
  if (isInteropEnabled)
    visitor.onInteropFragment = (frag) => {
      if (isSlotOutletFragment(frag))
        return slotRoot = true;
      if (frag.vnode)
        setInteropVShow(frag, apply);
      if (isTransitionEnabled$1 && frag.$transition)
        transition = frag.$transition;
      registerRootHook(frag.u || (frag.u = []), apply);
      if (!isValidBlock(frag.nodes))
        unresolved = true;
    };
  const apply = (nodes, update) => {
    if (disposed)
      return;
    transition = undefined;
    unresolved = slotRoot = false;
    updating = update;
    const root = getRootElement(nodes, visitor);
    if (root)
      setDisplay(root, value, transition, updating);
    else if (false)
      ;
  };
  target.$vshow |= 2;
  if (isKeepAliveEnabled$1 && !(target instanceof Element))
    onScopeDispose(() => {
      disposed = true;
      value = undefined;
      staleRootHooks.add(apply);
    }, true);
  renderEffect(() => {
    value = source();
    apply(target, ran);
    ran = true;
  });
}
function setDisplay(el, value, transition, updating) {
  const hidden = !value;
  if (!(vShowOriginalDisplay in el)) {
    el.$vshow |= 1;
    el[vShowOriginalDisplay] = el.style.display === "none" ? "" : el.style.display;
    writeDisplay(el, value);
    return;
  }
  if ((el.$vshow & 8 ? true : el[vShowHidden]) === hidden)
    return;
  if (isInteropEnabled && isInteropVShowPending(el)) {
    writeDisplay(el, value);
    return;
  }
  const $transition = isTransitionEnabled$1 ? el.$transition || transition : undefined;
  if (updating) {
    el.$vshow &= -5;
    if ($transition) {
      const prevSub = setActiveSub();
      try {
        if (value) {
          $transition.beforeEnter(el);
          writeDisplay(el, true);
          $transition.enter(el);
        } else if (el.isConnected) {
          el.$vshow |= 8;
          $transition.leave(el, () => writeDisplay(el, false));
        } else
          writeDisplay(el, false);
      } finally {
        setActiveSub(prevSub);
      }
      return;
    }
  } else if (value) {
    el.$vshow |= 4;
    if ($transition)
      return;
  }
  writeDisplay(el, value);
}
function writeDisplay(el, value) {
  el.$vshow &= -9;
  el[vShowHidden] = !value;
  if (false) {}
  el.style.display = value ? el[vShowOriginalDisplay] : "none";
}
function ensureMounted(cb) {
  const instance = currentInstance;
  if (instance.isMounted)
    cb();
  else {
    let scope = getCurrentScope();
    const run = inOnce ? () => withOnce(cb) : cb;
    onMounted(() => {
      const currentScope = scope;
      scope = undefined;
      if (currentScope.active) {
        const prevUpdating = instance.isUpdating;
        instance.isUpdating = true;
        try {
          currentScope.run(run);
        } finally {
          instance.isUpdating = prevUpdating;
        }
      }
    });
  }
}
var applyTextModel = (el, get, set, { trim, number, lazy } = {}) => {
  vModelTextInit(el, trim, number, lazy, set);
  ensureMounted(() => {
    let value;
    renderEffect(() => {
      vModelTextUpdate(el, value, value = get(), trim, number, lazy);
    });
  });
};
// node_modules/.bun/vue@3.6.0-rc.17+32a331c37879b8f1/node_modules/vue/dist/vue.runtime.esm-bundler.js
if (false)
  ;
export {
  Fragment,
  TransitionGroup,
  applyTextModel,
  applyVShow,
  child,
  computed2 as computed,
  createFor,
  createIf,
  createKeyedFragment,
  createSelector,
  createVaporApp,
  customRef,
  defineComponent,
  defineVaporComponent,
  effectScope,
  getCurrentInstance,
  getCurrentScope,
  h,
  hasInjectionContext,
  inject,
  isReactive,
  isReadonly,
  isRef2 as isRef,
  markRaw,
  next,
  nextTick,
  on,
  onBeforeMount,
  onBeforeUnmount,
  onBeforeUpdate,
  onMounted,
  onScopeDispose,
  onUnmounted,
  onUpdated,
  provide,
  reactive,
  readonly,
  ref,
  renderEffect,
  setAttr,
  setClass,
  setClassName,
  setInsertionState,
  setProp,
  setStyle2 as setStyle,
  setText,
  shallowReactive,
  shallowReadonly,
  shallowRef,
  template,
  toDisplayString,
  toRaw,
  toRef,
  toRefs,
  toValue,
  txt,
  unref,
  watch2 as watch,
  watchEffect
};
