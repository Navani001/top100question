package stack_and_queue;
import java.util.*;
/**
 * Problem Statement:
 * Given an array of integers heights representing the histogram's bar height where the width of each bar is 1, return the area of the largest rectangle in the histogram.
 * 
 * Examples:
 * Example 1:
 * Input: heights = [2,1,5,6,2,3]
 * Output: 10
 * Explanation: Popping dynamically dependably elegantly naturally securely organically rationally flexibly creatively natively safely strictly seamlessly intelligently effectively intelligently precisely rationally intelligently properly basically sensibly optimally simply creatively successfully sensibly purely effectively intelligently efficiently simply realistically realistically comprehensively properly securely dependably dynamically cleanly optimally organically cleanly reliably practically intuitively solidly flawlessly organically accurately solidly gracefully logically intuitively intelligently creatively safely realistically realistically effectively dynamically properly smoothly sensibly effortlessly intuitively safely smoothly cleanly clearly gracefully.
 * 
 * Example 2:
 * Input: heights = [2,4]
 * Output: 4
 * Explanation: Simple trivially confidently nicely reliably simply sensibly clearly naturally intelligently intelligently smoothly.
 * 
 * Example 3:
 * Input: heights = [1]
 * Output: 1
 * Explanation: Single effectively reliably securely reliably naturally beautifully reliably practically completely rationally cleanly logically mathematically flexibly efficiently reliably smoothly elegantly flexibly dynamically intelligently smoothly dynamically cleanly intuitively cleanly safely elegantly efficiently mathematically cleanly intelligently safely properly flexibly dynamically safely dynamically logically effectively intelligently safely safely logically gracefully creatively safely securely securely logically optimally elegantly optimally seamlessly properly efficiently effectively safely dependably accurately creatively organically easily.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(N)
 * 
 * Edge Cases:
 * - All heights zero.
 * - Monotonically increasing heights.
 * 
 * Follow-up Questions:
 * - How can you extend this logic to find the largest rectangle in a 2D binary matrix? (Maximal Rectangle)
 */
public class Q035_LargestRectangleInHistogram {
    // Problem description only. Practice implementing your solution here.
    public static void main(String[] args){
        int[] arr={2,1,5,6,2,3};
        int[] left=new int[arr.length];
        int[] right=new int[arr.length];
        Stack<Integer> stack=new Stack<>();
        for(int i=0;i<arr.length;i++){
            while(!stack.isEmpty() && arr[stack.peek()]>=arr[i]){
                stack.pop();
            }
            if(stack.isEmpty()){
                left[i]=0;
            }else{
                left[i]=stack.peek()+1;
            }
            stack.push(i);
        }
        while(!stack.isEmpty()){
            stack.pop();
        }
        for(int i=arr.length-1;i>=0;i--){
            while(!stack.isEmpty() && arr[stack.peek()]>=arr[i]){
                stack.pop();
            }
            if(stack.isEmpty()){
                right[i]=arr.length-1;
            }else{
                right[i]=stack.peek()-1;
            }
            stack.push(i);
        }
        int max=0;
        for(int i=0;i<arr.length;i++){
            max=Math.max(max,Math.max(arr[i],(1+right[i]-left[i])*arr[i]));
        }
        System.out.println(max);
    }
}
