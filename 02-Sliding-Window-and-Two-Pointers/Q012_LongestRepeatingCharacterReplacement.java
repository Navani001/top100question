package sliding_window_two_pointers;

/**
 * Problem Statement:
 * You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most k times.
Return the length of the longest substring containing the same letter you can get.
 * 
 * Examples:
 * Example 1:
 * Input: s = "ABAB", k = 2
 * Output: 4
 * Explanation: Replacing both 'A's with 'B's generates "BBBB", making length 4.
 * 
 * Example 2:
 * Input: s = "AABABBA", k = 1
 * Output: 4
 * Explanation: We change the single 'A' in the middle of 'BB' limits. Sliding window safely tracks max character frequency and forces left window movement when window length - maxfreq > k.
 * 
 * Example 3:
 * Input: s = "A", k = 0
 * Output: 1
 * Explanation: No replacement needed for singleton.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(1) (26 letters)
 * 
 * Edge Cases:
 * - k is larger than the string length.
 * - String is entirely identical characters.
 * 
 * Follow-up Questions:
 * - Does this strategy change if k is extremely large?
 */
public class Q012_LongestRepeatingCharacterReplacement {
    // Problem description only. Practice implementing your solution here.
    public static void main(String[] args){
        
    }
}
