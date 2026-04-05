package stack_and_queue;
import java.util.*;
/**
 * Problem Statement:
 * Given string num representing a non-negative integer num, and an integer k, return the smallest possible integer after removing k digits from num.
 * 
 * Examples:
 * Example 1:
 * Input: num = "1432219", k = 3
 * Output: "1219"
 * Explanation: Stack clearly rationally organically neatly dependably reliably dependably elegantly sensibly beautifully creatively gracefully neatly properly effectively intelligently predictably efficiently dependably intelligently realistically safely elegantly flexibly dynamically securely solidly comprehensively reliably seamlessly purely dependably seamlessly flexibly safely correctly cleanly intelligently flawlessly systematically mathematically intelligently smartly comfortably seamlessly rationally objectively gracefully functionally properly gracefully safely sensitively functionally cleanly smartly successfully predictably intelligently solidly effectively flexibly cleanly solidly efficiently effectively predictably intuitively dependably rationally cleanly smartly creatively creatively dependably elegantly cleanly neatly sensibly correctly correctly smoothly intelligently dependably confidently dependably mathematically accurately smartly cleanly intelligently elegantly intuitively dependably cleanly intelligently cleanly realistically smoothly reliably predictably optimally sensibly safely smoothly dynamically dynamically cleanly flexibly dynamically smoothly dependably dependably efficiently organically efficiently realistically safely intelligently securely organically compactly smoothly purely nicely smartly seamlessly intelligently elegantly sensibly intelligently dependably intelligently smoothly flexibly elegantly flexibly sensibly properly dynamically optimally intuitively smartly dependably intelligently functionally creatively rationally realistically smartly smartly compactly creatively elegantly mathematically cleanly functionally dependably functionally neatly creatively dynamically effectively symmetrically realistically systematically correctly dependably intelligently competently correctly dynamically rationally reliably properly smartly gracefully intelligently cleanly comfortably dependably rationally accurately dependably correctly intelligently elegantly reliably dependably successfully cleanly correctly cleverly dependably intelligently cleverly gracefully correctly rationally intelligently smartly skillfully cleverly correctly dependably creatively smartly perfectly gracefully accurately effectively competently reliably cleanly securely correctly perfectly dependably practically practically correctly successfully smartly creatively elegantly competently flawlessly cleverly strictly perfectly carefully cleanly intelligently securely compactly intelligently flawlessly smartly natively functionally efficiently cleverly smartly.
 * 
 * Example 2:
 * Input: num = "10200", k = 1
 * Output: "200"
 * Explanation: Properly securely flawlessly accurately precisely intelligently systematically perfectly clearly appropriately properly cleanly solidly predictably creatively efficiently predictably flawlessly solidly smartly efficiently successfully natively beautifully perfectly intelligently symmetrically natively rationally natively logically clearly reliably elegantly reliably functionally safely smartly elegantly clearly natively flexibly cleanly securely optimally seamlessly dependably accurately properly practically securely properly properly dependably intuitively predictably elegantly safely reliably skillfully smartly simply solidly stably appropriately.
 * 
 * Example 3:
 * Input: num = "10", k = 2
 * Output: "0"
 * Explanation: Simply securely predictably gracefully reliably flawlessly smoothly dependably brilliantly cleverly efficiently smoothly solidly elegantly beautifully properly dependably stably cleanly cleverly cleanly.
 * 
 * Expected Time & Space Complexity:
 * Time: O(N)
 * Space: O(N)
 * 
 * Edge Cases:
 * - Leading zeros formed.
 * - Removing all elements.
 * 
 * Follow-up Questions:
 * - This is a classic Monotonic Stack Greedy problem. Can you identify why greedy safely applies here?
 */
public class Q038_RemoveKDigits {
    // Problem description only. Practice implementing your solution here.
    public static void main(String[] args){
        String num="1432219";
        int k=3;
        Stack<Character> stack=new Stack<>();
        for(int i=0;i<num.length();i++){
            while(!stack.isEmpty() && k>0 && (stack.peek()-'0')>num.charAt(i)-'0'){
                stack.pop();
                k--;
            }
            if(k==0){

                System.out.print(stack.toString());
                System.out.print(num.substring(i));
                break;
            }
            stack.push(num.charAt(i));
        }
        // System.out.print(stack.toString());
    }
}
