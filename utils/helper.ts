export const getUniqueCrops = (farms: any[]) => {
  const crops = farms.map((farm) => farm.commodity.name);
  return Array.from(new Set(crops)).join(", ");
};

export function debounce<T extends (...args: any[]) => void>(
  fn: T,
  delay: number
) {
  let timer: NodeJS.Timeout;

  return (...args: Parameters<T>) => {
    if (timer) {
      clearTimeout(timer);
    }
    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

export const hasKeys = (obj: any): boolean => {
  return !!(obj && Object.keys(obj).length > 0);
};

export function cleanObject<T extends Record<string, any>>(
  input: T
): Partial<T> {
  const result: Partial<T> = {};
  Object.keys(input).forEach((key) => {
    const value = input[key as keyof T];
    if (value !== undefined && value !== "") {
      result[key as keyof T] = value as T[keyof T];
    }
  });
  return result;
}
