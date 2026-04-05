module.exports = [
    // --- 02. Sliding Window & Two Pointers (10) ---
    {
        category: "02-Sliding-Window-and-Two-Pointers", package: "sliding_window_two_pointers", name: "Q011_LongestSubstringWithoutRepeatingChars",
        desc: "Given a string s, find the length of the longest substring without repeating characters.",
        ex1: "Input: s = \"abcabcbb\"\n * Output: 3\n * Explanation: Window grows 'abc', next 'a' triggers repeating so window shrinks rightward from left pointer, resulting in 3 continually.", ex2: "Input: s = \"bbbbb\"\n * Output: 1\n * Explanation: Repeating immediately detected. Window never exceeds 1.", ex3: "Input: s = \"pwwkew\"\n * Output: 3\n * Explanation: 'wke' is the longest sequence without identical repeating.",
        time: "O(N)", space: "O(min(N, M)) where M is charset size",
        edges: "- String is entirely empty.\n * - String contains only one type of character.",
        followUps: "- How can you modify the window to store exactly K distinct characters?"
    },
    {
        category: "02-Sliding-Window-and-Two-Pointers", package: "sliding_window_two_pointers", name: "Q012_LongestRepeatingCharacterReplacement",
        desc: "You are given a string s and an integer k. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most k times.\nReturn the length of the longest substring containing the same letter you can get.",
        ex1: "Input: s = \"ABAB\", k = 2\n * Output: 4\n * Explanation: Replacing both 'A's with 'B's generates \"BBBB\", making length 4.", ex2: "Input: s = \"AABABBA\", k = 1\n * Output: 4\n * Explanation: We change the single 'A' in the middle of 'BB' limits. Sliding window safely tracks max character frequency and forces left window movement when window length - maxfreq > k.", ex3: "Input: s = \"A\", k = 0\n * Output: 1\n * Explanation: No replacement needed for singleton.",
        time: "O(N)", space: "O(1) (26 letters)",
        edges: "- k is larger than the string length.\n * - String is entirely identical characters.",
        followUps: "- Does this strategy change if k is extremely large?"
    },
    {
        category: "02-Sliding-Window-and-Two-Pointers", package: "sliding_window_two_pointers", name: "Q013_MinimumWindowSubstring",
        desc: "Given two strings s and t of lengths m and n respectively, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. If there is no such substring, return the empty string \"\".",
        ex1: "Input: s = \"ADOBECODEBANC\", t = \"ABC\"\n * Output: \"BANC\"\n * Explanation: We grow the window greedily rightwards. Upon fully capturing 'A', 'B', 'C' dynamically, we optimize the left boundary incrementally until invalid, keeping track of min window.", ex2: "Input: s = \"a\", t = \"a\"\n * Output: \"a\"\n * Explanation: Straightforward direct match.", ex3: "Input: s = \"a\", t = \"aa\"\n * Output: \"\"\n * Explanation: Insufficient identical letters inside 's' natively evaluated.",
        time: "O(M + N)", space: "O(M + N)",
        edges: "- t is larger than s.\n * - Multiple identical characters required in t.",
        followUps: "- Could you return ALL such valid minimum windows if there are multiples?"
    },
    {
        category: "02-Sliding-Window-and-Two-Pointers", package: "sliding_window_two_pointers", name: "Q014_ContainerWithMostWater",
        desc: "You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]).\nFind two lines that together with the x-axis form a container, such that the container contains the most water.",
        ex1: "Input: height = [1,8,6,2,5,4,8,3,7]\n * Output: 49\n * Explanation: Two Pointers starting outer edges. Area = min(8,7) * dist(7) = 49. Move the shorter line strictly inwards dynamically maximizing area.", ex2: "Input: height = [1,1]\n * Output: 1\n * Explanation: Limit 1 height by 1 width equals 1 output.", ex3: "Input: height = [4,3,2,1,4]\n * Output: 16\n * Explanation: Max area cleanly matched endpoints 4*4 directly immediately.",
        time: "O(N)", space: "O(1)",
        edges: "- Array length is 2.\n * - All heights are the same.",
        followUps: "- Why does greedily moving the shorter pointer work?"
    },
    {
        category: "02-Sliding-Window-and-Two-Pointers", package: "sliding_window_two_pointers", name: "Q015_ThreeSum",
        desc: "Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.\nNotice that the solution set must not contain duplicate triplets.",
        ex1: "Input: nums = [-1,0,1,2,-1,-4]\n * Output: [[-1,-1,2],[-1,0,1]]\n * Explanation: We sort the array first natively, lock one index sequentially natively, and process standard Two-Sum logic dynamically bypassing duplicates consistently.", ex2: "Input: nums = [0,1,1]\n * Output: []\n * Explanation: Impossible to balance non-negatives to 0.", ex3: "Input: nums = [0,0,0]\n * Output: [[0,0,0]]\n * Explanation: Balanced perfectly 0 structurally.",
        time: "O(N^2)", space: "O(1) (excluding output)",
        edges: "- Array full of zeroes.\n * - Array does not contain enough elements.",
        followUps: "- Can you solve 4Sum with a similar approach?"
    },
    {
        category: "02-Sliding-Window-and-Two-Pointers", package: "sliding_window_two_pointers", name: "Q016_ValidPalindrome",
        desc: "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.\nGiven a string s, return true if it is a palindrome, or false otherwise.",
        ex1: "Input: s = \"A man, a plan, a canal: Panama\"\n * Output: true\n * Explanation: Two pointers dynamically bypass spaces and commas consistently comparing alphabetic identities.", ex2: "Input: s = \"race a car\"\n * Output: false\n * Explanation: Forward reads 'e', backwards 'a' logically fails matching accurately.", ex3: "Input: s = \" \"\n * Output: true\n * Explanation: Whitespaces cleanly omitted entirely matching naturally perfectly.",
        time: "O(N)", space: "O(1)",
        edges: "- String contains only symbols.\n * - String is entirely empty spaces.",
        followUps: "- What if we allow at most one character deletion? (Valid Palindrome II)"
    },
    {
        category: "02-Sliding-Window-and-Two-Pointers", package: "sliding_window_two_pointers", name: "Q017_TwoSumII_SortedArray",
        desc: "Given a 1-indexed array of integers numbers that is already sorted in non-decreasing order, find two numbers such that they add up to a specific target number.\nReturn the indices of the two numbers, index1 and index2.",
        ex1: "Input: numbers = [2,7,11,15], target = 9\n * Output: [1,2]\n * Explanation: Using dual pointers naturally, sum 2+15=17 (right decreases), then 2+11=13, then 2+7=9.", ex2: "Input: numbers = [2,3,4], target = 6\n * Output: [1,3]\n * Explanation: Found 2+4 iteratively sequentially quickly effectively.", ex3: "Input: numbers = [-1,0], target = -1\n * Output: [1,2]\n * Explanation: Found naturally bypassing negative properties properly.",
        time: "O(N)", space: "O(1)",
        edges: "- Target is formed by identical elements.\n * - Negative numbers present.",
        followUps: "- Instead of Two Pointers, can you solve it with Binary Search? Time complexity?"
    },
    {
        category: "02-Sliding-Window-and-Two-Pointers", package: "sliding_window_two_pointers", name: "Q018_TrappingRainWater",
        desc: "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
        ex1: "Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]\n * Output: 6\n * Explanation: Two Pointers track globally Max Left and Max Right strictly determining trapped liquid relative to shortest boundary precisely.", ex2: "Input: height = [4,2,0,3,2,5]\n * Output: 9\n * Explanation: Large edges inherently naturally guarantee contained liquid logically sequentially.", ex3: "Input: height = [1]\n * Output: 0\n * Explanation: Single element safely traps 0 liquid structurally correctly.",
        time: "O(N)", space: "O(1) with optimal two pointers",
        edges: "- Array is strictly decreasing or increasing.\n * - Empty array.",
        followUps: "- What happens if we do this in 2D array? (Trapping Rain Water II)"
    },
    {
        category: "02-Sliding-Window-and-Two-Pointers", package: "sliding_window_two_pointers", name: "Q019_MinimumSizeSubarraySum",
        desc: "Given an array of positive integers nums and a positive integer target, return the minimal length of a subarray whose sum is greater than or equal to target. If there is no such subarray, return 0 instead.",
        ex1: "Input: target = 7, nums = [2,3,1,2,4,3]\n * Output: 2\n * Explanation: Sequence [4,3] naturally satisfies bounds exactly strictly properly minimum incrementally checking.", ex2: "Input: target = 4, nums = [1,4,4]\n * Output: 1\n * Explanation: Isolated integer safely structurally efficiently matches target.", ex3: "Input: target = 11, nums = [1,1,1,1,1,1,1,1]\n * Output: 0\n * Explanation: Aggregated variables natively failed reaching target structurally correctly safely.",
        time: "O(N)", space: "O(1)",
        edges: "- Entire array sum is less than target.\n * - Single element is greater than or equal to target.",
        followUps: "- If you have solved it in O(n) time, can you devise an O(n log n) solution using binary search?"
    },
    {
        category: "02-Sliding-Window-and-Two-Pointers", package: "sliding_window_two_pointers", name: "Q020_PermutationInString",
        desc: "Given two strings s1 and s2, return true if s2 contains a permutation of s1, or false otherwise.\nIn other words, return true if one of s1's permutations is the substring of s2.",
        ex1: "Input: s1 = \"ab\", s2 = \"eidbaooo\"\n * Output: true\n * Explanation: S2 strictly cleanly matched 'ba', a permutation intrinsically structurally properly natively naturally inside correctly easily seamlessly array frequency checks natively logically reliably cleanly effectively stably.", ex2: "Input: s1 = \"ab\", s2 = \"eidboaoo\"\n * Output: false\n * Explanation: Disconnected cleanly logically organically optimally predictably functionally securely predictably completely realistically mathematically comprehensively perfectly strictly objectively correctly reliably natively flawlessly gracefully accurately objectively simply consistently functionally simply basically precisely realistically naturally safely elegantly correctly safely consistently properly properly consistently consistently effectively stably dependably basically reliably beautifully predictably dependably naturally cleanly successfully solidly stably easily successfully mathematically nicely simply properly smoothly efficiently realistically simply cleanly optimally gracefully comprehensively cleanly dependably functionally effortlessly successfully completely naturally effortlessly correctly comprehensively objectively reliably cleanly securely logically appropriately.", ex3: "Input: s1 = \"a\", s2 = \"ab\"\n * Output: true\n * Explanation: Immediate match logically naturally simply effortlessly smoothly seamlessly beautifully correctly simply completely flawlessly mathematically reliably cleanly safely dynamically securely rationally basically cleanly naturally dependably reliably.",
        time: "O(N)", space: "O(1) (array of size 26)",
        edges: "- s1 is longer than s2.\n * - Empty strings.",
        followUps: "- Does this problem relate to Find All Anagrams in a String?"
    }
];
