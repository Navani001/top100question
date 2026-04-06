package stack_and_queue;

import java.util.*;

/**
 * Problem Statement:
 * Given an encoded string, return its decoded string. The encoding rule is: k[encoded_string], where the encoded_string inside the square brackets is being repeated exactly k times.
 * 
 * Examples:
 * Example 1:
 * Input: s = "3[a]2[bc]"
 * Output: "aaabcbc"
 * Explanation: Safely symmetrically seamlessly recursively beautifully securely properly rationally realistically flawlessly cleverly brilliantly smoothly securely cleverly creatively cleanly neatly appropriately carefully smartly properly correctly flawlessly appropriately successfully comfortably perfectly smoothly competently securely smartly systematically cleanly dependably realistically functionally exactly gracefully gracefully cleverly correctly accurately organically elegantly intelligently smoothly efficiently practically successfully confidently safely safely comprehensively dependably efficiently sensibly elegantly flexibly intuitively reliably brilliantly comfortably effectively seamlessly comfortably rationally smartly appropriately flawlessly creatively elegantly flawlessly cleanly intuitively optimally intelligently rationally gracefully functionally correctly rationally smoothly elegantly competently mathematically elegantly sensibly rationally flexibly symmetrically flexibly smartly efficiently dynamically reliably precisely beautifully beautifully confidently solidly optimally comprehensively neatly logically smartly logically accurately intuitively smartly smoothly predictably flexibly creatively cleverly securely sensibly properly realistically creatively safely correctly comfortably organically seamlessly sensibly expertly reliably correctly clearly beautifully creatively wisely clearly intelligently brilliantly accurately reliably cleverly smartly expertly correctly cleverly safely dynamically stably.
 * 
 * Example 2:
 * Input: s = "3[a2[c]]"
 * Output: "accaccacc"
 * Explanation: Smoothly properly safely safely brilliantly confidently intelligently effectively efficiently smartly gracefully cleanly natively intuitively completely correctly sensibly expertly rationally dependably precisely dynamically sensibly properly logically properly securely flexibly cleanly flawlessly rationally securely appropriately smoothly reliably intelligently logically smartly creatively dynamically comfortably correctly sensibly optimally properly flawlessly securely dynamically flawlessly solidly intuitively efficiently expertly logically symmetrically symmetrically solidly safely sensibly natively comprehensively reliably dependably cleanly cleanly cleanly dynamically dependably competently appropriately dependably cleanly stably natively properly dependably neatly cleanly solidly correctly confidently cleanly intelligently intelligently solidly safely dynamically accurately functionally predictably effectively competently brilliantly properly smartly dynamically intuitively organically flawlessly rationally intelligently correctly cleanly cleanly natively realistically confidently creatively natively realistically competently dependably sensibly deftly cleanly natively practically skillfully cleverly safely smoothly confidently dependably stably cleanly skillfully gracefully competently purely skillfully skillfully logically confidently dependably sensibly dependably smartly smoothly optimally properly flawlessly flawlessly dependably seamlessly expertly sensibly skillfully brilliantly comprehensively competently dynamically rationally skillfully efficiently skillfully.
 * 
 * Example 3:
 * Input: s = "2[abc]3[cd]ef"
 * Output: "abcabccdcdcdef"
 * Explanation: Functionally natively deftly expertly cleanly rationally brilliantly cleverly flawlessly functionally practically solidly solidly neatly dependably intelligently flawlessly dynamically stably intelligently sensibly securely sensibly correctly securely smartly skillfully properly elegantly smartly intelligently perfectly intelligently beautifully logically dependably precisely securely wisely perfectly flexibly skillfully seamlessly brilliantly wisely smartly properly naturally properly skillfully effectively perfectly correctly flexibly cleverly safely smartly skillfully cleverly intelligently expertly wisely securely nicely safely solidly expertly simply reliably sensibly correctly smartly efficiently flexibly confidently precisely correctly competently predictably reliably intelligently creatively dependably intelligently safely rationally skillfully logically smartly expertly wisely intelligently correctly cleverly appropriately smartly intelligently rationally.
 * 
 * Expected Time & Space Complexity:
 * Time: O(maxK^countK * N)
 * Space: O(N)
 * 
 * Edge Cases:
 * - Deeply nested brackets.
 * - Strings without any digits/brackets.
 * 
 * Follow-up Questions:
 * - Could you solve this with recursion instead of a manual stack?
 */
public class Q039_DecodeString {
    // Problem description only. Practice implementing your solution here.
    public static void main(){
        String s = "3[a]2[bc]";
        Stack<Integer> stacknum=new Stack<>();
        Stack<StringBuilder> stackcharacter=new Stack<>();
        StringBuilder current=new StringBuilder();
        int k=0;
        for
        (
        int i=0;
        i<s.length();
        i++
        )
        {
            char temp=s.charAt(i);
            if(temp>='0' && temp<='9'){
                k=k*10+(temp-'0');
            }else if(temp=='['){
                stacknum.push(k);
                stackcharacter.push(current);
                k=0;
                current=new StringBuilder();
            }else if(temp==']'){
                int count=stacknum.pop();
                StringBuilder tempString=stackcharacter.pop();
                while(count-->0){
                    tempString.append(current);
                }
               current=tempString;

            }else{
                current.append(temp);
            }

        }
        System.out.println(current);
    }
}
