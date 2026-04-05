package greedy;

/**
 * Problem Statement:
 * Assign candy efficiently relative strictly to neighbors.
 * 
 * Examples:
 * Example 1:
 * Input: ratings = [1,0,2]
 * Output: 5
 * Explanation: Forward iteration matches right requirements, backwards matched left limits (2,1,2 sums 5).
 * 
 * Example 2:
 * Input: ratings = [1,2,2]
 * Output: 4
 * Explanation: Identical ratings don't necessarily need identical extra quantities.
 * 
 * Example 3:
 * Input: ratings = [1]
 * Output: 1
 * Explanation: Minimum 1 candy strictly allocated.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(N)
 * 
 * Edge Cases:
 * - Steadily decreasing sequential ranges maxing backward peaks.
 * 
 * Follow-up Questions:
 * - Can this be performed absolutely inside single peak/valley iteration logic?
 */
public class Q090_Candy {
    // Problem description only. Practice implementing your solution here.
}
