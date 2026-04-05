package bit_manipulation;

/**
 * Problem Statement:
 * Write a function that takes an unsigned integer and returns the number of '1' bits it has.
 * 
 * Examples:
 * Example 1:
 * Input: n = 11 (1011 in binary)
 * Output: 3
 * Explanation: Removing lowest bit iteratively (n & n-1).
 * 
 * Example 2:
 * Input: n = 128
 * Output: 1
 * Explanation: 10000000 has obviously unique isolated 1.
 * 
 * Example 3:
 * Input: n = -3
 * Output: 31
 * Explanation: Negative two's complement flips all boundaries.
 * 
 * Expected Time & Space Complexity:
 * Time: O(1)
 * Space: O(1)
 * 
 * Edge Cases:
 * - Max unsigned integer edgecases limits bounds.
 * 
 * Follow-up Questions:
 * - Why is `n & (n - 1)` so incredibly efficient functionally?
 */
public class Q092_NumberOf1Bits {
    // Problem description only. Practice implementing your solution here.
}
