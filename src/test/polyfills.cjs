if (typeof globalThis.setImmediate === "undefined") {
  globalThis.setImmediate = (callback, ...args) =>
    setTimeout(callback, 0, ...args)
}

if (typeof globalThis.clearImmediate === "undefined") {
  globalThis.clearImmediate = (id) =>
    clearTimeout(id)
}
