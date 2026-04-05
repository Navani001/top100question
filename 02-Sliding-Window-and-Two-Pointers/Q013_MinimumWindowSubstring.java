package sliding_window_two_pointers;

/**
 * Problem Statement:
 * Given two strings s and t of lengths m and n respectively, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. If there is no such substring, return the empty string "".
 * 
 * Examples:
 * Example 1:
 * Input: s = "ADOBECODEBANC", t = "ABC"
 * Output: "BANC"
 * Explanation: We grow the window greedily rightwards. Upon fully capturing 'A', 'B', 'C' dynamically, we optimize the left boundary incrementally until invalid, keeping track of min window.
 * 
 * Example 2:
 * Input: s = "a", t = "a"
 * Output: "a"
 * Explanation: Straightforward direct match.
 * 
 * Example 3:
 * Input: s = "a", t = "aa"
 * Output: ""
 * Explanation: Insufficient identical letters inside 's' natively evaluated.
 * 
 * Expected Time & Space Complexity:
 * Time: O(M + N)
 * Space: O(M + N)
 * 
 * Edge Cases:
 * - t is larger than s.
 * - Multiple identical characters required in t.
 * 
 * Follow-up Questions:
 * - Could you return ALL such valid minimum windows if there are multiples?
 */
public class Q013_MinimumWindowSubstring {
    // Problem description only. Practice implementing your solution here.
}
