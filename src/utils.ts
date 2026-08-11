export const hashCode = (name: string): number => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    const character = name.charCodeAt(i);
    hash = (hash << 5) - hash + character;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash);
};

export const getModulus = (num: number, max: number): number => {
  return num % max;
};

/**
 * Retrieves the nth digit from a given number.
 *
 * @param number - The number from which to extract the digit.
 * @param ntn - The position of the digit to retrieve, where 0 is the rightmost digit.
 * @returns The digit at the specified position.
 *
 * @example
 * // returns 3
 * getDigit(12345, 2);
 *
 * @example
 * // returns 9
 * getDigit(98765, 4);
 */
export const getDigit = (number: number, ntn: number): number => {
  return Math.floor((number / Math.pow(10, ntn)) % 10);
};

/**
 * Determines whether the digit at a specified position in a number is even.
 * @param number - The number to extract the digit from.
 * @param ntn - The position of the digit to check (0-indexed from the right).
 * @returns `true` if the digit at the specified position is even, `false` otherwise.
 */
export const getBoolean = (number: number, ntn: number): boolean => {
  return !(getDigit(number, ntn) % 2);
};

/**
 * Calculates the angle in degrees between the positive x-axis and the point (x, y).
 * @param x - The x-coordinate of the point.
 * @param y - The y-coordinate of the point.
 * @returns The angle in degrees, ranging from -180 to 180.
 */
export const getAngle = (x: number, y: number): number => {
  return (Math.atan2(y, x) * 180) / Math.PI;
};

export const getUnit = (number: number, range: number, index?: number): number => {
  const value = number % range;

  if (index && getDigit(number, index) % 2 === 0) {
    return -value;
  } else {
    return value;
  }
};

export const getRandomColor = (number: number, colors: string[], range: number): string => {
  return colors[number % range];
};

export const getContrast = (hexcolor: string): string => {
  // If a leading # is provided, remove it
  if (hexcolor.startsWith('#')) {
    hexcolor = hexcolor.slice(1);
  }

  // Convert to RGB value
  const r = parseInt(hexcolor.substring(0, 2), 16);
  const g = parseInt(hexcolor.substring(2, 4), 16);
  const b = parseInt(hexcolor.substring(4, 6), 16);

  // Get YIQ ratio
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;

  // Check contrast
  return yiq >= 128 ? '#000000' : '#FFFFFF';
};
