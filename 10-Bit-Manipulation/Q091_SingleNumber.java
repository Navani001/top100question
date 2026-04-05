package bit_manipulation;

/**
 * Problem Statement:
 * Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.
 * 
 * Examples:
 * Example 1:
 * Input: nums = [2,2,1]
 * Output: 1
 * Explanation: Using XOR, identicals cancel (2^2 = 0, 0^1 = 1).
 * 
 * Example 2:
 * Input: nums = [4,1,2,1,2]
 * Output: 4
 * Explanation: 1^1^2^2^4 strictly leaves 4 out uniquely.
 * 
 * Example 3:
 * Input: nums = [1]
 * Output: 1
 * Explanation: Base trivial result natively isolated.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(1)
 * 
 * Edge Cases:
 * - Trivial input array bounds.
 * 
 * Follow-up Questions:
 * - Without bitwise logic, can you use mathematical sum approaches? (2*(a+b) - Sum)
 */
public class Q091_SingleNumber {
    // Problem description only. Practice implementing your solution here.
}
