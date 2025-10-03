export function calculateTotalAmount(input: string): number {
  if (!input.trim()) return 0;
  
  // Split by both commas and newlines, then flatten the array
  const numbers = input
    .split(/[\n,]+/) // Split by newline or comma
    .map(item => item.trim()) // Remove whitespace
    .filter(item => item !== '') // Remove empty strings
    .map(item => {
      const num = parseFloat(item);
      return isNaN(num) ? 0 : num; // Convert to number, default to 0 if invalid
    });
  
  // Sum all numbers
  return numbers.reduce((sum, num) => sum + num, 0);
}