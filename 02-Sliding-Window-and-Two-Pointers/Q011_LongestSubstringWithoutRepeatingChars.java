package sliding_window_two_pointers;

/**
 * Problem Statement:
 * Given a string s, find the length of the longest substring without repeating characters.
 * 
 * Examples:
 * Example 1:
 * Input: s = "abcabcbb"
 * Output: 3
 * Explanation: Window grows 'abc', next 'a' triggers repeating so window shrinks rightward from left pointer, resulting in 3 continually.
 * 
 * Example 2:
 * Input: s = "bbbbb"
 * Output: 1
 * Explanation: Repeating immediately detected. Window never exceeds 1.
 * 
 * Example 3:
 * Input: s = "pwwkew"
 * Output: 3
 * Explanation: 'wke' is the longest sequence without identical repeating.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(min(N, M)) where M is charset size
 * 
 * Edge Cases:
 * - String is entirely empty.
 * - String contains only one type of character.
 * 
 * Follow-up Questions:
 * - How can you modify the window to store exactly K distinct characters?
 */
public class Q011_LongestSubstringWithoutRepeatingChars {
    // Problem description only. Practice implementing your solution here.
}
