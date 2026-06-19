type ClassValue = string | number | false | null | undefined | ClassValue[];

function flatten(arr: ClassValue[], out: string[] = []): string[] {
  for (const v of arr) {
    if (v === false || v === null || v === undefined) continue;
    if (Array.isArray(v)) flatten(v, out);
    else out.push(String(v).trim());
  }
  return out;
}

export function cn(...inputs: ClassValue[]) {
  return flatten(inputs).join(' ');
}
