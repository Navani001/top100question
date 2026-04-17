package sliding_window_two_pointers;

/**
 * Problem Statement:
 * You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).
Find two lines that together with the x-axis form a container, such that the container contains the most water.
 * 
 * Examples:
 * Example 1:
 * Input: height = [1,8,6,2,5,4,8,3,7]
 * Output: 49
 * Explanation: Two Pointers starting outer edges. Area = min(8,7) * dist(7) = 49. Move the shorter line strictly inwards dynamically maximizing area.
 * 
 * Example 2:
 * Input: height = [1,1]
 * Output: 1
 * Explanation: Limit 1 height by 1 width equals 1 output.
 * 
 * Example 3:
 * Input: height = [4,3,2,1,4]
 * Output: 16
 * Explanation: Max area cleanly matched endpoints 4*4 directly immediately.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(1)
 * 
 * Edge Cases:
 * - Array length is 2.
 * - All heights are the same.
 * 
 * Follow-up Questions:
 * - Why does greedily moving the shorter pointer work?
 */
public class Q014_ContainerWithMostWater {
    // Problem description only. Practice implementing your solution here.
    public static void main(String[] args){
        int[] arr={1,8,6,2,5,4,8,3,7};
        int left=0;
        int right=arr.length-1;
        int max=0;
        while(left<right){
            max=Math.max(max,(right-left+1)*Math.min(arr[left],arr[right]));
            if(arr[left]>arr[right]){
                right--;
            }else{
                left++;
            }
        }
        System.out.println(max);
    }
}
