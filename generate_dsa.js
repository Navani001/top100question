const fs = require('fs');
const path = require('path');

const part1 = require('./questions_1_5.js');
const part2 = require('./questions_6_10.js');

const allQuestions = [...part1, ...part2];

allQuestions.forEach(q => {
    // Ensure directory exists
    const dir = path.join(__dirname, q.category);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }

    // Format the Java file text
    const fileContent = `package ${q.package};

/**
 * Problem Statement:
 * ${q.desc}
 * 
 * Examples:
 * Example 1:
 * ${q.ex1}
 * 
 * Example 2:
 * ${q.ex2}
 * 
 * Example 3:
 * ${q.ex3}
 * 
 * Expected Time & Space Complexity:
 * Time: ${q.time}
 * Space: ${q.space}
 * 
 * Edge Cases:
 * ${q.edges}
 * 
 * Follow-up Questions:
 * ${q.followUps}
 */
public class ${q.name} {
    // Problem description only. Practice implementing your solution here.
}
`;

    const filePath = path.join(dir, `${q.name}.java`);
    fs.writeFileSync(filePath, fileContent, 'utf8');
});

console.log(`Successfully generated ${allQuestions.length} DSA Java files!`);
