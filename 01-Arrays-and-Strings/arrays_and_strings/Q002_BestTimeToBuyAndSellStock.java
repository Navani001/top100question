package arrays_and_strings;

/**
 * Problem Statement:
 * You are given an array prices where prices[i] is the price of a given stock on the ith day.
You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.
 * 
 * Examples:
 * Example 1:
 * Input: prices = [7,1,5,3,6,4]
 * Output: 5
 * Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5. Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.
 * 
 * Example 2:
 * Input: prices = [7,6,4,3,1]
 * Output: 0
 * Explanation: Using the minimum tracker, no future price is higher than a previous minimum, so max profit is 0.
 * 
 * Example 3:
 * Input: prices = [2,4,1]
 * Output: 2
 * Explanation: Buy at 2 (min so far) and sell at 4 for profit 2. 1 occurs later but cannot be sold at 4.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(1)
 * 
 * Edge Cases:
 * - Only decreasing prices.
 * - Length of array is 1 (cannot buy and sell).
 * 
 * Follow-up Questions:
 * - What if you can buy and sell multiple times? (Best Time to Buy and Sell Stock II)
 */
public class Q002_BestTimeToBuyAndSellStock {
    // Problem description only. Practice implementing your solution here.
}
