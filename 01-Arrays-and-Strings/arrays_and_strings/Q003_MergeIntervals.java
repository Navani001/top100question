package arrays_and_strings;

import java.util.*;
/**
 * Problem Statement:
 * Given an array of intervals where intervals[i] = [start_i, end_i], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.
 * 
 * Examples:
 * Example 1:
 * Input: intervals = [[1,3],[2,6],[8,10],[15,18]]
 * Output: [[1,6],[8,10],[15,18]]
 * Explanation: Since intervals [1,3] and [2,6] overlap (3 >= 2), merge them into [1,6].
 * 
 * Example 2:
 * Input: intervals = [[1,4],[4,5]]
 * Output: [[1,5]]
 * Explanation: Intervals [1,4] and [4,5] overlap completely at exactly 4, merging to [1,5].
 * 
 * Example 3:
 * Input: intervals = [[1,4],[0,4]]
 * Output: [[0,4]]
 * Explanation: Sorted first makes it [0,4], [1,4]. They overlap, so merge to [0,4].
 * 
 * Expected Time & Space Complexity:
 * Time: O(N log N)
 * Space: O(N)
 * 
 * Edge Cases:
 * - Completely overlapping intervals.
 * - Empty interval list.
 * 
 * Follow-up Questions:
 * - How do you count the minimum number of arrows to burst balloons? (Similar pattern)
 */
public class Q003_MergeIntervals {
    // Problem description only. Practice implementing your solution here.
    public static void main(String[] args){
        int[][] arr={{1,4},{4,5}};
        Arrays.sort(arr,(a,b)->a[1]-b[1]);
        int start=-1;
        int curr=-1;
        for(int i=0;i<arr.length;i++){
            if(start==-1){
                start=i;
                curr=i;
            }else{
                if(arr[curr][1]>=arr[i][0]){
                    curr=i;
                }else{
                    System.out.println(arr[start][0]+"-> "+arr[curr][1]);
                    curr=i;
                    start=i;
                }
            }
        }
        if(start!=-1)
        System.out.println(arr[start][0]+"-> "+arr[curr][1]);
    }
}
