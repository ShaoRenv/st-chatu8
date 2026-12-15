/*! st-chatu8-compress v1.2.5 | WASM 图像压缩模块（PNG/JPEG/WebP）
 * 本地计算，不联网。第三方编码器许可见 THIRD-PARTY-LICENSES.md
 * codecs: oxipng (MIT) / MozJPEG (IJG+BSD-style) / libwebp (BSD-3-Clause)
 */
(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // node_modules/@jsquash/webp/codec/enc/webp_enc_simd.js
  var webp_enc_simd_exports = {};
  __export(webp_enc_simd_exports, {
    default: () => webp_enc_simd_default
  });
  var Module2, webp_enc_simd_default;
  var init_webp_enc_simd = __esm({
    "node_modules/@jsquash/webp/codec/enc/webp_enc_simd.js"() {
      Module2 = /* @__PURE__ */ (() => {
        var _scriptDir = "about:blank";
        return (function(Module4 = {}) {
          var Module4 = typeof Module4 != "undefined" ? Module4 : {};
          var readyPromiseResolve, readyPromiseReject;
          Module4["ready"] = new Promise(function(resolve, reject) {
            readyPromiseResolve = resolve;
            readyPromiseReject = reject;
          });
          const isServiceWorker2 = globalThis.ServiceWorkerGlobalScope !== void 0;
          const isRunningInCloudFlareWorkers2 = isServiceWorker2 && typeof self !== "undefined" && caches.default !== void 0;
          if (isRunningInCloudFlareWorkers2) {
            if (!globalThis.ImageData) {
              globalThis.ImageData = class ImageData {
                constructor(data, width, height) {
                  this.data = data;
                  this.width = width;
                  this.height = height;
                }
              };
            }
            if (false) {
              import_meta.url = "https://localhost";
            }
            if (self.location === void 0) {
              self.location = { href: "" };
            }
          }
          var moduleOverrides = Object.assign({}, Module4);
          var arguments_ = [];
          var thisProgram = "./this.program";
          var quit_ = (status2, toThrow) => {
            throw toThrow;
          };
          var ENVIRONMENT_IS_WEB = typeof window == "object";
          var ENVIRONMENT_IS_WORKER = typeof importScripts == "function";
          var ENVIRONMENT_IS_NODE = typeof process == "object" && typeof process.versions == "object" && typeof process.versions.node == "string";
          var scriptDirectory = "";
          function locateFile(path) {
            if (Module4["locateFile"]) {
              return Module4["locateFile"](path, scriptDirectory);
            }
            return scriptDirectory + path;
          }
          var read_, readAsync, readBinary, setWindowTitle;
          if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
            if (ENVIRONMENT_IS_WORKER) {
              scriptDirectory = self.location.href;
            } else if (typeof document != "undefined" && document.currentScript) {
              scriptDirectory = document.currentScript.src;
            }
            if (_scriptDir) {
              scriptDirectory = _scriptDir;
            }
            if (scriptDirectory.indexOf("blob:") !== 0) {
              scriptDirectory = scriptDirectory.substr(0, scriptDirectory.replace(/[?#].*/, "").lastIndexOf("/") + 1);
            } else {
              scriptDirectory = "";
            }
            {
              read_ = (url) => {
                var xhr = new XMLHttpRequest();
                xhr.open("GET", url, false);
                xhr.send(null);
                return xhr.responseText;
              };
              if (ENVIRONMENT_IS_WORKER) {
                readBinary = (url) => {
                  var xhr = new XMLHttpRequest();
                  xhr.open("GET", url, false);
                  xhr.responseType = "arraybuffer";
                  xhr.send(null);
                  return new Uint8Array(xhr.response);
                };
              }
              readAsync = (url, onload, onerror) => {
                var xhr = new XMLHttpRequest();
                xhr.open("GET", url, true);
                xhr.responseType = "arraybuffer";
                xhr.onload = () => {
                  if (xhr.status == 200 || xhr.status == 0 && xhr.response) {
                    onload(xhr.response);
                    return;
                  }
                  onerror();
                };
                xhr.onerror = onerror;
                xhr.send(null);
              };
            }
            setWindowTitle = (title) => document.title = title;
          } else {
          }
          var out = Module4["print"] || console.log.bind(console);
          var err = Module4["printErr"] || console.warn.bind(console);
          Object.assign(Module4, moduleOverrides);
          moduleOverrides = null;
          if (Module4["arguments"]) arguments_ = Module4["arguments"];
          if (Module4["thisProgram"]) thisProgram = Module4["thisProgram"];
          if (Module4["quit"]) quit_ = Module4["quit"];
          var wasmBinary;
          if (Module4["wasmBinary"]) wasmBinary = Module4["wasmBinary"];
          var noExitRuntime = Module4["noExitRuntime"] || true;
          if (typeof WebAssembly != "object") {
            abort("no native wasm support detected");
          }
          var wasmMemory;
          var ABORT = false;
          var EXITSTATUS;
          function UTF8ArrayToString(heapOrArray, idx, maxBytesToRead) {
            var endIdx = idx + maxBytesToRead;
            var str = "";
            while (!(idx >= endIdx)) {
              var u0 = heapOrArray[idx++];
              if (!u0) return str;
              if (!(u0 & 128)) {
                str += String.fromCharCode(u0);
                continue;
              }
              var u1 = heapOrArray[idx++] & 63;
              if ((u0 & 224) == 192) {
                str += String.fromCharCode((u0 & 31) << 6 | u1);
                continue;
              }
              var u2 = heapOrArray[idx++] & 63;
              if ((u0 & 240) == 224) {
                u0 = (u0 & 15) << 12 | u1 << 6 | u2;
              } else {
                u0 = (u0 & 7) << 18 | u1 << 12 | u2 << 6 | heapOrArray[idx++] & 63;
              }
              if (u0 < 65536) {
                str += String.fromCharCode(u0);
              } else {
                var ch = u0 - 65536;
                str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
              }
            }
            return str;
          }
          function UTF8ToString(ptr, maxBytesToRead) {
            return ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead) : "";
          }
          function stringToUTF8Array(str, heap, outIdx, maxBytesToWrite) {
            if (!(maxBytesToWrite > 0)) return 0;
            var startIdx = outIdx;
            var endIdx = outIdx + maxBytesToWrite - 1;
            for (var i = 0; i < str.length; ++i) {
              var u = str.charCodeAt(i);
              if (u >= 55296 && u <= 57343) {
                var u1 = str.charCodeAt(++i);
                u = 65536 + ((u & 1023) << 10) | u1 & 1023;
              }
              if (u <= 127) {
                if (outIdx >= endIdx) break;
                heap[outIdx++] = u;
              } else if (u <= 2047) {
                if (outIdx + 1 >= endIdx) break;
                heap[outIdx++] = 192 | u >> 6;
                heap[outIdx++] = 128 | u & 63;
              } else if (u <= 65535) {
                if (outIdx + 2 >= endIdx) break;
                heap[outIdx++] = 224 | u >> 12;
                heap[outIdx++] = 128 | u >> 6 & 63;
                heap[outIdx++] = 128 | u & 63;
              } else {
                if (outIdx + 3 >= endIdx) break;
                heap[outIdx++] = 240 | u >> 18;
                heap[outIdx++] = 128 | u >> 12 & 63;
                heap[outIdx++] = 128 | u >> 6 & 63;
                heap[outIdx++] = 128 | u & 63;
              }
            }
            heap[outIdx] = 0;
            return outIdx - startIdx;
          }
          function stringToUTF8(str, outPtr, maxBytesToWrite) {
            return stringToUTF8Array(str, HEAPU8, outPtr, maxBytesToWrite);
          }
          function lengthBytesUTF8(str) {
            var len = 0;
            for (var i = 0; i < str.length; ++i) {
              var c = str.charCodeAt(i);
              if (c <= 127) {
                len++;
              } else if (c <= 2047) {
                len += 2;
              } else if (c >= 55296 && c <= 57343) {
                len += 4;
                ++i;
              } else {
                len += 3;
              }
            }
            return len;
          }
          var HEAP8, HEAPU8, HEAP16, HEAPU16, HEAP32, HEAPU32, HEAPF32, HEAPF64;
          function updateMemoryViews() {
            var b = wasmMemory.buffer;
            Module4["HEAP8"] = HEAP8 = new Int8Array(b);
            Module4["HEAP16"] = HEAP16 = new Int16Array(b);
            Module4["HEAP32"] = HEAP32 = new Int32Array(b);
            Module4["HEAPU8"] = HEAPU8 = new Uint8Array(b);
            Module4["HEAPU16"] = HEAPU16 = new Uint16Array(b);
            Module4["HEAPU32"] = HEAPU32 = new Uint32Array(b);
            Module4["HEAPF32"] = HEAPF32 = new Float32Array(b);
            Module4["HEAPF64"] = HEAPF64 = new Float64Array(b);
          }
          var wasmTable;
          var __ATPRERUN__ = [];
          var __ATINIT__ = [];
          var __ATPOSTRUN__ = [];
          var runtimeInitialized = false;
          function preRun() {
            if (Module4["preRun"]) {
              if (typeof Module4["preRun"] == "function") Module4["preRun"] = [Module4["preRun"]];
              while (Module4["preRun"].length) {
                addOnPreRun(Module4["preRun"].shift());
              }
            }
            callRuntimeCallbacks(__ATPRERUN__);
          }
          function initRuntime() {
            runtimeInitialized = true;
            callRuntimeCallbacks(__ATINIT__);
          }
          function postRun() {
            if (Module4["postRun"]) {
              if (typeof Module4["postRun"] == "function") Module4["postRun"] = [Module4["postRun"]];
              while (Module4["postRun"].length) {
                addOnPostRun(Module4["postRun"].shift());
              }
            }
            callRuntimeCallbacks(__ATPOSTRUN__);
          }
          function addOnPreRun(cb) {
            __ATPRERUN__.unshift(cb);
          }
          function addOnInit(cb) {
            __ATINIT__.unshift(cb);
          }
          function addOnPostRun(cb) {
            __ATPOSTRUN__.unshift(cb);
          }
          var runDependencies = 0;
          var runDependencyWatcher = null;
          var dependenciesFulfilled = null;
          function addRunDependency(id) {
            runDependencies++;
            if (Module4["monitorRunDependencies"]) {
              Module4["monitorRunDependencies"](runDependencies);
            }
          }
          function removeRunDependency(id) {
            runDependencies--;
            if (Module4["monitorRunDependencies"]) {
              Module4["monitorRunDependencies"](runDependencies);
            }
            if (runDependencies == 0) {
              if (runDependencyWatcher !== null) {
                clearInterval(runDependencyWatcher);
                runDependencyWatcher = null;
              }
              if (dependenciesFulfilled) {
                var callback = dependenciesFulfilled;
                dependenciesFulfilled = null;
                callback();
              }
            }
          }
          function abort(what) {
            if (Module4["onAbort"]) {
              Module4["onAbort"](what);
            }
            what = "Aborted(" + what + ")";
            err(what);
            ABORT = true;
            EXITSTATUS = 1;
            what += ". Build with -sASSERTIONS for more info.";
            var e = new WebAssembly.RuntimeError(what);
            readyPromiseReject(e);
            throw e;
          }
          var dataURIPrefix = "data:application/octet-stream;base64,";
          function isDataURI(filename) {
            return filename.startsWith(dataURIPrefix);
          }
          var wasmBinaryFile;
          if (Module4["locateFile"]) {
            wasmBinaryFile = "webp_enc_simd.wasm";
            if (!isDataURI(wasmBinaryFile)) {
              wasmBinaryFile = locateFile(wasmBinaryFile);
            }
          } else {
            wasmBinaryFile = new URL("webp_enc_simd.wasm", "about:blank").href;
          }
          function getBinary(file) {
            try {
              if (file == wasmBinaryFile && wasmBinary) {
                return new Uint8Array(wasmBinary);
              }
              if (readBinary) {
                return readBinary(file);
              }
              throw "both async and sync fetching of the wasm failed";
            } catch (err2) {
              abort(err2);
            }
          }
          function getBinaryPromise(binaryFile) {
            if (!wasmBinary && (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER)) {
              if (typeof fetch == "function") {
                return fetch(binaryFile, { credentials: "same-origin" }).then(function(response) {
                  if (!response["ok"]) {
                    throw "failed to load wasm binary file at '" + binaryFile + "'";
                  }
                  return response["arrayBuffer"]();
                }).catch(function() {
                  return getBinary(binaryFile);
                });
              }
            }
            return Promise.resolve().then(function() {
              return getBinary(binaryFile);
            });
          }
          function instantiateArrayBuffer(binaryFile, imports, receiver) {
            return getBinaryPromise(binaryFile).then(function(binary) {
              return WebAssembly.instantiate(binary, imports);
            }).then(function(instance) {
              return instance;
            }).then(receiver, function(reason) {
              err("failed to asynchronously prepare wasm: " + reason);
              abort(reason);
            });
          }
          function instantiateAsync(binary, binaryFile, imports, callback) {
            if (!binary && false) {
              return fetch(binaryFile, { credentials: "same-origin" }).then(function(response) {
                var result = (void 0)(response, imports);
                return result.then(callback, function(reason) {
                  err("wasm streaming compile failed: " + reason);
                  err("falling back to ArrayBuffer instantiation");
                  return instantiateArrayBuffer(binaryFile, imports, callback);
                });
              });
            } else {
              return instantiateArrayBuffer(binaryFile, imports, callback);
            }
          }
          function createWasm() {
            var info = { "a": wasmImports };
            function receiveInstance(instance, module) {
              var exports = instance.exports;
              Module4["asm"] = exports;
              wasmMemory = Module4["asm"]["x"];
              updateMemoryViews();
              wasmTable = Module4["asm"]["D"];
              addOnInit(Module4["asm"]["y"]);
              removeRunDependency("wasm-instantiate");
              return exports;
            }
            addRunDependency("wasm-instantiate");
            function receiveInstantiationResult(result) {
              receiveInstance(result["instance"]);
            }
            if (Module4["instantiateWasm"]) {
              try {
                return Module4["instantiateWasm"](info, receiveInstance);
              } catch (e) {
                err("Module.instantiateWasm callback failed with error: " + e);
                readyPromiseReject(e);
              }
            }
            instantiateAsync(wasmBinary, wasmBinaryFile, info, receiveInstantiationResult).catch(readyPromiseReject);
            return {};
          }
          function callRuntimeCallbacks(callbacks) {
            while (callbacks.length > 0) {
              callbacks.shift()(Module4);
            }
          }
          function ExceptionInfo(excPtr) {
            this.excPtr = excPtr;
            this.ptr = excPtr - 24;
            this.set_type = function(type) {
              HEAPU32[this.ptr + 4 >> 2] = type;
            };
            this.get_type = function() {
              return HEAPU32[this.ptr + 4 >> 2];
            };
            this.set_destructor = function(destructor) {
              HEAPU32[this.ptr + 8 >> 2] = destructor;
            };
            this.get_destructor = function() {
              return HEAPU32[this.ptr + 8 >> 2];
            };
            this.set_refcount = function(refcount) {
              HEAP32[this.ptr >> 2] = refcount;
            };
            this.set_caught = function(caught) {
              caught = caught ? 1 : 0;
              HEAP8[this.ptr + 12 >> 0] = caught;
            };
            this.get_caught = function() {
              return HEAP8[this.ptr + 12 >> 0] != 0;
            };
            this.set_rethrown = function(rethrown) {
              rethrown = rethrown ? 1 : 0;
              HEAP8[this.ptr + 13 >> 0] = rethrown;
            };
            this.get_rethrown = function() {
              return HEAP8[this.ptr + 13 >> 0] != 0;
            };
            this.init = function(type, destructor) {
              this.set_adjusted_ptr(0);
              this.set_type(type);
              this.set_destructor(destructor);
              this.set_refcount(0);
              this.set_caught(false);
              this.set_rethrown(false);
            };
            this.add_ref = function() {
              var value = HEAP32[this.ptr >> 2];
              HEAP32[this.ptr >> 2] = value + 1;
            };
            this.release_ref = function() {
              var prev = HEAP32[this.ptr >> 2];
              HEAP32[this.ptr >> 2] = prev - 1;
              return prev === 1;
            };
            this.set_adjusted_ptr = function(adjustedPtr) {
              HEAPU32[this.ptr + 16 >> 2] = adjustedPtr;
            };
            this.get_adjusted_ptr = function() {
              return HEAPU32[this.ptr + 16 >> 2];
            };
            this.get_exception_ptr = function() {
              var isPointer = ___cxa_is_pointer_type(this.get_type());
              if (isPointer) {
                return HEAPU32[this.excPtr >> 2];
              }
              var adjusted = this.get_adjusted_ptr();
              if (adjusted !== 0) return adjusted;
              return this.excPtr;
            };
          }
          var exceptionLast = 0;
          var uncaughtExceptionCount = 0;
          function ___cxa_throw(ptr, type, destructor) {
            var info = new ExceptionInfo(ptr);
            info.init(type, destructor);
            exceptionLast = ptr;
            uncaughtExceptionCount++;
            throw ptr;
          }
          var structRegistrations = {};
          function runDestructors(destructors) {
            while (destructors.length) {
              var ptr = destructors.pop();
              var del = destructors.pop();
              del(ptr);
            }
          }
          function simpleReadValueFromPointer(pointer) {
            return this["fromWireType"](HEAP32[pointer >> 2]);
          }
          var awaitingDependencies = {};
          var registeredTypes = {};
          var typeDependencies = {};
          var char_0 = 48;
          var char_9 = 57;
          function makeLegalFunctionName(name) {
            if (void 0 === name) {
              return "_unknown";
            }
            name = name.replace(/[^a-zA-Z0-9_]/g, "$");
            var f = name.charCodeAt(0);
            if (f >= char_0 && f <= char_9) {
              return "_" + name;
            }
            return name;
          }
          function createNamedFunction(name, body) {
            name = makeLegalFunctionName(name);
            return { [name]: function() {
              return body.apply(this, arguments);
            } }[name];
          }
          function extendError(baseErrorType, errorName) {
            var errorClass = createNamedFunction(errorName, function(message) {
              this.name = errorName;
              this.message = message;
              var stack = new Error(message).stack;
              if (stack !== void 0) {
                this.stack = this.toString() + "\n" + stack.replace(/^Error(:[^\n]*)?\n/, "");
              }
            });
            errorClass.prototype = Object.create(baseErrorType.prototype);
            errorClass.prototype.constructor = errorClass;
            errorClass.prototype.toString = function() {
              if (this.message === void 0) {
                return this.name;
              } else {
                return this.name + ": " + this.message;
              }
            };
            return errorClass;
          }
          var InternalError = void 0;
          function throwInternalError(message) {
            throw new InternalError(message);
          }
          function whenDependentTypesAreResolved(myTypes, dependentTypes, getTypeConverters) {
            myTypes.forEach(function(type) {
              typeDependencies[type] = dependentTypes;
            });
            function onComplete(typeConverters2) {
              var myTypeConverters = getTypeConverters(typeConverters2);
              if (myTypeConverters.length !== myTypes.length) {
                throwInternalError("Mismatched type converter count");
              }
              for (var i = 0; i < myTypes.length; ++i) {
                registerType(myTypes[i], myTypeConverters[i]);
              }
            }
            var typeConverters = new Array(dependentTypes.length);
            var unregisteredTypes = [];
            var registered = 0;
            dependentTypes.forEach((dt, i) => {
              if (registeredTypes.hasOwnProperty(dt)) {
                typeConverters[i] = registeredTypes[dt];
              } else {
                unregisteredTypes.push(dt);
                if (!awaitingDependencies.hasOwnProperty(dt)) {
                  awaitingDependencies[dt] = [];
                }
                awaitingDependencies[dt].push(() => {
                  typeConverters[i] = registeredTypes[dt];
                  ++registered;
                  if (registered === unregisteredTypes.length) {
                    onComplete(typeConverters);
                  }
                });
              }
            });
            if (0 === unregisteredTypes.length) {
              onComplete(typeConverters);
            }
          }
          function __embind_finalize_value_object(structType) {
            var reg = structRegistrations[structType];
            delete structRegistrations[structType];
            var rawConstructor = reg.rawConstructor;
            var rawDestructor = reg.rawDestructor;
            var fieldRecords = reg.fields;
            var fieldTypes = fieldRecords.map((field) => field.getterReturnType).concat(fieldRecords.map((field) => field.setterArgumentType));
            whenDependentTypesAreResolved([structType], fieldTypes, (fieldTypes2) => {
              var fields = {};
              fieldRecords.forEach((field, i) => {
                var fieldName = field.fieldName;
                var getterReturnType = fieldTypes2[i];
                var getter = field.getter;
                var getterContext = field.getterContext;
                var setterArgumentType = fieldTypes2[i + fieldRecords.length];
                var setter = field.setter;
                var setterContext = field.setterContext;
                fields[fieldName] = { read: (ptr) => {
                  return getterReturnType["fromWireType"](getter(getterContext, ptr));
                }, write: (ptr, o) => {
                  var destructors = [];
                  setter(setterContext, ptr, setterArgumentType["toWireType"](destructors, o));
                  runDestructors(destructors);
                } };
              });
              return [{ name: reg.name, "fromWireType": function(ptr) {
                var rv = {};
                for (var i in fields) {
                  rv[i] = fields[i].read(ptr);
                }
                rawDestructor(ptr);
                return rv;
              }, "toWireType": function(destructors, o) {
                for (var fieldName in fields) {
                  if (!(fieldName in o)) {
                    throw new TypeError('Missing field:  "' + fieldName + '"');
                  }
                }
                var ptr = rawConstructor();
                for (fieldName in fields) {
                  fields[fieldName].write(ptr, o[fieldName]);
                }
                if (destructors !== null) {
                  destructors.push(rawDestructor, ptr);
                }
                return ptr;
              }, "argPackAdvance": 8, "readValueFromPointer": simpleReadValueFromPointer, destructorFunction: rawDestructor }];
            });
          }
          function __embind_register_bigint(primitiveType, name, size, minRange, maxRange) {
          }
          function getShiftFromSize(size) {
            switch (size) {
              case 1:
                return 0;
              case 2:
                return 1;
              case 4:
                return 2;
              case 8:
                return 3;
              default:
                throw new TypeError("Unknown type size: " + size);
            }
          }
          function embind_init_charCodes() {
            var codes = new Array(256);
            for (var i = 0; i < 256; ++i) {
              codes[i] = String.fromCharCode(i);
            }
            embind_charCodes = codes;
          }
          var embind_charCodes = void 0;
          function readLatin1String(ptr) {
            var ret = "";
            var c = ptr;
            while (HEAPU8[c]) {
              ret += embind_charCodes[HEAPU8[c++]];
            }
            return ret;
          }
          var BindingError = void 0;
          function throwBindingError(message) {
            throw new BindingError(message);
          }
          function registerType(rawType, registeredInstance, options = {}) {
            if (!("argPackAdvance" in registeredInstance)) {
              throw new TypeError("registerType registeredInstance requires argPackAdvance");
            }
            var name = registeredInstance.name;
            if (!rawType) {
              throwBindingError('type "' + name + '" must have a positive integer typeid pointer');
            }
            if (registeredTypes.hasOwnProperty(rawType)) {
              if (options.ignoreDuplicateRegistrations) {
                return;
              } else {
                throwBindingError("Cannot register type '" + name + "' twice");
              }
            }
            registeredTypes[rawType] = registeredInstance;
            delete typeDependencies[rawType];
            if (awaitingDependencies.hasOwnProperty(rawType)) {
              var callbacks = awaitingDependencies[rawType];
              delete awaitingDependencies[rawType];
              callbacks.forEach((cb) => cb());
            }
          }
          function __embind_register_bool(rawType, name, size, trueValue, falseValue) {
            var shift = getShiftFromSize(size);
            name = readLatin1String(name);
            registerType(rawType, { name, "fromWireType": function(wt) {
              return !!wt;
            }, "toWireType": function(destructors, o) {
              return o ? trueValue : falseValue;
            }, "argPackAdvance": 8, "readValueFromPointer": function(pointer) {
              var heap;
              if (size === 1) {
                heap = HEAP8;
              } else if (size === 2) {
                heap = HEAP16;
              } else if (size === 4) {
                heap = HEAP32;
              } else {
                throw new TypeError("Unknown boolean type size: " + name);
              }
              return this["fromWireType"](heap[pointer >> shift]);
            }, destructorFunction: null });
          }
          var emval_free_list = [];
          var emval_handle_array = [{}, { value: void 0 }, { value: null }, { value: true }, { value: false }];
          function __emval_decref(handle2) {
            if (handle2 > 4 && 0 === --emval_handle_array[handle2].refcount) {
              emval_handle_array[handle2] = void 0;
              emval_free_list.push(handle2);
            }
          }
          function count_emval_handles() {
            var count = 0;
            for (var i = 5; i < emval_handle_array.length; ++i) {
              if (emval_handle_array[i] !== void 0) {
                ++count;
              }
            }
            return count;
          }
          function get_first_emval() {
            for (var i = 5; i < emval_handle_array.length; ++i) {
              if (emval_handle_array[i] !== void 0) {
                return emval_handle_array[i];
              }
            }
            return null;
          }
          function init_emval() {
            Module4["count_emval_handles"] = count_emval_handles;
            Module4["get_first_emval"] = get_first_emval;
          }
          var Emval = { toValue: (handle2) => {
            if (!handle2) {
              throwBindingError("Cannot use deleted val. handle = " + handle2);
            }
            return emval_handle_array[handle2].value;
          }, toHandle: (value) => {
            switch (value) {
              case void 0:
                return 1;
              case null:
                return 2;
              case true:
                return 3;
              case false:
                return 4;
              default: {
                var handle2 = emval_free_list.length ? emval_free_list.pop() : emval_handle_array.length;
                emval_handle_array[handle2] = { refcount: 1, value };
                return handle2;
              }
            }
          } };
          function __embind_register_emval(rawType, name) {
            name = readLatin1String(name);
            registerType(rawType, { name, "fromWireType": function(handle2) {
              var rv = Emval.toValue(handle2);
              __emval_decref(handle2);
              return rv;
            }, "toWireType": function(destructors, value) {
              return Emval.toHandle(value);
            }, "argPackAdvance": 8, "readValueFromPointer": simpleReadValueFromPointer, destructorFunction: null });
          }
          function ensureOverloadTable(proto, methodName, humanName) {
            if (void 0 === proto[methodName].overloadTable) {
              var prevFunc = proto[methodName];
              proto[methodName] = function() {
                if (!proto[methodName].overloadTable.hasOwnProperty(arguments.length)) {
                  throwBindingError("Function '" + humanName + "' called with an invalid number of arguments (" + arguments.length + ") - expects one of (" + proto[methodName].overloadTable + ")!");
                }
                return proto[methodName].overloadTable[arguments.length].apply(this, arguments);
              };
              proto[methodName].overloadTable = [];
              proto[methodName].overloadTable[prevFunc.argCount] = prevFunc;
            }
          }
          function exposePublicSymbol(name, value, numArguments) {
            if (Module4.hasOwnProperty(name)) {
              if (void 0 === numArguments || void 0 !== Module4[name].overloadTable && void 0 !== Module4[name].overloadTable[numArguments]) {
                throwBindingError("Cannot register public name '" + name + "' twice");
              }
              ensureOverloadTable(Module4, name, name);
              if (Module4.hasOwnProperty(numArguments)) {
                throwBindingError("Cannot register multiple overloads of a function with the same number of arguments (" + numArguments + ")!");
              }
              Module4[name].overloadTable[numArguments] = value;
            } else {
              Module4[name] = value;
              if (void 0 !== numArguments) {
                Module4[name].numArguments = numArguments;
              }
            }
          }
          function enumReadValueFromPointer(name, shift, signed) {
            switch (shift) {
              case 0:
                return function(pointer) {
                  var heap = signed ? HEAP8 : HEAPU8;
                  return this["fromWireType"](heap[pointer]);
                };
              case 1:
                return function(pointer) {
                  var heap = signed ? HEAP16 : HEAPU16;
                  return this["fromWireType"](heap[pointer >> 1]);
                };
              case 2:
                return function(pointer) {
                  var heap = signed ? HEAP32 : HEAPU32;
                  return this["fromWireType"](heap[pointer >> 2]);
                };
              default:
                throw new TypeError("Unknown integer type: " + name);
            }
          }
          function __embind_register_enum(rawType, name, size, isSigned) {
            var shift = getShiftFromSize(size);
            name = readLatin1String(name);
            function ctor() {
            }
            ctor.values = {};
            registerType(rawType, { name, constructor: ctor, "fromWireType": function(c) {
              return this.constructor.values[c];
            }, "toWireType": function(destructors, c) {
              return c.value;
            }, "argPackAdvance": 8, "readValueFromPointer": enumReadValueFromPointer(name, shift, isSigned), destructorFunction: null });
            exposePublicSymbol(name, ctor);
          }
          function getTypeName(type) {
            var ptr = ___getTypeName(type);
            var rv = readLatin1String(ptr);
            _free(ptr);
            return rv;
          }
          function requireRegisteredType(rawType, humanName) {
            var impl = registeredTypes[rawType];
            if (void 0 === impl) {
              throwBindingError(humanName + " has unknown type " + getTypeName(rawType));
            }
            return impl;
          }
          function __embind_register_enum_value(rawEnumType, name, enumValue) {
            var enumType = requireRegisteredType(rawEnumType, "enum");
            name = readLatin1String(name);
            var Enum = enumType.constructor;
            var Value = Object.create(enumType.constructor.prototype, { value: { value: enumValue }, constructor: { value: createNamedFunction(enumType.name + "_" + name, function() {
            }) } });
            Enum.values[enumValue] = Value;
            Enum[name] = Value;
          }
          function floatReadValueFromPointer(name, shift) {
            switch (shift) {
              case 2:
                return function(pointer) {
                  return this["fromWireType"](HEAPF32[pointer >> 2]);
                };
              case 3:
                return function(pointer) {
                  return this["fromWireType"](HEAPF64[pointer >> 3]);
                };
              default:
                throw new TypeError("Unknown float type: " + name);
            }
          }
          function __embind_register_float(rawType, name, size) {
            var shift = getShiftFromSize(size);
            name = readLatin1String(name);
            registerType(rawType, { name, "fromWireType": function(value) {
              return value;
            }, "toWireType": function(destructors, value) {
              return value;
            }, "argPackAdvance": 8, "readValueFromPointer": floatReadValueFromPointer(name, shift), destructorFunction: null });
          }
          function craftInvokerFunction(humanName, argTypes, classType, cppInvokerFunc, cppTargetFunc, isAsync) {
            var argCount = argTypes.length;
            if (argCount < 2) {
              throwBindingError("argTypes array size mismatch! Must at least get return value and 'this' types!");
            }
            var isClassMethodFunc = argTypes[1] !== null && classType !== null;
            var needsDestructorStack = false;
            for (var i = 1; i < argTypes.length; ++i) {
              if (argTypes[i] !== null && argTypes[i].destructorFunction === void 0) {
                needsDestructorStack = true;
                break;
              }
            }
            var returns = argTypes[0].name !== "void";
            var expectedArgCount = argCount - 2;
            var argsWired = new Array(expectedArgCount);
            var invokerFuncArgs = [];
            var destructors = [];
            return function() {
              if (arguments.length !== expectedArgCount) {
                throwBindingError("function " + humanName + " called with " + arguments.length + " arguments, expected " + expectedArgCount + " args!");
              }
              destructors.length = 0;
              var thisWired;
              invokerFuncArgs.length = isClassMethodFunc ? 2 : 1;
              invokerFuncArgs[0] = cppTargetFunc;
              if (isClassMethodFunc) {
                thisWired = argTypes[1]["toWireType"](destructors, this);
                invokerFuncArgs[1] = thisWired;
              }
              for (var i2 = 0; i2 < expectedArgCount; ++i2) {
                argsWired[i2] = argTypes[i2 + 2]["toWireType"](destructors, arguments[i2]);
                invokerFuncArgs.push(argsWired[i2]);
              }
              var rv = cppInvokerFunc.apply(null, invokerFuncArgs);
              function onDone(rv2) {
                if (needsDestructorStack) {
                  runDestructors(destructors);
                } else {
                  for (var i3 = isClassMethodFunc ? 1 : 2; i3 < argTypes.length; i3++) {
                    var param = i3 === 1 ? thisWired : argsWired[i3 - 2];
                    if (argTypes[i3].destructorFunction !== null) {
                      argTypes[i3].destructorFunction(param);
                    }
                  }
                }
                if (returns) {
                  return argTypes[0]["fromWireType"](rv2);
                }
              }
              return onDone(rv);
            };
          }
          function heap32VectorToArray(count, firstElement) {
            var array = [];
            for (var i = 0; i < count; i++) {
              array.push(HEAPU32[firstElement + i * 4 >> 2]);
            }
            return array;
          }
          function replacePublicSymbol(name, value, numArguments) {
            if (!Module4.hasOwnProperty(name)) {
              throwInternalError("Replacing nonexistant public symbol");
            }
            if (void 0 !== Module4[name].overloadTable && void 0 !== numArguments) {
              Module4[name].overloadTable[numArguments] = value;
            } else {
              Module4[name] = value;
              Module4[name].argCount = numArguments;
            }
          }
          function dynCallLegacy(sig, ptr, args) {
            var f = Module4["dynCall_" + sig];
            return args && args.length ? f.apply(null, [ptr].concat(args)) : f.call(null, ptr);
          }
          var wasmTableMirror = [];
          function getWasmTableEntry(funcPtr) {
            var func = wasmTableMirror[funcPtr];
            if (!func) {
              if (funcPtr >= wasmTableMirror.length) wasmTableMirror.length = funcPtr + 1;
              wasmTableMirror[funcPtr] = func = wasmTable.get(funcPtr);
            }
            return func;
          }
          function dynCall(sig, ptr, args) {
            if (sig.includes("j")) {
              return dynCallLegacy(sig, ptr, args);
            }
            var rtn = getWasmTableEntry(ptr).apply(null, args);
            return rtn;
          }
          function getDynCaller(sig, ptr) {
            var argCache = [];
            return function() {
              argCache.length = 0;
              Object.assign(argCache, arguments);
              return dynCall(sig, ptr, argCache);
            };
          }
          function embind__requireFunction(signature, rawFunction) {
            signature = readLatin1String(signature);
            function makeDynCaller() {
              if (signature.includes("j")) {
                return getDynCaller(signature, rawFunction);
              }
              return getWasmTableEntry(rawFunction);
            }
            var fp = makeDynCaller();
            if (typeof fp != "function") {
              throwBindingError("unknown function pointer with signature " + signature + ": " + rawFunction);
            }
            return fp;
          }
          var UnboundTypeError = void 0;
          function throwUnboundTypeError(message, types) {
            var unboundTypes = [];
            var seen = {};
            function visit(type) {
              if (seen[type]) {
                return;
              }
              if (registeredTypes[type]) {
                return;
              }
              if (typeDependencies[type]) {
                typeDependencies[type].forEach(visit);
                return;
              }
              unboundTypes.push(type);
              seen[type] = true;
            }
            types.forEach(visit);
            throw new UnboundTypeError(message + ": " + unboundTypes.map(getTypeName).join([", "]));
          }
          function __embind_register_function(name, argCount, rawArgTypesAddr, signature, rawInvoker, fn, isAsync) {
            var argTypes = heap32VectorToArray(argCount, rawArgTypesAddr);
            name = readLatin1String(name);
            rawInvoker = embind__requireFunction(signature, rawInvoker);
            exposePublicSymbol(name, function() {
              throwUnboundTypeError("Cannot call " + name + " due to unbound types", argTypes);
            }, argCount - 1);
            whenDependentTypesAreResolved([], argTypes, function(argTypes2) {
              var invokerArgsArray = [argTypes2[0], null].concat(argTypes2.slice(1));
              replacePublicSymbol(name, craftInvokerFunction(name, invokerArgsArray, null, rawInvoker, fn, isAsync), argCount - 1);
              return [];
            });
          }
          function integerReadValueFromPointer(name, shift, signed) {
            switch (shift) {
              case 0:
                return signed ? function readS8FromPointer(pointer) {
                  return HEAP8[pointer];
                } : function readU8FromPointer(pointer) {
                  return HEAPU8[pointer];
                };
              case 1:
                return signed ? function readS16FromPointer(pointer) {
                  return HEAP16[pointer >> 1];
                } : function readU16FromPointer(pointer) {
                  return HEAPU16[pointer >> 1];
                };
              case 2:
                return signed ? function readS32FromPointer(pointer) {
                  return HEAP32[pointer >> 2];
                } : function readU32FromPointer(pointer) {
                  return HEAPU32[pointer >> 2];
                };
              default:
                throw new TypeError("Unknown integer type: " + name);
            }
          }
          function __embind_register_integer(primitiveType, name, size, minRange, maxRange) {
            name = readLatin1String(name);
            if (maxRange === -1) {
              maxRange = 4294967295;
            }
            var shift = getShiftFromSize(size);
            var fromWireType = (value) => value;
            if (minRange === 0) {
              var bitshift = 32 - 8 * size;
              fromWireType = (value) => value << bitshift >>> bitshift;
            }
            var isUnsignedType = name.includes("unsigned");
            var checkAssertions = (value, toTypeName) => {
            };
            var toWireType;
            if (isUnsignedType) {
              toWireType = function(destructors, value) {
                checkAssertions(value, this.name);
                return value >>> 0;
              };
            } else {
              toWireType = function(destructors, value) {
                checkAssertions(value, this.name);
                return value;
              };
            }
            registerType(primitiveType, { name, "fromWireType": fromWireType, "toWireType": toWireType, "argPackAdvance": 8, "readValueFromPointer": integerReadValueFromPointer(name, shift, minRange !== 0), destructorFunction: null });
          }
          function __embind_register_memory_view(rawType, dataTypeIndex, name) {
            var typeMapping = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array];
            var TA = typeMapping[dataTypeIndex];
            function decodeMemoryView(handle2) {
              handle2 = handle2 >> 2;
              var heap = HEAPU32;
              var size = heap[handle2];
              var data = heap[handle2 + 1];
              return new TA(heap.buffer, data, size);
            }
            name = readLatin1String(name);
            registerType(rawType, { name, "fromWireType": decodeMemoryView, "argPackAdvance": 8, "readValueFromPointer": decodeMemoryView }, { ignoreDuplicateRegistrations: true });
          }
          function __embind_register_std_string(rawType, name) {
            name = readLatin1String(name);
            var stdStringIsUTF8 = name === "std::string";
            registerType(rawType, { name, "fromWireType": function(value) {
              var length = HEAPU32[value >> 2];
              var payload = value + 4;
              var str;
              if (stdStringIsUTF8) {
                var decodeStartPtr = payload;
                for (var i = 0; i <= length; ++i) {
                  var currentBytePtr = payload + i;
                  if (i == length || HEAPU8[currentBytePtr] == 0) {
                    var maxRead = currentBytePtr - decodeStartPtr;
                    var stringSegment = UTF8ToString(decodeStartPtr, maxRead);
                    if (str === void 0) {
                      str = stringSegment;
                    } else {
                      str += String.fromCharCode(0);
                      str += stringSegment;
                    }
                    decodeStartPtr = currentBytePtr + 1;
                  }
                }
              } else {
                var a = new Array(length);
                for (var i = 0; i < length; ++i) {
                  a[i] = String.fromCharCode(HEAPU8[payload + i]);
                }
                str = a.join("");
              }
              _free(value);
              return str;
            }, "toWireType": function(destructors, value) {
              if (value instanceof ArrayBuffer) {
                value = new Uint8Array(value);
              }
              var length;
              var valueIsOfTypeString = typeof value == "string";
              if (!(valueIsOfTypeString || value instanceof Uint8Array || value instanceof Uint8ClampedArray || value instanceof Int8Array)) {
                throwBindingError("Cannot pass non-string to std::string");
              }
              if (stdStringIsUTF8 && valueIsOfTypeString) {
                length = lengthBytesUTF8(value);
              } else {
                length = value.length;
              }
              var base = _malloc(4 + length + 1);
              var ptr = base + 4;
              HEAPU32[base >> 2] = length;
              if (stdStringIsUTF8 && valueIsOfTypeString) {
                stringToUTF8(value, ptr, length + 1);
              } else {
                if (valueIsOfTypeString) {
                  for (var i = 0; i < length; ++i) {
                    var charCode = value.charCodeAt(i);
                    if (charCode > 255) {
                      _free(ptr);
                      throwBindingError("String has UTF-16 code units that do not fit in 8 bits");
                    }
                    HEAPU8[ptr + i] = charCode;
                  }
                } else {
                  for (var i = 0; i < length; ++i) {
                    HEAPU8[ptr + i] = value[i];
                  }
                }
              }
              if (destructors !== null) {
                destructors.push(_free, base);
              }
              return base;
            }, "argPackAdvance": 8, "readValueFromPointer": simpleReadValueFromPointer, destructorFunction: function(ptr) {
              _free(ptr);
            } });
          }
          function UTF16ToString(ptr, maxBytesToRead) {
            var str = "";
            for (var i = 0; !(i >= maxBytesToRead / 2); ++i) {
              var codeUnit = HEAP16[ptr + i * 2 >> 1];
              if (codeUnit == 0) break;
              str += String.fromCharCode(codeUnit);
            }
            return str;
          }
          function stringToUTF16(str, outPtr, maxBytesToWrite) {
            if (maxBytesToWrite === void 0) {
              maxBytesToWrite = 2147483647;
            }
            if (maxBytesToWrite < 2) return 0;
            maxBytesToWrite -= 2;
            var startPtr = outPtr;
            var numCharsToWrite = maxBytesToWrite < str.length * 2 ? maxBytesToWrite / 2 : str.length;
            for (var i = 0; i < numCharsToWrite; ++i) {
              var codeUnit = str.charCodeAt(i);
              HEAP16[outPtr >> 1] = codeUnit;
              outPtr += 2;
            }
            HEAP16[outPtr >> 1] = 0;
            return outPtr - startPtr;
          }
          function lengthBytesUTF16(str) {
            return str.length * 2;
          }
          function UTF32ToString(ptr, maxBytesToRead) {
            var i = 0;
            var str = "";
            while (!(i >= maxBytesToRead / 4)) {
              var utf32 = HEAP32[ptr + i * 4 >> 2];
              if (utf32 == 0) break;
              ++i;
              if (utf32 >= 65536) {
                var ch = utf32 - 65536;
                str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
              } else {
                str += String.fromCharCode(utf32);
              }
            }
            return str;
          }
          function stringToUTF32(str, outPtr, maxBytesToWrite) {
            if (maxBytesToWrite === void 0) {
              maxBytesToWrite = 2147483647;
            }
            if (maxBytesToWrite < 4) return 0;
            var startPtr = outPtr;
            var endPtr = startPtr + maxBytesToWrite - 4;
            for (var i = 0; i < str.length; ++i) {
              var codeUnit = str.charCodeAt(i);
              if (codeUnit >= 55296 && codeUnit <= 57343) {
                var trailSurrogate = str.charCodeAt(++i);
                codeUnit = 65536 + ((codeUnit & 1023) << 10) | trailSurrogate & 1023;
              }
              HEAP32[outPtr >> 2] = codeUnit;
              outPtr += 4;
              if (outPtr + 4 > endPtr) break;
            }
            HEAP32[outPtr >> 2] = 0;
            return outPtr - startPtr;
          }
          function lengthBytesUTF32(str) {
            var len = 0;
            for (var i = 0; i < str.length; ++i) {
              var codeUnit = str.charCodeAt(i);
              if (codeUnit >= 55296 && codeUnit <= 57343) ++i;
              len += 4;
            }
            return len;
          }
          function __embind_register_std_wstring(rawType, charSize, name) {
            name = readLatin1String(name);
            var decodeString, encodeString, getHeap, lengthBytesUTF, shift;
            if (charSize === 2) {
              decodeString = UTF16ToString;
              encodeString = stringToUTF16;
              lengthBytesUTF = lengthBytesUTF16;
              getHeap = () => HEAPU16;
              shift = 1;
            } else if (charSize === 4) {
              decodeString = UTF32ToString;
              encodeString = stringToUTF32;
              lengthBytesUTF = lengthBytesUTF32;
              getHeap = () => HEAPU32;
              shift = 2;
            }
            registerType(rawType, { name, "fromWireType": function(value) {
              var length = HEAPU32[value >> 2];
              var HEAP = getHeap();
              var str;
              var decodeStartPtr = value + 4;
              for (var i = 0; i <= length; ++i) {
                var currentBytePtr = value + 4 + i * charSize;
                if (i == length || HEAP[currentBytePtr >> shift] == 0) {
                  var maxReadBytes = currentBytePtr - decodeStartPtr;
                  var stringSegment = decodeString(decodeStartPtr, maxReadBytes);
                  if (str === void 0) {
                    str = stringSegment;
                  } else {
                    str += String.fromCharCode(0);
                    str += stringSegment;
                  }
                  decodeStartPtr = currentBytePtr + charSize;
                }
              }
              _free(value);
              return str;
            }, "toWireType": function(destructors, value) {
              if (!(typeof value == "string")) {
                throwBindingError("Cannot pass non-string to C++ string type " + name);
              }
              var length = lengthBytesUTF(value);
              var ptr = _malloc(4 + length + charSize);
              HEAPU32[ptr >> 2] = length >> shift;
              encodeString(value, ptr + 4, length + charSize);
              if (destructors !== null) {
                destructors.push(_free, ptr);
              }
              return ptr;
            }, "argPackAdvance": 8, "readValueFromPointer": simpleReadValueFromPointer, destructorFunction: function(ptr) {
              _free(ptr);
            } });
          }
          function __embind_register_value_object(rawType, name, constructorSignature, rawConstructor, destructorSignature, rawDestructor) {
            structRegistrations[rawType] = { name: readLatin1String(name), rawConstructor: embind__requireFunction(constructorSignature, rawConstructor), rawDestructor: embind__requireFunction(destructorSignature, rawDestructor), fields: [] };
          }
          function __embind_register_value_object_field(structType, fieldName, getterReturnType, getterSignature, getter, getterContext, setterArgumentType, setterSignature, setter, setterContext) {
            structRegistrations[structType].fields.push({ fieldName: readLatin1String(fieldName), getterReturnType, getter: embind__requireFunction(getterSignature, getter), getterContext, setterArgumentType, setter: embind__requireFunction(setterSignature, setter), setterContext });
          }
          function __embind_register_void(rawType, name) {
            name = readLatin1String(name);
            registerType(rawType, { isVoid: true, name, "argPackAdvance": 0, "fromWireType": function() {
              return void 0;
            }, "toWireType": function(destructors, o) {
              return void 0;
            } });
          }
          var emval_symbols = {};
          function getStringOrSymbol(address) {
            var symbol = emval_symbols[address];
            if (symbol === void 0) {
              return readLatin1String(address);
            }
            return symbol;
          }
          function emval_get_global() {
            if (typeof globalThis == "object") {
              return globalThis;
            }
            function testGlobal(obj) {
              obj["$$$embind_global$$$"] = obj;
              var success = typeof $$$embind_global$$$ == "object" && obj["$$$embind_global$$$"] == obj;
              if (!success) {
                delete obj["$$$embind_global$$$"];
              }
              return success;
            }
            if (typeof $$$embind_global$$$ == "object") {
              return $$$embind_global$$$;
            }
            if (typeof global == "object" && testGlobal(global)) {
              $$$embind_global$$$ = global;
            } else if (typeof self == "object" && testGlobal(self)) {
              $$$embind_global$$$ = self;
            }
            if (typeof $$$embind_global$$$ == "object") {
              return $$$embind_global$$$;
            }
            throw Error("unable to get global object.");
          }
          function __emval_get_global(name) {
            if (name === 0) {
              return Emval.toHandle(emval_get_global());
            } else {
              name = getStringOrSymbol(name);
              return Emval.toHandle(emval_get_global()[name]);
            }
          }
          function __emval_incref(handle2) {
            if (handle2 > 4) {
              emval_handle_array[handle2].refcount += 1;
            }
          }
          function craftEmvalAllocator(argCount) {
            var argsList = new Array(argCount + 1);
            return function(constructor, argTypes, args) {
              argsList[0] = constructor;
              for (var i = 0; i < argCount; ++i) {
                var argType = requireRegisteredType(HEAPU32[argTypes + i * 4 >> 2], "parameter " + i);
                argsList[i + 1] = argType["readValueFromPointer"](args);
                args += argType["argPackAdvance"];
              }
              var obj = new (constructor.bind.apply(constructor, argsList))();
              return Emval.toHandle(obj);
            };
          }
          var emval_newers = {};
          function __emval_new(handle2, argCount, argTypes, args) {
            handle2 = Emval.toValue(handle2);
            var newer = emval_newers[argCount];
            if (!newer) {
              newer = craftEmvalAllocator(argCount);
              emval_newers[argCount] = newer;
            }
            return newer(handle2, argTypes, args);
          }
          function _abort() {
            abort("");
          }
          function _emscripten_memcpy_big(dest, src, num) {
            HEAPU8.copyWithin(dest, src, src + num);
          }
          function getHeapMax() {
            return 2147483648;
          }
          function emscripten_realloc_buffer(size) {
            var b = wasmMemory.buffer;
            try {
              wasmMemory.grow(size - b.byteLength + 65535 >>> 16);
              updateMemoryViews();
              return 1;
            } catch (e) {
            }
          }
          function _emscripten_resize_heap(requestedSize) {
            var oldSize = HEAPU8.length;
            requestedSize = requestedSize >>> 0;
            var maxHeapSize = getHeapMax();
            if (requestedSize > maxHeapSize) {
              return false;
            }
            let alignUp = (x, multiple) => x + (multiple - x % multiple) % multiple;
            for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
              var overGrownHeapSize = oldSize * (1 + 0.2 / cutDown);
              overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 100663296);
              var newSize = Math.min(maxHeapSize, alignUp(Math.max(requestedSize, overGrownHeapSize), 65536));
              var replacement = emscripten_realloc_buffer(newSize);
              if (replacement) {
                return true;
              }
            }
            return false;
          }
          InternalError = Module4["InternalError"] = extendError(Error, "InternalError");
          embind_init_charCodes();
          BindingError = Module4["BindingError"] = extendError(Error, "BindingError");
          init_emval();
          UnboundTypeError = Module4["UnboundTypeError"] = extendError(Error, "UnboundTypeError");
          var wasmImports = { "k": ___cxa_throw, "m": __embind_finalize_value_object, "o": __embind_register_bigint, "t": __embind_register_bool, "s": __embind_register_emval, "q": __embind_register_enum, "d": __embind_register_enum_value, "h": __embind_register_float, "f": __embind_register_function, "c": __embind_register_integer, "b": __embind_register_memory_view, "i": __embind_register_std_string, "e": __embind_register_std_wstring, "n": __embind_register_value_object, "a": __embind_register_value_object_field, "u": __embind_register_void, "j": __emval_decref, "w": __emval_get_global, "l": __emval_incref, "v": __emval_new, "g": _abort, "r": _emscripten_memcpy_big, "p": _emscripten_resize_heap };
          var asm = createWasm();
          var ___wasm_call_ctors = function() {
            return (___wasm_call_ctors = Module4["asm"]["y"]).apply(null, arguments);
          };
          var _malloc = function() {
            return (_malloc = Module4["asm"]["z"]).apply(null, arguments);
          };
          var _free = function() {
            return (_free = Module4["asm"]["A"]).apply(null, arguments);
          };
          var ___getTypeName = Module4["___getTypeName"] = function() {
            return (___getTypeName = Module4["___getTypeName"] = Module4["asm"]["B"]).apply(null, arguments);
          };
          var __embind_initialize_bindings = Module4["__embind_initialize_bindings"] = function() {
            return (__embind_initialize_bindings = Module4["__embind_initialize_bindings"] = Module4["asm"]["C"]).apply(null, arguments);
          };
          var ___errno_location = function() {
            return (___errno_location = Module4["asm"]["__errno_location"]).apply(null, arguments);
          };
          var ___cxa_is_pointer_type = function() {
            return (___cxa_is_pointer_type = Module4["asm"]["E"]).apply(null, arguments);
          };
          var dynCall_jiiii = Module4["dynCall_jiiii"] = function() {
            return (dynCall_jiiii = Module4["dynCall_jiiii"] = Module4["asm"]["F"]).apply(null, arguments);
          };
          var calledRun;
          dependenciesFulfilled = function runCaller() {
            if (!calledRun) run();
            if (!calledRun) dependenciesFulfilled = runCaller;
          };
          function run() {
            if (runDependencies > 0) {
              return;
            }
            preRun();
            if (runDependencies > 0) {
              return;
            }
            function doRun() {
              if (calledRun) return;
              calledRun = true;
              Module4["calledRun"] = true;
              if (ABORT) return;
              initRuntime();
              readyPromiseResolve(Module4);
              if (Module4["onRuntimeInitialized"]) Module4["onRuntimeInitialized"]();
              postRun();
            }
            if (Module4["setStatus"]) {
              Module4["setStatus"]("Running...");
              setTimeout(function() {
                setTimeout(function() {
                  Module4["setStatus"]("");
                }, 1);
                doRun();
              }, 1);
            } else {
              doRun();
            }
          }
          if (Module4["preInit"]) {
            if (typeof Module4["preInit"] == "function") Module4["preInit"] = [Module4["preInit"]];
            while (Module4["preInit"].length > 0) {
              Module4["preInit"].pop()();
            }
          }
          run();
          return Module4.ready;
        });
      })();
      webp_enc_simd_default = Module2;
    }
  });

  // node_modules/@jsquash/webp/codec/enc/webp_enc.js
  var webp_enc_exports = {};
  __export(webp_enc_exports, {
    default: () => webp_enc_default
  });
  var Module3, webp_enc_default;
  var init_webp_enc = __esm({
    "node_modules/@jsquash/webp/codec/enc/webp_enc.js"() {
      Module3 = /* @__PURE__ */ (() => {
        var _scriptDir = "about:blank";
        return (function(Module4 = {}) {
          var Module4 = typeof Module4 != "undefined" ? Module4 : {};
          var readyPromiseResolve, readyPromiseReject;
          Module4["ready"] = new Promise(function(resolve, reject) {
            readyPromiseResolve = resolve;
            readyPromiseReject = reject;
          });
          const isServiceWorker2 = globalThis.ServiceWorkerGlobalScope !== void 0;
          const isRunningInCloudFlareWorkers2 = isServiceWorker2 && typeof self !== "undefined" && globalThis.caches && globalThis.caches.default !== void 0;
          const isRunningInNode2 = typeof process === "object" && process.release && process.release.name === "node";
          if (isRunningInCloudFlareWorkers2 || isRunningInNode2) {
            if (!globalThis.ImageData) {
              globalThis.ImageData = class ImageData {
                constructor(data, width, height) {
                  this.data = data;
                  this.width = width;
                  this.height = height;
                }
              };
            }
            if (false) {
              import_meta.url = "https://localhost";
            }
            if (typeof self !== "undefined" && self.location === void 0) {
              self.location = { href: "" };
            }
          }
          var moduleOverrides = Object.assign({}, Module4);
          var arguments_ = [];
          var thisProgram = "./this.program";
          var quit_ = (status2, toThrow) => {
            throw toThrow;
          };
          var ENVIRONMENT_IS_WEB = typeof window == "object";
          var ENVIRONMENT_IS_WORKER = typeof importScripts == "function";
          var ENVIRONMENT_IS_NODE = typeof process == "object" && typeof process.versions == "object" && typeof process.versions.node == "string";
          var scriptDirectory = "";
          function locateFile(path) {
            if (Module4["locateFile"]) {
              return Module4["locateFile"](path, scriptDirectory);
            }
            return scriptDirectory + path;
          }
          var read_, readAsync, readBinary, setWindowTitle;
          if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
            if (ENVIRONMENT_IS_WORKER) {
              scriptDirectory = self.location.href;
            } else if (typeof document != "undefined" && document.currentScript) {
              scriptDirectory = document.currentScript.src;
            }
            if (_scriptDir) {
              scriptDirectory = _scriptDir;
            }
            if (scriptDirectory.indexOf("blob:") !== 0) {
              scriptDirectory = scriptDirectory.substr(0, scriptDirectory.replace(/[?#].*/, "").lastIndexOf("/") + 1);
            } else {
              scriptDirectory = "";
            }
            {
              read_ = (url) => {
                var xhr = new XMLHttpRequest();
                xhr.open("GET", url, false);
                xhr.send(null);
                return xhr.responseText;
              };
              if (ENVIRONMENT_IS_WORKER) {
                readBinary = (url) => {
                  var xhr = new XMLHttpRequest();
                  xhr.open("GET", url, false);
                  xhr.responseType = "arraybuffer";
                  xhr.send(null);
                  return new Uint8Array(xhr.response);
                };
              }
              readAsync = (url, onload, onerror) => {
                var xhr = new XMLHttpRequest();
                xhr.open("GET", url, true);
                xhr.responseType = "arraybuffer";
                xhr.onload = () => {
                  if (xhr.status == 200 || xhr.status == 0 && xhr.response) {
                    onload(xhr.response);
                    return;
                  }
                  onerror();
                };
                xhr.onerror = onerror;
                xhr.send(null);
              };
            }
            setWindowTitle = (title) => document.title = title;
          } else {
          }
          var out = Module4["print"] || console.log.bind(console);
          var err = Module4["printErr"] || console.warn.bind(console);
          Object.assign(Module4, moduleOverrides);
          moduleOverrides = null;
          if (Module4["arguments"]) arguments_ = Module4["arguments"];
          if (Module4["thisProgram"]) thisProgram = Module4["thisProgram"];
          if (Module4["quit"]) quit_ = Module4["quit"];
          var wasmBinary;
          if (Module4["wasmBinary"]) wasmBinary = Module4["wasmBinary"];
          var noExitRuntime = Module4["noExitRuntime"] || true;
          if (typeof WebAssembly != "object") {
            abort("no native wasm support detected");
          }
          var wasmMemory;
          var ABORT = false;
          var EXITSTATUS;
          function UTF8ArrayToString(heapOrArray, idx, maxBytesToRead) {
            var endIdx = idx + maxBytesToRead;
            var str = "";
            while (!(idx >= endIdx)) {
              var u0 = heapOrArray[idx++];
              if (!u0) return str;
              if (!(u0 & 128)) {
                str += String.fromCharCode(u0);
                continue;
              }
              var u1 = heapOrArray[idx++] & 63;
              if ((u0 & 224) == 192) {
                str += String.fromCharCode((u0 & 31) << 6 | u1);
                continue;
              }
              var u2 = heapOrArray[idx++] & 63;
              if ((u0 & 240) == 224) {
                u0 = (u0 & 15) << 12 | u1 << 6 | u2;
              } else {
                u0 = (u0 & 7) << 18 | u1 << 12 | u2 << 6 | heapOrArray[idx++] & 63;
              }
              if (u0 < 65536) {
                str += String.fromCharCode(u0);
              } else {
                var ch = u0 - 65536;
                str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
              }
            }
            return str;
          }
          function UTF8ToString(ptr, maxBytesToRead) {
            return ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead) : "";
          }
          function stringToUTF8Array(str, heap, outIdx, maxBytesToWrite) {
            if (!(maxBytesToWrite > 0)) return 0;
            var startIdx = outIdx;
            var endIdx = outIdx + maxBytesToWrite - 1;
            for (var i = 0; i < str.length; ++i) {
              var u = str.charCodeAt(i);
              if (u >= 55296 && u <= 57343) {
                var u1 = str.charCodeAt(++i);
                u = 65536 + ((u & 1023) << 10) | u1 & 1023;
              }
              if (u <= 127) {
                if (outIdx >= endIdx) break;
                heap[outIdx++] = u;
              } else if (u <= 2047) {
                if (outIdx + 1 >= endIdx) break;
                heap[outIdx++] = 192 | u >> 6;
                heap[outIdx++] = 128 | u & 63;
              } else if (u <= 65535) {
                if (outIdx + 2 >= endIdx) break;
                heap[outIdx++] = 224 | u >> 12;
                heap[outIdx++] = 128 | u >> 6 & 63;
                heap[outIdx++] = 128 | u & 63;
              } else {
                if (outIdx + 3 >= endIdx) break;
                heap[outIdx++] = 240 | u >> 18;
                heap[outIdx++] = 128 | u >> 12 & 63;
                heap[outIdx++] = 128 | u >> 6 & 63;
                heap[outIdx++] = 128 | u & 63;
              }
            }
            heap[outIdx] = 0;
            return outIdx - startIdx;
          }
          function stringToUTF8(str, outPtr, maxBytesToWrite) {
            return stringToUTF8Array(str, HEAPU8, outPtr, maxBytesToWrite);
          }
          function lengthBytesUTF8(str) {
            var len = 0;
            for (var i = 0; i < str.length; ++i) {
              var c = str.charCodeAt(i);
              if (c <= 127) {
                len++;
              } else if (c <= 2047) {
                len += 2;
              } else if (c >= 55296 && c <= 57343) {
                len += 4;
                ++i;
              } else {
                len += 3;
              }
            }
            return len;
          }
          var HEAP8, HEAPU8, HEAP16, HEAPU16, HEAP32, HEAPU32, HEAPF32, HEAPF64;
          function updateMemoryViews() {
            var b = wasmMemory.buffer;
            Module4["HEAP8"] = HEAP8 = new Int8Array(b);
            Module4["HEAP16"] = HEAP16 = new Int16Array(b);
            Module4["HEAP32"] = HEAP32 = new Int32Array(b);
            Module4["HEAPU8"] = HEAPU8 = new Uint8Array(b);
            Module4["HEAPU16"] = HEAPU16 = new Uint16Array(b);
            Module4["HEAPU32"] = HEAPU32 = new Uint32Array(b);
            Module4["HEAPF32"] = HEAPF32 = new Float32Array(b);
            Module4["HEAPF64"] = HEAPF64 = new Float64Array(b);
          }
          var wasmTable;
          var __ATPRERUN__ = [];
          var __ATINIT__ = [];
          var __ATPOSTRUN__ = [];
          var runtimeInitialized = false;
          function preRun() {
            if (Module4["preRun"]) {
              if (typeof Module4["preRun"] == "function") Module4["preRun"] = [Module4["preRun"]];
              while (Module4["preRun"].length) {
                addOnPreRun(Module4["preRun"].shift());
              }
            }
            callRuntimeCallbacks(__ATPRERUN__);
          }
          function initRuntime() {
            runtimeInitialized = true;
            callRuntimeCallbacks(__ATINIT__);
          }
          function postRun() {
            if (Module4["postRun"]) {
              if (typeof Module4["postRun"] == "function") Module4["postRun"] = [Module4["postRun"]];
              while (Module4["postRun"].length) {
                addOnPostRun(Module4["postRun"].shift());
              }
            }
            callRuntimeCallbacks(__ATPOSTRUN__);
          }
          function addOnPreRun(cb) {
            __ATPRERUN__.unshift(cb);
          }
          function addOnInit(cb) {
            __ATINIT__.unshift(cb);
          }
          function addOnPostRun(cb) {
            __ATPOSTRUN__.unshift(cb);
          }
          var runDependencies = 0;
          var runDependencyWatcher = null;
          var dependenciesFulfilled = null;
          function addRunDependency(id) {
            runDependencies++;
            if (Module4["monitorRunDependencies"]) {
              Module4["monitorRunDependencies"](runDependencies);
            }
          }
          function removeRunDependency(id) {
            runDependencies--;
            if (Module4["monitorRunDependencies"]) {
              Module4["monitorRunDependencies"](runDependencies);
            }
            if (runDependencies == 0) {
              if (runDependencyWatcher !== null) {
                clearInterval(runDependencyWatcher);
                runDependencyWatcher = null;
              }
              if (dependenciesFulfilled) {
                var callback = dependenciesFulfilled;
                dependenciesFulfilled = null;
                callback();
              }
            }
          }
          function abort(what) {
            if (Module4["onAbort"]) {
              Module4["onAbort"](what);
            }
            what = "Aborted(" + what + ")";
            err(what);
            ABORT = true;
            EXITSTATUS = 1;
            what += ". Build with -sASSERTIONS for more info.";
            var e = new WebAssembly.RuntimeError(what);
            readyPromiseReject(e);
            throw e;
          }
          var dataURIPrefix = "data:application/octet-stream;base64,";
          function isDataURI(filename) {
            return filename.startsWith(dataURIPrefix);
          }
          var wasmBinaryFile;
          if (Module4["locateFile"]) {
            wasmBinaryFile = "webp_enc.wasm";
            if (!isDataURI(wasmBinaryFile)) {
              wasmBinaryFile = locateFile(wasmBinaryFile);
            }
          } else {
            wasmBinaryFile = new URL("webp_enc.wasm", "about:blank").href;
          }
          function getBinary(file) {
            try {
              if (file == wasmBinaryFile && wasmBinary) {
                return new Uint8Array(wasmBinary);
              }
              if (readBinary) {
                return readBinary(file);
              }
              throw "both async and sync fetching of the wasm failed";
            } catch (err2) {
              abort(err2);
            }
          }
          function getBinaryPromise(binaryFile) {
            if (!wasmBinary && (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER)) {
              if (typeof fetch == "function") {
                return fetch(binaryFile, { credentials: "same-origin" }).then(function(response) {
                  if (!response["ok"]) {
                    throw "failed to load wasm binary file at '" + binaryFile + "'";
                  }
                  return response["arrayBuffer"]();
                }).catch(function() {
                  return getBinary(binaryFile);
                });
              }
            }
            return Promise.resolve().then(function() {
              return getBinary(binaryFile);
            });
          }
          function instantiateArrayBuffer(binaryFile, imports, receiver) {
            return getBinaryPromise(binaryFile).then(function(binary) {
              return WebAssembly.instantiate(binary, imports);
            }).then(function(instance) {
              return instance;
            }).then(receiver, function(reason) {
              err("failed to asynchronously prepare wasm: " + reason);
              abort(reason);
            });
          }
          function instantiateAsync(binary, binaryFile, imports, callback) {
            if (!binary && false) {
              return fetch(binaryFile, { credentials: "same-origin" }).then(function(response) {
                var result = (void 0)(response, imports);
                return result.then(callback, function(reason) {
                  err("wasm streaming compile failed: " + reason);
                  err("falling back to ArrayBuffer instantiation");
                  return instantiateArrayBuffer(binaryFile, imports, callback);
                });
              });
            } else {
              return instantiateArrayBuffer(binaryFile, imports, callback);
            }
          }
          function createWasm() {
            var info = { "a": wasmImports };
            function receiveInstance(instance, module) {
              var exports = instance.exports;
              Module4["asm"] = exports;
              wasmMemory = Module4["asm"]["x"];
              updateMemoryViews();
              wasmTable = Module4["asm"]["D"];
              addOnInit(Module4["asm"]["y"]);
              removeRunDependency("wasm-instantiate");
              return exports;
            }
            addRunDependency("wasm-instantiate");
            function receiveInstantiationResult(result) {
              receiveInstance(result["instance"]);
            }
            if (Module4["instantiateWasm"]) {
              try {
                return Module4["instantiateWasm"](info, receiveInstance);
              } catch (e) {
                err("Module.instantiateWasm callback failed with error: " + e);
                readyPromiseReject(e);
              }
            }
            instantiateAsync(wasmBinary, wasmBinaryFile, info, receiveInstantiationResult).catch(readyPromiseReject);
            return {};
          }
          function callRuntimeCallbacks(callbacks) {
            while (callbacks.length > 0) {
              callbacks.shift()(Module4);
            }
          }
          function ExceptionInfo(excPtr) {
            this.excPtr = excPtr;
            this.ptr = excPtr - 24;
            this.set_type = function(type) {
              HEAPU32[this.ptr + 4 >> 2] = type;
            };
            this.get_type = function() {
              return HEAPU32[this.ptr + 4 >> 2];
            };
            this.set_destructor = function(destructor) {
              HEAPU32[this.ptr + 8 >> 2] = destructor;
            };
            this.get_destructor = function() {
              return HEAPU32[this.ptr + 8 >> 2];
            };
            this.set_refcount = function(refcount) {
              HEAP32[this.ptr >> 2] = refcount;
            };
            this.set_caught = function(caught) {
              caught = caught ? 1 : 0;
              HEAP8[this.ptr + 12 >> 0] = caught;
            };
            this.get_caught = function() {
              return HEAP8[this.ptr + 12 >> 0] != 0;
            };
            this.set_rethrown = function(rethrown) {
              rethrown = rethrown ? 1 : 0;
              HEAP8[this.ptr + 13 >> 0] = rethrown;
            };
            this.get_rethrown = function() {
              return HEAP8[this.ptr + 13 >> 0] != 0;
            };
            this.init = function(type, destructor) {
              this.set_adjusted_ptr(0);
              this.set_type(type);
              this.set_destructor(destructor);
              this.set_refcount(0);
              this.set_caught(false);
              this.set_rethrown(false);
            };
            this.add_ref = function() {
              var value = HEAP32[this.ptr >> 2];
              HEAP32[this.ptr >> 2] = value + 1;
            };
            this.release_ref = function() {
              var prev = HEAP32[this.ptr >> 2];
              HEAP32[this.ptr >> 2] = prev - 1;
              return prev === 1;
            };
            this.set_adjusted_ptr = function(adjustedPtr) {
              HEAPU32[this.ptr + 16 >> 2] = adjustedPtr;
            };
            this.get_adjusted_ptr = function() {
              return HEAPU32[this.ptr + 16 >> 2];
            };
            this.get_exception_ptr = function() {
              var isPointer = ___cxa_is_pointer_type(this.get_type());
              if (isPointer) {
                return HEAPU32[this.excPtr >> 2];
              }
              var adjusted = this.get_adjusted_ptr();
              if (adjusted !== 0) return adjusted;
              return this.excPtr;
            };
          }
          var exceptionLast = 0;
          var uncaughtExceptionCount = 0;
          function ___cxa_throw(ptr, type, destructor) {
            var info = new ExceptionInfo(ptr);
            info.init(type, destructor);
            exceptionLast = ptr;
            uncaughtExceptionCount++;
            throw ptr;
          }
          var structRegistrations = {};
          function runDestructors(destructors) {
            while (destructors.length) {
              var ptr = destructors.pop();
              var del = destructors.pop();
              del(ptr);
            }
          }
          function simpleReadValueFromPointer(pointer) {
            return this["fromWireType"](HEAP32[pointer >> 2]);
          }
          var awaitingDependencies = {};
          var registeredTypes = {};
          var typeDependencies = {};
          var char_0 = 48;
          var char_9 = 57;
          function makeLegalFunctionName(name) {
            if (void 0 === name) {
              return "_unknown";
            }
            name = name.replace(/[^a-zA-Z0-9_]/g, "$");
            var f = name.charCodeAt(0);
            if (f >= char_0 && f <= char_9) {
              return "_" + name;
            }
            return name;
          }
          function createNamedFunction(name, body) {
            name = makeLegalFunctionName(name);
            return { [name]: function() {
              return body.apply(this, arguments);
            } }[name];
          }
          function extendError(baseErrorType, errorName) {
            var errorClass = createNamedFunction(errorName, function(message) {
              this.name = errorName;
              this.message = message;
              var stack = new Error(message).stack;
              if (stack !== void 0) {
                this.stack = this.toString() + "\n" + stack.replace(/^Error(:[^\n]*)?\n/, "");
              }
            });
            errorClass.prototype = Object.create(baseErrorType.prototype);
            errorClass.prototype.constructor = errorClass;
            errorClass.prototype.toString = function() {
              if (this.message === void 0) {
                return this.name;
              } else {
                return this.name + ": " + this.message;
              }
            };
            return errorClass;
          }
          var InternalError = void 0;
          function throwInternalError(message) {
            throw new InternalError(message);
          }
          function whenDependentTypesAreResolved(myTypes, dependentTypes, getTypeConverters) {
            myTypes.forEach(function(type) {
              typeDependencies[type] = dependentTypes;
            });
            function onComplete(typeConverters2) {
              var myTypeConverters = getTypeConverters(typeConverters2);
              if (myTypeConverters.length !== myTypes.length) {
                throwInternalError("Mismatched type converter count");
              }
              for (var i = 0; i < myTypes.length; ++i) {
                registerType(myTypes[i], myTypeConverters[i]);
              }
            }
            var typeConverters = new Array(dependentTypes.length);
            var unregisteredTypes = [];
            var registered = 0;
            dependentTypes.forEach((dt, i) => {
              if (registeredTypes.hasOwnProperty(dt)) {
                typeConverters[i] = registeredTypes[dt];
              } else {
                unregisteredTypes.push(dt);
                if (!awaitingDependencies.hasOwnProperty(dt)) {
                  awaitingDependencies[dt] = [];
                }
                awaitingDependencies[dt].push(() => {
                  typeConverters[i] = registeredTypes[dt];
                  ++registered;
                  if (registered === unregisteredTypes.length) {
                    onComplete(typeConverters);
                  }
                });
              }
            });
            if (0 === unregisteredTypes.length) {
              onComplete(typeConverters);
            }
          }
          function __embind_finalize_value_object(structType) {
            var reg = structRegistrations[structType];
            delete structRegistrations[structType];
            var rawConstructor = reg.rawConstructor;
            var rawDestructor = reg.rawDestructor;
            var fieldRecords = reg.fields;
            var fieldTypes = fieldRecords.map((field) => field.getterReturnType).concat(fieldRecords.map((field) => field.setterArgumentType));
            whenDependentTypesAreResolved([structType], fieldTypes, (fieldTypes2) => {
              var fields = {};
              fieldRecords.forEach((field, i) => {
                var fieldName = field.fieldName;
                var getterReturnType = fieldTypes2[i];
                var getter = field.getter;
                var getterContext = field.getterContext;
                var setterArgumentType = fieldTypes2[i + fieldRecords.length];
                var setter = field.setter;
                var setterContext = field.setterContext;
                fields[fieldName] = { read: (ptr) => {
                  return getterReturnType["fromWireType"](getter(getterContext, ptr));
                }, write: (ptr, o) => {
                  var destructors = [];
                  setter(setterContext, ptr, setterArgumentType["toWireType"](destructors, o));
                  runDestructors(destructors);
                } };
              });
              return [{ name: reg.name, "fromWireType": function(ptr) {
                var rv = {};
                for (var i in fields) {
                  rv[i] = fields[i].read(ptr);
                }
                rawDestructor(ptr);
                return rv;
              }, "toWireType": function(destructors, o) {
                for (var fieldName in fields) {
                  if (!(fieldName in o)) {
                    throw new TypeError('Missing field:  "' + fieldName + '"');
                  }
                }
                var ptr = rawConstructor();
                for (fieldName in fields) {
                  fields[fieldName].write(ptr, o[fieldName]);
                }
                if (destructors !== null) {
                  destructors.push(rawDestructor, ptr);
                }
                return ptr;
              }, "argPackAdvance": 8, "readValueFromPointer": simpleReadValueFromPointer, destructorFunction: rawDestructor }];
            });
          }
          function __embind_register_bigint(primitiveType, name, size, minRange, maxRange) {
          }
          function getShiftFromSize(size) {
            switch (size) {
              case 1:
                return 0;
              case 2:
                return 1;
              case 4:
                return 2;
              case 8:
                return 3;
              default:
                throw new TypeError("Unknown type size: " + size);
            }
          }
          function embind_init_charCodes() {
            var codes = new Array(256);
            for (var i = 0; i < 256; ++i) {
              codes[i] = String.fromCharCode(i);
            }
            embind_charCodes = codes;
          }
          var embind_charCodes = void 0;
          function readLatin1String(ptr) {
            var ret = "";
            var c = ptr;
            while (HEAPU8[c]) {
              ret += embind_charCodes[HEAPU8[c++]];
            }
            return ret;
          }
          var BindingError = void 0;
          function throwBindingError(message) {
            throw new BindingError(message);
          }
          function registerType(rawType, registeredInstance, options = {}) {
            if (!("argPackAdvance" in registeredInstance)) {
              throw new TypeError("registerType registeredInstance requires argPackAdvance");
            }
            var name = registeredInstance.name;
            if (!rawType) {
              throwBindingError('type "' + name + '" must have a positive integer typeid pointer');
            }
            if (registeredTypes.hasOwnProperty(rawType)) {
              if (options.ignoreDuplicateRegistrations) {
                return;
              } else {
                throwBindingError("Cannot register type '" + name + "' twice");
              }
            }
            registeredTypes[rawType] = registeredInstance;
            delete typeDependencies[rawType];
            if (awaitingDependencies.hasOwnProperty(rawType)) {
              var callbacks = awaitingDependencies[rawType];
              delete awaitingDependencies[rawType];
              callbacks.forEach((cb) => cb());
            }
          }
          function __embind_register_bool(rawType, name, size, trueValue, falseValue) {
            var shift = getShiftFromSize(size);
            name = readLatin1String(name);
            registerType(rawType, { name, "fromWireType": function(wt) {
              return !!wt;
            }, "toWireType": function(destructors, o) {
              return o ? trueValue : falseValue;
            }, "argPackAdvance": 8, "readValueFromPointer": function(pointer) {
              var heap;
              if (size === 1) {
                heap = HEAP8;
              } else if (size === 2) {
                heap = HEAP16;
              } else if (size === 4) {
                heap = HEAP32;
              } else {
                throw new TypeError("Unknown boolean type size: " + name);
              }
              return this["fromWireType"](heap[pointer >> shift]);
            }, destructorFunction: null });
          }
          var emval_free_list = [];
          var emval_handle_array = [{}, { value: void 0 }, { value: null }, { value: true }, { value: false }];
          function __emval_decref(handle2) {
            if (handle2 > 4 && 0 === --emval_handle_array[handle2].refcount) {
              emval_handle_array[handle2] = void 0;
              emval_free_list.push(handle2);
            }
          }
          function count_emval_handles() {
            var count = 0;
            for (var i = 5; i < emval_handle_array.length; ++i) {
              if (emval_handle_array[i] !== void 0) {
                ++count;
              }
            }
            return count;
          }
          function get_first_emval() {
            for (var i = 5; i < emval_handle_array.length; ++i) {
              if (emval_handle_array[i] !== void 0) {
                return emval_handle_array[i];
              }
            }
            return null;
          }
          function init_emval() {
            Module4["count_emval_handles"] = count_emval_handles;
            Module4["get_first_emval"] = get_first_emval;
          }
          var Emval = { toValue: (handle2) => {
            if (!handle2) {
              throwBindingError("Cannot use deleted val. handle = " + handle2);
            }
            return emval_handle_array[handle2].value;
          }, toHandle: (value) => {
            switch (value) {
              case void 0:
                return 1;
              case null:
                return 2;
              case true:
                return 3;
              case false:
                return 4;
              default: {
                var handle2 = emval_free_list.length ? emval_free_list.pop() : emval_handle_array.length;
                emval_handle_array[handle2] = { refcount: 1, value };
                return handle2;
              }
            }
          } };
          function __embind_register_emval(rawType, name) {
            name = readLatin1String(name);
            registerType(rawType, { name, "fromWireType": function(handle2) {
              var rv = Emval.toValue(handle2);
              __emval_decref(handle2);
              return rv;
            }, "toWireType": function(destructors, value) {
              return Emval.toHandle(value);
            }, "argPackAdvance": 8, "readValueFromPointer": simpleReadValueFromPointer, destructorFunction: null });
          }
          function ensureOverloadTable(proto, methodName, humanName) {
            if (void 0 === proto[methodName].overloadTable) {
              var prevFunc = proto[methodName];
              proto[methodName] = function() {
                if (!proto[methodName].overloadTable.hasOwnProperty(arguments.length)) {
                  throwBindingError("Function '" + humanName + "' called with an invalid number of arguments (" + arguments.length + ") - expects one of (" + proto[methodName].overloadTable + ")!");
                }
                return proto[methodName].overloadTable[arguments.length].apply(this, arguments);
              };
              proto[methodName].overloadTable = [];
              proto[methodName].overloadTable[prevFunc.argCount] = prevFunc;
            }
          }
          function exposePublicSymbol(name, value, numArguments) {
            if (Module4.hasOwnProperty(name)) {
              if (void 0 === numArguments || void 0 !== Module4[name].overloadTable && void 0 !== Module4[name].overloadTable[numArguments]) {
                throwBindingError("Cannot register public name '" + name + "' twice");
              }
              ensureOverloadTable(Module4, name, name);
              if (Module4.hasOwnProperty(numArguments)) {
                throwBindingError("Cannot register multiple overloads of a function with the same number of arguments (" + numArguments + ")!");
              }
              Module4[name].overloadTable[numArguments] = value;
            } else {
              Module4[name] = value;
              if (void 0 !== numArguments) {
                Module4[name].numArguments = numArguments;
              }
            }
          }
          function enumReadValueFromPointer(name, shift, signed) {
            switch (shift) {
              case 0:
                return function(pointer) {
                  var heap = signed ? HEAP8 : HEAPU8;
                  return this["fromWireType"](heap[pointer]);
                };
              case 1:
                return function(pointer) {
                  var heap = signed ? HEAP16 : HEAPU16;
                  return this["fromWireType"](heap[pointer >> 1]);
                };
              case 2:
                return function(pointer) {
                  var heap = signed ? HEAP32 : HEAPU32;
                  return this["fromWireType"](heap[pointer >> 2]);
                };
              default:
                throw new TypeError("Unknown integer type: " + name);
            }
          }
          function __embind_register_enum(rawType, name, size, isSigned) {
            var shift = getShiftFromSize(size);
            name = readLatin1String(name);
            function ctor() {
            }
            ctor.values = {};
            registerType(rawType, { name, constructor: ctor, "fromWireType": function(c) {
              return this.constructor.values[c];
            }, "toWireType": function(destructors, c) {
              return c.value;
            }, "argPackAdvance": 8, "readValueFromPointer": enumReadValueFromPointer(name, shift, isSigned), destructorFunction: null });
            exposePublicSymbol(name, ctor);
          }
          function getTypeName(type) {
            var ptr = ___getTypeName(type);
            var rv = readLatin1String(ptr);
            _free(ptr);
            return rv;
          }
          function requireRegisteredType(rawType, humanName) {
            var impl = registeredTypes[rawType];
            if (void 0 === impl) {
              throwBindingError(humanName + " has unknown type " + getTypeName(rawType));
            }
            return impl;
          }
          function __embind_register_enum_value(rawEnumType, name, enumValue) {
            var enumType = requireRegisteredType(rawEnumType, "enum");
            name = readLatin1String(name);
            var Enum = enumType.constructor;
            var Value = Object.create(enumType.constructor.prototype, { value: { value: enumValue }, constructor: { value: createNamedFunction(enumType.name + "_" + name, function() {
            }) } });
            Enum.values[enumValue] = Value;
            Enum[name] = Value;
          }
          function floatReadValueFromPointer(name, shift) {
            switch (shift) {
              case 2:
                return function(pointer) {
                  return this["fromWireType"](HEAPF32[pointer >> 2]);
                };
              case 3:
                return function(pointer) {
                  return this["fromWireType"](HEAPF64[pointer >> 3]);
                };
              default:
                throw new TypeError("Unknown float type: " + name);
            }
          }
          function __embind_register_float(rawType, name, size) {
            var shift = getShiftFromSize(size);
            name = readLatin1String(name);
            registerType(rawType, { name, "fromWireType": function(value) {
              return value;
            }, "toWireType": function(destructors, value) {
              return value;
            }, "argPackAdvance": 8, "readValueFromPointer": floatReadValueFromPointer(name, shift), destructorFunction: null });
          }
          function craftInvokerFunction(humanName, argTypes, classType, cppInvokerFunc, cppTargetFunc, isAsync) {
            var argCount = argTypes.length;
            if (argCount < 2) {
              throwBindingError("argTypes array size mismatch! Must at least get return value and 'this' types!");
            }
            var isClassMethodFunc = argTypes[1] !== null && classType !== null;
            var needsDestructorStack = false;
            for (var i = 1; i < argTypes.length; ++i) {
              if (argTypes[i] !== null && argTypes[i].destructorFunction === void 0) {
                needsDestructorStack = true;
                break;
              }
            }
            var returns = argTypes[0].name !== "void";
            var expectedArgCount = argCount - 2;
            var argsWired = new Array(expectedArgCount);
            var invokerFuncArgs = [];
            var destructors = [];
            return function() {
              if (arguments.length !== expectedArgCount) {
                throwBindingError("function " + humanName + " called with " + arguments.length + " arguments, expected " + expectedArgCount + " args!");
              }
              destructors.length = 0;
              var thisWired;
              invokerFuncArgs.length = isClassMethodFunc ? 2 : 1;
              invokerFuncArgs[0] = cppTargetFunc;
              if (isClassMethodFunc) {
                thisWired = argTypes[1]["toWireType"](destructors, this);
                invokerFuncArgs[1] = thisWired;
              }
              for (var i2 = 0; i2 < expectedArgCount; ++i2) {
                argsWired[i2] = argTypes[i2 + 2]["toWireType"](destructors, arguments[i2]);
                invokerFuncArgs.push(argsWired[i2]);
              }
              var rv = cppInvokerFunc.apply(null, invokerFuncArgs);
              function onDone(rv2) {
                if (needsDestructorStack) {
                  runDestructors(destructors);
                } else {
                  for (var i3 = isClassMethodFunc ? 1 : 2; i3 < argTypes.length; i3++) {
                    var param = i3 === 1 ? thisWired : argsWired[i3 - 2];
                    if (argTypes[i3].destructorFunction !== null) {
                      argTypes[i3].destructorFunction(param);
                    }
                  }
                }
                if (returns) {
                  return argTypes[0]["fromWireType"](rv2);
                }
              }
              return onDone(rv);
            };
          }
          function heap32VectorToArray(count, firstElement) {
            var array = [];
            for (var i = 0; i < count; i++) {
              array.push(HEAPU32[firstElement + i * 4 >> 2]);
            }
            return array;
          }
          function replacePublicSymbol(name, value, numArguments) {
            if (!Module4.hasOwnProperty(name)) {
              throwInternalError("Replacing nonexistant public symbol");
            }
            if (void 0 !== Module4[name].overloadTable && void 0 !== numArguments) {
              Module4[name].overloadTable[numArguments] = value;
            } else {
              Module4[name] = value;
              Module4[name].argCount = numArguments;
            }
          }
          function dynCallLegacy(sig, ptr, args) {
            var f = Module4["dynCall_" + sig];
            return args && args.length ? f.apply(null, [ptr].concat(args)) : f.call(null, ptr);
          }
          var wasmTableMirror = [];
          function getWasmTableEntry(funcPtr) {
            var func = wasmTableMirror[funcPtr];
            if (!func) {
              if (funcPtr >= wasmTableMirror.length) wasmTableMirror.length = funcPtr + 1;
              wasmTableMirror[funcPtr] = func = wasmTable.get(funcPtr);
            }
            return func;
          }
          function dynCall(sig, ptr, args) {
            if (sig.includes("j")) {
              return dynCallLegacy(sig, ptr, args);
            }
            var rtn = getWasmTableEntry(ptr).apply(null, args);
            return rtn;
          }
          function getDynCaller(sig, ptr) {
            var argCache = [];
            return function() {
              argCache.length = 0;
              Object.assign(argCache, arguments);
              return dynCall(sig, ptr, argCache);
            };
          }
          function embind__requireFunction(signature, rawFunction) {
            signature = readLatin1String(signature);
            function makeDynCaller() {
              if (signature.includes("j")) {
                return getDynCaller(signature, rawFunction);
              }
              return getWasmTableEntry(rawFunction);
            }
            var fp = makeDynCaller();
            if (typeof fp != "function") {
              throwBindingError("unknown function pointer with signature " + signature + ": " + rawFunction);
            }
            return fp;
          }
          var UnboundTypeError = void 0;
          function throwUnboundTypeError(message, types) {
            var unboundTypes = [];
            var seen = {};
            function visit(type) {
              if (seen[type]) {
                return;
              }
              if (registeredTypes[type]) {
                return;
              }
              if (typeDependencies[type]) {
                typeDependencies[type].forEach(visit);
                return;
              }
              unboundTypes.push(type);
              seen[type] = true;
            }
            types.forEach(visit);
            throw new UnboundTypeError(message + ": " + unboundTypes.map(getTypeName).join([", "]));
          }
          function __embind_register_function(name, argCount, rawArgTypesAddr, signature, rawInvoker, fn, isAsync) {
            var argTypes = heap32VectorToArray(argCount, rawArgTypesAddr);
            name = readLatin1String(name);
            rawInvoker = embind__requireFunction(signature, rawInvoker);
            exposePublicSymbol(name, function() {
              throwUnboundTypeError("Cannot call " + name + " due to unbound types", argTypes);
            }, argCount - 1);
            whenDependentTypesAreResolved([], argTypes, function(argTypes2) {
              var invokerArgsArray = [argTypes2[0], null].concat(argTypes2.slice(1));
              replacePublicSymbol(name, craftInvokerFunction(name, invokerArgsArray, null, rawInvoker, fn, isAsync), argCount - 1);
              return [];
            });
          }
          function integerReadValueFromPointer(name, shift, signed) {
            switch (shift) {
              case 0:
                return signed ? function readS8FromPointer(pointer) {
                  return HEAP8[pointer];
                } : function readU8FromPointer(pointer) {
                  return HEAPU8[pointer];
                };
              case 1:
                return signed ? function readS16FromPointer(pointer) {
                  return HEAP16[pointer >> 1];
                } : function readU16FromPointer(pointer) {
                  return HEAPU16[pointer >> 1];
                };
              case 2:
                return signed ? function readS32FromPointer(pointer) {
                  return HEAP32[pointer >> 2];
                } : function readU32FromPointer(pointer) {
                  return HEAPU32[pointer >> 2];
                };
              default:
                throw new TypeError("Unknown integer type: " + name);
            }
          }
          function __embind_register_integer(primitiveType, name, size, minRange, maxRange) {
            name = readLatin1String(name);
            if (maxRange === -1) {
              maxRange = 4294967295;
            }
            var shift = getShiftFromSize(size);
            var fromWireType = (value) => value;
            if (minRange === 0) {
              var bitshift = 32 - 8 * size;
              fromWireType = (value) => value << bitshift >>> bitshift;
            }
            var isUnsignedType = name.includes("unsigned");
            var checkAssertions = (value, toTypeName) => {
            };
            var toWireType;
            if (isUnsignedType) {
              toWireType = function(destructors, value) {
                checkAssertions(value, this.name);
                return value >>> 0;
              };
            } else {
              toWireType = function(destructors, value) {
                checkAssertions(value, this.name);
                return value;
              };
            }
            registerType(primitiveType, { name, "fromWireType": fromWireType, "toWireType": toWireType, "argPackAdvance": 8, "readValueFromPointer": integerReadValueFromPointer(name, shift, minRange !== 0), destructorFunction: null });
          }
          function __embind_register_memory_view(rawType, dataTypeIndex, name) {
            var typeMapping = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array];
            var TA = typeMapping[dataTypeIndex];
            function decodeMemoryView(handle2) {
              handle2 = handle2 >> 2;
              var heap = HEAPU32;
              var size = heap[handle2];
              var data = heap[handle2 + 1];
              return new TA(heap.buffer, data, size);
            }
            name = readLatin1String(name);
            registerType(rawType, { name, "fromWireType": decodeMemoryView, "argPackAdvance": 8, "readValueFromPointer": decodeMemoryView }, { ignoreDuplicateRegistrations: true });
          }
          function __embind_register_std_string(rawType, name) {
            name = readLatin1String(name);
            var stdStringIsUTF8 = name === "std::string";
            registerType(rawType, { name, "fromWireType": function(value) {
              var length = HEAPU32[value >> 2];
              var payload = value + 4;
              var str;
              if (stdStringIsUTF8) {
                var decodeStartPtr = payload;
                for (var i = 0; i <= length; ++i) {
                  var currentBytePtr = payload + i;
                  if (i == length || HEAPU8[currentBytePtr] == 0) {
                    var maxRead = currentBytePtr - decodeStartPtr;
                    var stringSegment = UTF8ToString(decodeStartPtr, maxRead);
                    if (str === void 0) {
                      str = stringSegment;
                    } else {
                      str += String.fromCharCode(0);
                      str += stringSegment;
                    }
                    decodeStartPtr = currentBytePtr + 1;
                  }
                }
              } else {
                var a = new Array(length);
                for (var i = 0; i < length; ++i) {
                  a[i] = String.fromCharCode(HEAPU8[payload + i]);
                }
                str = a.join("");
              }
              _free(value);
              return str;
            }, "toWireType": function(destructors, value) {
              if (value instanceof ArrayBuffer) {
                value = new Uint8Array(value);
              }
              var length;
              var valueIsOfTypeString = typeof value == "string";
              if (!(valueIsOfTypeString || value instanceof Uint8Array || value instanceof Uint8ClampedArray || value instanceof Int8Array)) {
                throwBindingError("Cannot pass non-string to std::string");
              }
              if (stdStringIsUTF8 && valueIsOfTypeString) {
                length = lengthBytesUTF8(value);
              } else {
                length = value.length;
              }
              var base = _malloc(4 + length + 1);
              var ptr = base + 4;
              HEAPU32[base >> 2] = length;
              if (stdStringIsUTF8 && valueIsOfTypeString) {
                stringToUTF8(value, ptr, length + 1);
              } else {
                if (valueIsOfTypeString) {
                  for (var i = 0; i < length; ++i) {
                    var charCode = value.charCodeAt(i);
                    if (charCode > 255) {
                      _free(ptr);
                      throwBindingError("String has UTF-16 code units that do not fit in 8 bits");
                    }
                    HEAPU8[ptr + i] = charCode;
                  }
                } else {
                  for (var i = 0; i < length; ++i) {
                    HEAPU8[ptr + i] = value[i];
                  }
                }
              }
              if (destructors !== null) {
                destructors.push(_free, base);
              }
              return base;
            }, "argPackAdvance": 8, "readValueFromPointer": simpleReadValueFromPointer, destructorFunction: function(ptr) {
              _free(ptr);
            } });
          }
          function UTF16ToString(ptr, maxBytesToRead) {
            var str = "";
            for (var i = 0; !(i >= maxBytesToRead / 2); ++i) {
              var codeUnit = HEAP16[ptr + i * 2 >> 1];
              if (codeUnit == 0) break;
              str += String.fromCharCode(codeUnit);
            }
            return str;
          }
          function stringToUTF16(str, outPtr, maxBytesToWrite) {
            if (maxBytesToWrite === void 0) {
              maxBytesToWrite = 2147483647;
            }
            if (maxBytesToWrite < 2) return 0;
            maxBytesToWrite -= 2;
            var startPtr = outPtr;
            var numCharsToWrite = maxBytesToWrite < str.length * 2 ? maxBytesToWrite / 2 : str.length;
            for (var i = 0; i < numCharsToWrite; ++i) {
              var codeUnit = str.charCodeAt(i);
              HEAP16[outPtr >> 1] = codeUnit;
              outPtr += 2;
            }
            HEAP16[outPtr >> 1] = 0;
            return outPtr - startPtr;
          }
          function lengthBytesUTF16(str) {
            return str.length * 2;
          }
          function UTF32ToString(ptr, maxBytesToRead) {
            var i = 0;
            var str = "";
            while (!(i >= maxBytesToRead / 4)) {
              var utf32 = HEAP32[ptr + i * 4 >> 2];
              if (utf32 == 0) break;
              ++i;
              if (utf32 >= 65536) {
                var ch = utf32 - 65536;
                str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
              } else {
                str += String.fromCharCode(utf32);
              }
            }
            return str;
          }
          function stringToUTF32(str, outPtr, maxBytesToWrite) {
            if (maxBytesToWrite === void 0) {
              maxBytesToWrite = 2147483647;
            }
            if (maxBytesToWrite < 4) return 0;
            var startPtr = outPtr;
            var endPtr = startPtr + maxBytesToWrite - 4;
            for (var i = 0; i < str.length; ++i) {
              var codeUnit = str.charCodeAt(i);
              if (codeUnit >= 55296 && codeUnit <= 57343) {
                var trailSurrogate = str.charCodeAt(++i);
                codeUnit = 65536 + ((codeUnit & 1023) << 10) | trailSurrogate & 1023;
              }
              HEAP32[outPtr >> 2] = codeUnit;
              outPtr += 4;
              if (outPtr + 4 > endPtr) break;
            }
            HEAP32[outPtr >> 2] = 0;
            return outPtr - startPtr;
          }
          function lengthBytesUTF32(str) {
            var len = 0;
            for (var i = 0; i < str.length; ++i) {
              var codeUnit = str.charCodeAt(i);
              if (codeUnit >= 55296 && codeUnit <= 57343) ++i;
              len += 4;
            }
            return len;
          }
          function __embind_register_std_wstring(rawType, charSize, name) {
            name = readLatin1String(name);
            var decodeString, encodeString, getHeap, lengthBytesUTF, shift;
            if (charSize === 2) {
              decodeString = UTF16ToString;
              encodeString = stringToUTF16;
              lengthBytesUTF = lengthBytesUTF16;
              getHeap = () => HEAPU16;
              shift = 1;
            } else if (charSize === 4) {
              decodeString = UTF32ToString;
              encodeString = stringToUTF32;
              lengthBytesUTF = lengthBytesUTF32;
              getHeap = () => HEAPU32;
              shift = 2;
            }
            registerType(rawType, { name, "fromWireType": function(value) {
              var length = HEAPU32[value >> 2];
              var HEAP = getHeap();
              var str;
              var decodeStartPtr = value + 4;
              for (var i = 0; i <= length; ++i) {
                var currentBytePtr = value + 4 + i * charSize;
                if (i == length || HEAP[currentBytePtr >> shift] == 0) {
                  var maxReadBytes = currentBytePtr - decodeStartPtr;
                  var stringSegment = decodeString(decodeStartPtr, maxReadBytes);
                  if (str === void 0) {
                    str = stringSegment;
                  } else {
                    str += String.fromCharCode(0);
                    str += stringSegment;
                  }
                  decodeStartPtr = currentBytePtr + charSize;
                }
              }
              _free(value);
              return str;
            }, "toWireType": function(destructors, value) {
              if (!(typeof value == "string")) {
                throwBindingError("Cannot pass non-string to C++ string type " + name);
              }
              var length = lengthBytesUTF(value);
              var ptr = _malloc(4 + length + charSize);
              HEAPU32[ptr >> 2] = length >> shift;
              encodeString(value, ptr + 4, length + charSize);
              if (destructors !== null) {
                destructors.push(_free, ptr);
              }
              return ptr;
            }, "argPackAdvance": 8, "readValueFromPointer": simpleReadValueFromPointer, destructorFunction: function(ptr) {
              _free(ptr);
            } });
          }
          function __embind_register_value_object(rawType, name, constructorSignature, rawConstructor, destructorSignature, rawDestructor) {
            structRegistrations[rawType] = { name: readLatin1String(name), rawConstructor: embind__requireFunction(constructorSignature, rawConstructor), rawDestructor: embind__requireFunction(destructorSignature, rawDestructor), fields: [] };
          }
          function __embind_register_value_object_field(structType, fieldName, getterReturnType, getterSignature, getter, getterContext, setterArgumentType, setterSignature, setter, setterContext) {
            structRegistrations[structType].fields.push({ fieldName: readLatin1String(fieldName), getterReturnType, getter: embind__requireFunction(getterSignature, getter), getterContext, setterArgumentType, setter: embind__requireFunction(setterSignature, setter), setterContext });
          }
          function __embind_register_void(rawType, name) {
            name = readLatin1String(name);
            registerType(rawType, { isVoid: true, name, "argPackAdvance": 0, "fromWireType": function() {
              return void 0;
            }, "toWireType": function(destructors, o) {
              return void 0;
            } });
          }
          var emval_symbols = {};
          function getStringOrSymbol(address) {
            var symbol = emval_symbols[address];
            if (symbol === void 0) {
              return readLatin1String(address);
            }
            return symbol;
          }
          function emval_get_global() {
            if (typeof globalThis == "object") {
              return globalThis;
            }
            function testGlobal(obj) {
              obj["$$$embind_global$$$"] = obj;
              var success = typeof $$$embind_global$$$ == "object" && obj["$$$embind_global$$$"] == obj;
              if (!success) {
                delete obj["$$$embind_global$$$"];
              }
              return success;
            }
            if (typeof $$$embind_global$$$ == "object") {
              return $$$embind_global$$$;
            }
            if (typeof global == "object" && testGlobal(global)) {
              $$$embind_global$$$ = global;
            } else if (typeof self == "object" && testGlobal(self)) {
              $$$embind_global$$$ = self;
            }
            if (typeof $$$embind_global$$$ == "object") {
              return $$$embind_global$$$;
            }
            throw Error("unable to get global object.");
          }
          function __emval_get_global(name) {
            if (name === 0) {
              return Emval.toHandle(emval_get_global());
            } else {
              name = getStringOrSymbol(name);
              return Emval.toHandle(emval_get_global()[name]);
            }
          }
          function __emval_incref(handle2) {
            if (handle2 > 4) {
              emval_handle_array[handle2].refcount += 1;
            }
          }
          function craftEmvalAllocator(argCount) {
            var argsList = new Array(argCount + 1);
            return function(constructor, argTypes, args) {
              argsList[0] = constructor;
              for (var i = 0; i < argCount; ++i) {
                var argType = requireRegisteredType(HEAPU32[argTypes + i * 4 >> 2], "parameter " + i);
                argsList[i + 1] = argType["readValueFromPointer"](args);
                args += argType["argPackAdvance"];
              }
              var obj = new (constructor.bind.apply(constructor, argsList))();
              return Emval.toHandle(obj);
            };
          }
          var emval_newers = {};
          function __emval_new(handle2, argCount, argTypes, args) {
            handle2 = Emval.toValue(handle2);
            var newer = emval_newers[argCount];
            if (!newer) {
              newer = craftEmvalAllocator(argCount);
              emval_newers[argCount] = newer;
            }
            return newer(handle2, argTypes, args);
          }
          function _abort() {
            abort("");
          }
          function _emscripten_memcpy_big(dest, src, num) {
            HEAPU8.copyWithin(dest, src, src + num);
          }
          function getHeapMax() {
            return 2147483648;
          }
          function emscripten_realloc_buffer(size) {
            var b = wasmMemory.buffer;
            try {
              wasmMemory.grow(size - b.byteLength + 65535 >>> 16);
              updateMemoryViews();
              return 1;
            } catch (e) {
            }
          }
          function _emscripten_resize_heap(requestedSize) {
            var oldSize = HEAPU8.length;
            requestedSize = requestedSize >>> 0;
            var maxHeapSize = getHeapMax();
            if (requestedSize > maxHeapSize) {
              return false;
            }
            let alignUp = (x, multiple) => x + (multiple - x % multiple) % multiple;
            for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
              var overGrownHeapSize = oldSize * (1 + 0.2 / cutDown);
              overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 100663296);
              var newSize = Math.min(maxHeapSize, alignUp(Math.max(requestedSize, overGrownHeapSize), 65536));
              var replacement = emscripten_realloc_buffer(newSize);
              if (replacement) {
                return true;
              }
            }
            return false;
          }
          InternalError = Module4["InternalError"] = extendError(Error, "InternalError");
          embind_init_charCodes();
          BindingError = Module4["BindingError"] = extendError(Error, "BindingError");
          init_emval();
          UnboundTypeError = Module4["UnboundTypeError"] = extendError(Error, "UnboundTypeError");
          var wasmImports = { "k": ___cxa_throw, "m": __embind_finalize_value_object, "o": __embind_register_bigint, "t": __embind_register_bool, "s": __embind_register_emval, "q": __embind_register_enum, "d": __embind_register_enum_value, "h": __embind_register_float, "f": __embind_register_function, "c": __embind_register_integer, "b": __embind_register_memory_view, "i": __embind_register_std_string, "e": __embind_register_std_wstring, "n": __embind_register_value_object, "a": __embind_register_value_object_field, "u": __embind_register_void, "j": __emval_decref, "w": __emval_get_global, "l": __emval_incref, "v": __emval_new, "g": _abort, "r": _emscripten_memcpy_big, "p": _emscripten_resize_heap };
          var asm = createWasm();
          var ___wasm_call_ctors = function() {
            return (___wasm_call_ctors = Module4["asm"]["y"]).apply(null, arguments);
          };
          var _malloc = function() {
            return (_malloc = Module4["asm"]["z"]).apply(null, arguments);
          };
          var _free = function() {
            return (_free = Module4["asm"]["A"]).apply(null, arguments);
          };
          var ___getTypeName = Module4["___getTypeName"] = function() {
            return (___getTypeName = Module4["___getTypeName"] = Module4["asm"]["B"]).apply(null, arguments);
          };
          var __embind_initialize_bindings = Module4["__embind_initialize_bindings"] = function() {
            return (__embind_initialize_bindings = Module4["__embind_initialize_bindings"] = Module4["asm"]["C"]).apply(null, arguments);
          };
          var ___errno_location = function() {
            return (___errno_location = Module4["asm"]["__errno_location"]).apply(null, arguments);
          };
          var ___cxa_is_pointer_type = function() {
            return (___cxa_is_pointer_type = Module4["asm"]["E"]).apply(null, arguments);
          };
          var calledRun;
          dependenciesFulfilled = function runCaller() {
            if (!calledRun) run();
            if (!calledRun) dependenciesFulfilled = runCaller;
          };
          function run() {
            if (runDependencies > 0) {
              return;
            }
            preRun();
            if (runDependencies > 0) {
              return;
            }
            function doRun() {
              if (calledRun) return;
              calledRun = true;
              Module4["calledRun"] = true;
              if (ABORT) return;
              initRuntime();
              readyPromiseResolve(Module4);
              if (Module4["onRuntimeInitialized"]) Module4["onRuntimeInitialized"]();
              postRun();
            }
            if (Module4["setStatus"]) {
              Module4["setStatus"]("Running...");
              setTimeout(function() {
                setTimeout(function() {
                  Module4["setStatus"]("");
                }, 1);
                doRun();
              }, 1);
            } else {
              doRun();
            }
          }
          if (Module4["preInit"]) {
            if (typeof Module4["preInit"] == "function") Module4["preInit"] = [Module4["preInit"]];
            while (Module4["preInit"].length > 0) {
              Module4["preInit"].pop()();
            }
          }
          run();
          return Module4.ready;
        });
      })();
      webp_enc_default = Module3;
    }
  });

  // src/sniff.js
  var SUPPORTED_FORMATS = ["png", "jpeg", "webp"];
  var MIME_BY_FORMAT = {
    png: "image/png",
    jpeg: "image/jpeg",
    webp: "image/webp"
  };
  function toU8(bytes) {
    if (bytes instanceof Uint8Array) return bytes;
    if (bytes instanceof ArrayBuffer) return new Uint8Array(bytes);
    if (bytes && bytes.buffer instanceof ArrayBuffer) return new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    return new Uint8Array(0);
  }
  function sniffFormat(bytes) {
    const u8 = toU8(bytes);
    if (u8.length >= 8 && u8[0] === 137 && u8[1] === 80 && u8[2] === 78 && u8[3] === 71 && u8[4] === 13 && u8[5] === 10 && u8[6] === 26 && u8[7] === 10) return "png";
    if (u8.length >= 3 && u8[0] === 255 && u8[1] === 216 && u8[2] === 255) return "jpeg";
    if (u8.length >= 12 && u8[0] === 82 && u8[1] === 73 && u8[2] === 70 && u8[3] === 70 && u8[8] === 87 && u8[9] === 69 && u8[10] === 66 && u8[11] === 80) return "webp";
    if (u8.length >= 6 && u8[0] === 71 && u8[1] === 73 && u8[2] === 70 && u8[3] === 56 && (u8[4] === 55 || u8[4] === 57) && u8[5] === 97) return "gif";
    return "unknown";
  }
  function hasPngChunk(u8, type) {
    let off = 8;
    const typeBytes = [type.charCodeAt(0), type.charCodeAt(1), type.charCodeAt(2), type.charCodeAt(3)];
    while (off + 8 <= u8.length) {
      const len = (u8[off] << 24 | u8[off + 1] << 16 | u8[off + 2] << 8 | u8[off + 3]) >>> 0;
      const isTarget = u8[off + 4] === typeBytes[0] && u8[off + 5] === typeBytes[1] && u8[off + 6] === typeBytes[2] && u8[off + 7] === typeBytes[3];
      if (isTarget) return true;
      if (u8[off + 4] === 73 && u8[off + 5] === 68 && u8[off + 6] === 65 && u8[off + 7] === 84) return false;
      if (len > u8.length) return false;
      off += 12 + len;
    }
    return false;
  }
  function hasWebpChunk(u8, fourcc) {
    let off = 12;
    const c = [fourcc.charCodeAt(0), fourcc.charCodeAt(1), fourcc.charCodeAt(2), fourcc.charCodeAt(3)];
    while (off + 8 <= u8.length) {
      const size = (u8[off + 4] | u8[off + 5] << 8 | u8[off + 6] << 16 | u8[off + 7] << 24) >>> 0;
      if (u8[off] === c[0] && u8[off + 1] === c[1] && u8[off + 2] === c[2] && u8[off + 3] === c[3]) return true;
      off += 8 + size + size % 2;
    }
    return false;
  }
  function pngHeaderInfo(bytes) {
    const u8 = toU8(bytes);
    if (sniffFormat(u8) !== "png") return null;
    if (u8.length < 26 || u8[12] !== 73 || u8[13] !== 72 || u8[14] !== 68 || u8[15] !== 82) return null;
    const colorType = u8[25];
    return { colorType, hasAlphaChannel: colorType === 4 || colorType === 6 };
  }
  function isAnimated(bytes, format) {
    const u8 = toU8(bytes);
    const fmt = format || sniffFormat(u8);
    if (fmt === "png") return hasPngChunk(u8, "acTL");
    if (fmt === "webp") return hasWebpChunk(u8, "ANIM");
    if (fmt === "gif") return u8.length >= 6;
    return false;
  }

  // src/meta.js
  var PNG_SIG = [137, 80, 78, 71, 13, 10, 26, 10];
  function u32be(u8, i) {
    return (u8[i] << 24 | u8[i + 1] << 16 | u8[i + 2] << 8 | u8[i + 3]) >>> 0;
  }
  function chunkType(u8, i) {
    return String.fromCharCode(u8[i], u8[i + 1], u8[i + 2], u8[i + 3]);
  }
  async function inflateDeflate(bytes) {
    if (typeof DecompressionStream !== "function") return null;
    try {
      const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate"));
      const buf = await new Response(stream).arrayBuffer();
      return new Uint8Array(buf);
    } catch (_) {
      return null;
    }
  }
  function utf8Decode(bytes) {
    try {
      return new TextDecoder("utf-8", { fatal: false }).decode(bytes);
    } catch (_) {
      return "";
    }
  }
  async function readPngTextChunks(bytes) {
    const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    if (u8.length < 16) return [];
    for (let i = 0; i < 8; i++) if (u8[i] !== PNG_SIG[i]) return [];
    const out = [];
    let off = 8;
    for (let guard = 0; guard < 4096 && off + 8 <= u8.length; guard++) {
      const len = u32be(u8, off);
      const type = chunkType(u8, off + 4);
      const start = off + 8;
      const end = start + len;
      if (end > u8.length) break;
      if (type === "IEND") break;
      if (type === "tEXt" || type === "zTXt" || type === "iTXt") {
        const data = u8.subarray(start, end);
        let nul = -1;
        for (let i = 0; i < data.length && i < 80; i++) {
          if (data[i] === 0) {
            nul = i;
            break;
          }
        }
        if (nul > 0) {
          const keyword = utf8Decode(data.subarray(0, nul));
          let text = null;
          try {
            if (type === "tEXt") {
              text = utf8Decode(data.subarray(nul + 1));
            } else if (type === "zTXt") {
              const raw = await inflateDeflate(data.subarray(nul + 2));
              text = raw ? utf8Decode(raw) : null;
            } else {
              const flag = data[nul + 1];
              let p = nul + 3;
              for (let k = 0; k < 2 && p < data.length; k++) {
                while (p < data.length && data[p] !== 0) p++;
                p++;
              }
              const body = data.subarray(p);
              if (flag === 1) {
                const raw = await inflateDeflate(body);
                text = raw ? utf8Decode(raw) : null;
              } else {
                text = utf8Decode(body);
              }
            }
          } catch (_) {
            text = null;
          }
          if (text != null) out.push({ keyword, text, chunk: type });
        }
      }
      off = end + 4;
    }
    return out;
  }
  var TYPE_ASCII = 2;
  var TYPE_UNDEFINED = 7;
  function asciiBytes(str) {
    const s = String(str == null ? "" : str);
    const out = new Uint8Array(s.length + 1);
    for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i) & 255;
    out[s.length] = 0;
    return out;
  }
  function allAscii(str) {
    const s = String(str);
    for (let i = 0; i < s.length; i++) if (s.charCodeAt(i) > 126) return false;
    return true;
  }
  function userCommentBytes(text) {
    const s = String(text == null ? "" : text);
    if (allAscii(s)) {
      const body = asciiBytes(s);
      const out2 = new Uint8Array(8 + body.length);
      const tag2 = "ASCII";
      for (let i = 0; i < tag2.length; i++) out2[i] = tag2.charCodeAt(i);
      out2.set(body, 8);
      return out2;
    }
    const out = new Uint8Array(8 + s.length * 2);
    const tag = "UNICODE";
    for (let i = 0; i < tag.length; i++) out[i] = tag.charCodeAt(i);
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      out[8 + i * 2] = c & 255;
      out[8 + i * 2 + 1] = c >> 8 & 255;
    }
    return out;
  }
  function buildExifSegment(fields) {
    const entries = [];
    const pushEntry = (tag, type, data) => {
      const count = type === TYPE_ASCII ? data.length : data.length;
      entries.push({ tag, type, count, data });
    };
    if (fields.description) pushEntry(270, TYPE_ASCII, asciiBytes(fields.description));
    if (fields.software) pushEntry(305, TYPE_ASCII, asciiBytes(fields.software));
    if (fields.userComment != null) pushEntry(37510, TYPE_UNDEFINED, userCommentBytes(fields.userComment));
    if (!entries.length) return null;
    const ifdSize = 2 + entries.length * 12 + 4;
    const tiffHeader = 8;
    let dataCursor = tiffHeader + ifdSize;
    const blobs = [];
    for (const e of entries) {
      if (e.data.length > 4) {
        if (dataCursor & 1) dataCursor++;
        e.offset = dataCursor;
        blobs.push(e.data);
        dataCursor += e.data.length;
      } else {
        e.offset = 0;
      }
    }
    const tiff = new Uint8Array(dataCursor);
    tiff[0] = 73;
    tiff[1] = 73;
    tiff[2] = 42;
    tiff[3] = 0;
    tiff[4] = 8;
    tiff[5] = 0;
    tiff[6] = 0;
    tiff[7] = 0;
    tiff[8] = entries.length & 255;
    tiff[9] = entries.length >> 8 & 255;
    let p = 10;
    for (const e of entries) {
      tiff[p] = e.tag & 255;
      tiff[p + 1] = e.tag >> 8 & 255;
      tiff[p + 2] = e.type & 255;
      tiff[p + 3] = e.type >> 8 & 255;
      tiff[p + 4] = e.count & 255;
      tiff[p + 5] = e.count >> 8 & 255;
      tiff[p + 6] = 0;
      tiff[p + 7] = 0;
      if (e.data.length > 4) {
        tiff[p + 8] = e.offset & 255;
        tiff[p + 9] = e.offset >> 8 & 255;
        tiff[p + 10] = 0;
        tiff[p + 11] = 0;
      } else {
        for (let i = 0; i < 4; i++) tiff[p + 8 + i] = i < e.data.length ? e.data[i] : 0;
      }
      p += 12;
    }
    for (let i = 0; i < 4; i++) tiff[p + i] = 0;
    for (const b of blobs) {
      const e = entries.find((x) => x.offset && x.data === b);
      if (e) tiff.set(b, e.offset);
    }
    const payloadLen = 6 + tiff.length;
    const seg = new Uint8Array(2 + 2 + payloadLen);
    seg[0] = 255;
    seg[1] = 225;
    const len = payloadLen + 2;
    seg[2] = len >> 8 & 255;
    seg[3] = len & 255;
    seg[4] = 69;
    seg[5] = 120;
    seg[6] = 105;
    seg[7] = 102;
    seg[8] = 0;
    seg[9] = 0;
    seg.set(tiff, 10);
    return seg;
  }
  function extractJpegMetadataSegments(bytes) {
    const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    const out = [];
    if (u8.length < 4 || u8[0] !== 255 || u8[1] !== 216) return out;
    let i = 2;
    for (let guard = 0; guard < 64 && i + 4 <= u8.length; guard++) {
      if (u8[i] !== 255) break;
      const marker = u8[i + 1];
      if (marker === 218) break;
      if (marker === 217) break;
      const len = u8[i + 2] << 8 | u8[i + 3];
      if (len < 2 || i + 2 + len > u8.length) break;
      const isApp = marker >= 225 && marker <= 239;
      if (isApp || marker === 254) out.push(u8.slice(i, i + 2 + len));
      i += 2 + len;
    }
    return out;
  }
  function injectJpegSegments(jpegBytes, segments) {
    const u8 = jpegBytes instanceof Uint8Array ? jpegBytes : new Uint8Array(jpegBytes);
    if (!segments || !segments.length) return u8;
    if (u8.length < 4 || u8[0] !== 255 || u8[1] !== 216) return u8;
    let head = 2;
    if (u8[head] === 255 && u8[head + 1] === 224) {
      const len = u8[head + 2] << 8 | u8[head + 3];
      if (len >= 2 && head + 2 + len <= u8.length) head += 2 + len;
    }
    let extra = 0;
    for (const s of segments) extra += s.length;
    const out = new Uint8Array(u8.length + extra);
    out.set(u8.subarray(0, head), 0);
    let p = head;
    for (const s of segments) {
      out.set(s, p);
      p += s.length;
    }
    out.set(u8.subarray(head), p);
    return out;
  }
  async function buildPngMetadataSegments(pngBytes, software) {
    const chunks = await readPngTextChunks(pngBytes);
    if (!chunks.length) return { segments: [], fields: [] };
    const map = {};
    for (const c of chunks) map[String(c.keyword)] = c.text;
    const fields = Object.keys(map);
    const comment = map.Comment || map.comment || "";
    const parts = [];
    if (map.Description) parts.push(String(map.Description));
    if (comment) parts.push(String(comment));
    const userComment = comment || parts.join("\n") || "";
    let head = map.Description || "";
    if (!head && comment) {
      try {
        const obj = JSON.parse(comment);
        head = String(obj && (obj.prompt || obj.description) || "");
      } catch (_) {
        head = "";
      }
      if (!head) head = comment.slice(0, 400);
    }
    const description = (head || map.Title || "").replace(/[^\x20-\x7e]/g, " ").slice(0, 1e3);
    const seg = buildExifSegment({
      description: description || void 0,
      software: software || "st-chatu8-compress",
      userComment: userComment || void 0
    });
    return { segments: seg ? [seg] : [], fields };
  }

  // node_modules/@jsquash/jpeg/codec/enc/mozjpeg_enc.js
  var Module = /* @__PURE__ */ (() => {
    var _scriptDir = "about:blank";
    return (function(moduleArg = {}) {
      var Module4 = moduleArg;
      var readyPromiseResolve, readyPromiseReject;
      var readyPromise = new Promise((resolve, reject) => {
        readyPromiseResolve = resolve;
        readyPromiseReject = reject;
      });
      const isServiceWorker2 = globalThis.ServiceWorkerGlobalScope !== void 0;
      const isRunningInCloudFlareWorkers2 = isServiceWorker2 && typeof self !== "undefined" && globalThis.caches && globalThis.caches.default !== void 0;
      const isRunningInNode2 = typeof process === "object" && process.release && process.release.name === "node";
      if (isRunningInCloudFlareWorkers2 || isRunningInNode2) {
        if (!globalThis.ImageData) {
          globalThis.ImageData = class ImageData {
            constructor(data, width, height) {
              this.data = data;
              this.width = width;
              this.height = height;
            }
          };
        }
        if (false) {
          import_meta.url = "https://localhost";
        }
        if (typeof self !== "undefined" && self.location === void 0) {
          self.location = { href: "" };
        }
      }
      var moduleOverrides = Object.assign({}, Module4);
      var arguments_ = [];
      var thisProgram = "./this.program";
      var quit_ = (status2, toThrow) => {
        throw toThrow;
      };
      var ENVIRONMENT_IS_WEB = typeof window == "object";
      var ENVIRONMENT_IS_WORKER = typeof importScripts == "function";
      var ENVIRONMENT_IS_NODE = typeof process == "object" && typeof process.versions == "object" && typeof process.versions.node == "string";
      var scriptDirectory = "";
      function locateFile(path) {
        if (Module4["locateFile"]) {
          return Module4["locateFile"](path, scriptDirectory);
        }
        return scriptDirectory + path;
      }
      var read_, readAsync, readBinary;
      if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
        if (ENVIRONMENT_IS_WORKER) {
          scriptDirectory = self.location.href;
        } else if (typeof document != "undefined" && document.currentScript) {
          scriptDirectory = document.currentScript.src;
        }
        if (_scriptDir) {
          scriptDirectory = _scriptDir;
        }
        if (scriptDirectory.startsWith("blob:")) {
          scriptDirectory = "";
        } else {
          scriptDirectory = scriptDirectory.substr(0, scriptDirectory.replace(/[?#].*/, "").lastIndexOf("/") + 1);
        }
        {
          read_ = (url) => {
            var xhr = new XMLHttpRequest();
            xhr.open("GET", url, false);
            xhr.send(null);
            return xhr.responseText;
          };
          if (ENVIRONMENT_IS_WORKER) {
            readBinary = (url) => {
              var xhr = new XMLHttpRequest();
              xhr.open("GET", url, false);
              xhr.responseType = "arraybuffer";
              xhr.send(null);
              return new Uint8Array(xhr.response);
            };
          }
          readAsync = (url, onload, onerror) => {
            var xhr = new XMLHttpRequest();
            xhr.open("GET", url, true);
            xhr.responseType = "arraybuffer";
            xhr.onload = () => {
              if (xhr.status == 200 || xhr.status == 0 && xhr.response) {
                onload(xhr.response);
                return;
              }
              onerror();
            };
            xhr.onerror = onerror;
            xhr.send(null);
          };
        }
      } else {
      }
      var out = Module4["print"] || console.log.bind(console);
      var err = Module4["printErr"] || console.error.bind(console);
      Object.assign(Module4, moduleOverrides);
      moduleOverrides = null;
      if (Module4["arguments"]) arguments_ = Module4["arguments"];
      if (Module4["thisProgram"]) thisProgram = Module4["thisProgram"];
      if (Module4["quit"]) quit_ = Module4["quit"];
      var wasmBinary;
      if (Module4["wasmBinary"]) wasmBinary = Module4["wasmBinary"];
      var wasmMemory;
      var ABORT = false;
      var EXITSTATUS;
      var HEAP8, HEAPU8, HEAP16, HEAPU16, HEAP32, HEAPU32, HEAPF32, HEAPF64;
      function updateMemoryViews() {
        var b = wasmMemory.buffer;
        Module4["HEAP8"] = HEAP8 = new Int8Array(b);
        Module4["HEAP16"] = HEAP16 = new Int16Array(b);
        Module4["HEAPU8"] = HEAPU8 = new Uint8Array(b);
        Module4["HEAPU16"] = HEAPU16 = new Uint16Array(b);
        Module4["HEAP32"] = HEAP32 = new Int32Array(b);
        Module4["HEAPU32"] = HEAPU32 = new Uint32Array(b);
        Module4["HEAPF32"] = HEAPF32 = new Float32Array(b);
        Module4["HEAPF64"] = HEAPF64 = new Float64Array(b);
      }
      var __ATPRERUN__ = [];
      var __ATINIT__ = [];
      var __ATPOSTRUN__ = [];
      var runtimeInitialized = false;
      function preRun() {
        if (Module4["preRun"]) {
          if (typeof Module4["preRun"] == "function") Module4["preRun"] = [Module4["preRun"]];
          while (Module4["preRun"].length) {
            addOnPreRun(Module4["preRun"].shift());
          }
        }
        callRuntimeCallbacks(__ATPRERUN__);
      }
      function initRuntime() {
        runtimeInitialized = true;
        callRuntimeCallbacks(__ATINIT__);
      }
      function postRun() {
        if (Module4["postRun"]) {
          if (typeof Module4["postRun"] == "function") Module4["postRun"] = [Module4["postRun"]];
          while (Module4["postRun"].length) {
            addOnPostRun(Module4["postRun"].shift());
          }
        }
        callRuntimeCallbacks(__ATPOSTRUN__);
      }
      function addOnPreRun(cb) {
        __ATPRERUN__.unshift(cb);
      }
      function addOnInit(cb) {
        __ATINIT__.unshift(cb);
      }
      function addOnPostRun(cb) {
        __ATPOSTRUN__.unshift(cb);
      }
      var runDependencies = 0;
      var runDependencyWatcher = null;
      var dependenciesFulfilled = null;
      function addRunDependency(id) {
        runDependencies++;
        Module4["monitorRunDependencies"]?.(runDependencies);
      }
      function removeRunDependency(id) {
        runDependencies--;
        Module4["monitorRunDependencies"]?.(runDependencies);
        if (runDependencies == 0) {
          if (runDependencyWatcher !== null) {
            clearInterval(runDependencyWatcher);
            runDependencyWatcher = null;
          }
          if (dependenciesFulfilled) {
            var callback = dependenciesFulfilled;
            dependenciesFulfilled = null;
            callback();
          }
        }
      }
      function abort(what) {
        Module4["onAbort"]?.(what);
        what = "Aborted(" + what + ")";
        err(what);
        ABORT = true;
        EXITSTATUS = 1;
        what += ". Build with -sASSERTIONS for more info.";
        var e = new WebAssembly.RuntimeError(what);
        readyPromiseReject(e);
        throw e;
      }
      var dataURIPrefix = "data:application/octet-stream;base64,";
      var isDataURI = (filename) => filename.startsWith(dataURIPrefix);
      var wasmBinaryFile;
      if (Module4["locateFile"]) {
        wasmBinaryFile = "mozjpeg_enc.wasm";
        if (!isDataURI(wasmBinaryFile)) {
          wasmBinaryFile = locateFile(wasmBinaryFile);
        }
      } else {
        wasmBinaryFile = new URL("mozjpeg_enc.wasm", "about:blank").href;
      }
      function getBinarySync(file) {
        if (file == wasmBinaryFile && wasmBinary) {
          return new Uint8Array(wasmBinary);
        }
        if (readBinary) {
          return readBinary(file);
        }
        throw "both async and sync fetching of the wasm failed";
      }
      function getBinaryPromise(binaryFile) {
        if (!wasmBinary && (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER)) {
          if (typeof fetch == "function") {
            return fetch(binaryFile, { credentials: "same-origin" }).then((response) => {
              if (!response["ok"]) {
                throw `failed to load wasm binary file at '${binaryFile}'`;
              }
              return response["arrayBuffer"]();
            }).catch(() => getBinarySync(binaryFile));
          }
        }
        return Promise.resolve().then(() => getBinarySync(binaryFile));
      }
      function instantiateArrayBuffer(binaryFile, imports, receiver) {
        return getBinaryPromise(binaryFile).then((binary) => WebAssembly.instantiate(binary, imports)).then(receiver, (reason) => {
          err(`failed to asynchronously prepare wasm: ${reason}`);
          abort(reason);
        });
      }
      function instantiateAsync(binary, binaryFile, imports, callback) {
        if (!binary && false) {
          return fetch(binaryFile, { credentials: "same-origin" }).then((response) => {
            var result = (void 0)(response, imports);
            return result.then(callback, function(reason) {
              err(`wasm streaming compile failed: ${reason}`);
              err("falling back to ArrayBuffer instantiation");
              return instantiateArrayBuffer(binaryFile, imports, callback);
            });
          });
        }
        return instantiateArrayBuffer(binaryFile, imports, callback);
      }
      function createWasm() {
        var info = { "a": wasmImports };
        function receiveInstance(instance, module) {
          wasmExports = instance.exports;
          wasmMemory = wasmExports["C"];
          updateMemoryViews();
          wasmTable = wasmExports["H"];
          addOnInit(wasmExports["D"]);
          removeRunDependency("wasm-instantiate");
          return wasmExports;
        }
        addRunDependency("wasm-instantiate");
        function receiveInstantiationResult(result) {
          receiveInstance(result["instance"]);
        }
        if (Module4["instantiateWasm"]) {
          try {
            return Module4["instantiateWasm"](info, receiveInstance);
          } catch (e) {
            err(`Module.instantiateWasm callback failed with error: ${e}`);
            readyPromiseReject(e);
          }
        }
        instantiateAsync(wasmBinary, wasmBinaryFile, info, receiveInstantiationResult).catch(readyPromiseReject);
        return {};
      }
      function ExitStatus(status2) {
        this.name = "ExitStatus";
        this.message = `Program terminated with exit(${status2})`;
        this.status = status2;
      }
      var callRuntimeCallbacks = (callbacks) => {
        while (callbacks.length > 0) {
          callbacks.shift()(Module4);
        }
      };
      var noExitRuntime = Module4["noExitRuntime"] || true;
      class ExceptionInfo {
        constructor(excPtr) {
          this.excPtr = excPtr;
          this.ptr = excPtr - 24;
        }
        set_type(type) {
          HEAPU32[this.ptr + 4 >> 2] = type;
        }
        get_type() {
          return HEAPU32[this.ptr + 4 >> 2];
        }
        set_destructor(destructor) {
          HEAPU32[this.ptr + 8 >> 2] = destructor;
        }
        get_destructor() {
          return HEAPU32[this.ptr + 8 >> 2];
        }
        set_caught(caught) {
          caught = caught ? 1 : 0;
          HEAP8[this.ptr + 12] = caught;
        }
        get_caught() {
          return HEAP8[this.ptr + 12] != 0;
        }
        set_rethrown(rethrown) {
          rethrown = rethrown ? 1 : 0;
          HEAP8[this.ptr + 13] = rethrown;
        }
        get_rethrown() {
          return HEAP8[this.ptr + 13] != 0;
        }
        init(type, destructor) {
          this.set_adjusted_ptr(0);
          this.set_type(type);
          this.set_destructor(destructor);
        }
        set_adjusted_ptr(adjustedPtr) {
          HEAPU32[this.ptr + 16 >> 2] = adjustedPtr;
        }
        get_adjusted_ptr() {
          return HEAPU32[this.ptr + 16 >> 2];
        }
        get_exception_ptr() {
          var isPointer = ___cxa_is_pointer_type(this.get_type());
          if (isPointer) {
            return HEAPU32[this.excPtr >> 2];
          }
          var adjusted = this.get_adjusted_ptr();
          if (adjusted !== 0) return adjusted;
          return this.excPtr;
        }
      }
      var exceptionLast = 0;
      var uncaughtExceptionCount = 0;
      var ___cxa_throw = (ptr, type, destructor) => {
        var info = new ExceptionInfo(ptr);
        info.init(type, destructor);
        exceptionLast = ptr;
        uncaughtExceptionCount++;
        throw exceptionLast;
      };
      var structRegistrations = {};
      var runDestructors = (destructors) => {
        while (destructors.length) {
          var ptr = destructors.pop();
          var del = destructors.pop();
          del(ptr);
        }
      };
      function readPointer(pointer) {
        return this["fromWireType"](HEAPU32[pointer >> 2]);
      }
      var awaitingDependencies = {};
      var registeredTypes = {};
      var typeDependencies = {};
      var InternalError;
      var throwInternalError = (message) => {
        throw new InternalError(message);
      };
      var whenDependentTypesAreResolved = (myTypes, dependentTypes, getTypeConverters) => {
        myTypes.forEach(function(type) {
          typeDependencies[type] = dependentTypes;
        });
        function onComplete(typeConverters2) {
          var myTypeConverters = getTypeConverters(typeConverters2);
          if (myTypeConverters.length !== myTypes.length) {
            throwInternalError("Mismatched type converter count");
          }
          for (var i = 0; i < myTypes.length; ++i) {
            registerType(myTypes[i], myTypeConverters[i]);
          }
        }
        var typeConverters = new Array(dependentTypes.length);
        var unregisteredTypes = [];
        var registered = 0;
        dependentTypes.forEach((dt, i) => {
          if (registeredTypes.hasOwnProperty(dt)) {
            typeConverters[i] = registeredTypes[dt];
          } else {
            unregisteredTypes.push(dt);
            if (!awaitingDependencies.hasOwnProperty(dt)) {
              awaitingDependencies[dt] = [];
            }
            awaitingDependencies[dt].push(() => {
              typeConverters[i] = registeredTypes[dt];
              ++registered;
              if (registered === unregisteredTypes.length) {
                onComplete(typeConverters);
              }
            });
          }
        });
        if (0 === unregisteredTypes.length) {
          onComplete(typeConverters);
        }
      };
      var __embind_finalize_value_object = (structType) => {
        var reg = structRegistrations[structType];
        delete structRegistrations[structType];
        var rawConstructor = reg.rawConstructor;
        var rawDestructor = reg.rawDestructor;
        var fieldRecords = reg.fields;
        var fieldTypes = fieldRecords.map((field) => field.getterReturnType).concat(fieldRecords.map((field) => field.setterArgumentType));
        whenDependentTypesAreResolved([structType], fieldTypes, (fieldTypes2) => {
          var fields = {};
          fieldRecords.forEach((field, i) => {
            var fieldName = field.fieldName;
            var getterReturnType = fieldTypes2[i];
            var getter = field.getter;
            var getterContext = field.getterContext;
            var setterArgumentType = fieldTypes2[i + fieldRecords.length];
            var setter = field.setter;
            var setterContext = field.setterContext;
            fields[fieldName] = { read: (ptr) => getterReturnType["fromWireType"](getter(getterContext, ptr)), write: (ptr, o) => {
              var destructors = [];
              setter(setterContext, ptr, setterArgumentType["toWireType"](destructors, o));
              runDestructors(destructors);
            } };
          });
          return [{ name: reg.name, "fromWireType": (ptr) => {
            var rv = {};
            for (var i in fields) {
              rv[i] = fields[i].read(ptr);
            }
            rawDestructor(ptr);
            return rv;
          }, "toWireType": (destructors, o) => {
            for (var fieldName in fields) {
              if (!(fieldName in o)) {
                throw new TypeError(`Missing field: "${fieldName}"`);
              }
            }
            var ptr = rawConstructor();
            for (fieldName in fields) {
              fields[fieldName].write(ptr, o[fieldName]);
            }
            if (destructors !== null) {
              destructors.push(rawDestructor, ptr);
            }
            return ptr;
          }, "argPackAdvance": GenericWireTypeSize, "readValueFromPointer": readPointer, destructorFunction: rawDestructor }];
        });
      };
      var __embind_register_bigint = (primitiveType, name, size, minRange, maxRange) => {
      };
      var embind_init_charCodes = () => {
        var codes = new Array(256);
        for (var i = 0; i < 256; ++i) {
          codes[i] = String.fromCharCode(i);
        }
        embind_charCodes = codes;
      };
      var embind_charCodes;
      var readLatin1String = (ptr) => {
        var ret = "";
        var c = ptr;
        while (HEAPU8[c]) {
          ret += embind_charCodes[HEAPU8[c++]];
        }
        return ret;
      };
      var BindingError;
      var throwBindingError = (message) => {
        throw new BindingError(message);
      };
      function sharedRegisterType(rawType, registeredInstance, options = {}) {
        var name = registeredInstance.name;
        if (!rawType) {
          throwBindingError(`type "${name}" must have a positive integer typeid pointer`);
        }
        if (registeredTypes.hasOwnProperty(rawType)) {
          if (options.ignoreDuplicateRegistrations) {
            return;
          } else {
            throwBindingError(`Cannot register type '${name}' twice`);
          }
        }
        registeredTypes[rawType] = registeredInstance;
        delete typeDependencies[rawType];
        if (awaitingDependencies.hasOwnProperty(rawType)) {
          var callbacks = awaitingDependencies[rawType];
          delete awaitingDependencies[rawType];
          callbacks.forEach((cb) => cb());
        }
      }
      function registerType(rawType, registeredInstance, options = {}) {
        if (!("argPackAdvance" in registeredInstance)) {
          throw new TypeError("registerType registeredInstance requires argPackAdvance");
        }
        return sharedRegisterType(rawType, registeredInstance, options);
      }
      var GenericWireTypeSize = 8;
      var __embind_register_bool = (rawType, name, trueValue, falseValue) => {
        name = readLatin1String(name);
        registerType(rawType, { name, "fromWireType": function(wt) {
          return !!wt;
        }, "toWireType": function(destructors, o) {
          return o ? trueValue : falseValue;
        }, "argPackAdvance": GenericWireTypeSize, "readValueFromPointer": function(pointer) {
          return this["fromWireType"](HEAPU8[pointer]);
        }, destructorFunction: null });
      };
      var emval_freelist = [];
      var emval_handles = [];
      var __emval_decref = (handle2) => {
        if (handle2 > 9 && 0 === --emval_handles[handle2 + 1]) {
          emval_handles[handle2] = void 0;
          emval_freelist.push(handle2);
        }
      };
      var count_emval_handles = () => emval_handles.length / 2 - 5 - emval_freelist.length;
      var init_emval = () => {
        emval_handles.push(0, 1, void 0, 1, null, 1, true, 1, false, 1);
        Module4["count_emval_handles"] = count_emval_handles;
      };
      var Emval = { toValue: (handle2) => {
        if (!handle2) {
          throwBindingError("Cannot use deleted val. handle = " + handle2);
        }
        return emval_handles[handle2];
      }, toHandle: (value) => {
        switch (value) {
          case void 0:
            return 2;
          case null:
            return 4;
          case true:
            return 6;
          case false:
            return 8;
          default: {
            const handle2 = emval_freelist.pop() || emval_handles.length;
            emval_handles[handle2] = value;
            emval_handles[handle2 + 1] = 1;
            return handle2;
          }
        }
      } };
      var EmValType = { name: "emscripten::val", "fromWireType": (handle2) => {
        var rv = Emval.toValue(handle2);
        __emval_decref(handle2);
        return rv;
      }, "toWireType": (destructors, value) => Emval.toHandle(value), "argPackAdvance": GenericWireTypeSize, "readValueFromPointer": readPointer, destructorFunction: null };
      var __embind_register_emval = (rawType) => registerType(rawType, EmValType);
      var floatReadValueFromPointer = (name, width) => {
        switch (width) {
          case 4:
            return function(pointer) {
              return this["fromWireType"](HEAPF32[pointer >> 2]);
            };
          case 8:
            return function(pointer) {
              return this["fromWireType"](HEAPF64[pointer >> 3]);
            };
          default:
            throw new TypeError(`invalid float width (${width}): ${name}`);
        }
      };
      var __embind_register_float = (rawType, name, size) => {
        name = readLatin1String(name);
        registerType(rawType, { name, "fromWireType": (value) => value, "toWireType": (destructors, value) => value, "argPackAdvance": GenericWireTypeSize, "readValueFromPointer": floatReadValueFromPointer(name, size), destructorFunction: null });
      };
      var createNamedFunction = (name, body) => Object.defineProperty(body, "name", { value: name });
      function usesDestructorStack(argTypes) {
        for (var i = 1; i < argTypes.length; ++i) {
          if (argTypes[i] !== null && argTypes[i].destructorFunction === void 0) {
            return true;
          }
        }
        return false;
      }
      function craftInvokerFunction(humanName, argTypes, classType, cppInvokerFunc, cppTargetFunc, isAsync) {
        var argCount = argTypes.length;
        if (argCount < 2) {
          throwBindingError("argTypes array size mismatch! Must at least get return value and 'this' types!");
        }
        var isClassMethodFunc = argTypes[1] !== null && classType !== null;
        var needsDestructorStack = usesDestructorStack(argTypes);
        var returns = argTypes[0].name !== "void";
        var expectedArgCount = argCount - 2;
        var argsWired = new Array(expectedArgCount);
        var invokerFuncArgs = [];
        var destructors = [];
        var invokerFn = function(...args) {
          if (args.length !== expectedArgCount) {
            throwBindingError(`function ${humanName} called with ${args.length} arguments, expected ${expectedArgCount}`);
          }
          destructors.length = 0;
          var thisWired;
          invokerFuncArgs.length = isClassMethodFunc ? 2 : 1;
          invokerFuncArgs[0] = cppTargetFunc;
          if (isClassMethodFunc) {
            thisWired = argTypes[1]["toWireType"](destructors, this);
            invokerFuncArgs[1] = thisWired;
          }
          for (var i = 0; i < expectedArgCount; ++i) {
            argsWired[i] = argTypes[i + 2]["toWireType"](destructors, args[i]);
            invokerFuncArgs.push(argsWired[i]);
          }
          var rv = cppInvokerFunc(...invokerFuncArgs);
          function onDone(rv2) {
            if (needsDestructorStack) {
              runDestructors(destructors);
            } else {
              for (var i2 = isClassMethodFunc ? 1 : 2; i2 < argTypes.length; i2++) {
                var param = i2 === 1 ? thisWired : argsWired[i2 - 2];
                if (argTypes[i2].destructorFunction !== null) {
                  argTypes[i2].destructorFunction(param);
                }
              }
            }
            if (returns) {
              return argTypes[0]["fromWireType"](rv2);
            }
          }
          return onDone(rv);
        };
        return createNamedFunction(humanName, invokerFn);
      }
      var ensureOverloadTable = (proto, methodName, humanName) => {
        if (void 0 === proto[methodName].overloadTable) {
          var prevFunc = proto[methodName];
          proto[methodName] = function(...args) {
            if (!proto[methodName].overloadTable.hasOwnProperty(args.length)) {
              throwBindingError(`Function '${humanName}' called with an invalid number of arguments (${args.length}) - expects one of (${proto[methodName].overloadTable})!`);
            }
            return proto[methodName].overloadTable[args.length].apply(this, args);
          };
          proto[methodName].overloadTable = [];
          proto[methodName].overloadTable[prevFunc.argCount] = prevFunc;
        }
      };
      var exposePublicSymbol = (name, value, numArguments) => {
        if (Module4.hasOwnProperty(name)) {
          if (void 0 === numArguments || void 0 !== Module4[name].overloadTable && void 0 !== Module4[name].overloadTable[numArguments]) {
            throwBindingError(`Cannot register public name '${name}' twice`);
          }
          ensureOverloadTable(Module4, name, name);
          if (Module4.hasOwnProperty(numArguments)) {
            throwBindingError(`Cannot register multiple overloads of a function with the same number of arguments (${numArguments})!`);
          }
          Module4[name].overloadTable[numArguments] = value;
        } else {
          Module4[name] = value;
          if (void 0 !== numArguments) {
            Module4[name].numArguments = numArguments;
          }
        }
      };
      var heap32VectorToArray = (count, firstElement) => {
        var array = [];
        for (var i = 0; i < count; i++) {
          array.push(HEAPU32[firstElement + i * 4 >> 2]);
        }
        return array;
      };
      var replacePublicSymbol = (name, value, numArguments) => {
        if (!Module4.hasOwnProperty(name)) {
          throwInternalError("Replacing nonexistent public symbol");
        }
        if (void 0 !== Module4[name].overloadTable && void 0 !== numArguments) {
          Module4[name].overloadTable[numArguments] = value;
        } else {
          Module4[name] = value;
          Module4[name].argCount = numArguments;
        }
      };
      var dynCallLegacy = (sig, ptr, args) => {
        sig = sig.replace(/p/g, "i");
        var f = Module4["dynCall_" + sig];
        return f(ptr, ...args);
      };
      var wasmTableMirror = [];
      var wasmTable;
      var getWasmTableEntry = (funcPtr) => {
        var func = wasmTableMirror[funcPtr];
        if (!func) {
          if (funcPtr >= wasmTableMirror.length) wasmTableMirror.length = funcPtr + 1;
          wasmTableMirror[funcPtr] = func = wasmTable.get(funcPtr);
        }
        return func;
      };
      var dynCall = (sig, ptr, args = []) => {
        if (sig.includes("j")) {
          return dynCallLegacy(sig, ptr, args);
        }
        var rtn = getWasmTableEntry(ptr)(...args);
        return rtn;
      };
      var getDynCaller = (sig, ptr) => (...args) => dynCall(sig, ptr, args);
      var embind__requireFunction = (signature, rawFunction) => {
        signature = readLatin1String(signature);
        function makeDynCaller() {
          if (signature.includes("j")) {
            return getDynCaller(signature, rawFunction);
          }
          return getWasmTableEntry(rawFunction);
        }
        var fp = makeDynCaller();
        if (typeof fp != "function") {
          throwBindingError(`unknown function pointer with signature ${signature}: ${rawFunction}`);
        }
        return fp;
      };
      var extendError = (baseErrorType, errorName) => {
        var errorClass = createNamedFunction(errorName, function(message) {
          this.name = errorName;
          this.message = message;
          var stack = new Error(message).stack;
          if (stack !== void 0) {
            this.stack = this.toString() + "\n" + stack.replace(/^Error(:[^\n]*)?\n/, "");
          }
        });
        errorClass.prototype = Object.create(baseErrorType.prototype);
        errorClass.prototype.constructor = errorClass;
        errorClass.prototype.toString = function() {
          if (this.message === void 0) {
            return this.name;
          } else {
            return `${this.name}: ${this.message}`;
          }
        };
        return errorClass;
      };
      var UnboundTypeError;
      var getTypeName = (type) => {
        var ptr = ___getTypeName(type);
        var rv = readLatin1String(ptr);
        _free(ptr);
        return rv;
      };
      var throwUnboundTypeError = (message, types) => {
        var unboundTypes = [];
        var seen = {};
        function visit(type) {
          if (seen[type]) {
            return;
          }
          if (registeredTypes[type]) {
            return;
          }
          if (typeDependencies[type]) {
            typeDependencies[type].forEach(visit);
            return;
          }
          unboundTypes.push(type);
          seen[type] = true;
        }
        types.forEach(visit);
        throw new UnboundTypeError(`${message}: ` + unboundTypes.map(getTypeName).join([", "]));
      };
      var getFunctionName = (signature) => {
        signature = signature.trim();
        const argsIndex = signature.indexOf("(");
        if (argsIndex !== -1) {
          return signature.substr(0, argsIndex);
        } else {
          return signature;
        }
      };
      var __embind_register_function = (name, argCount, rawArgTypesAddr, signature, rawInvoker, fn, isAsync) => {
        var argTypes = heap32VectorToArray(argCount, rawArgTypesAddr);
        name = readLatin1String(name);
        name = getFunctionName(name);
        rawInvoker = embind__requireFunction(signature, rawInvoker);
        exposePublicSymbol(name, function() {
          throwUnboundTypeError(`Cannot call ${name} due to unbound types`, argTypes);
        }, argCount - 1);
        whenDependentTypesAreResolved([], argTypes, (argTypes2) => {
          var invokerArgsArray = [argTypes2[0], null].concat(argTypes2.slice(1));
          replacePublicSymbol(name, craftInvokerFunction(name, invokerArgsArray, null, rawInvoker, fn, isAsync), argCount - 1);
          return [];
        });
      };
      var integerReadValueFromPointer = (name, width, signed) => {
        switch (width) {
          case 1:
            return signed ? (pointer) => HEAP8[pointer] : (pointer) => HEAPU8[pointer];
          case 2:
            return signed ? (pointer) => HEAP16[pointer >> 1] : (pointer) => HEAPU16[pointer >> 1];
          case 4:
            return signed ? (pointer) => HEAP32[pointer >> 2] : (pointer) => HEAPU32[pointer >> 2];
          default:
            throw new TypeError(`invalid integer width (${width}): ${name}`);
        }
      };
      var __embind_register_integer = (primitiveType, name, size, minRange, maxRange) => {
        name = readLatin1String(name);
        if (maxRange === -1) {
          maxRange = 4294967295;
        }
        var fromWireType = (value) => value;
        if (minRange === 0) {
          var bitshift = 32 - 8 * size;
          fromWireType = (value) => value << bitshift >>> bitshift;
        }
        var isUnsignedType = name.includes("unsigned");
        var checkAssertions = (value, toTypeName) => {
        };
        var toWireType;
        if (isUnsignedType) {
          toWireType = function(destructors, value) {
            checkAssertions(value, this.name);
            return value >>> 0;
          };
        } else {
          toWireType = function(destructors, value) {
            checkAssertions(value, this.name);
            return value;
          };
        }
        registerType(primitiveType, { name, "fromWireType": fromWireType, "toWireType": toWireType, "argPackAdvance": GenericWireTypeSize, "readValueFromPointer": integerReadValueFromPointer(name, size, minRange !== 0), destructorFunction: null });
      };
      var __embind_register_memory_view = (rawType, dataTypeIndex, name) => {
        var typeMapping = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array];
        var TA = typeMapping[dataTypeIndex];
        function decodeMemoryView(handle2) {
          var size = HEAPU32[handle2 >> 2];
          var data = HEAPU32[handle2 + 4 >> 2];
          return new TA(HEAP8.buffer, data, size);
        }
        name = readLatin1String(name);
        registerType(rawType, { name, "fromWireType": decodeMemoryView, "argPackAdvance": GenericWireTypeSize, "readValueFromPointer": decodeMemoryView }, { ignoreDuplicateRegistrations: true });
      };
      var stringToUTF8Array = (str, heap, outIdx, maxBytesToWrite) => {
        if (!(maxBytesToWrite > 0)) return 0;
        var startIdx = outIdx;
        var endIdx = outIdx + maxBytesToWrite - 1;
        for (var i = 0; i < str.length; ++i) {
          var u = str.charCodeAt(i);
          if (u >= 55296 && u <= 57343) {
            var u1 = str.charCodeAt(++i);
            u = 65536 + ((u & 1023) << 10) | u1 & 1023;
          }
          if (u <= 127) {
            if (outIdx >= endIdx) break;
            heap[outIdx++] = u;
          } else if (u <= 2047) {
            if (outIdx + 1 >= endIdx) break;
            heap[outIdx++] = 192 | u >> 6;
            heap[outIdx++] = 128 | u & 63;
          } else if (u <= 65535) {
            if (outIdx + 2 >= endIdx) break;
            heap[outIdx++] = 224 | u >> 12;
            heap[outIdx++] = 128 | u >> 6 & 63;
            heap[outIdx++] = 128 | u & 63;
          } else {
            if (outIdx + 3 >= endIdx) break;
            heap[outIdx++] = 240 | u >> 18;
            heap[outIdx++] = 128 | u >> 12 & 63;
            heap[outIdx++] = 128 | u >> 6 & 63;
            heap[outIdx++] = 128 | u & 63;
          }
        }
        heap[outIdx] = 0;
        return outIdx - startIdx;
      };
      var stringToUTF8 = (str, outPtr, maxBytesToWrite) => stringToUTF8Array(str, HEAPU8, outPtr, maxBytesToWrite);
      var lengthBytesUTF8 = (str) => {
        var len = 0;
        for (var i = 0; i < str.length; ++i) {
          var c = str.charCodeAt(i);
          if (c <= 127) {
            len++;
          } else if (c <= 2047) {
            len += 2;
          } else if (c >= 55296 && c <= 57343) {
            len += 4;
            ++i;
          } else {
            len += 3;
          }
        }
        return len;
      };
      var UTF8ArrayToString = (heapOrArray, idx, maxBytesToRead) => {
        var endIdx = idx + maxBytesToRead;
        var str = "";
        while (!(idx >= endIdx)) {
          var u0 = heapOrArray[idx++];
          if (!u0) return str;
          if (!(u0 & 128)) {
            str += String.fromCharCode(u0);
            continue;
          }
          var u1 = heapOrArray[idx++] & 63;
          if ((u0 & 224) == 192) {
            str += String.fromCharCode((u0 & 31) << 6 | u1);
            continue;
          }
          var u2 = heapOrArray[idx++] & 63;
          if ((u0 & 240) == 224) {
            u0 = (u0 & 15) << 12 | u1 << 6 | u2;
          } else {
            u0 = (u0 & 7) << 18 | u1 << 12 | u2 << 6 | heapOrArray[idx++] & 63;
          }
          if (u0 < 65536) {
            str += String.fromCharCode(u0);
          } else {
            var ch = u0 - 65536;
            str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
          }
        }
        return str;
      };
      var UTF8ToString = (ptr, maxBytesToRead) => ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead) : "";
      var __embind_register_std_string = (rawType, name) => {
        name = readLatin1String(name);
        var stdStringIsUTF8 = name === "std::string";
        registerType(rawType, { name, "fromWireType"(value) {
          var length = HEAPU32[value >> 2];
          var payload = value + 4;
          var str;
          if (stdStringIsUTF8) {
            var decodeStartPtr = payload;
            for (var i = 0; i <= length; ++i) {
              var currentBytePtr = payload + i;
              if (i == length || HEAPU8[currentBytePtr] == 0) {
                var maxRead = currentBytePtr - decodeStartPtr;
                var stringSegment = UTF8ToString(decodeStartPtr, maxRead);
                if (str === void 0) {
                  str = stringSegment;
                } else {
                  str += String.fromCharCode(0);
                  str += stringSegment;
                }
                decodeStartPtr = currentBytePtr + 1;
              }
            }
          } else {
            var a = new Array(length);
            for (var i = 0; i < length; ++i) {
              a[i] = String.fromCharCode(HEAPU8[payload + i]);
            }
            str = a.join("");
          }
          _free(value);
          return str;
        }, "toWireType"(destructors, value) {
          if (value instanceof ArrayBuffer) {
            value = new Uint8Array(value);
          }
          var length;
          var valueIsOfTypeString = typeof value == "string";
          if (!(valueIsOfTypeString || value instanceof Uint8Array || value instanceof Uint8ClampedArray || value instanceof Int8Array)) {
            throwBindingError("Cannot pass non-string to std::string");
          }
          if (stdStringIsUTF8 && valueIsOfTypeString) {
            length = lengthBytesUTF8(value);
          } else {
            length = value.length;
          }
          var base = _malloc(4 + length + 1);
          var ptr = base + 4;
          HEAPU32[base >> 2] = length;
          if (stdStringIsUTF8 && valueIsOfTypeString) {
            stringToUTF8(value, ptr, length + 1);
          } else {
            if (valueIsOfTypeString) {
              for (var i = 0; i < length; ++i) {
                var charCode = value.charCodeAt(i);
                if (charCode > 255) {
                  _free(ptr);
                  throwBindingError("String has UTF-16 code units that do not fit in 8 bits");
                }
                HEAPU8[ptr + i] = charCode;
              }
            } else {
              for (var i = 0; i < length; ++i) {
                HEAPU8[ptr + i] = value[i];
              }
            }
          }
          if (destructors !== null) {
            destructors.push(_free, base);
          }
          return base;
        }, "argPackAdvance": GenericWireTypeSize, "readValueFromPointer": readPointer, destructorFunction(ptr) {
          _free(ptr);
        } });
      };
      var UTF16ToString = (ptr, maxBytesToRead) => {
        var str = "";
        for (var i = 0; !(i >= maxBytesToRead / 2); ++i) {
          var codeUnit = HEAP16[ptr + i * 2 >> 1];
          if (codeUnit == 0) break;
          str += String.fromCharCode(codeUnit);
        }
        return str;
      };
      var stringToUTF16 = (str, outPtr, maxBytesToWrite) => {
        maxBytesToWrite ??= 2147483647;
        if (maxBytesToWrite < 2) return 0;
        maxBytesToWrite -= 2;
        var startPtr = outPtr;
        var numCharsToWrite = maxBytesToWrite < str.length * 2 ? maxBytesToWrite / 2 : str.length;
        for (var i = 0; i < numCharsToWrite; ++i) {
          var codeUnit = str.charCodeAt(i);
          HEAP16[outPtr >> 1] = codeUnit;
          outPtr += 2;
        }
        HEAP16[outPtr >> 1] = 0;
        return outPtr - startPtr;
      };
      var lengthBytesUTF16 = (str) => str.length * 2;
      var UTF32ToString = (ptr, maxBytesToRead) => {
        var i = 0;
        var str = "";
        while (!(i >= maxBytesToRead / 4)) {
          var utf32 = HEAP32[ptr + i * 4 >> 2];
          if (utf32 == 0) break;
          ++i;
          if (utf32 >= 65536) {
            var ch = utf32 - 65536;
            str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
          } else {
            str += String.fromCharCode(utf32);
          }
        }
        return str;
      };
      var stringToUTF32 = (str, outPtr, maxBytesToWrite) => {
        maxBytesToWrite ??= 2147483647;
        if (maxBytesToWrite < 4) return 0;
        var startPtr = outPtr;
        var endPtr = startPtr + maxBytesToWrite - 4;
        for (var i = 0; i < str.length; ++i) {
          var codeUnit = str.charCodeAt(i);
          if (codeUnit >= 55296 && codeUnit <= 57343) {
            var trailSurrogate = str.charCodeAt(++i);
            codeUnit = 65536 + ((codeUnit & 1023) << 10) | trailSurrogate & 1023;
          }
          HEAP32[outPtr >> 2] = codeUnit;
          outPtr += 4;
          if (outPtr + 4 > endPtr) break;
        }
        HEAP32[outPtr >> 2] = 0;
        return outPtr - startPtr;
      };
      var lengthBytesUTF32 = (str) => {
        var len = 0;
        for (var i = 0; i < str.length; ++i) {
          var codeUnit = str.charCodeAt(i);
          if (codeUnit >= 55296 && codeUnit <= 57343) ++i;
          len += 4;
        }
        return len;
      };
      var __embind_register_std_wstring = (rawType, charSize, name) => {
        name = readLatin1String(name);
        var decodeString, encodeString, readCharAt, lengthBytesUTF;
        if (charSize === 2) {
          decodeString = UTF16ToString;
          encodeString = stringToUTF16;
          lengthBytesUTF = lengthBytesUTF16;
          readCharAt = (pointer) => HEAPU16[pointer >> 1];
        } else if (charSize === 4) {
          decodeString = UTF32ToString;
          encodeString = stringToUTF32;
          lengthBytesUTF = lengthBytesUTF32;
          readCharAt = (pointer) => HEAPU32[pointer >> 2];
        }
        registerType(rawType, { name, "fromWireType": (value) => {
          var length = HEAPU32[value >> 2];
          var str;
          var decodeStartPtr = value + 4;
          for (var i = 0; i <= length; ++i) {
            var currentBytePtr = value + 4 + i * charSize;
            if (i == length || readCharAt(currentBytePtr) == 0) {
              var maxReadBytes = currentBytePtr - decodeStartPtr;
              var stringSegment = decodeString(decodeStartPtr, maxReadBytes);
              if (str === void 0) {
                str = stringSegment;
              } else {
                str += String.fromCharCode(0);
                str += stringSegment;
              }
              decodeStartPtr = currentBytePtr + charSize;
            }
          }
          _free(value);
          return str;
        }, "toWireType": (destructors, value) => {
          if (!(typeof value == "string")) {
            throwBindingError(`Cannot pass non-string to C++ string type ${name}`);
          }
          var length = lengthBytesUTF(value);
          var ptr = _malloc(4 + length + charSize);
          HEAPU32[ptr >> 2] = length / charSize;
          encodeString(value, ptr + 4, length + charSize);
          if (destructors !== null) {
            destructors.push(_free, ptr);
          }
          return ptr;
        }, "argPackAdvance": GenericWireTypeSize, "readValueFromPointer": readPointer, destructorFunction(ptr) {
          _free(ptr);
        } });
      };
      var __embind_register_value_object = (rawType, name, constructorSignature, rawConstructor, destructorSignature, rawDestructor) => {
        structRegistrations[rawType] = { name: readLatin1String(name), rawConstructor: embind__requireFunction(constructorSignature, rawConstructor), rawDestructor: embind__requireFunction(destructorSignature, rawDestructor), fields: [] };
      };
      var __embind_register_value_object_field = (structType, fieldName, getterReturnType, getterSignature, getter, getterContext, setterArgumentType, setterSignature, setter, setterContext) => {
        structRegistrations[structType].fields.push({ fieldName: readLatin1String(fieldName), getterReturnType, getter: embind__requireFunction(getterSignature, getter), getterContext, setterArgumentType, setter: embind__requireFunction(setterSignature, setter), setterContext });
      };
      var __embind_register_void = (rawType, name) => {
        name = readLatin1String(name);
        registerType(rawType, { isVoid: true, name, "argPackAdvance": 0, "fromWireType": () => void 0, "toWireType": (destructors, o) => void 0 });
      };
      var __emscripten_memcpy_js = (dest, src, num) => HEAPU8.copyWithin(dest, src, src + num);
      var emval_methodCallers = [];
      var __emval_call = (caller, handle2, destructorsRef, args) => {
        caller = emval_methodCallers[caller];
        handle2 = Emval.toValue(handle2);
        return caller(null, handle2, destructorsRef, args);
      };
      var emval_symbols = {};
      var getStringOrSymbol = (address) => {
        var symbol = emval_symbols[address];
        if (symbol === void 0) {
          return readLatin1String(address);
        }
        return symbol;
      };
      var emval_get_global = () => {
        if (typeof globalThis == "object") {
          return globalThis;
        }
        function testGlobal(obj) {
          obj["$$$embind_global$$$"] = obj;
          var success = typeof $$$embind_global$$$ == "object" && obj["$$$embind_global$$$"] == obj;
          if (!success) {
            delete obj["$$$embind_global$$$"];
          }
          return success;
        }
        if (typeof $$$embind_global$$$ == "object") {
          return $$$embind_global$$$;
        }
        if (typeof global == "object" && testGlobal(global)) {
          $$$embind_global$$$ = global;
        } else if (typeof self == "object" && testGlobal(self)) {
          $$$embind_global$$$ = self;
        }
        if (typeof $$$embind_global$$$ == "object") {
          return $$$embind_global$$$;
        }
        throw Error("unable to get global object.");
      };
      var __emval_get_global = (name) => {
        if (name === 0) {
          return Emval.toHandle(emval_get_global());
        } else {
          name = getStringOrSymbol(name);
          return Emval.toHandle(emval_get_global()[name]);
        }
      };
      var emval_addMethodCaller = (caller) => {
        var id = emval_methodCallers.length;
        emval_methodCallers.push(caller);
        return id;
      };
      var requireRegisteredType = (rawType, humanName) => {
        var impl = registeredTypes[rawType];
        if (void 0 === impl) {
          throwBindingError(`${humanName} has unknown type ${getTypeName(rawType)}`);
        }
        return impl;
      };
      var emval_lookupTypes = (argCount, argTypes) => {
        var a = new Array(argCount);
        for (var i = 0; i < argCount; ++i) {
          a[i] = requireRegisteredType(HEAPU32[argTypes + i * 4 >> 2], "parameter " + i);
        }
        return a;
      };
      var reflectConstruct = Reflect.construct;
      var emval_returnValue = (returnType, destructorsRef, handle2) => {
        var destructors = [];
        var result = returnType["toWireType"](destructors, handle2);
        if (destructors.length) {
          HEAPU32[destructorsRef >> 2] = Emval.toHandle(destructors);
        }
        return result;
      };
      var __emval_get_method_caller = (argCount, argTypes, kind) => {
        var types = emval_lookupTypes(argCount, argTypes);
        var retType = types.shift();
        argCount--;
        var argN = new Array(argCount);
        var invokerFunction = (obj, func, destructorsRef, args) => {
          var offset = 0;
          for (var i = 0; i < argCount; ++i) {
            argN[i] = types[i]["readValueFromPointer"](args + offset);
            offset += types[i]["argPackAdvance"];
          }
          var rv = kind === 1 ? reflectConstruct(func, argN) : func.apply(obj, argN);
          return emval_returnValue(retType, destructorsRef, rv);
        };
        var functionName = `methodCaller<(${types.map((t) => t.name).join(", ")}) => ${retType.name}>`;
        return emval_addMethodCaller(createNamedFunction(functionName, invokerFunction));
      };
      var __emval_run_destructors = (handle2) => {
        var destructors = Emval.toValue(handle2);
        runDestructors(destructors);
        __emval_decref(handle2);
      };
      var _abort = () => {
        abort("");
      };
      var getHeapMax = () => 2147483648;
      var growMemory = (size) => {
        var b = wasmMemory.buffer;
        var pages = (size - b.byteLength + 65535) / 65536;
        try {
          wasmMemory.grow(pages);
          updateMemoryViews();
          return 1;
        } catch (e) {
        }
      };
      var _emscripten_resize_heap = (requestedSize) => {
        var oldSize = HEAPU8.length;
        requestedSize >>>= 0;
        var maxHeapSize = getHeapMax();
        if (requestedSize > maxHeapSize) {
          return false;
        }
        var alignUp = (x, multiple) => x + (multiple - x % multiple) % multiple;
        for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
          var overGrownHeapSize = oldSize * (1 + 0.2 / cutDown);
          overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 100663296);
          var newSize = Math.min(maxHeapSize, alignUp(Math.max(requestedSize, overGrownHeapSize), 65536));
          var replacement = growMemory(newSize);
          if (replacement) {
            return true;
          }
        }
        return false;
      };
      var ENV = {};
      var getExecutableName = () => thisProgram || "./this.program";
      var getEnvStrings = () => {
        if (!getEnvStrings.strings) {
          var lang = (typeof navigator == "object" && navigator.languages && navigator.languages[0] || "C").replace("-", "_") + ".UTF-8";
          var env = { "USER": "web_user", "LOGNAME": "web_user", "PATH": "/", "PWD": "/", "HOME": "/home/web_user", "LANG": lang, "_": getExecutableName() };
          for (var x in ENV) {
            if (ENV[x] === void 0) delete env[x];
            else env[x] = ENV[x];
          }
          var strings = [];
          for (var x in env) {
            strings.push(`${x}=${env[x]}`);
          }
          getEnvStrings.strings = strings;
        }
        return getEnvStrings.strings;
      };
      var stringToAscii = (str, buffer) => {
        for (var i = 0; i < str.length; ++i) {
          HEAP8[buffer++] = str.charCodeAt(i);
        }
        HEAP8[buffer] = 0;
      };
      var _environ_get = (__environ, environ_buf) => {
        var bufSize = 0;
        getEnvStrings().forEach((string, i) => {
          var ptr = environ_buf + bufSize;
          HEAPU32[__environ + i * 4 >> 2] = ptr;
          stringToAscii(string, ptr);
          bufSize += string.length + 1;
        });
        return 0;
      };
      var _environ_sizes_get = (penviron_count, penviron_buf_size) => {
        var strings = getEnvStrings();
        HEAPU32[penviron_count >> 2] = strings.length;
        var bufSize = 0;
        strings.forEach((string) => bufSize += string.length + 1);
        HEAPU32[penviron_buf_size >> 2] = bufSize;
        return 0;
      };
      var runtimeKeepaliveCounter = 0;
      var keepRuntimeAlive = () => noExitRuntime || runtimeKeepaliveCounter > 0;
      var _proc_exit = (code) => {
        EXITSTATUS = code;
        if (!keepRuntimeAlive()) {
          Module4["onExit"]?.(code);
          ABORT = true;
        }
        quit_(code, new ExitStatus(code));
      };
      var exitJS = (status2, implicit) => {
        EXITSTATUS = status2;
        _proc_exit(status2);
      };
      var _exit = exitJS;
      var _fd_close = (fd) => 52;
      var convertI32PairToI53Checked = (lo, hi) => hi + 2097152 >>> 0 < 4194305 - !!lo ? (lo >>> 0) + hi * 4294967296 : NaN;
      function _fd_seek(fd, offset_low, offset_high, whence, newOffset) {
        var offset = convertI32PairToI53Checked(offset_low, offset_high);
        return 70;
      }
      var printCharBuffers = [null, [], []];
      var printChar = (stream, curr) => {
        var buffer = printCharBuffers[stream];
        if (curr === 0 || curr === 10) {
          (stream === 1 ? out : err)(UTF8ArrayToString(buffer, 0));
          buffer.length = 0;
        } else {
          buffer.push(curr);
        }
      };
      var _fd_write = (fd, iov, iovcnt, pnum) => {
        var num = 0;
        for (var i = 0; i < iovcnt; i++) {
          var ptr = HEAPU32[iov >> 2];
          var len = HEAPU32[iov + 4 >> 2];
          iov += 8;
          for (var j = 0; j < len; j++) {
            printChar(fd, HEAPU8[ptr + j]);
          }
          num += len;
        }
        HEAPU32[pnum >> 2] = num;
        return 0;
      };
      InternalError = Module4["InternalError"] = class InternalError extends Error {
        constructor(message) {
          super(message);
          this.name = "InternalError";
        }
      };
      embind_init_charCodes();
      BindingError = Module4["BindingError"] = class BindingError extends Error {
        constructor(message) {
          super(message);
          this.name = "BindingError";
        }
      };
      init_emval();
      UnboundTypeError = Module4["UnboundTypeError"] = extendError(Error, "UnboundTypeError");
      var wasmImports = { j: ___cxa_throw, k: __embind_finalize_value_object, n: __embind_register_bigint, h: __embind_register_bool, z: __embind_register_emval, f: __embind_register_float, e: __embind_register_function, c: __embind_register_integer, a: __embind_register_memory_view, g: __embind_register_std_string, d: __embind_register_std_wstring, l: __embind_register_value_object, b: __embind_register_value_object_field, i: __embind_register_void, s: __emscripten_memcpy_js, y: __emval_call, u: __emval_decref, A: __emval_get_global, x: __emval_get_method_caller, w: __emval_run_destructors, o: _abort, p: _emscripten_resize_heap, q: _environ_get, r: _environ_sizes_get, B: _exit, t: _fd_close, m: _fd_seek, v: _fd_write };
      var wasmExports = createWasm();
      var ___wasm_call_ctors = () => (___wasm_call_ctors = wasmExports["D"])();
      var ___getTypeName = (a0) => (___getTypeName = wasmExports["E"])(a0);
      var _malloc = (a0) => (_malloc = wasmExports["F"])(a0);
      var _free = (a0) => (_free = wasmExports["G"])(a0);
      var __emscripten_stack_restore = (a0) => (__emscripten_stack_restore = wasmExports["_emscripten_stack_restore"])(a0);
      var __emscripten_stack_alloc = (a0) => (__emscripten_stack_alloc = wasmExports["_emscripten_stack_alloc"])(a0);
      var _emscripten_stack_get_current = () => (_emscripten_stack_get_current = wasmExports["emscripten_stack_get_current"])();
      var ___cxa_increment_exception_refcount = (a0) => (___cxa_increment_exception_refcount = wasmExports["__cxa_increment_exception_refcount"])(a0);
      var ___cxa_is_pointer_type = (a0) => (___cxa_is_pointer_type = wasmExports["I"])(a0);
      var dynCall_jiji = Module4["dynCall_jiji"] = (a0, a1, a2, a3, a4) => (dynCall_jiji = Module4["dynCall_jiji"] = wasmExports["J"])(a0, a1, a2, a3, a4);
      var calledRun;
      dependenciesFulfilled = function runCaller() {
        if (!calledRun) run();
        if (!calledRun) dependenciesFulfilled = runCaller;
      };
      function run() {
        if (runDependencies > 0) {
          return;
        }
        preRun();
        if (runDependencies > 0) {
          return;
        }
        function doRun() {
          if (calledRun) return;
          calledRun = true;
          Module4["calledRun"] = true;
          if (ABORT) return;
          initRuntime();
          readyPromiseResolve(Module4);
          if (Module4["onRuntimeInitialized"]) Module4["onRuntimeInitialized"]();
          postRun();
        }
        if (Module4["setStatus"]) {
          Module4["setStatus"]("Running...");
          setTimeout(function() {
            setTimeout(function() {
              Module4["setStatus"]("");
            }, 1);
            doRun();
          }, 1);
        } else {
          doRun();
        }
      }
      if (Module4["preInit"]) {
        if (typeof Module4["preInit"] == "function") Module4["preInit"] = [Module4["preInit"]];
        while (Module4["preInit"].length > 0) {
          Module4["preInit"].pop()();
        }
      }
      run();
      return readyPromise;
    });
  })();
  var mozjpeg_enc_default = Module;

  // node_modules/@jsquash/jpeg/meta.js
  var defaultOptions = {
    quality: 75,
    baseline: false,
    arithmetic: false,
    progressive: true,
    optimize_coding: true,
    smoothing: 0,
    color_space: 3,
    quant_table: 3,
    trellis_multipass: false,
    trellis_opt_zero: false,
    trellis_opt_table: false,
    trellis_loops: 1,
    auto_subsample: true,
    chroma_subsample: 2,
    separate_chroma_quality: false,
    chroma_quality: 75
  };

  // node_modules/@jsquash/jpeg/utils.js
  function initEmscriptenModule(moduleFactory, wasmModule, moduleOptionOverrides = {}) {
    let instantiateWasm;
    if (wasmModule) {
      instantiateWasm = (imports, callback) => {
        const instance = new WebAssembly.Instance(wasmModule, imports);
        callback(instance);
        return instance.exports;
      };
    }
    return moduleFactory({
      // Just to be safe, don't automatically invoke any wasm functions
      noInitialRun: true,
      instantiateWasm,
      ...moduleOptionOverrides
    });
  }

  // node_modules/@jsquash/jpeg/encode.js
  var emscriptenModule;
  async function init(module, moduleOptionOverrides) {
    let actualModule = module;
    let actualOptions = moduleOptionOverrides;
    if (arguments.length === 1 && !(module instanceof WebAssembly.Module)) {
      actualModule = void 0;
      actualOptions = module;
    }
    emscriptenModule = initEmscriptenModule(mozjpeg_enc_default, actualModule, actualOptions);
  }
  async function encode(data, options = {}) {
    if (!emscriptenModule)
      init();
    const module = await emscriptenModule;
    const _options = { ...defaultOptions, ...options };
    const resultView = module.encode(data.data, data.width, data.height, _options);
    return resultView.buffer;
  }

  // node_modules/@jsquash/webp/meta.js
  var defaultOptions2 = {
    quality: 75,
    target_size: 0,
    target_PSNR: 0,
    method: 4,
    sns_strength: 50,
    filter_strength: 60,
    filter_sharpness: 0,
    filter_type: 1,
    partitions: 0,
    segments: 4,
    pass: 1,
    show_compressed: 0,
    preprocessing: 0,
    autofilter: 0,
    partition_limit: 0,
    alpha_compression: 1,
    alpha_filtering: 1,
    alpha_quality: 100,
    lossless: 0,
    exact: 0,
    image_hint: 0,
    emulate_jpeg_size: 0,
    thread_level: 0,
    low_memory: 0,
    near_lossless: 100,
    use_delta_palette: 0,
    use_sharp_yuv: 0
  };

  // node_modules/@jsquash/webp/utils.js
  function initEmscriptenModule2(moduleFactory, wasmModule, moduleOptionOverrides = {}) {
    let instantiateWasm;
    if (wasmModule) {
      instantiateWasm = (imports, callback) => {
        const instance = new WebAssembly.Instance(wasmModule, imports);
        callback(instance);
        return instance.exports;
      };
    }
    return moduleFactory({
      // Just to be safe, don't automatically invoke any wasm functions
      noInitialRun: true,
      instantiateWasm,
      ...moduleOptionOverrides
    });
  }

  // node_modules/wasm-feature-detect/dist/esm/index.js
  var simd = async () => WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11]));

  // node_modules/@jsquash/webp/encode.js
  var emscriptenModule2;
  async function init2(module, moduleOptionOverrides) {
    let actualModule = module;
    let actualOptions = moduleOptionOverrides;
    if (arguments.length === 1 && !(module instanceof WebAssembly.Module)) {
      actualModule = void 0;
      actualOptions = module;
    }
    if (await simd()) {
      const webpEncoder2 = await Promise.resolve().then(() => (init_webp_enc_simd(), webp_enc_simd_exports));
      emscriptenModule2 = initEmscriptenModule2(webpEncoder2.default, actualModule, actualOptions);
      return emscriptenModule2;
    }
    const webpEncoder = await Promise.resolve().then(() => (init_webp_enc(), webp_enc_exports));
    emscriptenModule2 = initEmscriptenModule2(webpEncoder.default, actualModule, actualOptions);
    return emscriptenModule2;
  }
  async function encode2(data, options = {}) {
    if (!emscriptenModule2)
      emscriptenModule2 = init2();
    const _options = { ...defaultOptions2, ...options };
    const module = await emscriptenModule2;
    const result = module.encode(data.data, data.width, data.height, _options);
    if (!result)
      throw new Error("Encoding error.");
    return result.buffer;
  }

  // node_modules/@jsquash/oxipng/codec/pkg/squoosh_oxipng.js
  var wasm;
  var cachedTextDecoder = typeof TextDecoder !== "undefined" ? new TextDecoder("utf-8", { ignoreBOM: true, fatal: true }) : { decode: () => {
    throw Error("TextDecoder not available");
  } };
  if (typeof TextDecoder !== "undefined") {
    cachedTextDecoder.decode();
  }
  var cachedUint8Memory0 = null;
  function getUint8Memory0() {
    if (cachedUint8Memory0 === null || cachedUint8Memory0.byteLength === 0) {
      cachedUint8Memory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8Memory0;
  }
  function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return cachedTextDecoder.decode(getUint8Memory0().subarray(ptr, ptr + len));
  }
  var WASM_VECTOR_LEN = 0;
  function passArray8ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 1, 1) >>> 0;
    getUint8Memory0().set(arg, ptr / 1);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
  }
  var cachedInt32Memory0 = null;
  function getInt32Memory0() {
    if (cachedInt32Memory0 === null || cachedInt32Memory0.byteLength === 0) {
      cachedInt32Memory0 = new Int32Array(wasm.memory.buffer);
    }
    return cachedInt32Memory0;
  }
  function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8Memory0().subarray(ptr / 1, ptr / 1 + len);
  }
  function optimise(data, level, interlace, optimize_alpha) {
    try {
      const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
      const ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_malloc);
      const len0 = WASM_VECTOR_LEN;
      wasm.optimise(retptr, ptr0, len0, level, interlace, optimize_alpha);
      var r0 = getInt32Memory0()[retptr / 4 + 0];
      var r1 = getInt32Memory0()[retptr / 4 + 1];
      var v2 = getArrayU8FromWasm0(r0, r1).slice();
      wasm.__wbindgen_free(r0, r1 * 1, 1);
      return v2;
    } finally {
      wasm.__wbindgen_add_to_stack_pointer(16);
    }
  }
  async function __wbg_load(module, imports) {
    if (typeof Response === "function" && module instanceof Response) {
      if (false) {
        try {
          return await (void 0)(module, imports);
        } catch (e) {
          if (module.headers.get("Content-Type") != "application/wasm") {
            console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);
          } else {
            throw e;
          }
        }
      }
      const bytes = await module.arrayBuffer();
      return await WebAssembly.instantiate(bytes, imports);
    } else {
      const instance = await WebAssembly.instantiate(module, imports);
      if (instance instanceof WebAssembly.Instance) {
        return { instance, module };
      } else {
        return instance;
      }
    }
  }
  function __wbg_get_imports() {
    const imports = {};
    imports.wbg = {};
    imports.wbg.__wbindgen_throw = function(arg0, arg1) {
      throw new Error(getStringFromWasm0(arg0, arg1));
    };
    return imports;
  }
  function __wbg_init_memory(imports, maybe_memory) {
  }
  function __wbg_finalize_init(instance, module) {
    wasm = instance.exports;
    __wbg_init.__wbindgen_wasm_module = module;
    cachedInt32Memory0 = null;
    cachedUint8Memory0 = null;
    return wasm;
  }
  async function __wbg_init(input) {
    if (wasm !== void 0) return wasm;
    if (typeof input === "undefined") {
      input = new URL("squoosh_oxipng_bg.wasm", "about:blank");
    }
    const imports = __wbg_get_imports();
    if (typeof input === "string" || typeof Request === "function" && input instanceof Request || typeof URL === "function" && input instanceof URL) {
      input = fetch(input);
    }
    __wbg_init_memory(imports);
    const { instance, module } = await __wbg_load(await input, imports);
    return __wbg_finalize_init(instance, module);
  }
  var squoosh_oxipng_default = __wbg_init;
  var isServiceWorker = globalThis.ServiceWorkerGlobalScope !== void 0;
  var isRunningInCloudFlareWorkers = isServiceWorker && typeof self !== "undefined" && globalThis.caches && globalThis.caches.default !== void 0;
  var isRunningInNode = typeof process === "object" && process.release && process.release.name === "node";
  if (isRunningInCloudFlareWorkers || isRunningInNode) {
    if (!globalThis.ImageData) {
      globalThis.ImageData = class ImageData {
        constructor(data, width, height) {
          this.data = data;
          this.width = width;
          this.height = height;
        }
      };
    }
    if (false) {
      import_meta.url = "https://localhost";
    }
    if (typeof self !== "undefined" && self.location === void 0) {
      self.location = { href: "" };
    }
  }

  // src/codec.js
  var LEVELS = ["lossless", "balanced", "max"];
  var DEFAULT_LEVEL = "balanced";
  var CODEC_ID = { png: "oxipng", jpeg: "mozjpeg", webp: "libwebp" };
  var PNG_LEVELS = {
    lossless: { level: 1 },
    balanced: { level: 2 },
    max: { level: 3 }
  };
  var JPEG_LEVELS = {
    lossless: { quality: 90 },
    balanced: { quality: 80 },
    max: { quality: 65 }
  };
  var PNG_TO_JPEG_LEVELS = {
    balanced: { quality: 88, progressive: true, optimize_coding: true, auto_subsample: false, chroma_subsample: 1, quant_table: 3 },
    max: { quality: 80, progressive: true, optimize_coding: true, auto_subsample: false, chroma_subsample: 1, quant_table: 3 }
  };
  var WEBP_LEVELS = {
    lossless: { quality: 90, method: 4 },
    balanced: { quality: 80, method: 5 },
    max: { quality: 65, method: 6 }
  };
  var WASM_FILES = {
    jpeg: "mozjpeg_enc.wasm",
    webp: "webp_enc.wasm",
    webpSimd: "webp_enc_simd.wasm",
    oxipng: "squoosh_oxipng_bg.wasm"
  };
  var ready = { png: false, jpeg: false, webp: false };
  var initError = {};
  var initPromise = null;
  function normalizeLevel(level) {
    return LEVELS.indexOf(level) >= 0 ? level : DEFAULT_LEVEL;
  }
  function status() {
    return { png: ready.png, jpeg: ready.jpeg, webp: ready.webp };
  }
  function errors() {
    return { ...initError };
  }
  async function compile(bytes) {
    const buf = bytes instanceof ArrayBuffer ? bytes : bytes.buffer ? bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) : new ArrayBuffer(0);
    return WebAssembly.compile(buf);
  }
  async function initJpegCodec(loadWasm2, wasmBase2) {
    const bytes = await loadWasm2(WASM_FILES.jpeg);
    const module = await compile(bytes);
    await init(module, { locateFile: (p) => wasmBase2 + p });
    ready.jpeg = true;
  }
  async function initWebpCodec(loadWasm2, wasmBase2) {
    let useSimd = false;
    try {
      useSimd = await simd();
    } catch (_) {
      useSimd = false;
    }
    const bytes = await loadWasm2(useSimd ? WASM_FILES.webpSimd : WASM_FILES.webp);
    const module = await compile(bytes);
    await init2(module, { locateFile: (p) => wasmBase2 + p });
    ready.webp = true;
  }
  async function initOxipngCodec(loadWasm2) {
    const bytes = await loadWasm2(WASM_FILES.oxipng);
    await squoosh_oxipng_default(bytes);
    ready.png = true;
  }
  function initCodecs(loadWasm2, wasmBase2 = "") {
    if (initPromise) return initPromise;
    const tasks = [
      ["png", () => initOxipngCodec(loadWasm2)],
      ["jpeg", () => initJpegCodec(loadWasm2, wasmBase2)],
      ["webp", () => initWebpCodec(loadWasm2, wasmBase2)]
    ];
    initPromise = Promise.all(tasks.map(async ([name, run]) => {
      try {
        await run();
      } catch (e) {
        ready[name] = false;
        initError[name] = String(e && e.message || e);
      }
    })).then(() => status());
    return initPromise;
  }
  async function optimisePngBytes(pngBytes, level) {
    const opts = PNG_LEVELS[normalizeLevel(level)];
    const u8 = pngBytes instanceof Uint8Array ? pngBytes : new Uint8Array(pngBytes);
    const out = optimise(u8, opts.level, false, false);
    return out instanceof Uint8Array ? out : new Uint8Array(out);
  }
  async function encodeImageData(format, imageData, level) {
    const lvl = normalizeLevel(level);
    if (format === "jpeg") {
      const out = await encode(imageData, JPEG_LEVELS[lvl]);
      return new Uint8Array(out);
    }
    if (format === "webp") {
      const out = await encode2(imageData, WEBP_LEVELS[lvl]);
      return new Uint8Array(out);
    }
    throw new Error("encodeImageData: unsupported format " + format);
  }
  function hasTransparentPixels(rgba) {
    const d = rgba && rgba.data ? rgba.data : rgba;
    if (!d) return false;
    for (let i = 3; i < d.length; i += 4) {
      if (d[i] < 255) return true;
    }
    return false;
  }
  function jpegConversionQuality(level) {
    const opts = PNG_TO_JPEG_LEVELS[normalizeLevel(level)] || PNG_TO_JPEG_LEVELS.balanced;
    return Math.max(0.4, Math.min(1, (opts.quality || 88) / 100));
  }
  async function encodeJpegForConversion(imageData, level) {
    const opts = PNG_TO_JPEG_LEVELS[normalizeLevel(level)] || PNG_TO_JPEG_LEVELS.balanced;
    return new Uint8Array(await encode(imageData, opts));
  }

  // src/worker.js
  var VERSION = "1.2.5";
  var MSG_TAG = 1;
  var PNG_SKIP_OPTIMISE_RATIO = 0.4;
  var PNG_SKIP_MIN_BYTES_PER_PIXEL = 0.5;
  var wasmBase = "";
  var initDone = null;
  function log(...args) {
    try {
      console.log("[st-chatu8-compress:worker]", ...args);
    } catch (_) {
    }
  }
  function loadWasm(name) {
    const url = new URL(name, wasmBase || self.location.href).href;
    return fetch(url, { credentials: "same-origin" }).then((res) => {
      if (!res.ok) throw new Error("wasm fetch " + name + " → HTTP " + res.status);
      return res.arrayBuffer();
    });
  }
  function ensureInit(base) {
    if (!initDone) {
      wasmBase = base || new URL("./wasm/", self.location.href).href;
      initDone = initCodecs(loadWasm, wasmBase);
    }
    return initDone;
  }
  async function decodeToImageData(bytes, format) {
    const mime = MIME_BY_FORMAT[format];
    const blob = new Blob([bytes], { type: mime });
    if (typeof createImageBitmap !== "function") throw new Error("createImageBitmap unavailable");
    let bitmap;
    try {
      bitmap = await createImageBitmap(blob, { imageOrientation: "from-image", premultiplyAlpha: "none", colorSpaceConversion: "default" });
    } catch (_) {
      bitmap = await createImageBitmap(blob);
    }
    const width = bitmap.width;
    const height = bitmap.height;
    try {
      const canvas = new OffscreenCanvas(width, height);
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) throw new Error("OffscreenCanvas 2d context unavailable");
      ctx.drawImage(bitmap, 0, 0);
      const imageData = ctx.getImageData(0, 0, width, height);
      return { data: imageData.data, width, height };
    } finally {
      if (typeof bitmap.close === "function") bitmap.close();
    }
  }
  async function flattenToOpaque(imageData, r, g, b) {
    const width = imageData.width;
    const height = imageData.height;
    const canvas = new OffscreenCanvas(width, height);
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("OffscreenCanvas 2d context unavailable");
    ctx.fillStyle = "rgb(" + r + "," + g + "," + b + ")";
    ctx.fillRect(0, 0, width, height);
    const tmp = new OffscreenCanvas(width, height);
    const tctx = tmp.getContext("2d");
    if (!tctx) throw new Error("OffscreenCanvas 2d context unavailable");
    tctx.putImageData(imageData, 0, 0);
    ctx.drawImage(tmp, 0, 0);
    const out = ctx.getImageData(0, 0, width, height);
    return { data: out.data, width, height };
  }
  async function encodeCanvasJpeg(imageData, quality) {
    try {
      if (typeof OffscreenCanvas !== "function" || typeof imageData !== "object" || !imageData) return null;
      const width = imageData.width;
      const height = imageData.height;
      if (!width || !height) return null;
      const canvas = new OffscreenCanvas(width, height);
      const ctx = canvas.getContext("2d");
      if (!ctx) return null;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, width, height);
      try {
        const tmp = new OffscreenCanvas(width, height);
        const tctx = tmp.getContext("2d");
        if (tctx) {
          tctx.putImageData(imageData, 0, 0);
          ctx.drawImage(tmp, 0, 0);
        } else {
          ctx.drawImage(await createImageBitmap(new ImageData(imageData.data, width, height)), 0, 0);
        }
      } catch (_) {
        ctx.drawImage(await createImageBitmap(new ImageData(imageData.data, width, height)), 0, 0);
      }
      if (typeof canvas.convertToBlob !== "function") return null;
      const blob = await canvas.convertToBlob({ type: "image/jpeg", quality });
      if (!blob || !blob.size) return null;
      return new Uint8Array(await blob.arrayBuffer());
    } catch (_) {
      return null;
    }
  }
  async function canDecodeOutput(u8, mime) {
    if (typeof createImageBitmap !== "function") return true;
    try {
      const blob = new Blob([u8], { type: mime });
      const bitmap = await createImageBitmap(blob);
      if (bitmap && typeof bitmap.close === "function") bitmap.close();
      return true;
    } catch (_) {
      return false;
    }
  }
  async function runCompress(msg) {
    const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
    const bytes = msg.bytes instanceof ArrayBuffer ? new Uint8Array(msg.bytes) : new Uint8Array(0);
    const before = bytes.byteLength;
    const level = normalizeLevel(msg.level);
    const format = sniffFormat(bytes);
    const fast = msg.fast === true;
    const verifyOpt = msg.verify === void 0 ? true : msg.verify;
    if (SUPPORTED_FORMATS.indexOf(format) < 0) {
      return { ok: false, reason: "unsupported", message: "format=" + format, before };
    }
    if (isAnimated(bytes, format)) {
      return { ok: false, reason: "unsupported", message: "animated " + format, before };
    }
    await ensureInit(wasmBase);
    if (!status()[format]) {
      return { ok: false, reason: "codec-unavailable", message: (errors() || {})[format] || format + " codec init failed", before };
    }
    const allowFormatChange = msg.allowFormatChange === true;
    const flattenAlpha = msg.flattenAlpha !== false;
    const keepMetadata = msg.keepMetadata === true;
    let metaSegments = 0;
    let metaFields = [];
    let out = null;
    let width = 0;
    let height = 0;
    let outputFormat = format;
    let hasAlpha = null;
    let pngBytes = null;
    let jpegBytes = null;
    let jpegUsedSource = "";
    let skippedPngOptimise = false;
    let flattened = false;
    let decodeFailed = false;
    const failMeta = () => ({
      metaSegments,
      metaFields,
      codec: CODEC_ID[outputFormat],
      mime: MIME_BY_FORMAT[outputFormat],
      outputFormat,
      hasAlpha,
      pngBytes,
      jpegBytes,
      before,
      after: before,
      level,
      width,
      height,
      format,
      skippedPngOptimise,
      fastMode: fast,
      verified: false
    });
    if (format === "png") {
      const info = pngHeaderInfo(bytes);
      const headerNoAlpha = !!(info && !info.hasAlphaChannel);
      const wantConversion = allowFormatChange && level !== "lossless";
      if (!wantConversion) {
        if (fast) {
          hasAlpha = headerNoAlpha ? false : null;
          return Object.assign({ ok: false, reason: "fast-mode-skip", message: "fast mode: png kept as-is (format change disabled)" }, failMeta());
        }
        const pngOut = await optimisePngBytes(bytes, level);
        pngBytes = pngOut.byteLength;
        out = pngOut;
        if (headerNoAlpha) {
          hasAlpha = false;
        } else if (level !== "lossless") {
          try {
            const imageData = await decodeToImageData(bytes, "png");
            width = imageData.width;
            height = imageData.height;
            hasAlpha = hasTransparentPixels(imageData);
          } catch (_) {
            hasAlpha = null;
          }
        } else {
          hasAlpha = null;
        }
      } else {
        let imageData = null;
        try {
          imageData = await decodeToImageData(bytes, "png");
          width = imageData.width;
          height = imageData.height;
          hasAlpha = headerNoAlpha ? false : hasTransparentPixels(imageData);
        } catch (_) {
          imageData = null;
          decodeFailed = true;
          hasAlpha = headerNoAlpha ? false : null;
        }
        if (imageData && hasAlpha === true) {
          try {
            imageData = await flattenToOpaque(imageData, 255, 255, 255);
            hasAlpha = false;
            flattened = true;
          } catch (_) {
          }
        }
        if (!imageData) {
          return Object.assign({ ok: false, reason: "decode-unavailable", message: "PNG 解码失败（WebView 缺少 OffscreenCanvas/createImageBitmap？）" }, failMeta());
        }
        if (imageData) {
          let jpegOut = await encodeJpegForConversion(imageData, level);
          let jpegSource = "mozjpeg";
          if (jpegOut.byteLength > before * 0.5) {
            const canvasOut = await encodeCanvasJpeg(imageData, jpegConversionQuality(level));
            if (canvasOut && canvasOut.byteLength > 0 && canvasOut.byteLength < jpegOut.byteLength) {
              jpegOut = canvasOut;
              jpegSource = "canvas";
            }
          }
          if (keepMetadata) {
            var metaOk = false;
            try {
              var metaRes = null;
              if (format === "png") metaRes = await buildPngMetadataSegments(bytes, "st-chatu8-compress " + VERSION);
              else if (format === "jpeg") {
                var oldSegs = extractJpegMetadataSegments(bytes);
                metaRes = { segments: oldSegs, fields: oldSegs.length ? ["jpeg-app"] : [] };
              }
              if (metaRes && metaRes.fields) metaFields = metaRes.fields || [];
              if (metaRes && metaRes.segments && metaRes.segments.length) {
                jpegOut = injectJpegSegments(jpegOut, metaRes.segments);
                metaSegments = metaRes.segments.length;
                metaOk = true;
              } else if (format === "png" && metaRes && metaRes.fields && metaRes.fields.indexOf("Comment") >= 0) {
                metaFields = metaRes.fields;
              }
            } catch (err) {
              metaFields = metaFields || [];
            }
            if (format === "png" && (metaFields || []).indexOf("Comment") >= 0 && !metaOk) {
              return Object.assign({ ok: false, reason: "metadata-lost", message: "源图带 NAI 参数但没能写进 JPEG，已保留原图" }, failMeta());
            }
          }
          jpegBytes = jpegOut.byteLength;
          const pixels = width * height;
          const densePng = pixels > 0 && before / pixels >= PNG_SKIP_MIN_BYTES_PER_PIXEL;
          if (fast) {
            out = jpegOut;
            outputFormat = "jpeg";
            skippedPngOptimise = true;
          } else if (densePng && jpegOut.byteLength <= before * PNG_SKIP_OPTIMISE_RATIO) {
            out = jpegOut;
            outputFormat = "jpeg";
            skippedPngOptimise = true;
          } else {
            const pngOut = await optimisePngBytes(bytes, level);
            pngBytes = pngOut.byteLength;
            if (jpegOut.byteLength < pngOut.byteLength) {
              out = jpegOut;
              outputFormat = "jpeg";
            } else {
              out = pngOut;
            }
          }
          if (outputFormat === "jpeg") jpegUsedSource = jpegSource;
        } else if (fast) {
          return Object.assign({
            ok: false,
            reason: "fast-mode-skip",
            message: imageData ? "fast mode: transparent png kept as-is" : "fast mode: png decode failed"
          }, failMeta());
        } else {
          const pngOut = await optimisePngBytes(bytes, level);
          pngBytes = pngOut.byteLength;
          out = pngOut;
        }
      }
    } else {
      const imageData = await decodeToImageData(bytes, format);
      width = imageData.width;
      height = imageData.height;
      out = await encodeImageData(format, imageData, level);
      if (keepMetadata && format === "jpeg") {
        let oldSegs2 = [];
        let metaOk2 = false;
        try {
          oldSegs2 = extractJpegMetadataSegments(bytes);
          if (oldSegs2.length) {
            out = injectJpegSegments(out, oldSegs2);
            metaSegments = oldSegs2.length;
            metaFields = ["jpeg-app"];
            metaOk2 = true;
          }
        } catch (err) {
          metaFields = [];
        }
        if (oldSegs2.length && !metaOk2) {
          return Object.assign({ ok: false, reason: "metadata-lost", message: "源 JPEG 带元数据但没能写进压缩结果，已保留原图" }, failMeta());
        }
      }
    }
    const after = out.byteLength;
    const ms = (typeof performance !== "undefined" ? performance.now() : Date.now()) - t0;
    const meta = {
      codec: CODEC_ID[outputFormat],
      mime: MIME_BY_FORMAT[outputFormat],
      outputFormat,
      hasAlpha,
      pngBytes,
      jpegBytes,
      before,
      after,
      ms,
      level,
      width,
      height,
      format,
      skippedPngOptimise,
      flattened,
      decodeFailed,
      jpegSource: jpegUsedSource,
      metaSegments,
      metaFields,
      fastMode: fast
    };
    if (after >= before) {
      return Object.assign({ ok: false, reason: "not-smaller", workerVersion: VERSION }, meta);
    }
    let verified = false;
    const shouldVerify = verifyOpt === true || verifyOpt === "auto" && outputFormat !== format;
    if (shouldVerify) {
      const okOutput = await canDecodeOutput(out, MIME_BY_FORMAT[outputFormat]);
      if (!okOutput) {
        return Object.assign({ ok: false, reason: "verify-failed", message: "output could not be decoded" }, meta);
      }
      verified = true;
    }
    const buffer = out.byteOffset === 0 && out.byteLength === out.buffer.byteLength ? out.buffer : out.slice().buffer;
    return Object.assign({ ok: true, __transfer: [buffer], buffer, verified, flattened, decodeFailed, jpegSource: jpegUsedSource, fastMode: fast, workerVersion: VERSION }, meta);
  }
  var queue = { chain: Promise.resolve() };
  function handle(message) {
    const msg = message || {};
    const id = msg.id;
    if (msg.type === "init") {
      const base = msg.wasmBase || new URL("./wasm/", self.location.href).href;
      return ensureInit(base).then(() => {
        const sup = status();
        log("ready", JSON.stringify(sup));
        return { type: "ready", supported: sup, errors: errors(), codecIds: CODEC_ID, levels: LEVELS, defaultLevel: DEFAULT_LEVEL, wasmBase, wasmFiles: WASM_FILES, version: VERSION };
      });
    }
    if (msg.type === "compress") {
      return runCompress(msg);
    }
    if (msg.type === "ping") {
      return { type: "pong", t: Date.now(), state: { wasmBase, initialized: !!initDone, supported: status() } };
    }
    return { type: "error", reason: "bad-request", message: "unknown type " + String(msg.type) };
  }
  self.onmessage = (event) => {
    const msg = event.data || {};
    const id = msg.id;
    queue.chain = queue.chain.catch(() => {
    }).then(() => handle(msg)).then((result) => {
      const payload = Object.assign({ __c8c: MSG_TAG, id, ok: result && result.ok !== false }, result || {});
      const transfer = payload.__transfer;
      delete payload.__transfer;
      if (Array.isArray(transfer)) self.postMessage(payload, transfer);
      else self.postMessage(payload);
    }).catch((e) => {
      self.postMessage({ __c8c: MSG_TAG, id, ok: false, reason: "worker-error", message: String(e && e.message || e), stack: e && e.stack ? String(e.stack).slice(0, 1200) : void 0 });
    });
    void id;
  };
})();
