const TIMESTAMP_KEYS = new Set(["createdAt", "updatedAt"]);

export function stripTimestamps<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((item) => stripTimestamps(item)) as T;
  }

  if (value && typeof value === "object" && value.constructor === Object) {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([key]) => !TIMESTAMP_KEYS.has(key))
        .map(([key, item]) => [key, stripTimestamps(item)]),
    ) as T;
  }

  return value;
}
