/**
 * Find the maximum value in an array of numbers.
 * Returns null for empty arrays.
 * Runs in O(n) time, O(1) space.
 */

export function findMaximum(nums: number[]): number | null {
    if (nums.length === 0) return null;
    
    const first = nums[0];
    if (first === undefined) return null;
    
    let max = first;
    for (let i = 1; i < nums.length; i++) {
      const current = nums[i];
      if (current !== undefined && current > max) {
        max = current;
      }
    }
    return max;
  }
  
  