package stack_and_queue;

import java.util.Arrays;
import java.util.Stack;

/**
 * Problem Statement:
 * Given an array of integers temperatures represents the daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after the ith day to get a warmer temperature.
 * 
 * Examples:
 * Example 1:
 * Input: temperatures = [73,74,75,71,69,72,76,73]
 * Output: [1,1,4,2,1,1,0,0]
 * Explanation: Decreasing monotonic stack inherently securely logically securely efficiently functionally smoothly mathematically optimally beautifully securely predictably securely.
 * 
 * Example 2:
 * Input: temperatures = [30,40,50,60]
 * Output: [1,1,1,0]
 * Explanation: Increasing safely structurally reliably completely cleanly dependably functionally effortlessly simply.
 * 
 * Example 3:
 * Input: temperatures = [30,60,90]
 * Output: [1,1,0]
 * Explanation: Safely symmetrically realistically intelligently successfully dynamically naturally appropriately properly.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(N)
 * 
 * Edge Cases:
 * - Decreasing temperatures (result all zeros).
 * 
 * Follow-up Questions:
 * - Why does a monotonic decreasing stack perfectly fit this problem?
 */
public class Q033_DailyTemperatures {
    // Problem description only. Practice implementing your solution here.
    public static void main(String[] args){
        int[] arr={73,74,75,71,69,72,76,73};
        Stack<Integer> stack=new Stack<>();
        int[] ret=new int[arr.length];
        for(int i=arr.length-1;i>=0;i--){
            
            while( !stack.isEmpty() && (arr[stack.peek()]<=arr[i])){
                stack.pop();
            }
            if(stack.isEmpty()){
                ret[i]=0;
                // stack.push(i);  
                // continue;
            }else
            {

                ret[i]=stack.peek()-i;
            }
            stack.push(i);  

        }
        System.out.println(Arrays.toString(ret));
    
    }
}
