// packages/visle/src/pages/$list.vue
import { defineVaporComponent as _defineVaporComponent } from "vue";
import { child as _child, next as _next, txt as _txt, toDisplayString as _toDisplayString, setText as _setText, renderEffect as _renderEffect, setInsertionState as _setInsertionState, setProp as _setProp, createIf as _createIf, on as _on, createSelector as _createSelector, setStyle as _setStyle, setClass as _setClass, setAttr as _setAttr, setClassName as _setClassName, createFor as _createFor, applyVShow as _applyVShow, createKeyedFragment as _createKeyedFragment, applyTextModel as _applyTextModel, template as _template } from "vue";

// packages/visle/src/client-runtime.ts
import { computed, shallowRef, watchEffect } from "vue";

// packages/visle/src/cache.ts
var SSG_MANIFEST_ID = "visle-ssg-manifest";
var PRELOAD_SCRIPT_ID = "visle-preload-data";

// packages/visle/src/client-runtime.ts
function readJson(id) {
  if (typeof document === "undefined")
    return;
  const text = document.getElementById(id)?.textContent;
  if (text) {
    try {
      return JSON.parse(text);
    } catch {
      return;
    }
  }
}
var parsedCache;
var parsedManifest;
function readPreloadCache() {
  return parsedCache ??= readJson(PRELOAD_SCRIPT_ID) ?? {};
}
function readSsgManifest() {
  return parsedManifest ??= readJson(SSG_MANIFEST_ID) ?? {};
}
function triggerHighlight(target) {
  if (typeof document === "undefined")
    return;
  (target ?? document).dispatchEvent(new Event("syntax-highlight"));
}

// packages/visle/src/plugins/live.client.ts
import { getCurrentScope, onScopeDispose, shallowRef as shallowRef3 } from "vue";

// packages/visle/src/plugins/plain.client.ts
import { shallowRef as shallowRef2 } from "vue";
class VisleResourceError extends Error {
  status;
  body;
  constructor(status, message, options) {
    super(message, options?.cause !== undefined ? { cause: options.cause } : undefined);
    this.name = "ResourceError";
    this.status = status;
    this.body = options?.body;
  }
}
function toResourceError(cause) {
  if (cause instanceof VisleResourceError)
    return cause;
  if (cause !== null && typeof cause === "object" && "status" in cause) {
    const { status, message, body } = cause;
    return new VisleResourceError(status, message || `HTTP ${status}`, {
      body,
      cause
    });
  }
  return new VisleResourceError(0, cause instanceof Error ? cause.message : String(cause), { cause });
}
function createAsyncRef(label, source, options) {
  let settled;
  const state = shallowRef2({ pending: true });
  if ("load" in source) {
    settled = Promise.resolve().then(() => source.load()).then((value) => {
      state.value = { pending: false, value };
      options?.onSettled?.();
      return value;
    }, (cause) => {
      const error = toResourceError(cause);
      state.value = { pending: false, error };
      options?.onSettled?.();
      throw error;
    });
  } else if ("err" in source) {
    const error = toResourceError(source.err);
    state.value = { pending: false, error };
    settled = Promise.reject(error);
  } else {
    state.value = { pending: false, value: source.ok };
    settled = Promise.resolve(source.ok);
  }
  settled.catch(() => {});
  return {
    then: (onfulfilled, onrejected) => settled.then(onfulfilled, onrejected),
    catch: (onrejected) => settled.catch(onrejected),
    get value() {
      const current = state.value;
      return "value" in current ? current.value : undefined;
    },
    get awaited() {
      const current = state.value;
      if ("value" in current)
        return current.value;
      if ("error" in current)
        throw current.error;
      throw new Error(options?.pendingMessage ?? `${label}: value is still pending`);
    },
    get pending() {
      return state.value.pending;
    },
    get error() {
      const current = state.value;
      return "error" in current ? current.error : undefined;
    }
  };
}
function staticReader(ctx, plugin, unwrap) {
  const cache = ctx.cache?.[plugin];
  const manifest = ctx.ssgManifest?.[plugin];
  const pending = new Map;
  async function load(file) {
    if (ctx.mountBase === undefined)
      throw new VisleResourceError(500, `${ctx.exportName}: missing mountBase`);
    const response = await fetch(`${ctx.mountBase}/$ssg/${file}`);
    if (!response.ok)
      throw new VisleResourceError(response.status, await response.text());
    return await response.json();
  }
  return (...keys) => {
    for (const key of keys) {
      if (cache && Object.hasOwn(cache, key)) {
        const entry = cache[key];
        if (entry === undefined)
          continue;
        try {
          return { ok: unwrap(entry) };
        } catch (err) {
          return { err };
        }
      }
    }
    for (const key of keys) {
      if (!manifest || !Object.hasOwn(manifest, key))
        continue;
      const file = manifest[key];
      if (!file)
        continue;
      let promise = pending.get(file);
      if (!promise) {
        promise = load(file);
        pending.set(file, promise);
        promise.catch(() => pending.delete(file));
      }
      return { load: () => promise.then(unwrap) };
    }
    return {
      err: new VisleResourceError(404, `${ctx.exportName}: not prefetched in <script ssg>`)
    };
  };
}

// packages/visle/src/plugins/live.client.ts
function applyLivePatch(target, changes) {
  if (Array.isArray(target)) {
    const next = [...target];
    for (const [k, v] of Object.entries(changes)) {
      const idx = Number(k);
      if (Number.isInteger(idx) && idx >= 0) {
        next[idx] = v && typeof v === "object" && !Array.isArray(v) && next[idx] && typeof next[idx] === "object" ? applyLivePatch(next[idx], v) : v;
      }
    }
    return next;
  }
  const base = target && typeof target === "object" ? { ...target } : {};
  for (const [k, v] of Object.entries(changes)) {
    if (v && typeof v === "object" && !Array.isArray(v) && Object.hasOwn(base, k) && base[k] && typeof base[k] === "object" && !Array.isArray(base[k])) {
      base[k] = applyLivePatch(base[k], v);
    } else if (k === "__proto__") {
      Object.defineProperty(base, k, {
        value: v,
        enumerable: true,
        writable: true,
        configurable: true
      });
    } else {
      base[k] = v;
    }
  }
  return base;
}
function liveCacheKey(exportName, args) {
  return args ? `${exportName}:${JSON.stringify(args)}` : exportName;
}
function liveAsyncRef(exportName, initial) {
  if ("load" in initial)
    return createAsyncRef(exportName, initial);
  if ("missing" in initial) {
    return createAsyncRef(exportName, {
      err: new VisleResourceError(404, "Not found")
    });
  }
  return createAsyncRef(exportName, { ok: initial.value });
}
function staticLiveClient(ctx) {
  const read = staticReader(ctx, "$live", (snap) => {
    if ("missing" in snap)
      throw new VisleResourceError(404, "Not found");
    return snap.value;
  });
  const { exportName } = ctx;
  function fn(...args) {
    const key = liveCacheKey(exportName, args);
    return createAsyncRef(exportName, args.length ? read(key) : read(exportName, key));
  }
  function watch(...args) {
    const ref = fn(...args);
    return {
      get value() {
        return ref.value;
      },
      get pending() {
        return ref.pending;
      },
      get closed() {
        return !ref.pending;
      },
      get error() {
        return ref.error?.message;
      },
      stop() {}
    };
  }
  return Object.assign(fn, { watch });
}
var watches = new Map;
function createLiveClient(ctx, cache) {
  if (ctx.static)
    return staticLiveClient(ctx);
  const { exportName } = ctx;
  const mountBase = ctx.mountBase ?? `${ctx.pagePath ?? location.pathname.replace(/\/$/, "")}?`;
  const baseUrl = `${mountBase}/$live/${encodeURIComponent(exportName)}`;
  function readCached(args) {
    if (!cache)
      return;
    const key = liveCacheKey(exportName, args);
    if (Object.hasOwn(cache, key))
      return cache[key];
    const emptyKey = liveCacheKey(exportName, []);
    if (!args && Object.hasOwn(cache, emptyKey))
      return cache[emptyKey];
  }
  const fn = Object.assign((...args) => liveAsyncRef(exportName, readCached(args.length ? args : undefined) ?? {
    async load() {
      const url = args.length ? `${baseUrl}?args=${encodeURIComponent(JSON.stringify(args))}` : baseUrl;
      const res = await fetch(url, {
        headers: { Accept: "application/json" }
      });
      if (!res.ok)
        throw new VisleResourceError(res.status, await res.text());
      return (await res.json()).value;
    }
  }), { watch });
  function watch(...input) {
    const args = input.length ? input : undefined;
    const key = liveCacheKey(exportName, args);
    const watchKey = `${baseUrl}\x00${key}`;
    const existing = watches.get(watchKey);
    if (existing)
      return existing();
    const cached = readCached(args);
    const snapshot = cached && "value" in cached ? cached : undefined;
    const state = shallowRef3({
      value: snapshot?.value,
      pending: !cached,
      closed: cached ? snapshot?.closed ?? true : false,
      error: cached && "missing" in cached ? "Not found" : undefined
    });
    let count = 0;
    let dispose;
    function attach() {
      count++;
      let active = true;
      const stop2 = () => {
        if (!active)
          return;
        active = false;
        if (--count === 0) {
          watches.delete(watchKey);
          dispose?.();
        }
      };
      if (getCurrentScope())
        onScopeDispose(stop2);
      return {
        get value() {
          return state.value.value;
        },
        get pending() {
          return state.value.pending;
        },
        get closed() {
          return state.value.closed;
        },
        get error() {
          return state.value.error;
        },
        stop: stop2
      };
    }
    watches.set(watchKey, attach);
    const handle = attach();
    if (state.value.closed)
      return handle;
    const ws = ctx.ws;
    if (ws) {
      const envelope = { $plugin: "$live", export: exportName, args };
      const sub = () => ws.send({ ...envelope, op: "sub" });
      const removeOpen = ws.onOpen(sub);
      const removeMessage = ws.on("$live", (message) => {
        if (message.export !== exportName)
          return;
        if (message.args !== undefined && !Array.isArray(message.args))
          return;
        if (liveCacheKey(exportName, message.args) !== key)
          return;
        const current = state.value;
        if (message.op === "replace") {
          state.value = {
            ...current,
            value: message.value,
            pending: false
          };
        } else if (message.op === "patch") {
          const value = applyLivePatch(current.value, message.changes);
          state.value = { ...current, value, pending: false };
        } else if (message.op === "closed" || message.op === "error") {
          state.value = {
            ...current,
            closed: true,
            pending: false,
            error: message.op === "error" ? message.error : undefined
          };
          dispose?.();
        }
      });
      dispose = () => {
        dispose = undefined;
        removeOpen();
        removeMessage();
        if (ws.open && !state.value.closed)
          ws.send({ ...envelope, op: "unsub" });
      };
      if (ws.open)
        sub();
    }
    return handle;
  }
  return fn;
}
function setupClient(ctx) {
  return createLiveClient(ctx);
}

// node_modules/.bun/@vueuse+shared@15.0.0+3fafed3f67c73148/node_modules/@vueuse/shared/dist/index.js
import { computed as computed2, customRef, effectScope, getCurrentInstance, getCurrentScope as getCurrentScope2, hasInjectionContext, inject, isReactive, isRef, nextTick, onBeforeMount, onBeforeUnmount, onMounted, onScopeDispose as onScopeDispose2, onUnmounted, provide, reactive, readonly, ref, shallowReadonly, shallowRef as shallowRef4, toRef as toRef$1, toRefs as toRefs$1, toValue, unref, watch, watchEffect as watchEffect2 } from "vue";
var isClient = typeof window !== "undefined" && typeof document !== "undefined";
var isWorker = typeof WorkerGlobalScope !== "undefined" && globalThis instanceof WorkerGlobalScope;
var toString = Object.prototype.toString;
var isObject = (val) => toString.call(val) === "[object Object]";
var noop = () => {};
function toRef(...args) {
  if (args.length !== 1)
    return toRef$1(...args);
  const r = args[0];
  return typeof r === "function" ? readonly(customRef(() => ({
    get: r,
    set: noop
  }))) : ref(r);
}
function createFilterWrapper(filter, fn) {
  function wrapper(...args) {
    return new Promise((resolve, reject) => {
      Promise.resolve(filter(() => fn.apply(this, args), {
        fn,
        thisArg: this,
        args
      })).then(resolve).catch(reject);
    });
  }
  if ("cancel" in filter)
    Object.assign(wrapper, {
      cancel: filter.cancel,
      flush: filter.flush,
      isPending: filter.isPending
    });
  return wrapper;
}
var bypassFilter = (invoke) => {
  return invoke();
};
function pausableFilter(extendFilter = bypassFilter, options = {}) {
  const { initialState = "active" } = options;
  const isActive = toRef(initialState === "active");
  function pause() {
    isActive.value = false;
  }
  function resume() {
    isActive.value = true;
  }
  const eventFilter = (...args) => {
    if (isActive.value)
      extendFilter(...args);
  };
  return {
    isActive: shallowReadonly(isActive),
    pause,
    resume,
    eventFilter
  };
}
function toArray(value) {
  return Array.isArray(value) ? value : [value];
}
function cacheStringFunction(fn) {
  const cache = Object.create(null);
  return (str) => {
    return cache[str] || (cache[str] = fn(str));
  };
}
var hyphenateRE = /\B([A-Z])/g;
var hyphenate = cacheStringFunction((str) => str.replace(hyphenateRE, "-$1").toLowerCase());
var camelizeRE = /-(\w)/g;
var camelize = cacheStringFunction((str) => {
  return str.replace(camelizeRE, (_, c) => c ? c.toUpperCase() : "");
});
function getLifeCycleTarget(target) {
  return target || getCurrentInstance();
}
function watchWithFilter(source, cb, options = {}) {
  const { eventFilter = bypassFilter, ...watchOptions } = options;
  return watch(source, createFilterWrapper(eventFilter, cb), watchOptions);
}
function watchPausable(source, cb, options = {}) {
  const { eventFilter: filter, initialState = "active", ...watchOptions } = options;
  const { eventFilter, pause, resume, isActive } = pausableFilter(filter, { initialState });
  return {
    stop: watchWithFilter(source, cb, {
      ...watchOptions,
      eventFilter
    }),
    pause,
    resume,
    isActive
  };
}
function tryOnMounted(fn, sync = true, target) {
  if (getLifeCycleTarget(target))
    onMounted(fn, target);
  else if (sync)
    fn();
  else
    nextTick(fn);
}
function watchImmediate(source, cb, options) {
  return watch(source, cb, {
    ...options,
    immediate: true
  });
}

// node_modules/.bun/@vueuse+core@15.0.0+3fafed3f67c73148/node_modules/@vueuse/core/dist/index.js
import { Fragment, TransitionGroup, computed as computed3, defineComponent, getCurrentInstance as getCurrentInstance2, h, hasInjectionContext as hasInjectionContext2, inject as inject2, isReadonly, isRef as isRef2, markRaw, nextTick as nextTick2, onBeforeUpdate, onMounted as onMounted2, onUpdated, reactive as reactive2, readonly as readonly2, ref as ref2, shallowReactive, shallowReadonly as shallowReadonly2, shallowRef as shallowRef5, toRaw, toValue as toValue2, unref as unref2, watch as watch2, watchEffect as watchEffect3 } from "vue";
var defaultWindow = isClient ? window : undefined;
var defaultDocument = isClient ? window.document : undefined;
var defaultNavigator = isClient ? window.navigator : undefined;
var defaultLocation = isClient ? window.location : undefined;
function unrefElement(elRef) {
  var _$el;
  const plain = toValue2(elRef);
  return (_$el = plain === null || plain === undefined ? undefined : plain.$el) !== null && _$el !== undefined ? _$el : plain;
}
function useEventListener(...args) {
  const register = (el, event, listener, options) => {
    el.addEventListener(event, listener, options);
    return () => el.removeEventListener(event, listener, options);
  };
  const firstParamTargets = computed3(() => {
    const test = toArray(toValue2(args[0])).filter((e) => e != null);
    return test.every((e) => typeof e !== "string") ? test : undefined;
  });
  return watchImmediate(() => {
    var _firstParamTargets$va, _firstParamTargets$va2;
    return [
      (_firstParamTargets$va = (_firstParamTargets$va2 = firstParamTargets.value) === null || _firstParamTargets$va2 === undefined ? undefined : _firstParamTargets$va2.map((e) => unrefElement(e))) !== null && _firstParamTargets$va !== undefined ? _firstParamTargets$va : [defaultWindow].filter((e) => e != null),
      toArray(toValue2(firstParamTargets.value ? args[1] : args[0])),
      toArray(unref2(firstParamTargets.value ? args[2] : args[1])),
      toValue2(firstParamTargets.value ? args[3] : args[2])
    ];
  }, ([raw_targets, raw_events, raw_listeners, raw_options], _, onCleanup) => {
    if (!(raw_targets === null || raw_targets === undefined ? undefined : raw_targets.length) || !(raw_events === null || raw_events === undefined ? undefined : raw_events.length) || !(raw_listeners === null || raw_listeners === undefined ? undefined : raw_listeners.length))
      return;
    const optionsClone = isObject(raw_options) ? { ...raw_options } : raw_options;
    const cleanups = raw_targets.flatMap((el) => raw_events.flatMap((event) => raw_listeners.map((listener) => register(el, event, listener, optionsClone))));
    onCleanup(() => {
      cleanups.forEach((fn) => fn());
    });
  }, { flush: "post" });
}
var ssrWidthSymbol = Symbol("vueuse-ssr-width");
var _global = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
var globalKey = "__vueuse_ssr_handlers__";
var handlers = /* @__PURE__ */ getHandlers();
function getHandlers() {
  if (!(globalKey in _global))
    _global[globalKey] = _global[globalKey] || {};
  return _global[globalKey];
}
function getSSRHandler(key, fallback) {
  return handlers[key] || fallback;
}
function guessSerializerType(rawInit) {
  return rawInit == null ? "any" : rawInit instanceof Set ? "set" : rawInit instanceof Map ? "map" : rawInit instanceof Date ? "date" : typeof rawInit === "boolean" ? "boolean" : typeof rawInit === "string" ? "string" : typeof rawInit === "object" ? "object" : !Number.isNaN(rawInit) ? "number" : "any";
}
var StorageSerializers = {
  boolean: {
    read: (v) => v === "true",
    write: (v) => String(v)
  },
  object: {
    read: (v) => JSON.parse(v),
    write: (v) => JSON.stringify(v)
  },
  number: {
    read: (v) => Number.parseFloat(v),
    write: (v) => String(v)
  },
  any: {
    read: (v) => v,
    write: (v) => String(v)
  },
  string: {
    read: (v) => v,
    write: (v) => String(v)
  },
  map: {
    read: (v) => new Map(JSON.parse(v)),
    write: (v) => JSON.stringify(Array.from(v.entries()))
  },
  set: {
    read: (v) => new Set(JSON.parse(v)),
    write: (v) => JSON.stringify(Array.from(v))
  },
  date: {
    read: (v) => new Date(v),
    write: (v) => v.toISOString()
  }
};
var customStorageEventName = "vueuse-storage";
function useStorage(key, defaults, storage, options = {}) {
  var _options$serializer;
  const { flush = "pre", deep = true, listenToStorageChanges = true, writeDefaults = true, mergeDefaults = false, shallow, window: window2 = defaultWindow, eventFilter, onError = (e) => {
    console.error(e);
  }, initOnMounted } = options;
  const data = (shallow ? shallowRef5 : ref2)(typeof defaults === "function" ? defaults() : defaults);
  const keyComputed = computed3(() => toValue2(key));
  if (!storage)
    try {
      storage = getSSRHandler("getDefaultStorage", () => defaultWindow === null || defaultWindow === undefined ? undefined : defaultWindow.localStorage)();
    } catch (e) {
      onError(e);
    }
  if (!storage)
    return data;
  const rawInit = toValue2(defaults);
  const type = guessSerializerType(rawInit);
  const serializer = (_options$serializer = options.serializer) !== null && _options$serializer !== undefined ? _options$serializer : StorageSerializers[type];
  const { pause: pauseWatch, resume: resumeWatch } = watchPausable(data, (newValue) => write(newValue), {
    flush,
    deep,
    eventFilter
  });
  watch2(keyComputed, () => update(), { flush });
  let firstMounted = false;
  const onStorageEvent = (ev) => {
    if (initOnMounted && !firstMounted)
      return;
    update(ev);
  };
  const onStorageCustomEvent = (ev) => {
    if (initOnMounted && !firstMounted)
      return;
    updateFromCustomEvent(ev);
  };
  if (window2 && listenToStorageChanges) {
    if (storage instanceof Storage)
      useEventListener(window2, "storage", onStorageEvent, { passive: true });
    else
      useEventListener(window2, customStorageEventName, onStorageCustomEvent);
  }
  if (initOnMounted)
    tryOnMounted(() => {
      firstMounted = true;
      update();
    });
  else
    update();
  function dispatchWriteEvent(oldValue, newValue) {
    if (window2) {
      const payload = {
        key: keyComputed.value,
        oldValue,
        newValue,
        storageArea: storage
      };
      window2.dispatchEvent(storage instanceof Storage ? new StorageEvent("storage", payload) : new CustomEvent(customStorageEventName, { detail: payload }));
    }
  }
  function write(v) {
    try {
      const oldValue = storage.getItem(keyComputed.value);
      if (v == null) {
        dispatchWriteEvent(oldValue, null);
        storage.removeItem(keyComputed.value);
      } else {
        const serialized = serializer.write(v);
        if (oldValue !== serialized) {
          storage.setItem(keyComputed.value, serialized);
          dispatchWriteEvent(oldValue, serialized);
        }
      }
    } catch (e) {
      onError(e);
    }
  }
  function read(event) {
    const rawValue = event ? event.newValue : storage.getItem(keyComputed.value);
    if (rawValue == null) {
      if (writeDefaults && rawInit != null)
        storage.setItem(keyComputed.value, serializer.write(rawInit));
      return rawInit;
    } else if (!event && mergeDefaults) {
      const value = serializer.read(rawValue);
      if (typeof mergeDefaults === "function")
        return mergeDefaults(value, rawInit);
      else if (type === "object" && !Array.isArray(value))
        return {
          ...rawInit,
          ...value
        };
      return value;
    } else if (typeof rawValue !== "string")
      return rawValue;
    else
      return serializer.read(rawValue);
  }
  function update(event) {
    if (event && event.storageArea !== storage)
      return;
    if (event && event.key == null) {
      data.value = rawInit;
      return;
    }
    if (event && event.key !== keyComputed.value)
      return;
    pauseWatch();
    try {
      const serializedData = serializer.write(data.value);
      if (event === undefined || (event === null || event === undefined ? undefined : event.newValue) !== serializedData)
        data.value = read(event);
    } catch (e) {
      onError(e);
    } finally {
      if (event)
        nextTick2(resumeWatch);
      else
        resumeWatch();
    }
  }
  function updateFromCustomEvent(event) {
    update(event.detail);
  }
  return data;
}
function useLocalStorage(key, initialValue, options = {}) {
  const { window: window2 = defaultWindow } = options;
  return useStorage(key, initialValue, window2 === null || window2 === undefined ? undefined : window2.localStorage, options);
}
var DEFAULT_UNITS = [
  {
    max: 60000,
    value: 1000,
    name: "second"
  },
  {
    max: 2760000,
    value: 60000,
    name: "minute"
  },
  {
    max: 72000000,
    value: 3600000,
    name: "hour"
  },
  {
    max: 518400000,
    value: 86400000,
    name: "day"
  },
  {
    max: 2419200000,
    value: 604800000,
    name: "week"
  },
  {
    max: 28512000000,
    value: 2592000000,
    name: "month"
  },
  {
    max: Number.POSITIVE_INFINITY,
    value: 31536000000,
    name: "year"
  }
];

// packages/visle/src/pages/$list.vue
import { computed as computed4, onScopeDispose as onScopeDispose3, ref as ref3, watch as watch3, watchEffect as watchEffect4 } from "vue";
import { createVaporApp as __visleCreateApp } from "vue";
var t0 = _template('<a class="inline-flex items-center justify-center w-5 h-5 rounded-sm text-muted-foreground hover:bg-accent hover:text-foreground" title="Parent folder"><span class="i-codicon-arrow-up text-[13px]"></a>');
var t1 = _template('<button type=button class="flex-1 min-w-0 flex items-center gap-1 h-[22px] text-left cursor-pointer"><span></span><span></span><span class="truncate font-medium"> </button>');
var t2 = _template('<button type=button class="flex-1 min-w-0 flex items-center gap-1 h-[22px] pl-[17px] cursor-pointer text-left"><span></span><span class=truncate> </button>');
var t3 = _template('<a class="opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 px-1 h-4 leading-4 rounded-sm font-mono text-[11px] bg-primary/15 text-accent-foreground no-underline"> open </a>');
var t4 = _template('<a class="px-1 h-4 leading-4 rounded-sm font-mono text-[11px] bg-primary/15 text-accent-foreground no-underline"> page </a>');
var t5 = _template('<a class="px-1 h-4 leading-4 rounded-sm font-mono text-[11px] bg-primary/15 text-accent-foreground no-underline"> spec </a>');
var t6 = _template('<a class="min-w-9 px-1 h-4 leading-4 rounded-sm text-right text-[11px] tabular-nums text-muted-foreground no-underline transition-colors hover:bg-primary/15 hover:text-accent-foreground focus-visible:bg-primary/15 focus-visible:text-accent-foreground"> </a>');
var t7 = _template('<div><!><span class="flex items-center gap-1 shrink-0">');
var t8 = _template('<div class="px-3 py-2.5 text-muted-foreground"> No matching files. ', 2);
var t9 = _template("<button type=button> </button>");
var t10 = _template('<header class="flex shrink-0 items-center gap-3 border-b border-border px-3"><div class="flex shrink-0" role=group aria-label="File view"></div><a class="truncate font-mono text-xs text-muted-foreground underline hover:text-foreground"> </a><a class="ml-auto shrink-0 text-xs text-muted-foreground hover:text-foreground">Code</a><a class="shrink-0 text-xs text-muted-foreground hover:text-foreground">Raw</a><a class="shrink-0 text-xs text-muted-foreground hover:text-foreground">Download</a></header>');
var t11 = _template('<iframe class="w-full flex-1 border-0"></iframe>');
var t12 = _template('<p class="border-b border-border px-3 py-1 text-muted-foreground"> Showing the first 256 KiB. ', 2);
var t13 = _template('<pre class="m-0 p-3 text-xs leading-5"><code> </code>');
var t14 = _template("<span> ");
var t15 = _template('<p class="p-3 text-muted-foreground" role=status> Inline preview unavailable<!>. ');
var t16 = _template('<p class="p-3 text-muted-foreground" role=status> ');
var t17 = _template('<div class="min-h-0 flex-1 overflow-auto">');
var t18 = _template('<p class="m-auto p-4 text-muted-foreground"> Select a file to view its contents. ', 2);
var t19 = _template('<div class="grid h-screen grid-cols-[clamp(15rem,32vw,28rem)_minmax(0,1fr)] grid-rows-[minmax(0,1fr)] text-[13px] leading-[22px] font-sans"><aside class="flex min-w-0 flex-col bg-card border-b md:border-b-0 md:border-r border-border"><header class="flex items-center gap-2 h-[30px] px-2.5 border-b border-border select-none"><span class="text-[11px] font-semibold tracking-wider text-muted-foreground">EXPLORER</span><code class="font-mono text-xs text-primary truncate"> </code><div class="ml-auto flex items-center gap-0.5"><!><button type=button class="inline-flex items-center justify-center w-5 h-5 rounded-sm text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer" title="Expand all"><span class="i-codicon-expand-all text-[13px]"></button><button type=button class="inline-flex items-center justify-center w-5 h-5 rounded-sm text-muted-foreground hover:bg-accent hover:text-foreground cursor-pointer" title="Collapse all"><span class="i-codicon-collapse-all text-[13px]"></button></header><div class="px-2 py-1.5 border-b border-border"><input type=search placeholder="Filter files..." class="w-full h-6 px-2 text-xs bg-muted text-foreground border border-border rounded-sm outline-none focus:border-ring"></div><div class="max-h-[45vh] min-h-0 overflow-auto py-1 pb-6 md:max-h-none" role=tree></aside><main class="flex min-h-0 min-w-0 flex-col bg-background">', 1);
var MAX_SOURCE_BYTES = 256 * 1024;
var __vislePage = /* @__PURE__ */ _defineVaporComponent({
  __name: "$list",
  props: {
    staticMode: { type: Boolean },
    staticReadme: {},
    title: {},
    path: {},
    parentHref: {},
    entries: {}
  },
  setup(__props) {
    const __visleCache = readPreloadCache();
    const __visleSsgManifest = readSsgManifest();
    const liveDir = setupClient?.({ exportName: "liveDir", meta: null, mountBase: __visleMountBase, static: true, cache: __visleCache, ssgManifest: __visleSsgManifest, ws: undefined });
    const props = __props;
    function toRelPath(href) {
      const stripped = href.startsWith(props.path) ? href.slice(props.path.length) : href.replace(/^\/+/, "");
      return stripped.replace(/\/$/, "").split("/").filter(Boolean).map((seg) => {
        try {
          return decodeURIComponent(seg);
        } catch {
          return seg;
        }
      }).join("/");
    }
    function attachRelPaths(nodes) {
      return nodes.map((node) => ({ ...node, relPath: toRelPath(node.href) }));
    }
    const rootWatch = liveDir.watch(props.path);
    const rootEntries = computed4(() => attachRelPaths(rootWatch.value ?? props.entries));
    const childWatches = new Map;
    const childWatchesVersion = ref3(0);
    onScopeDispose3(() => {
      for (const w of childWatches.values())
        w.stop();
      childWatches.clear();
    });
    function isSpecNode(node) {
      return Boolean(!props.staticMode && node && !node.isDir && node.name.endsWith(".md"));
    }
    const query = ref3("");
    const selected = ref3(props.staticReadme ? rootEntries.value.find((e) => e.relPath === props.staticReadme) : undefined);
    const activeTab = ref3("preview");
    function fileHref(href, suffix = "") {
      return props.staticMode ? "./" + href.replace(/^\/+/, "") : href + suffix;
    }
    const rawHref = computed4(() => selected.value ? fileHref(selected.value.href, "?/$raw") : "");
    const codeHref = computed4(() => selected.value ? fileHref(selected.value.href, "?/$raw/code") : "");
    const specHref = computed4(() => isSpecNode(selected.value) ? `${selected.value.href}?/$spec/` : "");
    const statusHref = computed4(() => selected.value ? `${selected.value.href}?/$status` : "");
    const tabs = computed4(() => {
      if (props.staticMode || !selected.value)
        return ["preview", "source"];
      const list = ["preview"];
      if (isSpecNode(selected.value))
        list.push("spec");
      list.push("source");
      if (selected.value.isPage)
        list.push("status");
      return list;
    });
    const isHtml = computed4(() => /\.(?:html?|xhtml)$/i.test(selected.value?.name ?? ""));
    const frameHref = computed4(() => {
      if (props.staticMode && props.staticReadme && selected.value?.relPath === props.staticReadme)
        return `./_visle/pages/${encodeURIComponent(props.staticReadme)}/`;
      if (selected.value?.isPage || props.staticMode && isHtml.value)
        return selected.value && fileHref(selected.value.href);
      if (selected.value?.inline)
        return rawHref.value;
    });
    const source = ref3();
    const sourceError = ref3("");
    watch3(source, () => triggerHighlight(), { flush: "post" });
    function selectFile(node, tab) {
      const target = tab ?? activeTab.value;
      const nextTab = !node.isPage && target === "status" || !isSpecNode(node) && target === "spec" ? "preview" : target;
      if (selected.value?.relPath === node.relPath) {
        activeTab.value = nextTab;
        return;
      }
      selected.value = node;
      activeTab.value = nextTab;
    }
    function openInTab(e, node, tab) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
        return;
      e.preventDefault();
      selectFile(node, tab);
    }
    watch3([() => selected.value?.href, activeTab], async ([href, tab], _, onCleanup) => {
      source.value = undefined;
      sourceError.value = "";
      const node = selected.value;
      if (!href || !node || tab === "spec" || tab === "preview" && (frameHref.value || isHtml.value))
        return;
      if (tab === "status" && !node.isPage)
        return;
      const controller = new AbortController;
      onCleanup(() => controller.abort());
      try {
        if (tab === "status") {
          const response = await fetch(statusHref.value, {
            signal: controller.signal
          });
          if (controller.signal.aborted)
            return;
          if (!response.ok)
            throw new Error("Could not read page status.");
          const raw = await response.text();
          if (controller.signal.aborted)
            return;
          let text = raw;
          try {
            text = JSON.stringify(JSON.parse(raw), null, 2);
          } catch {}
          source.value = { text, truncated: false };
          return;
        }
        const response = await fetch(rawHref.value, {
          signal: controller.signal,
          headers: { Range: `bytes=0-${MAX_SOURCE_BYTES - 1}` }
        });
        const range = response.headers.get("Content-Range");
        if (controller.signal.aborted)
          return;
        if (response.status === 416 && range === "bytes */0") {
          source.value = { text: "", truncated: false };
          return;
        }
        if (!response.ok)
          throw new Error("Could not read the file.");
        const bytes = await response.arrayBuffer();
        const truncated = Number(range?.split("/")[1]) > bytes.byteLength;
        if (controller.signal.aborted)
          return;
        let text;
        try {
          text = new TextDecoder("utf-8", { fatal: true }).decode(bytes, { stream: truncated });
        } catch {
          throw new Error("This file has no UTF-8 text preview.");
        }
        if (text.includes("\x00"))
          throw new Error("This file has no UTF-8 text preview.");
        source.value = { text, truncated };
      } catch (error) {
        if (!controller.signal.aborted) {
          sourceError.value = error instanceof Error ? error.message : "Could not read the file.";
        }
      }
    });
    const defaultExpanded = rootEntries.value.filter((e) => e.isDir && e.name === "demo").map((e) => e.relPath);
    const expandedList = useLocalStorage(`visle:listing:expanded:${props.path}`, defaultExpanded);
    const expandedSet = computed4(() => new Set(Array.isArray(expandedList.value) ? expandedList.value : []));
    watchEffect4(() => {
      const desired = new Set;
      let mutated = false;
      const visit = (nodes) => {
        for (const node of nodes) {
          if (!node.isDir || !expandedSet.value.has(node.relPath))
            continue;
          desired.add(node.href);
          let watchRef = childWatches.get(node.href);
          if (!watchRef) {
            watchRef = liveDir.watch(node.href);
            childWatches.set(node.href, watchRef);
            mutated = true;
          }
          const children = watchRef.value;
          if (children?.length)
            visit(attachRelPaths(children));
        }
      };
      visit(rootEntries.value);
      for (const [href, watchRef] of [...childWatches]) {
        if (!desired.has(href)) {
          watchRef.stop();
          childWatches.delete(href);
          mutated = true;
        }
      }
      if (mutated)
        childWatchesVersion.value++;
    });
    function childrenOf(href) {
      childWatchesVersion.value;
      const raw = childWatches.get(href)?.value;
      return raw ? attachRelPaths(raw) : [];
    }
    function toggleDir(relPath) {
      const next = new Set(expandedSet.value);
      if (next.has(relPath))
        next.delete(relPath);
      else
        next.add(relPath);
      expandedList.value = [...next];
    }
    function expandAll() {
      const next = new Set(expandedSet.value);
      const walk = (nodes) => {
        for (const n of nodes) {
          if (n.isDir) {
            next.add(n.relPath);
            const children = childrenOf(n.href);
            if (children.length)
              walk(children);
          }
        }
      };
      walk(rootEntries.value);
      expandedList.value = [...next];
    }
    function collapseAll() {
      expandedList.value = [];
    }
    function nodeMatches(node, q) {
      if (node.name.toLowerCase().includes(q) || node.relPath.toLowerCase().includes(q)) {
        return true;
      }
      if (!node.isDir)
        return false;
      return childrenOf(node.href).some((c) => nodeMatches(c, q));
    }
    const rows = computed4(() => {
      const q = query.value.trim().toLowerCase();
      const out = [];
      const walk = (nodes, depth) => {
        for (const node of nodes) {
          if (q && !nodeMatches(node, q))
            continue;
          const children = node.isDir ? childrenOf(node.href) : [];
          const expanded = node.isDir && (expandedSet.value.has(node.relPath) || q !== "" && children.length > 0);
          out.push({ node, depth, expanded });
          if (expanded && children.length) {
            walk(children, depth + 1);
          }
        }
      };
      walk(rootEntries.value, 0);
      return out;
    });
    watchEffect4(() => {
      const cur = selected.value;
      if (!cur)
        return;
      childWatchesVersion.value;
      const parentHref = `${cur.href.slice(0, cur.href.lastIndexOf("/") + 1)}`;
      const parentEntries = parentHref === props.path ? rootEntries.value : (() => {
        const raw = childWatches.get(parentHref)?.value;
        return raw ? attachRelPaths(raw) : undefined;
      })();
      if (parentEntries === undefined)
        return;
      const match = parentEntries.find((n) => n.href === cur.href);
      if (!match) {
        selected.value = undefined;
      } else if (match.size !== cur.size || match.isPage !== cur.isPage) {
        selected.value = match;
      }
    });
    function formatSize(bytes) {
      if (bytes === undefined)
        return "";
      if (bytes < 1024)
        return `${bytes} B`;
      if (bytes < 1024 * 1024)
        return `${(bytes / 1024).toFixed(1)}K`;
      return `${(bytes / (1024 * 1024)).toFixed(1)}M`;
    }
    const n80 = t19();
    let p0 = _child(n80);
    let p1 = _child(p0);
    const n0 = _next(_child(p1));
    const n7 = _next(n0);
    const n6 = _child(n7);
    const n4 = _next(n6);
    const n5 = _next(n4);
    const n8 = _child(p1 = _next(p1));
    const n39 = _next(p1);
    const n79 = _next(p0);
    const x0 = _txt(n0);
    _renderEffect(() => _setText(x0, _toDisplayString(props.path)));
    _setInsertionState(n7, n6);
    const n1 = _createIf(() => props.parentHref, () => {
      const n3 = t0();
      _renderEffect(() => _setProp(n3, "href", fileHref(props.parentHref)));
      return n3;
    });
    _on(n4, "click", expandAll);
    _on(n5, "click", collapseAll);
    _setInsertionState(n39);
    const _selector9 = _createSelector(() => selected.value?.relPath);
    const n9 = _createFor(() => rows.value, (_for_item0) => {
      const n35 = t7();
      const n34 = _child(n35);
      const n33 = _next(n34);
      _renderEffect(() => _setStyle(n35, { paddingLeft: `${8 + _for_item0.value.depth * 14}px` }));
      _setInsertionState(n35, n34);
      const n11 = _createIf(() => _for_item0.value.node.isDir, () => {
        const n16 = t1();
        const n13 = _child(n16);
        const n14 = _next(n13);
        const n15 = _next(n14);
        const x15 = _txt(n15);
        _on(n16, "click", () => toggleDir(_for_item0.value.node.relPath));
        _renderEffect(() => {
          const _row = _for_item0.value;
          const _row_expanded = _row.expanded;
          _setClass(n13, [
            "text-[13px] shrink-0 text-muted-foreground",
            _row_expanded ? "i-codicon-chevron-down" : "i-codicon-chevron-right"
          ]);
          _setClass(n14, [
            "text-[13px] shrink-0 text-muted-foreground",
            _row_expanded ? "i-codicon-folder-opened" : "i-codicon-folder"
          ]);
          _setText(x15, _toDisplayString(_row.node.name));
        });
        return n16;
      }, () => {
        const n20 = t2();
        const n18 = _child(n20);
        const n19 = _next(n18);
        const x19 = _txt(n19);
        _on(n20, "click", () => selectFile(_for_item0.value.node));
        _renderEffect(() => {
          const _row = _for_item0.value;
          const _row_node = _row.node;
          _setAttr(n20, "aria-pressed", selected.value?.relPath === _row_node.relPath);
          _setClass(n18, [
            "text-[13px] shrink-0 text-muted-foreground",
            _row_node.name.endsWith(".tmux") ? "i-codicon-terminal" : "i-codicon-file"
          ]);
          _setText(x19, _toDisplayString(_row_node.name));
        });
        return n20;
      }, 517);
      _setInsertionState(n33);
      const n21 = _createIf(() => _for_item0.value.node.isDir, () => {
        const n23 = t3();
        _renderEffect(() => _setProp(n23, "href", fileHref(_for_item0.value.node.href)));
        return n23;
      });
      _setInsertionState(n33, 1);
      const n24 = _createIf(() => _for_item0.value.node.isPage, () => {
        const n26 = t4();
        _on(n26, "click", ($event) => openInTab($event, _for_item0.value.node, "preview"));
        _renderEffect(() => {
          const _row = _for_item0.value;
          const _row_node = _row.node;
          _setProp(n26, "href", fileHref(_row_node.href));
          _setAttr(n26, "aria-label", `Open ${_row_node.name} as a page`);
        });
        return n26;
      });
      _setInsertionState(n33, 2);
      const n27 = _createIf(() => isSpecNode(_for_item0.value.node), () => {
        const n29 = t5();
        _on(n29, "click", ($event) => openInTab($event, _for_item0.value.node, "spec"));
        _renderEffect(() => {
          const _row_node = _for_item0.value.node;
          _setProp(n29, "href", `${_row_node.href}?/$spec/`);
          _setAttr(n29, "aria-label", `Review ${_row_node.name}`);
        });
        return n29;
      });
      _setInsertionState(n33, 3);
      const n30 = _createIf(() => !_for_item0.value.node.isDir, () => {
        const n32 = t6();
        const x32 = _txt(n32);
        _on(n32, "click", ($event) => openInTab($event, _for_item0.value.node, "source"));
        _renderEffect(() => {
          const _row = _for_item0.value;
          const _row_node = _row.node;
          _setProp(n32, "href", fileHref(_row_node.href, "?/$raw/code"));
          _setAttr(n32, "aria-label", `Open ${_row_node.name} source`);
          _setProp(n32, "title", `View ${_row_node.name} source`);
          _setText(x32, _toDisplayString(formatSize(_row_node.size)));
        });
        return n32;
      });
      _selector9(_for_item0.value.node.relPath, () => {
        _setClassName(n35, selected.value?.relPath === _for_item0.value.node.relPath ? 1 : 0, " bg-accent", "group flex items-center h-[22px] pr-2 gap-1.5 hover:bg-accent");
      });
      return n35;
    }, (row) => row.node.relPath, 8);
    n9.onReset(_selector9.reset);
    _setInsertionState(n39, 1);
    const n36 = _createIf(() => rows.value.length === 0, () => {
      const n38 = t8();
      return n38;
    }, null, 33);
    _setInsertionState(n79);
    const n40 = _createIf(() => selected.value, () => {
      const n50 = t10();
      const n45 = _child(n50);
      const n46 = _next(n45);
      const n47 = _next(n46);
      const n48 = _next(n47);
      const n49 = _next(n48);
      _setInsertionState(n45);
      const _selector42_0 = _createSelector(() => activeTab.value);
      const _selector42_1 = _createSelector(() => activeTab.value);
      const n42 = _createFor(() => tabs.value, (_for_item0) => {
        const n44 = t9();
        const x44 = _txt(n44);
        _on(n44, "click", () => activeTab.value = _for_item0.value);
        _renderEffect(() => _setText(x44, _toDisplayString(_for_item0.value)));
        _selector42_0(_for_item0.value, () => {
          _setClass(n44, [
            "border-b-2 px-2 py-1.5 capitalize cursor-pointer",
            activeTab.value === _for_item0.value ? "border-primary text-foreground" : "border-transparent text-muted-foreground"
          ]);
        });
        _selector42_1(_for_item0.value, () => {
          _setAttr(n44, "aria-pressed", activeTab.value === _for_item0.value);
        });
        return n44;
      }, (tab) => tab, 9);
      n42.onReset(_selector42_0.reset);
      n42.onReset(_selector42_1.reset);
      const x46 = _txt(n46);
      _renderEffect(() => {
        const _activeTab = activeTab.value;
        const _rawHref = rawHref.value;
        const _codeHref = codeHref.value;
        const _selected = selected.value;
        const _props = props;
        const _selected_relPath = _selected.relPath;
        const _props_staticMode = _props.staticMode;
        _setProp(n46, "href", _activeTab === "status" ? statusHref.value : _activeTab === "spec" ? specHref.value : _activeTab === "preview" ? frameHref.value ?? _rawHref : _codeHref);
        _setProp(n46, "title", _selected_relPath);
        _setText(x46, _toDisplayString(_selected_relPath));
        _setProp(n47, "href", _codeHref);
        _setProp(n48, "href", _rawHref);
        _setProp(n49, "href", _props_staticMode ? _rawHref : `${_rawHref}/download`);
        _setProp(n49, "download", _props_staticMode ? _selected.name : undefined);
      });
      const n51 = _createIf(() => frameHref.value, () => {
        const n53 = _createKeyedFragment(() => selected.value.href, () => {
          const n54 = t11();
          _applyVShow(n54, () => activeTab.value === "preview");
          _renderEffect(() => {
            _setProp(n54, "src", frameHref.value);
            _setProp(n54, "title", `Preview of ${selected.value.name}`);
          });
          return n54;
        });
        return n53;
      });
      const n55 = _createIf(() => activeTab.value === "spec" && specHref.value, () => {
        const n57 = _createKeyedFragment(() => `${selected.value.href}:spec`, () => {
          const n58 = t11();
          _renderEffect(() => {
            _setProp(n58, "src", specHref.value);
            _setProp(n58, "title", `Spec review of ${selected.value.name}`);
          });
          return n58;
        });
        return n57;
      });
      const n59 = _createIf(() => activeTab.value === "source" || activeTab.value === "status" || activeTab.value === "preview" && !frameHref.value, () => {
        const n76 = t17();
        _setInsertionState(n76);
        const n61 = _createIf(() => source.value, () => {
          const n63 = _createIf(() => source.value.truncated, () => {
            const n65 = t12();
            return n65;
          });
          const n67 = t13();
          const n66 = _child(n67);
          const x66 = _txt(n66);
          _renderEffect(() => {
            const _activeTab = activeTab.value;
            _setAttr(n66, "data-language", _activeTab === "status" ? "json" : selected.value.language);
            _setClass(n66, _activeTab === "status" ? "language-json" : undefined);
            _setText(x66, _toDisplayString(source.value.text));
          });
          return [n63, n67];
        }, () => _createIf(() => activeTab.value === "preview" && (isHtml.value || sourceError.value), () => {
          const n73 = t15();
          const n72 = _next(_child(n73));
          _setInsertionState(n73, n72);
          const n69 = _createIf(() => selected.value.size !== undefined, () => {
            const n71 = t14();
            const x71 = _txt(n71);
            _renderEffect(() => _setText(x71, " · " + _toDisplayString(formatSize(selected.value.size))));
            return n71;
          });
          return n73;
        }, () => {
          const n75 = t16();
          const x75 = _txt(n75);
          _renderEffect(() => _setText(x75, _toDisplayString(sourceError.value || "Loading file…")));
          return n75;
        }, 3077), 2830);
        return n76;
      });
      return [n50, n51, n55, n59];
    }, () => {
      const n78 = t18();
      return n78;
    }, 3910);
    _applyTextModel(n8, () => query.value, (_value) => query.value = _value);
    return n80;
  }
});
var __visleMountBase = import.meta.url.replace(/\/_\/page\.js(?:\?.*)?$/, "");
var __vislePropsEl = document.getElementById("visle-page-props");
var __visleProps = __vislePropsEl?.textContent ? JSON.parse(__vislePropsEl.textContent) : undefined;
__visleCreateApp(__vislePage, __visleProps).mount("#app");
triggerHighlight();
