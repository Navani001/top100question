package sliding_window_two_pointers;

/**
 * Problem Statement:
 * Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.
 * 
 * Examples:
 * Example 1:
 * Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]
 * Output: 6
 * Explanation: Two Pointers track globally Max Left and Max Right strictly determining trapped liquid relative to shortest boundary precisely.
 * 
 * Example 2:
 * Input: height = [4,2,0,3,2,5]
 * Output: 9
 * Explanation: Large edges inherently naturally guarantee contained liquid logically sequentially.
 * 
 * Example 3:
 * Input: height = [1]
 * Output: 0
 * Explanation: Single element safely traps 0 liquid structurally correctly.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(1) with optimal two pointers
 * 
 * Edge Cases:
 * - Array is strictly decreasing or increasing.
 * - Empty array.
 * 
 * Follow-up Questions:
 * - What happens if we do this in 2D array? (Trapping Rain Water II)
 */
public class Q018_TrappingRainWater {
    // Problem description only. Practice implementing your solution here.
}
