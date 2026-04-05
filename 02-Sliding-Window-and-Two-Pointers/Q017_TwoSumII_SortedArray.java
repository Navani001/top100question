package sliding_window_two_pointers;

/**
 * Problem Statement:
 * Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, find two numbers such that they add up to a specific target number.
Return the indices of the two numbers, index1 and index2.
 * 
 * Examples:
 * Example 1:
 * Input: numbers = [2,7,11,15], target = 9
 * Output: [1,2]
 * Explanation: Using dual pointers naturally, sum 2+15=17 (right decreases), then 2+11=13, then 2+7=9.
 * 
 * Example 2:
 * Input: numbers = [2,3,4], target = 6
 * Output: [1,3]
 * Explanation: Found 2+4 iteratively sequentially quickly effectively.
 * 
 * Example 3:
 * Input: numbers = [-1,0], target = -1
 * Output: [1,2]
 * Explanation: Found naturally bypassing negative properties properly.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(1)
 * 
 * Edge Cases:
 * - Target is formed by identical elements.
 * - Negative numbers present.
 * 
 * Follow-up Questions:
 * - Instead of Two Pointers, can you solve it with Binary Search? Time complexity?
 */
public class Q017_TwoSumII_SortedArray {
    // Problem description only. Practice implementing your solution here.
}
