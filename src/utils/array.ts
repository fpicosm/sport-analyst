type Sortable = number | string | boolean | null | undefined;
type SortKey<T> = keyof T | ((item: T) => Sortable);
type SortDir = "asc" | "desc";
type SortField<T> = [SortKey<T>, SortDir?];

function compare(a: Sortable, b: Sortable): number {
  // null/undefined always go last (before applying direction)
  const aNil = a == null;
  const bNil = b == null;

  if (aNil || bNil) return aNil === bNil ? 0 : aNil ? 1 : -1;

  // numbers and booleans compare numerically (false < true)
  if (typeof a !== "string" && typeof b !== "string")
    return Number(a) - Number(b);
  return String(a).localeCompare(String(b));
}

export function sort<T>(items: T[], fields: SortField<T>[]) {
  const getters = fields.map(([key, dir = "asc"]) => ({
    getValue:
      typeof key === "function" ? key : (item: T) => item[key] as Sortable,
    dir: dir === "desc" ? -1 : 1,
  }));

  return items.toSorted((a, b) => {
    for (const { getValue, dir } of getters) {
      const aVal = getValue(a);
      const bVal = getValue(b);

      // keep nulls last regardless of direction
      if (aVal == null || bVal == null) {
        const result = compare(aVal, bVal);
        if (result !== 0) return result;
        continue;
      }

      const result = compare(aVal, bVal) * dir;
      if (result !== 0) return result;
    }

    return 0;
  });
}
