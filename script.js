"use strict";

const STORAGE_KEY = "bluept.codetraining.v3";
const PLAYGROUND_STORAGE_KEY = "bluept.codetraining.playground.v1";
const PLAYGROUND_STARTERS = {
  blank: {
    name: "Untitled project",
    html: '<main class="hello-card">\n  <span class="spark">✦</span>\n  <p class="eyebrow">YOUR LITTLE CORNER OF THE INTERNET</p>\n  <h1>Hello, world.</h1>\n  <p>Change this page and make it your own.</p>\n  <button id="sayHello">Say hello</button>\n</main>',
    css: 'body {\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  margin: 0;\n  background: #f3f1ed;\n  color: #242321;\n  font-family: system-ui, sans-serif;\n}\n.hello-card {\n  position: relative;\n  max-width: 440px;\n  padding: 48px;\n  border: 1px solid rgba(0, 0, 0, .08);\n  border-radius: 28px;\n  background: rgba(255, 255, 255, .8);\n  box-shadow: 0 24px 70px rgba(40, 35, 25, .1);\n}\n.eyebrow { color: #758779; font-size: 11px; letter-spacing: .12em; }\nh1 { margin: 12px 0; font-size: clamp(42px, 9vw, 68px); letter-spacing: -.06em; }\nbutton { border: 0; border-radius: 12px; background: #27372c; color: white; padding: 12px 18px; font: inherit; cursor: pointer; }\n.spark { position: absolute; top: 24px; right: 28px; color: #d29d4c; font-size: 24px; }',
    js: 'document.querySelector("#sayHello").addEventListener("click", () => {\n  console.log("You made this. Nice work!");\n});'
  },
  game: {
    name: "Star catcher",
    html: '<main class="game-card">\n  <span class="eyebrow">A TINY ARCADE GAME</span>\n  <div class="star" aria-hidden="true">✦</div>\n  <h1>Catch a star.</h1>\n  <p>Make a little game. One tap, one point, one very shiny star.</p>\n  <div class="score" aria-live="polite"><span id="score">0</span><small>stars caught</small></div>\n  <button id="catchStar">Catch a star <span>✦</span></button>\n  <p class="tip">Psst… change the code to make it yours.</p>\n</main>',
    css: 'body { min-height: 100vh; display: grid; place-items: center; margin: 0; background: radial-gradient(circle at 50% 20%, #414b72, #171b32 66%); color: #f5f2e9; font-family: system-ui, sans-serif; }\n.game-card { width: min(390px, calc(100% - 48px)); box-sizing: border-box; padding: 32px; border: 1px solid rgba(255,255,255,.16); border-radius: 26px; background: rgba(255,255,255,.08); box-shadow: 0 24px 80px rgba(0,0,0,.24); text-align: center; }\n.eyebrow, .tip { color: #b6bdd5; font-size: 11px; letter-spacing: .12em; }\n.star { margin: 25px 0 4px; color: #f5cf73; font-size: 54px; text-shadow: 0 0 40px rgba(245,207,115,.45); animation: float 2.4s ease-in-out infinite; }\nh1 { margin: 0; font-size: 38px; letter-spacing: -.05em; }\n.game-card > p:not(.tip) { color: #d0d4e2; line-height: 1.6; }\n.score { display: grid; gap: 2px; margin: 22px 0; }\n.score span { font-size: 44px; font-variant-numeric: tabular-nums; }\n.score small { color: #b6bdd5; }\nbutton { width: 100%; border: 0; border-radius: 13px; background: #f5cf73; color: #28243a; padding: 14px; font: 700 14px system-ui, sans-serif; cursor: pointer; transition: transform .2s ease; }\nbutton:hover { transform: translateY(-2px); }\n.tip { margin: 18px 0 0; letter-spacing: 0; }\n@keyframes float { 50% { transform: translateY(-8px) rotate(8deg); } }',
    js: 'let stars = 0;\nconst score = document.querySelector("#score");\ndocument.querySelector("#catchStar").addEventListener("click", () => {\n  stars += 1;\n  score.textContent = stars;\n  console.log("Stars caught:", stars);\n});'
  },
  site: {
    name: "My little website",
    html: '<header class="topbar"><a class="wordmark" href="#">little / studio</a><span>MADE BY YOU</span></header>\n<main>\n  <p class="eyebrow">A SMALL INTRODUCTION</p>\n  <h1>Hi, I’m <span>Alex.</span><br>I make things.</h1>\n  <p class="intro">A little personal website can be the start of something big. Change the words, colors, and cards to make this page yours.</p>\n  <section class="cards">\n    <article><span>01</span><h2>Things I love</h2><p>Drawing, music, and the perfect cup of tea.</p></article>\n    <article><span>02</span><h2>Things I’m learning</h2><p>How to turn little ideas into real things.</p></article>\n  </section>\n  <button id="hello">Send a little hello ↗</button>\n</main>\n<footer>Made with curiosity, and a few lines of code.</footer>',
    css: 'body { max-width: 940px; min-height: 100vh; margin: auto; padding: 28px clamp(22px, 6vw, 72px); box-sizing: border-box; background: #faf8f3; color: #23241f; font-family: system-ui, sans-serif; }\n.topbar { display: flex; justify-content: space-between; align-items: center; padding-bottom: 20px; border-bottom: 1px solid #e8e4dc; color: #77786e; font-size: 11px; }\n.wordmark { color: #334b3c; font-size: 15px; font-weight: 750; text-decoration: none; }\nmain { padding: clamp(55px, 10vh, 100px) 0 54px; }\n.eyebrow, .cards article > span { color: #65816e; font-size: 10px; font-weight: 700; letter-spacing: .12em; }\nh1 { margin: 18px 0; font-size: clamp(52px, 10vw, 94px); line-height: .96; letter-spacing: -.075em; }\nh1 span { color: #6b9276; }\n.intro { max-width: 510px; color: #707169; font-size: 16px; line-height: 1.75; }\n.cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin: 38px 0 24px; }\n.cards article { border: 1px solid #e8e4dc; border-radius: 18px; background: white; padding: 20px; }\n.cards h2 { margin: 12px 0 5px; font-size: 17px; }\n.cards p, footer { color: #77786e; font-size: 12px; line-height: 1.6; }\nbutton { border: 0; border-radius: 11px; background: #344c3b; color: white; padding: 12px 16px; font: 650 12px system-ui, sans-serif; cursor: pointer; }\nfooter { padding: 16px 0; border-top: 1px solid #e8e4dc; }\n@media (max-width: 520px) { .cards { grid-template-columns: 1fr; } }',
    js: 'document.querySelector("#hello").addEventListener("click", () => {\n  console.log("Thanks for stopping by!");\n});'
  }
};

const PLAYGROUND_FILE_NAMES = { html: "index.html", css: "styles.css", js: "script.js" };

const HERO_IDEAS = [
  {
    label: "A TINY IDEA · LUA",
    note: "keep_learning()",
    result: "✓ Hello, you!",
    code: '<em>01</em> <strong>print</strong>(<span>"hello, you"</span>)<br /><em>02</em> <b>next_level</b> = true'
  },
  {
    label: "A TINY IDEA · PYTHON",
    note: "small_steps = magic",
    result: "✓ Loop unlocked",
    code: '<em>01</em> <b>for</b> step <b>in</b> range(<span>3</span>):<br /><em>02</em> &nbsp; <strong>print</strong>(<span>"keep going"</span>)'
  },
  {
    label: "A TINY IDEA · JAVASCRIPT",
    note: "curiosity.map(grow)",
    result: "✓ Idea in motion",
    code: '<em>01</em> <b>const</b> idea = <span>"you"</span>;<br /><em>02</em> <strong>console.log</strong>(idea + <span>" can!"</span>);'
  },
  {
    label: "A TINY IDEA · SQL",
    note: "select * from wonder",
    result: "✓ One curious human",
    code: '<em>01</em> <b>SELECT</b> <span>"curiosity"</span><br /><em>02</em> <b>FROM</b> tiny_steps;'
  }
];

const CHALLENGES = {
  lua: [
    {
      id: "lua-hello", title: "Say Hello", difficulty: "Starter", xp: 15,
      description: 'Print the exact words <code>Hello, World!</code> to the console.',
      hint: 'Lua uses print(...) to write a line. Put the text in quotes.',
      expected: "Hello, World!",
      starterCode: "-- Write your solution here",
      solution: 'print("Hello, World!")',
      check(code) {
        if (!/\bprint\s*\(/i.test(code)) return fail("Use print() to send text to the console.");
        const text = extractLuaStrings(code);
        if (!text.includes("Hello, World!")) return fail('The console should print exactly "Hello, World!".');
        return pass("Hello, World!", "Nice — Lua knows how to say hello.");
      }
    },
    {
      id: "lua-hero", title: "Hero Greeting", difficulty: "Warmup", xp: 20,
      description: 'Create a local variable named <code>hero</code> with the value <code>Nova</code>, then print <code>Hello, Nova!</code>',
      hint: 'In Lua, local values are declared with local. Concatenate strings with ..',
      expected: "Hello, Nova!",
      starterCode: "-- Write your solution here",
      solution: 'local hero = "Nova"\nprint("Hello, " .. hero .. "!")',
      check(code) {
        if (!/\blocal\s+hero\s*=\s*["']Nova["']/i.test(code)) return fail('Declare local hero = "Nova" first.');
        if (!/\bprint\s*\(/i.test(code)) return fail("Use print() to show the greeting.");
        if (!code.includes("..") || !/hero/i.test(code)) return fail("Join the greeting string with the hero variable using ..");
        return pass("Hello, Nova!", "Excellent — Nova has entered the scene.");
      }
    },
    {
      id: "lua-counting", title: "Counting Loop", difficulty: "Builder", xp: 25,
      description: "Use a Lua <code>for</code> loop to print the numbers <code>1</code>, <code>2</code>, and <code>3</code> on separate lines.",
      hint: "A numeric Lua loop looks like for i = 1, 3 do ... end.",
      expected: "1\n2\n3",
      starterCode: "-- Write your solution here",
      solution: "for i = 1, 3 do\n  print(i)\nend",
      check(code) {
        if (!/\bfor\s+\w+\s*=\s*1\s*,\s*3\s+do\b/i.test(code)) return fail("Create a for loop from 1 through 3.");
        if (!/\bend\b/i.test(code)) return fail("A Lua for loop needs an end.");
        if (!/\bprint\s*\(\s*\w+\s*\)/i.test(code)) return fail("Print the loop variable inside the loop.");
        return pass("1\n2\n3", "Clean counting — loop complete.");
      }
    },
    {
      id: "lua-double", title: "Double Function", difficulty: "Challenge", xp: 35,
      description: "Define <code>double(n)</code>, return <code>n * 2</code>, and print <code>double(7)</code>.",
      hint: "Define a function with one parameter, return a calculated value, then call it with 7.",
      expected: "14",
      starterCode: "-- Write your solution here",
      solution: "function double(n)\n  return n * 2\nend\n\nprint(double(7))",
      check(code) {
        if (!/\bfunction\s+double\s*\(\s*n\s*\)/i.test(code)) return fail("Define a function named double with one parameter named n.");
        if (!/\breturn\s+n\s*\*\s*2\b/i.test(code)) return fail("The function should return n * 2.");
        if (!/\bend\b/i.test(code)) return fail("The Lua function needs an end.");
        if (!/\bprint\s*\(\s*double\s*\(\s*7\s*\)\s*\)/i.test(code)) return fail("Print the result of double(7).");
        return pass("14", "Function mastered — 7 doubled is 14.");
      }
    }
  ],
  python: [
    {
      id: "python-hello", title: "Hello Python", difficulty: "Starter", xp: 15,
      description: 'Print the exact words <code>Hello, Python!</code> to the console.',
      hint: "Python uses print() and either single or double quotes.",
      expected: "Hello, Python!",
      starterCode: "# Write your solution here",
      solution: 'print("Hello, Python!")',
      check(code) {
        if (!/\bprint\s*\(/i.test(code)) return fail("Use print() to send text to the console.");
        const text = extractPythonStrings(code);
        if (!text.includes("Hello, Python!")) return fail('The console should print exactly "Hello, Python!".');
        return pass("Hello, Python!", "Hello, Python — a fine start.");
      }
    },
    {
      id: "python-banner", title: "F-String Banner", difficulty: "Warmup", xp: 20,
      description: 'Create <code>name = "Blue"</code>, then print <code>Welcome, Blue</code> using an f-string.',
      hint: "Prefix the string with f so Python substitutes the value inside its braces.",
      expected: "Welcome, Blue",
      starterCode: "# Write your solution here",
      solution: 'name = "Blue"\nprint(f"Welcome, {name}")',
      check(code) {
        if (!/\bname\s*=\s*["']Blue["']/i.test(code)) return fail('Set name equal to "Blue".');
        if (!/\bprint\s*\(\s*f["']Welcome,\s*\{name\}["']\s*\)/i.test(code)) return fail("Use an f-string inside print() to display Welcome, Blue.");
        return pass("Welcome, Blue", "A crisp banner, with a warm welcome.");
      }
    },
    {
      id: "python-adder", title: "Adder Function", difficulty: "Builder", xp: 30,
      description: "Define <code>add(a, b)</code> that returns <code>a + b</code>, then print <code>add(4, 6)</code>.",
      hint: "Define a function with two parameters, indent its return statement, and call it with 4 and 6.",
      expected: "10",
      starterCode: "# Write your solution here",
      solution: "def add(a, b):\n  return a + b\n\nprint(add(4, 6))",
      check(code) {
        if (!/\bdef\s+add\s*\(\s*a\s*,\s*b\s*\)\s*:/i.test(code)) return fail("Define add(a, b) with a colon.");
        if (!/\breturn\s+a\s*\+\s*b\b/i.test(code)) return fail("The add function should return a + b.");
        if (!/\bprint\s*\(\s*add\s*\(\s*4\s*,\s*6\s*\)\s*\)/i.test(code)) return fail("Print the result of add(4, 6).");
        return pass("10", "Four and six make ten.");
      }
    }
  ],
  js: [
    {
      id: "js-greeting", title: "Console Greeting", difficulty: "Starter", xp: 15,
      description: 'Log the exact words <code>Hello, JS!</code> with <code>console.log()</code>.',
      hint: "Use console.log(...); and quote the text.",
      expected: "Hello, JS!",
      starterCode: "// Write your solution here",
      solution: 'console.log("Hello, JS!");',
      check(code) {
        if (!/\bconsole\s*\.\s*log\s*\(/i.test(code)) return fail("Use console.log() to write to the console.");
        const text = extractJSStrings(code);
        if (!text.includes("Hello, JS!")) return fail('The console should log exactly "Hello, JS!".');
        return pass("Hello, JS!", "JavaScript is ready for you.");
      }
    },
    {
      id: "js-square", title: "Square Arrow", difficulty: "Warmup", xp: 20,
      description: 'Create <code>square</code> as an arrow function that returns <code>n * n</code>, then log <code>square(5)</code>.',
      hint: "An arrow function can take n and return its square. Log the function's result for 5.",
      expected: "25",
      starterCode: "// Write your solution here",
      solution: "const square = n => n * n;\nconsole.log(square(5));",
      check(code) {
        if (!/\b(?:const|let|var)\s+square\s*=\s*(?:n\s*=>\s*n\s*\*\s*n|\(\s*n\s*\)\s*=>\s*n\s*\*\s*n)\s*;?/i.test(code)) return fail("Create a square arrow function using n => n * n.");
        if (!/\bconsole\s*\.\s*log\s*\(\s*square\s*\(\s*5\s*\)\s*\)\s*;?/i.test(code)) return fail("Log the result of square(5).");
        return pass("25", "Five squared — right on target.");
      }
    },
    {
      id: "js-double-array", title: "Double Array", difficulty: "Builder", xp: 30,
      description: 'Transform <code>[1, 2, 3]</code> with <code>map</code> so each number is doubled, then log the result.',
      hint: "Use map to transform each array value, then log the transformed array.",
      expected: "[ 2, 4, 6 ]",
      starterCode: "// Write your solution here",
      solution: "const doubled = [1, 2, 3].map(n => n * 2);\nconsole.log(doubled);",
      check(code) {
        if (!/\[\s*1\s*,\s*2\s*,\s*3\s*\]\s*\.map\s*\(\s*(?:n\s*=>\s*n\s*\*\s*2|\(?\s*n\s*\)?\s*=>\s*n\s*\*\s*2)\s*\)/i.test(code)) return fail("Map [1, 2, 3] with n => n * 2.");
        if (!/\bconsole\s*\.\s*log\s*\(/i.test(code)) return fail("Log the resulting doubled array.");
        return pass("[ 2, 4, 6 ]", "Every number is doubled.");
      }
    }
  ]
};

const CORE_LANGUAGE_INFO = [
  { id: "lua", name: "Lua", extension: "lua", icon: "λ", color: "lua", description: "Lightweight, playful, and a lovely way to meet programming.", example: 'print("Hello!")', examples: { hello: 'print("Hello!")', variable: 'local score = 10\nprint(score)', condition: 'if score >= 10 then\n  print("Great!")\nend', loop: 'for i = 1, 3 do\n  print(i)\nend', function: 'local function double(n)\n  return n * 2\nend', collection: 'local colors = {"rose", "sage"}' } },
  { id: "python", name: "Python", extension: "py", icon: "Py", color: "python", description: "Friendly, readable, and used for everything from art to AI.", example: 'print("Hello!")', examples: { hello: 'print("Hello!")', variable: 'score = 10\nprint(score)', condition: 'if score >= 10:\n  print("Great!")', loop: 'for i in range(1, 4):\n  print(i)', function: 'def double(n):\n  return n * 2', collection: 'colors = ["rose", "sage"]' } },
  { id: "js", name: "JavaScript", extension: "js", icon: "JS", color: "javascript", description: "Bring ideas to life on the web, one interaction at a time.", example: 'console.log("Hello!")', examples: { hello: 'console.log("Hello!")', variable: 'const score = 10;\nconsole.log(score);', condition: 'if (score >= 10) {\n  console.log("Great!");\n}', loop: 'for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}', function: 'function double(n) {\n  return n * 2;\n}', collection: 'const colors = ["rose", "sage"];' } }
];

const ADDITIONAL_LANGUAGE_INFO = [
  {
    id: "typescript", name: "TypeScript", extension: "ts", icon: "TS", color: "typescript", description: "JavaScript with helpful types that make bigger ideas easier to shape.",
    hello: 'console.log("Hello, TypeScript!");', helloOutput: "Hello, TypeScript!", helloTokens: ['console.log("Hello, TypeScript!")'],
    variable: 'const name: string = "TypeScript";\nconsole.log(`Hi, ${name}!`);', variableOutput: "Hi, TypeScript!", variableTokens: ['const name: string = "TypeScript"', 'console.log(`Hi, ${name}!`)'],
    examples: { hello: 'console.log("Hello!")', variable: 'const score: number = 10;\nconsole.log(score);', condition: 'if (score >= 10) {\n  console.log("Great!");\n}', loop: 'for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}', function: 'function double(n: number): number {\n  return n * 2;\n}', collection: 'const colors: string[] = ["rose", "sage"];' }
  },
  {
    id: "ruby", name: "Ruby", extension: "rb", icon: "Rb", color: "ruby", description: "Expressive and welcoming, with a focus on making code feel natural.",
    hello: 'puts "Hello, Ruby!"', helloOutput: "Hello, Ruby!", helloTokens: ['puts "Hello, Ruby!"'],
    variable: 'name = "Ruby"\nputs "Hi, #{name}!"', variableOutput: "Hi, Ruby!", variableTokens: ['name = "Ruby"', 'puts "Hi, #{name}!"'],
    examples: { hello: 'puts "Hello!"', variable: 'score = 10\nputs score', condition: 'if score >= 10\n  puts "Great!"\nend', loop: '3.times do |i|\n  puts i + 1\nend', function: 'def double(n)\n  n * 2\nend', collection: 'colors = ["rose", "sage"]' }
  },
  {
    id: "go", name: "Go", extension: "go", icon: "Go", color: "go", description: "A clear, fast language for building dependable tools and services.",
    hello: 'package main\n\nimport "fmt"\n\nfunc main() {\n  fmt.Println("Hello, Go!")\n}', helloOutput: "Hello, Go!", helloTokens: ['package main', 'func main()', 'fmt.Println("Hello, Go!")'],
    variable: 'package main\n\nimport "fmt"\n\nfunc main() {\n  name := "Go"\n  fmt.Printf("Hi, %s!\\n", name)\n}', variableOutput: "Hi, Go!", variableTokens: ['name := "Go"', 'fmt.Printf("Hi, %s!\\n", name)'],
    examples: { hello: 'fmt.Println("Hello!")', variable: 'score := 10\nfmt.Println(score)', condition: 'if score >= 10 {\n  fmt.Println("Great!")\n}', loop: 'for i := 1; i <= 3; i++ {\n  fmt.Println(i)\n}', function: 'func double(n int) int {\n  return n * 2\n}', collection: 'colors := []string{"rose", "sage"}' }
  },
  {
    id: "rust", name: "Rust", extension: "rs", icon: "Rs", color: "rust", description: "A thoughtful language for writing fast, reliable programs.",
    hello: 'fn main() {\n  println!("Hello, Rust!");\n}', helloOutput: "Hello, Rust!", helloTokens: ['fn main()', 'println!("Hello, Rust!")'],
    variable: 'fn main() {\n  let name = "Rust";\n  println!("Hi, {}!", name);\n}', variableOutput: "Hi, Rust!", variableTokens: ['let name = "Rust"', 'println!("Hi, {}!", name)'],
    examples: { hello: 'println!("Hello!")', variable: 'let score = 10;\nprintln!("{}", score);', condition: 'if score >= 10 {\n  println!("Great!");\n}', loop: 'for i in 1..=3 {\n  println!("{}", i);\n}', function: 'fn double(n: i32) -> i32 {\n  n * 2\n}', collection: 'let colors = ["rose", "sage"];' }
  },
  {
    id: "java", name: "Java", extension: "java", icon: "Jv", color: "java", description: "A versatile classic for apps, games, and big ideas.",
    hello: 'class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, Java!");\n  }\n}', helloOutput: "Hello, Java!", helloTokens: ['class Main', 'public static void main', 'System.out.println("Hello, Java!")'],
    variable: 'class Main {\n  public static void main(String[] args) {\n    String name = "Java";\n    System.out.println("Hi, " + name + "!");\n  }\n}', variableOutput: "Hi, Java!", variableTokens: ['String name = "Java"', 'System.out.println("Hi, " + name + "!")'],
    examples: { hello: 'System.out.println("Hello!");', variable: 'int score = 10;\nSystem.out.println(score);', condition: 'if (score >= 10) {\n  System.out.println("Great!");\n}', loop: 'for (int i = 1; i <= 3; i++) {\n  System.out.println(i);\n}', function: 'static int doubleIt(int n) {\n  return n * 2;\n}', collection: 'String[] colors = {"rose", "sage"};' }
  },
  {
    id: "c", name: "C", extension: "c", icon: "C", color: "c", description: "Get close to the fundamentals and see how computers think.",
    hello: '#include <stdio.h>\n\nint main(void) {\n  printf("Hello, C!\\n");\n  return 0;\n}', helloOutput: "Hello, C!", helloTokens: ['#include <stdio.h>', 'int main(void)', 'printf("Hello, C!\\n")', 'return 0;'],
    variable: '#include <stdio.h>\n\nint main(void) {\n  char name[] = "C";\n  printf("Hi, %s!\\n", name);\n  return 0;\n}', variableOutput: "Hi, C!", variableTokens: ['char name[] = "C"', 'printf("Hi, %s!\\n", name)'],
    examples: { hello: 'printf("Hello!\\n");', variable: 'int score = 10;\nprintf("%d\\n", score);', condition: 'if (score >= 10) {\n  puts("Great!");\n}', loop: 'for (int i = 1; i <= 3; i++) {\n  printf("%d\\n", i);\n}', function: 'int double_it(int n) {\n  return n * 2;\n}', collection: 'int colors[] = {1, 2, 3};' }
  },
  {
    id: "cpp", name: "C++", extension: "cpp", icon: "C+", color: "cpp", description: "A flexible language for creative apps, games, and high-performance tools.",
    hello: '#include <iostream>\n\nint main() {\n  std::cout << "Hello, C++!" << std::endl;\n  return 0;\n}', helloOutput: "Hello, C++!", helloTokens: ['#include <iostream>', 'int main()', 'std::cout << "Hello, C++!"'],
    variable: '#include <iostream>\n#include <string>\n\nint main() {\n  std::string name = "C++";\n  std::cout << "Hi, " << name << "!" << std::endl;\n}', variableOutput: "Hi, C++!", variableTokens: ['std::string name = "C++"', 'std::cout << "Hi, " << name << "!"'],
    examples: { hello: 'std::cout << "Hello!" << std::endl;', variable: 'int score = 10;\nstd::cout << score << std::endl;', condition: 'if (score >= 10) {\n  std::cout << "Great!" << std::endl;\n}', loop: 'for (int i = 1; i <= 3; i++) {\n  std::cout << i << std::endl;\n}', function: 'int doubleIt(int n) {\n  return n * 2;\n}', collection: 'int colors[] = {1, 2, 3};' }
  },
  {
    id: "csharp", name: "C#", extension: "cs", icon: "C#", color: "csharp", description: "A polished, modern language for games, apps, and creative software.",
    hello: 'using System;\n\nclass Program {\n  static void Main() {\n    Console.WriteLine("Hello, C#!");\n  }\n}', helloOutput: "Hello, C#!", helloTokens: ['using System;', 'static void Main()', 'Console.WriteLine("Hello, C#!")'],
    variable: 'using System;\n\nclass Program {\n  static void Main() {\n    string name = "C#";\n    Console.WriteLine($"Hi, {name}!");\n  }\n}', variableOutput: "Hi, C#!", variableTokens: ['string name = "C#"', 'Console.WriteLine($"Hi, {name}!")'],
    examples: { hello: 'Console.WriteLine("Hello!");', variable: 'int score = 10;\nConsole.WriteLine(score);', condition: 'if (score >= 10) {\n  Console.WriteLine("Great!");\n}', loop: 'for (int i = 1; i <= 3; i++) {\n  Console.WriteLine(i);\n}', function: 'static int Double(int n) {\n  return n * 2;\n}', collection: 'string[] colors = { "rose", "sage" };' }
  },
  {
    id: "php", name: "PHP", extension: "php", icon: "php", color: "php", description: "A friendly way to build websites that respond to people.",
    hello: '<?php\necho "Hello, PHP!";\n?>', helloOutput: "Hello, PHP!", helloTokens: ['<?php', 'echo "Hello, PHP!"'],
    variable: '<?php\n$name = "PHP";\necho "Hi, $name!";\n?>', variableOutput: "Hi, PHP!", variableTokens: ['$name = "PHP"', 'echo "Hi, $name!"'],
    examples: { hello: 'echo "Hello!";', variable: '$score = 10;\necho $score;', condition: 'if ($score >= 10) {\n  echo "Great!";\n}', loop: 'for ($i = 1; $i <= 3; $i++) {\n  echo $i;\n}', function: 'function doubleIt($n) {\n  return $n * 2;\n}', collection: '$colors = ["rose", "sage"];' }
  },
  {
    id: "swift", name: "Swift", extension: "swift", icon: "Sw", color: "swift", description: "A modern, expressive language for apps and playful experiments.",
    hello: 'print("Hello, Swift!")', helloOutput: "Hello, Swift!", helloTokens: ['print("Hello, Swift!")'],
    variable: 'let name = "Swift"\nprint("Hi, \\(name)!")', variableOutput: "Hi, Swift!", variableTokens: ['let name = "Swift"', 'print("Hi, \\(name)!")'],
    examples: { hello: 'print("Hello!")', variable: 'let score = 10\nprint(score)', condition: 'if score >= 10 {\n  print("Great!")\n}', loop: 'for i in 1...3 {\n  print(i)\n}', function: 'func double(_ n: Int) -> Int {\n  n * 2\n}', collection: 'let colors = ["rose", "sage"]' }
  },
  {
    id: "kotlin", name: "Kotlin", extension: "kt", icon: "Kt", color: "kotlin", description: "A modern, expressive language for Android and beyond.",
    hello: 'fun main() {\n  println("Hello, Kotlin!")\n}', helloOutput: "Hello, Kotlin!", helloTokens: ["fun main()", 'println("Hello, Kotlin!")'],
    variable: 'fun main() {\n  val name = "Kotlin"\n  println("Hi, $name!")\n}', variableOutput: "Hi, Kotlin!", variableTokens: ['val name = "Kotlin"', 'println("Hi, $name!")'],
    examples: { hello: 'println("Hello!")', variable: 'val score = 10\nprintln(score)', condition: 'if (score >= 10) {\n  println("Great!")\n}', loop: 'for (i in 1..3) {\n  println(i)\n}', function: 'fun double(n: Int): Int {\n  return n * 2\n}', collection: 'val colors = listOf("rose", "sage")' }
  },
  {
    id: "sql", name: "SQL", extension: "sql", icon: "SQL", color: "sql", description: "Ask questions of data and find exactly the rows you need.",
    hello: "SELECT 'Hello, SQL!' AS greeting;", helloOutput: "Hello, SQL!", helloTokens: ["SELECT 'Hello, SQL!' AS greeting"],
    variable: "WITH learner AS (SELECT 'SQL' AS name)\nSELECT 'Hi, ' || name || '!' AS greeting FROM learner;", variableOutput: "Hi, SQL!", variableTokens: ["SELECT 'SQL' AS name", "'Hi, ' || name || '!'"],
    examples: { hello: "SELECT 'Hello!' AS greeting;", variable: "SELECT 10 AS score;", condition: "SELECT name FROM learners\nWHERE score >= 10;", loop: "SELECT name FROM learners\nORDER BY name;", function: "SELECT name, score * 2 AS double_score\nFROM learners;", collection: "SELECT name FROM learners\nWHERE color IN ('rose', 'sage');" }
  },
  {
    id: "bash", name: "Bash", extension: "sh", icon: "$_", color: "bash", description: "Give your computer friendly little instructions from the command line.",
    hello: 'echo "Hello, Bash!"', helloOutput: "Hello, Bash!", helloTokens: ['echo "Hello, Bash!"'],
    variable: 'name="Bash"\necho "Hi, $name!"', variableOutput: "Hi, Bash!", variableTokens: ['name="Bash"', 'echo "Hi, $name!"'],
    examples: { hello: 'echo "Hello!"', variable: 'score=10\necho "$score"', condition: 'if [ "$score" -ge 10 ]; then\n  echo "Great!"\nfi', loop: 'for i in 1 2 3; do\n  echo "$i"\ndone', function: 'double() {\n  echo "$(( $1 * 2 ))"\n}', collection: 'colors=("rose" "sage")' }
  },
  {
    id: "dart", name: "Dart", extension: "dart", icon: "Da", color: "dart", description: "A cheerful, approachable language for apps and creative ideas.",
    hello: 'void main() {\n  print("Hello, Dart!");\n}', helloOutput: "Hello, Dart!", helloTokens: ["void main()", 'print("Hello, Dart!")'],
    variable: 'void main() {\n  final name = "Dart";\n  print("Hi, $name!");\n}', variableOutput: "Hi, Dart!", variableTokens: ['final name = "Dart"', 'print("Hi, $name!")'],
    examples: { hello: 'print("Hello!");', variable: 'final score = 10;\nprint(score);', condition: 'if (score >= 10) {\n  print("Great!");\n}', loop: 'for (var i = 1; i <= 3; i++) {\n  print(i);\n}', function: 'int doubleIt(int n) {\n  return n * 2;\n}', collection: 'final colors = ["rose", "sage"];' }
  },
  {
    id: "r", name: "R", extension: "R", icon: "R", color: "r", description: "Explore data, patterns, and little discoveries with a language made for analysis.",
    hello: 'cat("Hello, R!\\n")', helloOutput: "Hello, R!", helloTokens: ['cat("Hello, R!'],
    variable: 'name <- "R"\ncat("Hi,", name, "!")', variableOutput: "Hi, R!", variableTokens: ['name <- "R"', 'cat("Hi,", name'],
    examples: { hello: 'cat("Hello!")', variable: 'score <- 10\nprint(score)', condition: 'if (score >= 10) {\n  print("Great!")\n}', loop: 'for (i in 1:3) {\n  print(i)\n}', function: 'double <- function(n) {\n  n * 2\n}', collection: 'colors <- c("rose", "sage")' }
  }
];

const LANGUAGE_INFO = [
  ...CORE_LANGUAGE_INFO,
  ...ADDITIONAL_LANGUAGE_INFO.map(({ hello, helloOutput, helloTokens, variable, variableOutput, variableTokens, ...info }) => info)
];

for (const language of ADDITIONAL_LANGUAGE_INFO) {
  CHALLENGES[language.id] = [
    {
      id: `${language.id}-hello`, title: `Hello, ${language.name}!`, difficulty: "Starter", xp: 15,
      description: `Write a tiny ${language.name} program that displays <code>${escapeHTML(language.helloOutput)}</code>.`,
      hint: `Start with the familiar shape of a ${language.name} program, then make it display the greeting.`,
      expected: language.helloOutput,
      starterCode: getLanguageStarter(language),
      solution: language.hello,
      check(code) {
        return hasCodeSnippets(code, language.helloTokens)
          ? pass(language.helloOutput, `Your first ${language.name} program is alive!`)
          : fail(`Add the ${language.name} program structure and a line that prints "${language.helloOutput}".`);
      }
    },
    {
      id: `${language.id}-variable`, title: "Meet a Variable", difficulty: "Warmup", xp: 20,
      description: `Store <code>${language.name}</code> in a variable named <code>name</code>, then display <code>${escapeHTML(language.variableOutput)}</code>.`,
      hint: "Give a value a name, then use that name when you build the greeting.",
      expected: language.variableOutput,
      starterCode: getLanguageStarter(language),
      solution: language.variable,
      check(code) {
        return hasCodeSnippets(code, language.variableTokens)
          ? pass(language.variableOutput, `You gave your ${language.name} program a little memory.`)
          : fail(`Create the name variable and use it to display "${language.variableOutput}".`);
      }
    }
  ];
}

const COURSE_LEVELS = [
  {
    id: "first-steps", title: "First steps", subtitle: "Get comfortable with code", tone: "mint",
    lessons: [
      { id: "hello", title: "Say hello to code", time: "3 min", concept: "hello", body: "Programs are just instructions. This one asks your computer to say hello. Different languages have their own accent, but the idea is the same: give a clear instruction, and the computer follows it." },
      { id: "variables", title: "Give a value a name", time: "4 min", concept: "variable", body: "A variable is a small labeled box for information. You choose a name, put a value inside, and use that name later. Names make programs easier to read and change." },
      { id: "types", title: "Numbers and words", time: "4 min", concept: "variable", body: "Code works with different kinds of information. Numbers can be added; words (often called strings) can be combined. Keeping values in variables makes those operations reusable." }
    ]
  },
  {
    id: "make-decisions", title: "Make decisions", subtitle: "Teach your code to choose", tone: "peach",
    lessons: [
      { id: "conditions", title: "If this, then that", time: "5 min", concept: "condition", body: "A condition lets a program choose what to do. It asks a true-or-false question, then runs a block only when the answer is yes. This is how programs respond to different situations." },
      { id: "comparisons", title: "Ask better questions", time: "4 min", concept: "condition", body: "Comparisons check whether values are equal, bigger, or smaller. Combine a comparison with an if statement to make your program react to its data." },
      { id: "practice-choices", title: "Put choices together", time: "5 min", concept: "condition", body: "Programs can chain choices together. Start with one condition, then add another path for everything else. Small choices are the building blocks of interactive apps and games." }
    ]
  },
  {
    id: "repeat-and-reuse", title: "Repeat and reuse", subtitle: "Build with loops and functions", tone: "lavender",
    lessons: [
      { id: "loops", title: "Let loops do the repeating", time: "5 min", concept: "loop", body: "When you need to do something several times, a loop saves you from writing the same instruction again and again. A counter can keep track of each turn." },
      { id: "collections", title: "Keep things in a list", time: "5 min", concept: "collection", body: "A collection stores related values together. Instead of naming every color or score separately, put them in a list and work through the items one at a time." },
      { id: "functions", title: "Make your own tool", time: "6 min", concept: "function", body: "A function is a named recipe. Write the steps once, give the recipe a name, and call it whenever you need it. Functions keep programs tidy and make ideas reusable." }
    ]
  },
  {
    id: "tiny-projects", title: "Make something", subtitle: "Put your new tools to work", tone: "blue",
    lessons: [
      { id: "combine", title: "Combine your building blocks", time: "6 min", concept: "function", body: "Real programs combine variables, decisions, repetition, and functions. You do not need a big idea: small programs are the best place to practice how the pieces fit together." },
      { id: "debug", title: "Debug with curiosity", time: "4 min", concept: "condition", body: "Errors are clues, not failures. Read the message, check one small thing at a time, and try again. Debugging is simply the habit of asking your code what happened." },
      { id: "next-idea", title: "Your next idea", time: "5 min", concept: "collection", body: "You have the foundations to make a tiny project of your own. Pick a language, start with one clear instruction, and keep adding small ideas. That is how every good program begins." }
    ]
  }
];

const MINI_GAMES = [
  {
    id: "output-oracle", icon: "◉", title: "Output Oracle", kind: "choice", color: "mint",
    short: "Read a tiny program and predict what it prints.",
    intro: "Read the code, trust your instincts, and pick the output.",
    rounds: [
      { prompt: "What does this little program print?", code: "const stars = 2 + 3;\nconsole.log(stars);", choices: [{ id: "five", text: "5", correct: true }, { id: "23", text: "23" }, { id: "stars", text: "stars" }] },
      { prompt: "What does the loop say?", code: "for (let i = 1; i < 3; i++) {\n  console.log(i);\n}", choices: [{ id: "12", text: "1, then 2", correct: true }, { id: "123", text: "1, then 2, then 3" }, { id: "2", text: "Only 2" }] },
      { prompt: "What is inside the greeting?", code: 'const name = "Mika";\nconsole.log(`Hi, ${name}!`);', choices: [{ id: "mika", text: "Hi, Mika!", correct: true }, { id: "name", text: "Hi, name!" }, { id: "empty", text: "Hi!" }] }
    ]
  },
  {
    id: "bug-buddy", icon: "⌁", title: "Bug Buddy", kind: "choice", color: "peach",
    short: "Find the tiny typo keeping this code from working.",
    intro: "Every programmer meets bugs. Spot this one and give the code a hand.",
    rounds: [
      { prompt: "Which line fixes this Python condition?", code: "score = 10\nif score = 10:\n  print('Perfect!')", choices: [{ id: "equals", text: "if score == 10:", correct: true }, { id: "triple", text: "if score === 10:" }, { id: "colon", text: "if score = 10 then" }] },
      { prompt: "Which change makes this JavaScript function return a value?", code: "function double(n) {\n  n * 2;\n}", choices: [{ id: "return", text: "Add `return` before n * 2", correct: true }, { id: "print", text: "Replace n with print(n)" }, { id: "close", text: "Remove the function braces" }] },
      { prompt: "Aha! What is missing from this Lua loop?", code: "for i = 1, 3 do\n  print(i)\n-- loop ends here", choices: [{ id: "end", text: "Add `end` after the loop body", correct: true }, { id: "semicolon", text: "Add a semicolon after do" }, { id: "let", text: "Declare i with let" }] }
    ]
  },
  {
    id: "code-jumble", icon: "⇅", title: "Code Jumble", kind: "order", color: "lavender",
    short: "Put a few mixed-up lines back in a sensible order.",
    intro: "The lines got shuffled. Put them back together to make the program work.",
    rounds: [
      { prompt: "Make the JavaScript double each number, then show the result.", lines: [
        { id: "show", text: "console.log(doubled);" },
        { id: "make", text: "const doubled = numbers.map(n => n * 2);" },
        { id: "source", text: "const numbers = [1, 2, 3];" }
      ], solution: ["source", "make", "show"] },
      { prompt: "Set a name, then greet it in Python.", lines: [
        { id: "greet", text: 'print(f"Hello, {name}!")' },
        { id: "name", text: 'name = "Ari"' }
      ], solution: ["name", "greet"] },
      { prompt: "Define a function before calling it in JavaScript.", lines: [
        { id: "call", text: "console.log(double(4));" },
        { id: "body", text: "  return n * 2;" },
        { id: "signature", text: "function double(n) {" },
        { id: "close", text: "}" }
      ], solution: ["signature", "body", "close", "call"] }
    ]
  },
  {
    id: "memory-match", icon: "⌘", title: "Memory Match", kind: "match", color: "blue",
    short: "Flip the cards and pair code with what it does.",
    intro: "A little memory game with a code-shaped twist.",
    rounds: [
      { prompt: "Match each tiny snippet to its job.", pairs: [
        { id: "print", left: 'print("Hi")', right: "Show a message" },
        { id: "add", left: "4 + 6", right: "Make the number 10" },
        { id: "loop", left: "for i = 1, 3 do", right: "Repeat a block" }
      ] },
      { prompt: "Pair each JavaScript idea with its meaning.", pairs: [
        { id: "array", left: "[2, 4, 6]", right: "A list of values" },
        { id: "function", left: "function greet() {}", right: "A reusable action" },
        { id: "string", left: '"hello"', right: "Text inside quotes" }
      ] },
      { prompt: "Find the Python pairs.", pairs: [
        { id: "variable", left: "score = 10", right: "Give a value a name" },
        { id: "condition", left: "if score > 5:", right: "Choose when code runs" },
        { id: "return", left: "return total", right: "Send a result back" }
      ] }
    ]
  },
  {
    id: "type-trail", icon: "⌨", title: "Type Trail", kind: "type", color: "sage",
    short: "Write one small line of code to reach the next marker.",
    intro: "A gentle typing trail: read the goal, then build the line yourself.",
    rounds: [
      { prompt: "Write a JavaScript line that prints the number 8.", target: "console.log(8);", language: "JavaScript" },
      { prompt: 'Create a Python print line for the text "Hello, trail!"', target: 'print("Hello, trail!")', language: "Python" },
      { prompt: "Write a JavaScript arrow function that doubles n.", target: "const double = n => n * 2;", language: "JavaScript" }
    ]
  }
];

const DEFAULT_STATE = {
  xp: 0,
  level: 1,
  streak: 0,
  lastActiveDate: "",
  lastSolvedDate: "",
  completed: {},
  activeLanguage: "lua",
  activeIndex: Object.fromEntries(LANGUAGE_INFO.map(language => [language.id, 0])),
  drafts: {},
  completedLessons: {},
  dailyQuest: { date: "", lesson: false, challenge: false, game: false },
  gameStats: { played: 0, wins: 0, streak: 0, bestStreak: 0, rewardDate: "", rewardedToday: {}, winsByGame: {}, roundIndexes: Object.fromEntries(MINI_GAMES.map(game => [game.id, 0])) },
  activeLesson: "hello",
  theme: "light",
  accent: "graphite",
  customAccent: "#0071e3",
  glassMode: "balanced",
  fontScale: "default",
  layoutMode: "split",
  motionMode: "fluid",
  soundEnabled: false
};

let state = loadState();
let runTimeout = null;
let challengeRenderTimer = null;
let resetConfirmTimer = null;
let drawerCloseTimer = null;
let currentView = "homeView";
let activeLesson = "hello";
let activeGameId = "output-oracle";
let heroIdeaIndex = 0;
let playgroundState = loadPlaygroundState();
let activePlaygroundFile = "html";
let playgroundRunId = 0;
let playgroundMessageCount = 0;
let playgroundDeleteTimer = null;
let gameRoundIndexes = { ...state.gameStats.roundIndexes };
let selectedGameLines = [];
let currentGameResult = null;
let roundAttempts = 0;
let matchedPairs = new Set();
let selectedMatchCard = null;
let mismatchCards = [];
let mismatchTimer = null;
let typedGameDraft = "";
let coachInitialized = false;
let deferredInstallPrompt = null;

const els = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  migrateAndApplyState();
  bindEvents();
  renderAll();
  const requestedView = window.location.hash.slice(1);
  navigateTo(isKnownView(requestedView) ? requestedView : "homeView", { updateHistory: false });
  initializeInstallSupport();
  requestAnimationFrame(() => {
    document.querySelectorAll(".setting-segment").forEach(updateSegmentedThumb);
  });
});

function cacheElements() {
  [
    "workbench","missionContent","challengeIndex","difficultyTag","rewardTag","completionMark","challengeTitle",
    "challengeDescription","expectedOutput","hintButton","hintContent","hintText","revealSolution","solutionReveal","previousChallenge","nextChallenge",
    "challengeDots","fileName","codeEditor","lineGutter","resetCode","copyCode","runButton","runShortcut",
    "consoleStatus","consoleOutput","consoleFeedback","nextSuccessButton","xpPill","xpText","levelText","levelRing",
    "xpProgressText","streakCount","challengesButton","customizeButton","challengeDrawer","drawerScrim","closeDrawer",
    "drawerTitle","drawerLanguage","challengeList","customizePopover","popoverBackdrop","closeCustomize",
    "accentSwatches","customAccentPicker","resetProgress","toastRegion","copyExpected","languageSelect","homeView","learnView",
    "languageView","progressView","practiceView","courseModules","lessonPanel","courseProgressText","mobileNavSelect",
    "courseProgressFill","courseProgressPercent","languageGrid","languageSearch","homeProgressTitle",
    "homeProgressSummary","progressXp","progressLevel","progressStreak","progressChallenges",
    "progressNextTitle","progressNextText","completedChallengeList","arcadeView",
    "arcadeGameList","arcadeGamePanel","arcadeWinCount","arcadeStreakCount","arcadeBestStreak","soundVisualizer",
    "courseContinueButton","courseProgressTrack","editorCard","coachButton","coachBackdrop","coachPanel","closeCoach","installAppButton",
    "coachContext","coachMessages","coachPrompts","coachForm","coachInput","dailyQuest","dailyQuestTitle","dailyQuestSummary",
    "dailyQuestCount","dailyQuestProgress","dailyQuestFill","heroIdeaLabel","heroIdeaNote","heroIdeaResult","heroIdeaCode",
    "nextHeroIdea","heroArt","playgroundView","playgroundProjects","playgroundProjectName","deletePlaygroundProject",
    "playgroundSaveStatus","playgroundFileName","playgroundEditor","playgroundLineCount","runPlaygroundProject",
    "exportPlaygroundProject","playgroundFrame","playgroundConsole","clearPlaygroundConsole"
  ].forEach(id => { els[id] = document.getElementById(id); });
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return structuredClone(DEFAULT_STATE);
    return mergeState(saved);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function mergeState(saved) {
  const merged = structuredClone(DEFAULT_STATE);
  for (const key of Object.keys(merged)) {
    if (saved[key] !== undefined) {
      if (typeof merged[key] === "object" && merged[key] !== null && !Array.isArray(merged[key]) && typeof saved[key] === "object") {
        merged[key] = { ...merged[key], ...saved[key] };
      } else {
        merged[key] = saved[key];
      }
    }
  }
  merged.completed = saved.completed && typeof saved.completed === "object" ? saved.completed : {};
  merged.drafts = saved.drafts && typeof saved.drafts === "object" ? saved.drafts : {};
  return merged;
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function makePlaygroundProject(starterId = "blank") {
  const starter = PLAYGROUND_STARTERS[starterId] || PLAYGROUND_STARTERS.blank;
  return {
    id: `project-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    name: starter.name,
    html: starter.html,
    css: starter.css,
    js: starter.js,
    updatedAt: Date.now()
  };
}

function loadPlaygroundState() {
  try {
    const saved = JSON.parse(localStorage.getItem(PLAYGROUND_STORAGE_KEY));
    const projects = Array.isArray(saved?.projects)
      ? saved.projects.filter(project => project && typeof project === "object"
        && typeof project.id === "string" && /^[\w-]{1,80}$/.test(project.id)
        && typeof project.name === "string"
        && typeof project.html === "string" && typeof project.css === "string" && typeof project.js === "string")
        .map(project => ({
          id: project.id,
          name: project.name.slice(0, 40) || "Untitled project",
          html: project.html,
          css: project.css,
          js: project.js,
          updatedAt: Number.isFinite(project.updatedAt) ? project.updatedAt : 0
        }))
      : [];
    if (projects.length) {
      const activeId = projects.some(project => project.id === saved.activeId) ? saved.activeId : projects[0].id;
      return { projects, activeId };
    }
  } catch (error) {
    console.warn("Saved playground projects could not be loaded.", error);
  }
  const starter = makePlaygroundProject("blank");
  return { projects: [starter], activeId: starter.id };
}

function getActivePlaygroundProject() {
  return playgroundState.projects.find(project => project.id === playgroundState.activeId) || playgroundState.projects[0];
}

function savePlaygroundState() {
  try {
    localStorage.setItem(PLAYGROUND_STORAGE_KEY, JSON.stringify(playgroundState));
    if (els.playgroundSaveStatus) els.playgroundSaveStatus.textContent = "Saved on this device";
    return true;
  } catch (error) {
    console.error("Playground project could not be saved.", error);
    if (els.playgroundSaveStatus) els.playgroundSaveStatus.textContent = "Couldn't save · device storage may be full";
    if (els.toastRegion) showToast("Couldn't save this project. Your device storage may be full.");
    return false;
  }
}

function migrateAndApplyState() {
  if (!/^#[\da-f]{6}$/i.test(state.customAccent)) state.customAccent = "#0071e3";
  if (!["graphite","blue","sage","amber","coral","plum","custom"].includes(state.accent)) state.accent = "graphite";
  if (!["soft", "balanced", "liquid"].includes(state.glassMode)) state.glassMode = "balanced";
  if (!CHALLENGES[state.activeLanguage]) state.activeLanguage = "lua";
  for (const language of LANGUAGE_INFO) {
    const key = language.id;
    if (!Number.isInteger(state.activeIndex[key])) state.activeIndex[key] = 0;
    state.activeIndex[key] = clamp(state.activeIndex[key], 0, CHALLENGES[key].length - 1);
  }
  if (!COURSE_LEVELS.some(level => level.lessons.some(lesson => lesson.id === state.activeLesson))) state.activeLesson = "hello";
  activeLesson = state.activeLesson;
  state.completedLessons = state.completedLessons && typeof state.completedLessons === "object" ? state.completedLessons : {};
  const savedQuest = state.dailyQuest && typeof state.dailyQuest === "object" ? state.dailyQuest : {};
  state.dailyQuest = {
    date: savedQuest.date === todayKey() ? savedQuest.date : todayKey(),
    lesson: savedQuest.date === todayKey() && savedQuest.lesson === true,
    challenge: savedQuest.date === todayKey() && savedQuest.challenge === true,
    game: savedQuest.date === todayKey() && savedQuest.game === true
  };
  state.gameStats = {
    played: Number.isSafeInteger(state.gameStats?.played) && state.gameStats.played >= 0 ? state.gameStats.played : 0,
    wins: Number.isSafeInteger(state.gameStats?.wins) && state.gameStats.wins >= 0 ? state.gameStats.wins : 0,
    streak: Number.isSafeInteger(state.gameStats?.streak) && state.gameStats.streak >= 0 ? state.gameStats.streak : 0,
    bestStreak: Number.isSafeInteger(state.gameStats?.bestStreak) && state.gameStats.bestStreak >= 0 ? state.gameStats.bestStreak : 0,
    rewardDate: typeof state.gameStats?.rewardDate === "string" ? state.gameStats.rewardDate : "",
    rewardedToday: state.gameStats?.rewardedToday && typeof state.gameStats.rewardedToday === "object" && !Array.isArray(state.gameStats.rewardedToday) ? state.gameStats.rewardedToday : {},
    winsByGame: state.gameStats?.winsByGame && typeof state.gameStats.winsByGame === "object" && !Array.isArray(state.gameStats.winsByGame) ? state.gameStats.winsByGame : {},
    roundIndexes: state.gameStats?.roundIndexes && typeof state.gameStats.roundIndexes === "object" && !Array.isArray(state.gameStats.roundIndexes) ? state.gameStats.roundIndexes : {}
  };
  state.gameStats.bestStreak = Math.max(state.gameStats.bestStreak, state.gameStats.streak);
  for (const game of MINI_GAMES) {
    if (!Number.isSafeInteger(state.gameStats.winsByGame[game.id]) || state.gameStats.winsByGame[game.id] < 0) state.gameStats.winsByGame[game.id] = 0;
    if (!Number.isSafeInteger(state.gameStats.roundIndexes[game.id]) || state.gameStats.roundIndexes[game.id] < 0) state.gameStats.roundIndexes[game.id] = 0;
  }
  gameRoundIndexes = { ...state.gameStats.roundIndexes };
  applyAppearance();
  updateDailyStreak();
  saveState();
}

function applyAppearance() {
  const root = document.documentElement;
  root.dataset.theme = state.theme;
  root.dataset.accent = state.accent;
  applyCustomAccent(root);
  root.dataset.glass = state.glassMode;
  root.dataset.fontScale = state.fontScale;
  root.dataset.motion = state.motionMode;
  els.practiceView.classList.toggle("focus-mode", state.layoutMode === "focus");
  const dark = state.theme === "dark" || (state.theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  document.querySelector('meta[name="theme-color"]').setAttribute("content", dark ? "#0b0b0d" : "#f5f5f7");
}

function applyCustomAccent(root) {
  if (state.accent !== "custom") {
    ["--accent", "--accent-rgb", "--accent-foreground", "--custom-accent"].forEach(property => root.style.removeProperty(property));
    return;
  }
  const hex = state.customAccent.slice(1);
  const rgb = [0, 2, 4].map(index => parseInt(hex.slice(index, index + 2), 16));
  const linear = rgb.map(value => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  const luminance = linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
  const whiteContrast = 1.05 / (luminance + 0.05);
  const darkContrast = (luminance + 0.05) / 0.05;
  root.style.setProperty("--accent", state.customAccent);
  root.style.setProperty("--accent-rgb", rgb.join(", "));
  root.style.setProperty("--accent-foreground", whiteContrast > darkContrast ? "#ffffff" : "#000000");
  root.style.setProperty("--custom-accent", state.customAccent);
}

function bindEvents() {
  document.querySelectorAll(".nav-link, [data-go]").forEach(button => {
    button.addEventListener("click", () => navigateTo(button.dataset.view || button.dataset.go));
  });
  els.languageSelect.addEventListener("change", () => switchLanguage(els.languageSelect.value));
  els.mobileNavSelect.addEventListener("change", () => navigateTo(els.mobileNavSelect.value));
  els.languageSearch.addEventListener("input", renderLanguageCards);
  els.languageGrid.addEventListener("click", event => {
    const button = event.target.closest("[data-open-language]");
    if (!button) return;
    switchLanguage(button.dataset.openLanguage);
    navigateTo("practiceView");
  });
  els.courseModules.addEventListener("click", event => {
    const button = event.target.closest("[data-lesson-id]");
    if (!button) return;
    selectLesson(button.dataset.lessonId);
  });
  els.courseContinueButton.addEventListener("click", () => {
    els.lessonPanel.scrollIntoView({ behavior: state.motionMode === "reduced" ? "instant" : "smooth", block: "start" });
    document.getElementById("lessonTitle")?.focus({ preventScroll: true });
  });
  els.customAccentPicker.addEventListener("focus", activateCustomAccent);
  els.customAccentPicker.addEventListener("input", () => updateCustomAccent(els.customAccentPicker.value));
  els.customAccentPicker.addEventListener("change", () => showToast("Custom accent saved"));
  els.arcadeGameList.addEventListener("click", event => {
    const button = event.target.closest("[data-game-id]");
    if (button) selectGame(button.dataset.gameId);
  });
  els.arcadeGamePanel.addEventListener("click", handleGamePanelClick);
  els.arcadeGamePanel.addEventListener("input", event => {
    if (event.target.id === "typeTrailInput") typedGameDraft = event.target.value;
  });
  els.coachButton.addEventListener("click", openCoach);
  els.closeCoach.addEventListener("click", closeCoach);
  els.coachBackdrop.addEventListener("click", closeCoach);
  els.coachPrompts.addEventListener("click", event => {
    const button = event.target.closest("[data-coach-prompt]");
    if (button) sendCoachMessage(button.dataset.coachPrompt);
  });
  els.coachForm.addEventListener("submit", event => {
    event.preventDefault();
    sendCoachMessage(els.coachInput.value);
  });
  els.coachInput.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      els.coachForm.requestSubmit();
    }
  });
  els.coachInput.addEventListener("input", () => {
    els.coachInput.style.height = "auto";
    els.coachInput.style.height = `${Math.min(els.coachInput.scrollHeight, 100)}px`;
  });
  els.installAppButton.addEventListener("click", installApp);
  document.querySelectorAll("[data-playground-starter]").forEach(button => {
    button.addEventListener("click", () => createPlaygroundProject(button.dataset.playgroundStarter));
  });
  els.playgroundProjects.addEventListener("click", event => {
    const button = event.target.closest("[data-playground-project]");
    if (!button || button.dataset.playgroundProject === playgroundState.activeId) return;
    clearPlaygroundDeleteConfirmation();
    playgroundState.activeId = button.dataset.playgroundProject;
    activePlaygroundFile = "html";
    savePlaygroundState();
    renderPlayground(true);
  });
  document.querySelector(".playground-file-tabs").addEventListener("click", event => {
    const button = event.target.closest("[data-playground-file]");
    if (!button) return;
    activePlaygroundFile = button.dataset.playgroundFile;
    renderPlaygroundEditor();
  });
  document.querySelector(".playground-file-tabs").addEventListener("keydown", handlePlaygroundTabKeydown);
  els.playgroundProjectName.addEventListener("input", () => {
    const project = getActivePlaygroundProject();
    if (!project) return;
    project.name = els.playgroundProjectName.value.trim().slice(0, 40) || "Untitled project";
    project.updatedAt = Date.now();
    renderPlaygroundProjects();
    savePlaygroundState();
  });
  els.playgroundProjectName.addEventListener("blur", () => {
    els.playgroundProjectName.value = getActivePlaygroundProject()?.name || "Untitled project";
  });
  els.playgroundEditor.addEventListener("input", () => {
    const project = getActivePlaygroundProject();
    if (!project) return;
    project[activePlaygroundFile] = els.playgroundEditor.value;
    project.updatedAt = Date.now();
    els.playgroundLineCount.textContent = `${els.playgroundEditor.value.split("\n").length} ${els.playgroundEditor.value.split("\n").length === 1 ? "line" : "lines"}`;
    els.playgroundSaveStatus.textContent = "Saving…";
    renderPlaygroundProjects();
    savePlaygroundState();
  });
  els.playgroundEditor.addEventListener("keydown", handlePlaygroundEditorKeydown);
  els.runPlaygroundProject.addEventListener("click", runPlaygroundPreview);
  els.exportPlaygroundProject.addEventListener("click", exportPlaygroundProject);
  els.playgroundFrame.addEventListener("load", () => {
    if (els.playgroundConsole.textContent === "Running your project…") {
      els.playgroundConsole.textContent = "Preview ready. Try interacting with your creation.";
    }
  });
  els.clearPlaygroundConsole.addEventListener("click", () => {
    els.playgroundConsole.textContent = "Output cleared.";
  });
  els.deletePlaygroundProject.addEventListener("click", handleDeletePlaygroundProject);
  window.addEventListener("message", handlePlaygroundMessage);
  els.nextHeroIdea.addEventListener("click", () => {
    heroIdeaIndex = (heroIdeaIndex + 1) % HERO_IDEAS.length;
    renderHeroIdea(true);
    playChime("select");
  });
  els.heroArt.addEventListener("pointermove", handleHeroPointerMove);
  els.heroArt.addEventListener("pointerleave", resetHeroPointer);
  els.heroArt.addEventListener("pointerdown", handleHeroPointerMove);
  els.lessonPanel.addEventListener("click", event => {
    if (event.target.closest("[data-complete-lesson]")) completeLesson();
    if (event.target.closest("[data-practice-lesson]")) navigateTo("practiceView");
    const next = event.target.closest("[data-next-lesson]");
    if (next) selectNextLesson();
  });
  document.querySelectorAll(".setting-segment").forEach(segment => {
    segment.querySelectorAll(".segmented-button").forEach(button => {
      button.addEventListener("click", () => changeSetting(segment.dataset.setting, button.dataset.value));
    });
  });
  document.querySelectorAll(".accent-swatch").forEach(button => {
    button.addEventListener("click", () => changeSetting("accent", button.dataset.accent));
  });
  els.codeEditor.addEventListener("input", () => {
    saveDraft();
    updateLineNumbers();
  });
  els.codeEditor.addEventListener("scroll", () => {
    els.lineGutter.scrollTop = els.codeEditor.scrollTop;
  });
  els.codeEditor.addEventListener("keydown", handleEditorKeydown);
  els.runButton.addEventListener("click", runChallenge);
  els.resetCode.addEventListener("click", resetDraft);
  els.copyCode.addEventListener("click", () => copyText(els.codeEditor.value, "Code copied"));
  els.copyExpected.addEventListener("click", () => copyText(activeChallenge().expected, "Output copied"));
  els.previousChallenge.addEventListener("click", () => moveChallenge(-1));
  els.nextChallenge.addEventListener("click", () => moveChallenge(1));
  els.nextSuccessButton.addEventListener("click", () => moveChallenge(1));
  els.hintButton.addEventListener("click", toggleHint);
  els.revealSolution.addEventListener("click", toggleSolutionReveal);
  els.challengesButton.addEventListener("click", openDrawer);
  els.closeDrawer.addEventListener("click", closeDrawer);
  els.drawerScrim.addEventListener("click", closeDrawer);
  els.customizeButton.addEventListener("click", toggleCustomize);
  els.closeCustomize.addEventListener("click", closeCustomize);
  els.popoverBackdrop.addEventListener("click", closeCustomize);
  els.resetProgress.addEventListener("click", handleResetProgress);
  document.querySelector(".brand").addEventListener("click", event => {
    event.preventDefault();
    navigateTo("homeView");
  });
  window.addEventListener("resize", () => {
    document.querySelectorAll(".segmented").forEach(updateSegmentedThumb);
  });
  window.addEventListener("hashchange", () => {
    const view = window.location.hash.slice(1);
    if (isKnownView(view)) navigateTo(view, { updateHistory: false });
  });
  window.addEventListener("popstate", () => {
    const view = window.location.hash.slice(1);
    if (isKnownView(view)) navigateTo(view, { updateHistory: false });
  });
  document.addEventListener("keydown", event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      navigateTo("languageView");
      els.languageSearch.focus();
    }
  });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyAppearance);
  document.addEventListener("keydown", event => {
    if (event.key === "Tab" && !els.coachPanel.hidden) {
      const focusable = [...els.coachPanel.querySelectorAll("button:not(:disabled), textarea:not(:disabled)")];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    if (event.key === "Escape") {
      if (!els.coachPanel.hidden) closeCoach();
      closeDrawer();
      closeCustomize();
    }
    if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
      event.preventDefault();
      if (currentView === "playgroundView") runPlaygroundPreview();
      else runChallenge();
    }
  });
}

function renderAll() {
  renderChallenge();
  renderProgress();
  renderLanguageSwitcher();
  renderSettings();
  renderDrawer();
  renderHome();
  renderCourse();
  renderLanguageCards();
  renderProgressPage();
  renderArcade();
  renderPlayground();
  updateRunShortcut();
}

function isKnownView(view) {
  return ["homeView", "learnView", "languageView", "progressView", "practiceView", "arcadeView", "playgroundView"].includes(view);
}

function navigateTo(view, { updateHistory = true } = {}) {
  if (!isKnownView(view)) return;
  const changed = currentView !== view;
  const updateView = () => {
    currentView = view;
    document.querySelectorAll(".page-view, .practice-view").forEach(section => {
      const active = section.id === view;
      section.hidden = !active;
      section.classList.toggle("active", active);
    });
    document.querySelectorAll(".nav-link").forEach(button => {
      const active = button.dataset.view === view;
      button.classList.toggle("active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
    if (els.mobileNavSelect) els.mobileNavSelect.value = view;
    if (updateHistory && window.location.hash !== `#${view}`) {
      history.pushState({ view }, "", `#${view}`);
    }
    if (view === "learnView") renderCourse();
    if (view === "learnView") completeDailyQuestStep("lesson");
    if (view === "languageView") renderLanguageCards();
    if (view === "progressView") renderProgressPage();
    if (view === "homeView") renderHome();
    if (view === "arcadeView") renderArcade();
    if (view === "playgroundView") renderPlayground(true);
    window.scrollTo({ top: 0, behavior: state.motionMode === "reduced" ? "instant" : "smooth" });
  };
  const canAnimate = changed && updateHistory && state.motionMode !== "reduced"
    && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canAnimate && typeof document.startViewTransition === "function") {
    document.documentElement.classList.add("is-view-transitioning");
    const transition = document.startViewTransition(updateView);
    transition.finished.then(
      () => document.documentElement.classList.remove("is-view-transitioning"),
      () => document.documentElement.classList.remove("is-view-transitioning")
    );
  } else {
    updateView();
  }
  if (changed && updateHistory) playChime("navigation");
}

function getLanguageInfo(languageId) {
  return LANGUAGE_INFO.find(language => language.id === languageId) || LANGUAGE_INFO[0];
}

function courseLessonById(lessonId) {
  for (const level of COURSE_LEVELS) {
    const lesson = level.lessons.find(item => item.id === lessonId);
    if (lesson) return { ...lesson, level };
  }
  return null;
}

function renderHome() {
  const questDate = todayKey();
  if (state.dailyQuest.date !== questDate) {
    state.dailyQuest = { date: questDate, lesson: false, challenge: false, game: false };
    saveState();
  }
  const questSteps = ["lesson", "challenge", "game"];
  const completedQuestSteps = questSteps.filter(step => state.dailyQuest[step]).length;
  const allQuestStepsComplete = completedQuestSteps === questSteps.length;
  els.dailyQuest.classList.toggle("all-complete", allQuestStepsComplete);
  els.dailyQuestTitle.textContent = allQuestStepsComplete ? "Look at you, collecting little wins." : "Three tiny wins. Your kind of day.";
  els.dailyQuestSummary.textContent = allQuestStepsComplete
    ? "You learned, built, and played. That’s a pretty great day."
    : completedQuestSteps
      ? `${completedQuestSteps} down, ${questSteps.length - completedQuestSteps} little ${questSteps.length - completedQuestSteps === 1 ? "win" : "wins"} to go.`
      : "A little learn, a little make, a little play.";
  els.dailyQuestCount.innerHTML = `${completedQuestSteps} <i>/ 3</i>`;
  els.dailyQuestProgress.setAttribute("aria-valuenow", String(completedQuestSteps));
  els.dailyQuestFill.style.width = `${(completedQuestSteps / questSteps.length) * 100}%`;
  const questLabels = {
    lesson: "Learn by exploring a lesson",
    challenge: "Make something by passing a challenge",
    game: "Play and win an Arcade round"
  };
  document.querySelectorAll("[data-quest-step]").forEach(button => {
    const complete = Boolean(state.dailyQuest[button.dataset.questStep]);
    button.classList.toggle("complete", complete);
    button.setAttribute("aria-label", `${questLabels[button.dataset.questStep]}${complete ? ", completed today" : ""}`);
    button.querySelector(".quest-check").textContent = complete ? "✓" : String(questSteps.indexOf(button.dataset.questStep) + 1);
  });
  renderHeroIdea(false);
  const completedChallengeCount = Object.values(state.completed).filter(Boolean).length;
  const completedLessonCount = Object.values(state.completedLessons).filter(Boolean).length;
  const coursePercent = Math.round((completedLessonCount / 12) * 100);
  els.homeProgressTitle.textContent = completedChallengeCount || completedLessonCount ? `${completedChallengeCount + completedLessonCount} small wins` : "Every step counts";
  els.homeProgressSummary.textContent = completedLessonCount
    ? `${completedLessonCount} of 12 lessons complete · ${coursePercent}% of your course`
    : completedChallengeCount
      ? `${completedChallengeCount} challenge${completedChallengeCount === 1 ? "" : "s"} completed. Keep that momentum going.`
      : "Your first little win is just around the corner.";
}

function completeDailyQuestStep(step) {
  if (!["lesson", "challenge", "game"].includes(step)) return;
  if (state.dailyQuest.date !== todayKey()) state.dailyQuest = { date: todayKey(), lesson: false, challenge: false, game: false };
  if (state.dailyQuest[step]) return;
  state.dailyQuest[step] = true;
  saveState();
  renderHome();
  if (["lesson", "challenge", "game"].every(key => state.dailyQuest[key])) {
    showToast("Daily side quest complete · you're on a roll");
    playChime("pass");
  }
}

function renderHeroIdea(animate) {
  const idea = HERO_IDEAS[heroIdeaIndex];
  if (!els.heroIdeaCode) return;
  if (animate) els.heroArt.classList.add("idea-changing");
  els.heroIdeaLabel.textContent = idea.label;
  els.heroIdeaNote.textContent = idea.note;
  els.heroIdeaResult.textContent = idea.result;
  els.heroIdeaCode.innerHTML = idea.code;
  if (animate) {
    window.setTimeout(() => els.heroArt.classList.remove("idea-changing"), 520);
  }
}

function handleHeroPointerMove(event) {
  if (event.pointerType === "touch" || state.motionMode === "reduced" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const bounds = els.heroArt.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  els.heroArt.style.setProperty("--hero-x", `${clamp(x * 12, -6, 6).toFixed(1)}px`);
  els.heroArt.style.setProperty("--hero-y", `${clamp(y * 10, -5, 5).toFixed(1)}px`);
}

function resetHeroPointer() {
  els.heroArt.style.setProperty("--hero-x", "0px");
  els.heroArt.style.setProperty("--hero-y", "0px");
}

function renderCourse() {
  const completedCount = Object.values(state.completedLessons).filter(Boolean).length;
  const percent = Math.round((completedCount / 12) * 100);
  els.courseProgressText.textContent = `${completedCount} of 12 lessons complete`;
  els.courseProgressFill.style.width = `${percent}%`;
  els.courseProgressPercent.textContent = `${percent}%`;
  els.courseProgressTrack.setAttribute("aria-valuenow", String(percent));
  const activeLevelIndex = COURSE_LEVELS.findIndex(level => level.lessons.some(lesson => lesson.id === activeLesson));

  els.courseModules.innerHTML = COURSE_LEVELS.map((level, index) => {
    const levelDone = level.lessons.filter(lesson => state.completedLessons[lesson.id]).length;
    const levelActive = index === activeLevelIndex;
    const lessons = level.lessons.map((lesson, lessonIndex) => {
      const active = activeLesson === lesson.id;
      const complete = Boolean(state.completedLessons[lesson.id]);
      return `<button type="button" class="course-lesson${active ? " active" : ""}${complete ? " complete" : ""}" data-lesson-id="${lesson.id}" aria-current="${active ? "step" : "false"}">
        <span class="lesson-node">${complete ? "✓" : index * 3 + lessonIndex + 1}</span>
        <span class="course-lesson-copy"><strong>${escapeHTML(lesson.title)}</strong><small>${lesson.time}</small></span>
        <span class="lesson-state">${complete ? "Done" : active ? "Open" : ""}</span>
      </button>`;
    }).join("");
    return `<section class="course-level ${level.tone}${levelActive ? " current" : ""}${levelDone === level.lessons.length ? " complete" : ""}"${levelActive ? ' aria-current="step"' : ""}>
      <header class="course-level-header"><span class="level-number"><span class="level-node">${levelDone === level.lessons.length ? "✓" : String(index + 1).padStart(2, "0")}</span>LEVEL ${String(index + 1).padStart(2, "0")}</span><span class="level-count">${levelDone}/3</span></header>
      <h2>${escapeHTML(level.title)}</h2><p>${escapeHTML(level.subtitle)}</p>
      <div class="course-lesson-list">${lessons}</div>
    </section>`;
  }).join("");
  renderLesson();
}

function renderLesson() {
  const lesson = courseLessonById(activeLesson) || courseLessonById("hello");
  if (!lesson) return;
  activeLesson = lesson.id;
  state.activeLesson = activeLesson;
  const language = getLanguageInfo(state.activeLanguage);
  const sample = language.examples?.[lesson.concept] || language.example;
  const complete = Boolean(state.completedLessons[lesson.id]);
  const nextLesson = getNextLesson(lesson.id);
  els.lessonPanel.innerHTML = `<div class="lesson-content lesson-arriving">
    <div class="lesson-topline"><span class="lesson-level-tag">${escapeHTML(lesson.level.title)}</span><span>${lesson.time} read</span></div>
    <h2 id="lessonTitle" tabindex="-1">${escapeHTML(lesson.title)}</h2>
    <p class="lesson-body">${escapeHTML(lesson.body)}</p>
    <div class="lesson-takeaway"><span class="takeaway-mark">✦</span><p><strong>The big idea</strong><br />Code is a set of small, clear instructions. Try changing the example and notice what happens.</p></div>
    <div class="lesson-example-heading"><div><span class="eyebrow">A little ${escapeHTML(language.name)}</span><strong>Try reading this</strong></div><span class="example-file">example.${escapeHTML(language.extension)}</span></div>
    <pre class="lesson-code"><code>${escapeHTML(sample)}</code></pre>
    <div class="lesson-footer">
      <button type="button" class="secondary-action" data-practice-lesson>Try it in practice <span>↗</span></button>
      ${complete
        ? `<button type="button" class="lesson-complete-button is-complete" disabled>Lesson complete <span>✓</span></button>`
        : `<button type="button" class="primary-action" data-complete-lesson>Mark complete <span>+10 XP</span></button>`}
    </div>
    ${complete && nextLesson ? `<button type="button" class="next-lesson-link" data-next-lesson>Next lesson: ${escapeHTML(nextLesson.title)} <span>→</span></button>` : ""}
  </div>`;
  saveState();
}

function getNextLesson(lessonId) {
  const flat = COURSE_LEVELS.flatMap(level => level.lessons);
  const nextIndex = flat.findIndex(lesson => lesson.id === lessonId) + 1;
  return flat[nextIndex] || null;
}

function selectLesson(lessonId) {
  if (!courseLessonById(lessonId)) return;
  if (activeLesson !== lessonId) playChime("select");
  activeLesson = lessonId;
  state.activeLesson = lessonId;
  saveState();
  renderCourse();
}

function selectNextLesson() {
  const next = getNextLesson(activeLesson);
  if (next) selectLesson(next.id);
}

function completeLesson() {
  const lesson = courseLessonById(activeLesson);
  if (!lesson || state.completedLessons[lesson.id]) return;
  state.completedLessons[lesson.id] = true;
  state.xp += 10;
  updateDailyStreak();
  state.lastSolvedDate = todayKey();
  completeDailyQuestStep("lesson");
  saveState();
  renderProgress();
  renderCourse();
  renderHome();
  renderProgressPage();
  showToast(`Lesson complete · +10 XP`);
  celebrateProgress();
  els.lessonPanel.classList.remove("lesson-celebrating");
  void els.lessonPanel.offsetWidth;
  els.lessonPanel.classList.add("lesson-celebrating");
  setTimeout(() => els.lessonPanel.classList.remove("lesson-celebrating"), 1050);
  playChime("pass");
}

function renderLanguageCards() {
  if (!els.languageGrid) return;
  const query = els.languageSearch.value.trim().toLowerCase();
  const languages = LANGUAGE_INFO.filter(language => `${language.name} ${language.description}`.toLowerCase().includes(query));
  els.languageGrid.innerHTML = languages.map(language => {
    const challenges = CHALLENGES[language.id] || [];
    const completed = challenges.filter(challenge => state.completed[challenge.id]).length;
    const sample = language.example || ADDITIONAL_LANGUAGE_INFO.find(item => item.id === language.id)?.hello;
    return `<article class="language-card surface-card language-${language.color}">
      <div class="language-card-top"><span class="language-logo">${escapeHTML(language.icon)}</span><span class="language-level">${completed}/${challenges.length} done</span></div>
      <h2>${escapeHTML(language.name)}</h2><p>${escapeHTML(language.description)}</p>
      <pre class="language-sample"><code>${escapeHTML(sample)}</code></pre>
      <footer><span>${challenges.length} starter challenges</span><button type="button" class="language-open-button" data-open-language="${language.id}">Explore <span>→</span></button></footer>
    </article>`;
  }).join("");
  if (!languages.length) els.languageGrid.innerHTML = `<p class="empty-search">No languages match “${escapeHTML(query)}”. Try another search.</p>`;
}

function renderProgressPage() {
  const info = getLevelInfo(state.xp);
  const completedChallengeCount = Object.values(state.completed).filter(Boolean).length;
  els.progressXp.textContent = state.xp;
  els.progressLevel.textContent = info.level;
  els.progressStreak.textContent = state.streak;
  els.progressChallenges.textContent = completedChallengeCount;
  const completedLessons = Object.values(state.completedLessons).filter(Boolean).length;
  els.progressNextTitle.textContent = completedLessons ? `${completedLessons} lesson${completedLessons === 1 ? "" : "s"} learned` : "Start with the basics";
  els.progressNextText.textContent = completedLessons
    ? "Keep building your foundation with one small idea at a time."
    : "A few short lessons will give you the building blocks for everything that follows.";
  const completed = LANGUAGE_INFO.flatMap(language => (CHALLENGES[language.id] || [])
    .filter(challenge => state.completed[challenge.id])
    .map(challenge => ({ challenge, language })));
  els.completedChallengeList.innerHTML = completed.length
    ? completed.map(({ challenge, language }) => `<div class="completed-row"><span class="completed-check">✓</span><span><strong>${escapeHTML(challenge.title)}</strong><small>${escapeHTML(language.name)}</small></span><b>+${challenge.xp} XP</b></div>`).join("")
    : `<p class="empty-progress">Your completed challenges will find a home here. Pick a language and start with a tiny win.</p>`;
}

function renderArcade() {
  els.arcadeWinCount.textContent = state.gameStats.wins;
  els.arcadeStreakCount.textContent = state.gameStats.streak;
  els.arcadeBestStreak.textContent = state.gameStats.bestStreak;
  els.arcadeGameList.innerHTML = MINI_GAMES.map(game => `
    <button type="button" class="arcade-game-choice ${game.color}${activeGameId === game.id ? " active" : ""}" data-game-id="${game.id}" aria-pressed="${activeGameId === game.id}">
      <span class="arcade-game-icon" aria-hidden="true">${game.icon}</span>
      <span class="arcade-game-copy"><strong>${escapeHTML(game.title)}</strong><small>${escapeHTML(game.short)}</small></span>
      <span class="arcade-game-meta">${state.gameStats.winsByGame[game.id] || 0} cleared${state.gameStats.rewardDate === todayKey() && state.gameStats.rewardedToday[game.id] ? " · bonus earned" : " · +5 XP today"}</span>
      <span class="arcade-game-arrow" aria-hidden="true">→</span>
    </button>`).join("");
  renderArcadeGame();
}

function renderPlayground(runPreview = false) {
  const project = getActivePlaygroundProject();
  if (!project || !els.playgroundEditor) return;
  renderPlaygroundProjects();
  els.playgroundProjectName.value = project.name;
  renderPlaygroundEditor();
  if (runPreview) runPlaygroundPreview();
}

function renderPlaygroundProjects() {
  els.playgroundProjects.innerHTML = playgroundState.projects
    .slice()
    .sort((first, second) => second.updatedAt - first.updatedAt)
    .map(project => `<button type="button" class="playground-project-chip${project.id === playgroundState.activeId ? " active" : ""}" data-playground-project="${escapeHTML(project.id)}" aria-current="${project.id === playgroundState.activeId ? "page" : "false"}"><span class="project-chip-dot"></span><span>${escapeHTML(project.name)}</span></button>`)
    .join("");
}

function renderPlaygroundEditor() {
  const project = getActivePlaygroundProject();
  if (!project || !PLAYGROUND_FILE_NAMES[activePlaygroundFile]) return;
  const fileName = PLAYGROUND_FILE_NAMES[activePlaygroundFile];
  document.querySelectorAll("[data-playground-file]").forEach(button => {
    const active = button.dataset.playgroundFile === activePlaygroundFile;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  });
  els.playgroundFileName.textContent = fileName;
  els.playgroundEditor.setAttribute("aria-label", `Edit ${fileName}`);
  els.playgroundEditor.value = project[activePlaygroundFile];
  const lineCount = project[activePlaygroundFile].split("\n").length;
  els.playgroundLineCount.textContent = `${lineCount} ${lineCount === 1 ? "line" : "lines"}`;
}

function createPlaygroundProject(starterId) {
  const starter = PLAYGROUND_STARTERS[starterId];
  if (!starter) return;
  clearPlaygroundDeleteConfirmation();
  const project = makePlaygroundProject(starterId);
  playgroundState.projects.push(project);
  playgroundState.activeId = project.id;
  activePlaygroundFile = "html";
  savePlaygroundState();
  renderPlayground(true);
  showToast(`${project.name} is ready to build`);
}

function handleDeletePlaygroundProject() {
  const project = getActivePlaygroundProject();
  if (!project) return;
  if (!els.deletePlaygroundProject.classList.contains("confirming")) {
    els.deletePlaygroundProject.classList.add("confirming");
    els.deletePlaygroundProject.setAttribute("aria-label", `Confirm delete ${project.name}`);
    els.playgroundSaveStatus.textContent = "Click delete again to remove this project";
    playgroundDeleteTimer = setTimeout(() => {
      clearPlaygroundDeleteConfirmation();
    }, 3500);
    return;
  }
  clearPlaygroundDeleteConfirmation();
  playgroundState.projects = playgroundState.projects.filter(item => item.id !== project.id);
  if (!playgroundState.projects.length) playgroundState.projects.push(makePlaygroundProject("blank"));
  playgroundState.activeId = playgroundState.projects[0].id;
  activePlaygroundFile = "html";
  savePlaygroundState();
  renderPlayground(true);
  showToast("Project deleted");
}

function clearPlaygroundDeleteConfirmation() {
  clearTimeout(playgroundDeleteTimer);
  playgroundDeleteTimer = null;
  els.deletePlaygroundProject.classList.remove("confirming");
  els.deletePlaygroundProject.setAttribute("aria-label", "Delete this project");
  if (els.playgroundSaveStatus.textContent === "Click delete again to remove this project") {
    els.playgroundSaveStatus.textContent = "Saved on this device";
  }
}

function handlePlaygroundEditorKeydown(event) {
  if (event.key !== "Tab") return;
  event.preventDefault();
  event.currentTarget.setRangeText("  ", event.currentTarget.selectionStart, event.currentTarget.selectionEnd, "end");
  event.currentTarget.dispatchEvent(new Event("input", { bubbles: true }));
}

function handlePlaygroundTabKeydown(event) {
  if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
  const tabs = [...document.querySelectorAll("[data-playground-file]")];
  const currentIndex = tabs.indexOf(event.target.closest("[data-playground-file]"));
  if (currentIndex < 0) return;
  event.preventDefault();
  const nextIndex = (currentIndex + (event.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
  tabs[nextIndex].click();
  tabs[nextIndex].focus();
}

function buildPlaygroundDocument(project, runId = null) {
  const safeStyles = project.css.replace(/<\/style/gi, "<\\/style");
  const safeCode = JSON.stringify(project.js)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
  const bridge = runId === null ? "" : `
    const playgroundRun = ${runId};
    const sendPlaygroundMessage = (type, values) => {
      const text = values.map(value => {
        if (typeof value === "string") return value;
        try { return JSON.stringify(value) ?? String(value); }
        catch { return String(value); }
      }).join(" ");
      parent.postMessage({ channel: "bluept-playground", run: playgroundRun, type, text }, "*");
    };
    ["log", "info", "warn", "error"].forEach(type => {
      const original = console[type].bind(console);
      console[type] = (...values) => {
        original(...values);
        sendPlaygroundMessage(type, values);
      };
    });
    addEventListener("error", event => sendPlaygroundMessage("error", [event.message]));
    addEventListener("unhandledrejection", event => sendPlaygroundMessage("error", [event.reason?.message || event.reason]));
  `;
  const onError = runId === null ? "console.error(error);" : 'sendPlaygroundMessage("error", [error.message]);';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; img-src data: blob:; media-src data: blob:; font-src data:; connect-src 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
  <style>${safeStyles}</style>
</head>
<body>
${project.html}
<script>${bridge}
  try { new Function(${safeCode})(); }
  catch (error) { ${onError} }
<\/script>
</body>
</html>`;
}

function runPlaygroundPreview() {
  const project = getActivePlaygroundProject();
  if (!project) return;
  playgroundRunId += 1;
  playgroundMessageCount = 0;
  els.playgroundConsole.textContent = "Running your project…";
  els.playgroundFrame.srcdoc = buildPlaygroundDocument(project, playgroundRunId);
  playChime("run");
}

function handlePlaygroundMessage(event) {
  const message = event.data;
  if (event.source !== els.playgroundFrame.contentWindow
      || !message || message.channel !== "bluept-playground"
      || message.run !== playgroundRunId
      || !["log", "info", "warn", "error"].includes(message.type)
      || typeof message.text !== "string") return;
  if (playgroundMessageCount >= 40) return;
  playgroundMessageCount += 1;
  const prefix = message.type === "error" ? "Error: " : message.type === "warn" ? "Warning: " : "";
  const lines = els.playgroundConsole.textContent === "Running your project…" ? [] : els.playgroundConsole.textContent.split("\n");
  lines.push(`${prefix}${message.text.slice(0, 1000)}`);
  els.playgroundConsole.textContent = lines.slice(-24).join("\n");
}

function exportPlaygroundProject() {
  const project = getActivePlaygroundProject();
  if (!project) return;
  const blob = new Blob([buildPlaygroundDocument(project)], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "my-project"}.html`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("Your standalone HTML file is ready");
}

function getActiveGame() {
  return MINI_GAMES.find(game => game.id === activeGameId) || MINI_GAMES[0];
}

function getActiveRound() {
  const game = getActiveGame();
  const index = gameRoundIndexes[game.id] || 0;
  return { game, round: game.rounds[index % game.rounds.length], number: index % game.rounds.length + 1 };
}

function clearMatchTimer() {
  clearTimeout(mismatchTimer);
  mismatchTimer = null;
}

function resetGameRound() {
  clearMatchTimer();
  selectedGameLines = [];
  currentGameResult = null;
  roundAttempts = 0;
  matchedPairs = new Set();
  selectedMatchCard = null;
  mismatchCards = [];
  typedGameDraft = "";
}

function selectGame(gameId) {
  if (!MINI_GAMES.some(game => game.id === gameId)) return;
  if (activeGameId !== gameId) playChime("select");
  activeGameId = gameId;
  resetGameRound();
  renderArcade();
}

function renderArcadeGame() {
  const { game, round, number } = getActiveRound();
  const cardBody = game.kind === "choice" ? renderChoiceRound(game, round)
    : game.kind === "order" ? renderOrderRound(game, round)
      : game.kind === "match" ? renderMemoryRound(round)
        : renderTypeRound(round);
  const titles = {
    choice: "Read it. Trust your instincts.",
    order: "Untangle the little program.",
    match: "Flip, find, and make a match.",
    type: "Write your way to the next marker."
  };
  const dots = game.rounds.map((_, index) => `<i class="${index < number ? "visited" : ""}${index === number - 1 ? " current" : ""}"></i>`).join("");
  els.arcadeGamePanel.innerHTML = `<div class="game-stage ${game.color}">
    <header class="game-stage-header">
      <div><span class="eyebrow">${escapeHTML(game.title)}</span><h2>${titles[game.kind]}</h2></div>
      <span class="round-count"><span>ROUND ${number} / ${game.rounds.length}</span><span class="round-dots" aria-hidden="true">${dots}</span></span>
    </header>
    <p class="game-instructions">${escapeHTML(round.prompt)}</p>
    ${cardBody}
  </div>`;
}

function renderRoundFeedback(successTitle, retryTitle) {
  if (!currentGameResult) return "";
  const result = currentGameResult;
  const title = result.correct ? successTitle : retryTitle;
  const actions = result.correct
    ? `<button type="button" class="primary-action game-next-button" data-next-round>Next little round <span>→</span></button>`
    : `<div class="game-result-actions"><button type="button" class="primary-action game-next-button" data-retry-round>Try again <span>↻</span></button><button type="button" class="secondary-action game-skip-button" data-next-round>Skip this round</button></div>`;
  return `<div class="game-result ${result.correct ? "good" : "try-again"}" role="status"><span>${result.correct ? "✦" : "↺"}</span><div><strong>${title}</strong><p>${escapeHTML(result.message)}</p></div></div>${actions}`;
}

function renderChoiceRound(game, round) {
  const options = round.choices.map(option => `
    <button type="button" class="answer-choice${currentGameResult?.correct && option.correct ? " answer-correct" : ""}${currentGameResult?.choiceId === option.id && !currentGameResult.correct ? " answer-wrong" : ""}" data-answer-id="${option.id}" ${currentGameResult ? "disabled" : ""}>
      <span class="answer-radio">${currentGameResult?.correct && option.correct ? "✓" : currentGameResult?.choiceId === option.id ? "×" : ""}</span><span>${escapeHTML(option.text)}</span>
    </button>`).join("");
  return `<pre class="game-code-sample"><code>${escapeHTML(round.code)}</code><span class="game-file-tag">${game.id === "bug-buddy" ? "code-review" : "tiny-program"}</span></pre>
    ${currentGameResult
      ? `<div class="answer-list">${options}</div>${renderRoundFeedback(currentGameResult.correct ? "You got it!" : "Not quite—take another look.", "You were close—try a different answer.")}`
      : `<div class="answer-list">${options}</div>`}`;
}

function renderOrderRound(game, round) {
  const lineChoices = round.lines.map(line => {
    const position = selectedGameLines.indexOf(line.id);
    return `<button type="button" class="order-line${position >= 0 ? " chosen" : ""}" data-line-id="${line.id}" ${currentGameResult ? "disabled" : ""}>
      <span class="order-number">${position >= 0 ? position + 1 : "+"}</span><code>${escapeHTML(line.text)}</code>
    </button>`;
  }).join("");
  const chosen = selectedGameLines.map((lineId, index) => {
    const line = round.lines.find(item => item.id === lineId);
    return `<span class="chosen-line"><i>${index + 1}</i><code>${escapeHTML(line?.text || "")}</code></span>`;
  }).join("");
  const controls = currentGameResult
    ? renderRoundFeedback(currentGameResult.correct ? "Nice sequence!" : "A little shuffle remains.", "Nearly there—give the order another try.")
    : `<div class="order-actions"><button type="button" class="secondary-action" data-clear-order>Clear order</button><button type="button" class="primary-action" data-check-order ${selectedGameLines.length !== round.lines.length ? "disabled" : ""}>Check my order <span>→</span></button></div>`;
  return `<div class="order-board"><div class="order-column"><span class="order-label">MIXED-UP LINES</span><div class="order-options">${lineChoices}</div></div>
    <div class="order-column chosen-column"><span class="order-label">YOUR PROGRAM</span><div class="chosen-lines">${chosen || `<span class="order-empty">Tap the lines in order…</span>`}</div></div></div>${controls}`;
}

function renderMemoryRound(round) {
  const cards = [
    ...round.pairs.map(pair => ({ id: pair.id, side: "code", text: pair.left })),
    ...[...round.pairs].reverse().map(pair => ({ id: pair.id, side: "meaning", text: pair.right }))
  ];
  const buttons = cards.map((card, index) => {
    const key = `${card.side}:${card.id}`;
    const isMatched = matchedPairs.has(card.id);
    const isRevealed = isMatched || selectedMatchCard === key || mismatchCards.includes(key);
    const stateClass = mismatchCards.includes(key) ? " mismatch" : isMatched ? " matched" : isRevealed ? " revealed" : "";
    return `<button type="button" class="memory-card${stateClass}" data-match-id="${card.id}" data-match-side="${card.side}" aria-label="${isRevealed ? escapeHTML(card.text) : `Hidden card ${index + 1}`}" ${isMatched || mismatchCards.length ? "disabled" : ""}><span>${isRevealed ? escapeHTML(card.text) : "?"}</span></button>`;
  }).join("");
  return `<div class="memory-grid">${buttons}</div><p class="memory-progress" aria-live="polite">${matchedPairs.size} of ${round.pairs.length} pairs found</p>
    ${renderRoundFeedback("All pairs, beautifully spotted!", "A match is a little sneaky—try two different cards.")}`;
}

function renderTypeRound(round) {
  return `<div class="type-trail"><span class="game-file-tag">${escapeHTML(round.language)}</span><label class="sr-only" for="typeTrailInput">Write the requested line of code</label>
      <textarea id="typeTrailInput" class="type-trail-input" rows="2" maxlength="160" spellcheck="false" placeholder="Write the line here…" ${currentGameResult ? "disabled" : ""}>${escapeHTML(typedGameDraft)}</textarea>
      <div class="type-trail-footer"><span>Small steps count.</span><button type="button" class="primary-action" data-check-typing ${currentGameResult ? "disabled" : ""}>Check my line <span>→</span></button></div>
    </div>${renderRoundFeedback("Trail marker reached!", "Not quite—check the punctuation, then try again.")}`;
}

function handleGamePanelClick(event) {
  const answer = event.target.closest("[data-answer-id]");
  if (answer && !currentGameResult) {
    const { round } = getActiveRound();
    const chosen = round.choices.find(option => option.id === answer.dataset.answerId);
    if (chosen) recordGameResult(Boolean(chosen.correct), chosen.correct
      ? "Spot on. Reading code line by line is a superpower."
      : "Look closely at the values and the order they run in—then trust your first careful read.", { choiceId: chosen.id });
    return;
  }
  const matchCard = event.target.closest("[data-match-id]");
  if (matchCard && !currentGameResult && !mismatchTimer) {
    const key = `${matchCard.dataset.matchSide}:${matchCard.dataset.matchId}`;
    if (!selectedMatchCard) {
      selectedMatchCard = key;
      renderArcadeGame();
      return;
    }
    if (selectedMatchCard === key) {
      selectedMatchCard = null;
      renderArcadeGame();
      return;
    }
    const [firstSide, firstId] = selectedMatchCard.split(":");
    const secondSide = matchCard.dataset.matchSide;
    const secondId = matchCard.dataset.matchId;
    if (firstSide === secondSide) {
      selectedMatchCard = key;
      renderArcadeGame();
      return;
    }
    if (firstId === secondId) {
      matchedPairs.add(firstId);
      selectedMatchCard = null;
      playChime("select");
      const { round } = getActiveRound();
      if (matchedPairs.size === round.pairs.length) {
        recordGameResult(true, "You connected every snippet to its meaning. Lovely recall.");
      } else {
        renderArcadeGame();
      }
    } else {
      mismatchCards = [selectedMatchCard, key];
      selectedMatchCard = null;
      playChime("try");
      renderArcadeGame();
      mismatchTimer = setTimeout(() => {
        mismatchTimer = null;
        mismatchCards = [];
        renderArcadeGame();
      }, 720);
    }
    return;
  }
  const line = event.target.closest("[data-line-id]");
  if (line && !currentGameResult) {
    const lineIndex = selectedGameLines.indexOf(line.dataset.lineId);
    if (lineIndex >= 0) selectedGameLines.splice(lineIndex, 1);
    else selectedGameLines.push(line.dataset.lineId);
    renderArcadeGame();
    return;
  }
  if (event.target.closest("[data-clear-order]")) {
    selectedGameLines = [];
    renderArcadeGame();
    return;
  }
  if (event.target.closest("[data-check-order]") && !currentGameResult) {
    const { round } = getActiveRound();
    if (selectedGameLines.length !== round.solution.length) return;
    const correct = selectedGameLines.every((lineId, index) => lineId === round.solution[index]);
    recordGameResult(correct, correct
      ? "Everything is in the right place. The program can run!"
      : "Programs read from top to bottom. Put values in place before using them.");
    return;
  }
  if (event.target.closest("[data-check-typing]") && !currentGameResult) {
    const { round } = getActiveRound();
    const normalize = value => value.trim().replace(/\s+/g, " ").replace(/;\s*$/, "");
    const correct = normalize(typedGameDraft) === normalize(round.target);
    recordGameResult(correct, correct
      ? "That line does exactly what the prompt asked. Nicely built."
      : "Check the quotes, brackets, and the name of the function. Every small mark matters.", { typed: true });
    return;
  }
  if (event.target.closest("[data-retry-round]")) {
    currentGameResult = null;
    selectedGameLines = [];
    matchedPairs = new Set();
    selectedMatchCard = null;
    mismatchCards = [];
    renderArcadeGame();
    return;
  }
  if (event.target.closest("[data-next-round]")) {
    gameRoundIndexes[activeGameId] = (gameRoundIndexes[activeGameId] || 0) + 1;
    state.gameStats.roundIndexes[activeGameId] = gameRoundIndexes[activeGameId];
    resetGameRound();
    saveState();
    renderArcade();
  }
}

function recordGameResult(correct, message, details = {}) {
  state.gameStats.played += 1;
  if (correct) {
    state.gameStats.wins += 1;
    state.gameStats.winsByGame[activeGameId] = (state.gameStats.winsByGame[activeGameId] || 0) + 1;
    state.gameStats.streak += 1;
    state.gameStats.bestStreak = Math.max(state.gameStats.bestStreak, state.gameStats.streak);
    completeDailyQuestStep("game");
  } else {
    state.gameStats.streak = 0;
  }
  roundAttempts += 1;
  currentGameResult = { correct, message, ...details };
  playChime(correct ? "game" : "try");
  let earnedXp = 0;
  if (correct) {
    const today = todayKey();
    if (state.gameStats.rewardDate !== today) {
      state.gameStats.rewardDate = today;
      state.gameStats.rewardedToday = {};
    }
    if (!state.gameStats.rewardedToday[activeGameId]) {
      state.gameStats.rewardedToday[activeGameId] = true;
      earnedXp = 5;
      state.xp += earnedXp;
      updateDailyStreak();
      state.lastSolvedDate = today;
    }
  }
  saveState();
  renderArcade();
  renderProgress();
  if (correct) {
    els.arcadeStreakCount.classList.remove("streak-pop");
    void els.arcadeStreakCount.offsetWidth;
    els.arcadeStreakCount.classList.add("streak-pop");
    setTimeout(() => els.arcadeStreakCount.classList.remove("streak-pop"), 760);
  }
  if (correct) showToast(earnedXp ? `Nice play · +${earnedXp} XP` : "Nice play · today's bonus already earned");
}

function currentCoachContext() {
  const viewNames = {
    homeView: "Home",
    learnView: "Learn",
    practiceView: "Practice",
    arcadeView: "Arcade",
    languageView: "Languages",
    progressView: "My progress"
  };
  if (currentView === "practiceView") {
    const challenge = activeChallenge();
    return `Practice · ${getLanguageInfo(state.activeLanguage).name} · ${challenge.title}`;
  }
  if (currentView === "learnView") {
    const lesson = courseLessonById(activeLesson);
    return lesson ? `Learn · ${lesson.level.title} · ${lesson.title}` : "Learn · your course";
  }
  if (currentView === "arcadeView") return `Arcade · ${getActiveGame().title}`;
  return viewNames[currentView] || "Code Training";
}

function openCoach() {
  clearTimeout(coachCloseTimer);
  closeDrawer();
  closeCustomize();
  els.coachPanel.hidden = false;
  els.coachBackdrop.hidden = false;
  els.coachPanel.setAttribute("aria-hidden", "false");
  els.coachButton.setAttribute("aria-expanded", "true");
  els.coachContext.textContent = currentCoachContext();
  requestAnimationFrame(() => {
    els.coachPanel.classList.add("open");
    els.coachBackdrop.classList.add("open");
  });
  if (!coachInitialized) {
    appendCoachMessage("assistant", "Hi! I can offer a nudge, explain the idea on this page, or ask the practice checker what it noticed. I’m a small offline helper, so I won’t send your code anywhere.");
    coachInitialized = true;
  }
  const shouldAvoidMobileKeyboard = matchMedia("(pointer: coarse)").matches || innerWidth <= 760;
  (shouldAvoidMobileKeyboard ? els.closeCoach : els.coachInput).focus({ preventScroll: true });
}

let coachCloseTimer = null;
function closeCoach() {
  if (els.coachPanel.hidden) return;
  clearTimeout(coachCloseTimer);
  els.coachPanel.classList.remove("open");
  els.coachBackdrop.classList.remove("open");
  els.coachPanel.setAttribute("aria-hidden", "true");
  els.coachButton.setAttribute("aria-expanded", "false");
  coachCloseTimer = setTimeout(() => {
    els.coachPanel.hidden = true;
    els.coachBackdrop.hidden = true;
  }, state.motionMode === "reduced" || matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 520);
  els.coachButton.focus({ preventScroll: true });
}

function appendCoachMessage(role, text) {
  const message = document.createElement("article");
  message.className = `coach-message ${role}`;
  const label = document.createElement("span");
  label.className = "coach-message-label";
  label.textContent = role === "assistant" ? "COACH" : "YOU";
  const body = document.createElement("p");
  body.textContent = text;
  message.append(label, body);
  els.coachMessages.append(message);
  while (els.coachMessages.children.length > 32) els.coachMessages.firstElementChild.remove();
  els.coachMessages.scrollTop = els.coachMessages.scrollHeight;
}

function plainText(markup) {
  const container = document.createElement("div");
  container.innerHTML = markup;
  return container.textContent || "";
}

function getCoachReply(prompt) {
  const question = prompt.toLowerCase();
  const challenge = activeChallenge();
  const lesson = courseLessonById(activeLesson);
  const asksForHint = /\b(hint|clue|nudge|help me start)\b/.test(question);
  const asksToCheck = /\b(check|debug|error|wrong|fail|stuck|not working|doesn.t work|why)\b/.test(question);
  const asksToExplain = /\b(explain|what is|what does|how does|teach me|concept)\b/.test(question);
  const asksForSolution = /\b(show|give|tell|write|reveal).{0,20}\b(answer|solution|code)\b/.test(question);

  if (asksForSolution && currentView === "practiceView") {
    return `If you want the complete answer, open “Need a hint?” and choose “Reveal solution.” I’ll keep this chat focused on helping you get there yourself.`;
  }
  if (asksForHint && currentView === "practiceView") {
    return `For “${challenge.title}”: ${challenge.hint} Try one small edit, then run the checker again.`;
  }
  if (asksToCheck && currentView === "practiceView") {
    const fencedCode = prompt.match(/```[^\n]*\n([\s\S]*?)```/);
    const code = fencedCode ? fencedCode[1] : els.codeEditor.value;
    if (!code.trim() || code.trim() === challenge.starterCode) {
      return `I don’t see a solution in the editor yet. Start with one line for “${challenge.title},” then ask me to check it. Hint: ${challenge.hint}`;
    }
    const result = challenge.check(code);
    return result.success
      ? `The local checker recognizes this as a pass for “${challenge.title}.” ${result.message}`
      : `The checker’s first note: ${result.message} That’s a pattern check, not a full language runtime; try the smallest change that addresses that note.`;
  }
  if (asksToExplain) {
    if (currentView === "learnView" && lesson) {
      return `${lesson.title}: ${lesson.body} A good next step is to describe the idea in your own words, then try the lesson’s practice activity.`;
    }
    if (currentView === "practiceView") {
      return `This challenge asks you to ${plainText(challenge.description).replace(/\.$/, "")}. The expected output is “${challenge.expected}.” The hint can break that into a first small step.`;
    }
    if (currentView === "arcadeView") {
      return `${getActiveGame().intro} The current round is a quick practice of reading and reasoning about code; try a round, then ask me to explain the idea behind it.`;
    }
  }
  if (/\b(next|recommend|what should i learn)\b/.test(question) && currentView === "learnView" && lesson) {
    const next = getNextLesson(lesson.id);
    return next ? `You’re on “${lesson.title}.” A lovely next step is “${next.title}”—it builds on the same small ideas.` : "You’ve reached the end of the course path. Try a practice challenge in a language you’re curious about.";
  }
  if (/\b(what can you do|how do you work|who are you)\b/.test(question)) {
    return "I’m a private, offline coding coach. I can explain the active lesson, share its hint, and run the app’s pattern-based checker against your current solution. I don’t use a cloud model or send your code anywhere.";
  }
  return "I’m here with a small, local toolkit rather than a connected AI model. Try “Give me a hint,” “Explain this,” or “Check my code” and I’ll use the lesson or challenge you’re viewing.";
}

function sendCoachMessage(rawMessage) {
  const prompt = rawMessage.trim();
  if (!prompt) return;
  appendCoachMessage("user", prompt);
  const reply = getCoachReply(prompt);
  els.coachInput.value = "";
  els.coachInput.style.height = "";
  els.coachContext.textContent = currentCoachContext();
  window.setTimeout(() => appendCoachMessage("assistant", reply), 180);
}

function initializeInstallSupport() {
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const appleMobile = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  els.installAppButton.hidden = standalone || !appleMobile;

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    deferredInstallPrompt = event;
    els.installAppButton.hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    els.installAppButton.hidden = true;
    showToast("Code Training is installed");
  });

  const secureHost = location.protocol === "https:" || ["localhost", "127.0.0.1"].includes(location.hostname);
  if ("serviceWorker" in navigator && secureHost) {
    navigator.serviceWorker.register("./sw.js").catch(error => {
      console.warn("Offline app support could not be registered.", error);
      showToast("Offline support couldn't start. Try refreshing while online.");
    });
  }
}

async function installApp() {
  if (deferredInstallPrompt) {
    const prompt = deferredInstallPrompt;
    deferredInstallPrompt = null;
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === "accepted") els.installAppButton.hidden = true;
      else showToast("You can install Code Training later from your browser menu");
    } catch (error) {
      console.warn("The app install prompt could not be shown.", error);
      showToast("Install isn't available right now. Try your browser menu.");
    }
    return;
  }
  const appleMobile = /iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  showToast(appleMobile ? "In Safari, tap Share, then Add to Home Screen" : "Choose Install app or Add to Home Screen in your browser menu");
}

function activeChallenge() {
  const catalog = CHALLENGES[state.activeLanguage];
  const index = clamp(state.activeIndex[state.activeLanguage], 0, catalog.length - 1);
  state.activeIndex[state.activeLanguage] = index;
  return catalog[index];
}

function renderChallenge(animate = false) {
  clearTimeout(challengeRenderTimer);
  const challenge = activeChallenge();
  const language = getLanguageInfo(state.activeLanguage);
  const catalog = CHALLENGES[state.activeLanguage];
  const index = state.activeIndex[state.activeLanguage];
  if (animate) els.missionContent.classList.add("is-changing");

  const update = () => {
    els.challengeIndex.textContent = `${String(index + 1).padStart(2, "0")} / ${String(catalog.length).padStart(2, "0")}`;
    els.difficultyTag.textContent = challenge.difficulty;
    els.rewardTag.textContent = `+${challenge.xp} XP`;
    els.challengeTitle.textContent = challenge.title;
    els.challengeDescription.innerHTML = challenge.description;
    els.expectedOutput.textContent = challenge.expected;
    els.hintText.textContent = challenge.hint;
    els.fileName.textContent = `solution.${language.extension}`;
    els.completionMark.classList.toggle("complete", Boolean(state.completed[challenge.id]));
    els.completionMark.setAttribute("aria-label", state.completed[challenge.id] ? "Completed" : "Not completed");
    els.previousChallenge.disabled = index === 0;
    els.nextChallenge.disabled = index === catalog.length - 1;
    els.hintButton.setAttribute("aria-expanded", "false");
    els.hintContent.classList.remove("open");
    els.revealSolution.setAttribute("aria-expanded", "false");
    els.revealSolution.textContent = "Reveal Solution";
    els.solutionReveal.hidden = true;
    els.solutionReveal.textContent = "";
    els.codeEditor.value = state.drafts[challenge.id] ?? challenge.starterCode;
    els.consoleStatus.textContent = "Ready";
    els.consoleStatus.className = "console-status";
    els.consoleOutput.textContent = "Your output will appear here.";
    els.consoleOutput.className = "console-output";
    els.consoleFeedback.textContent = "";
    els.consoleFeedback.className = "console-feedback";
    els.nextSuccessButton.classList.remove("show");
    renderDots();
    updateLineNumbers();
    if (animate) requestAnimationFrame(() => els.missionContent.classList.remove("is-changing"));
    else els.missionContent.classList.remove("is-changing");
  };

  if (animate) {
    challengeRenderTimer = setTimeout(() => {
      challengeRenderTimer = null;
      update();
    }, state.motionMode === "reduced" || matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 300);
  } else {
    update();
  }
  saveState();
}

function renderDots() {
  const catalog = CHALLENGES[state.activeLanguage];
  const index = state.activeIndex[state.activeLanguage];
  els.challengeDots.innerHTML = "";
  catalog.forEach((challenge, dotIndex) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `challenge-dot${dotIndex === index ? " active" : ""}`;
    dot.setAttribute("aria-label", `Open ${challenge.title}`);
    dot.addEventListener("click", () => selectChallenge(dotIndex));
    els.challengeDots.appendChild(dot);
  });
}

function renderLanguageSwitcher() {
  if (!els.languageSelect) return;
  const active = getLanguageInfo(state.activeLanguage);
  els.languageSelect.innerHTML = LANGUAGE_INFO.map(language => `<option value="${language.id}">${escapeHTML(language.name)}</option>`).join("");
  els.languageSelect.value = active.id;
}

function renderProgress() {
  const levelInfo = getLevelInfo(state.xp);
  els.xpText.textContent = `${state.xp} XP`;
  els.levelText.textContent = levelInfo.level;
  els.xpProgressText.textContent = `${levelInfo.next - state.xp} XP to level ${levelInfo.level + 1}`;
  els.levelRing.style.setProperty("--level-progress", `${levelInfo.progress}%`);
  els.streakCount.textContent = state.streak;
  renderHome();
  renderProgressPage();
}

function renderSettings() {
  document.querySelectorAll(".setting-segment").forEach(segment => {
    let value = state[segment.dataset.setting];
    if (segment.dataset.setting === "soundEnabled") value = String(value);
    segment.querySelectorAll(".segmented-button").forEach(button => {
      const active = button.dataset.value === value;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  });
  document.querySelectorAll(".accent-swatch").forEach(button => {
    const active = button.dataset.accent === state.accent;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  const picker = els.customAccentPicker;
  if (picker.value !== state.customAccent) picker.value = state.customAccent;
  picker.closest(".accent-custom").classList.toggle("active", state.accent === "custom");
  document.querySelectorAll(".setting-segment").forEach(updateSegmentedThumb);
}

function renderDrawer() {
  const catalog = CHALLENGES[state.activeLanguage];
  const languageName = getLanguageInfo(state.activeLanguage).name;
  els.drawerTitle.textContent = `${languageName} Challenges`;
  els.drawerLanguage.textContent = `${catalog.length} challenges · ${Object.values(catalog).filter(c => state.completed[c.id]).length} completed`;
  els.challengeList.innerHTML = "";
  catalog.forEach((challenge, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "challenge-item";
    if (index === state.activeIndex[state.activeLanguage]) button.classList.add("active");
    if (state.completed[challenge.id]) button.classList.add("complete");
    button.innerHTML = `
      <span class="challenge-number">${state.completed[challenge.id] ? "✓" : String(index + 1).padStart(2, "0")}</span>
      <span class="challenge-item-copy"><strong>${escapeHTML(challenge.title)}</strong><span>${challenge.difficulty}</span></span>
      <span class="challenge-item-xp">+${challenge.xp} XP</span>`;
    button.addEventListener("click", () => {
      selectChallenge(index);
      closeDrawer();
    });
    els.challengeList.appendChild(button);
  });
}

function switchLanguage(language) {
  if (!CHALLENGES[language] || language === state.activeLanguage) return;
  state.activeLanguage = language;
  saveState();
  renderChallenge(true);
  renderLanguageSwitcher();
  renderDrawer();
  renderCourse();
  renderLanguageCards();
}

function selectChallenge(index) {
  const catalog = CHALLENGES[state.activeLanguage];
  if (index < 0 || index >= catalog.length) return;
  if (state.activeIndex[state.activeLanguage] !== index) playChime("select");
  state.activeIndex[state.activeLanguage] = index;
  saveState();
  renderChallenge(true);
  renderDrawer();
}

function moveChallenge(direction) {
  selectChallenge(state.activeIndex[state.activeLanguage] + direction);
}

function saveDraft() {
  const challenge = activeChallenge();
  state.drafts[challenge.id] = els.codeEditor.value;
  saveState();
}

function resetDraft() {
  const challenge = activeChallenge();
  delete state.drafts[challenge.id];
  els.codeEditor.value = challenge.starterCode;
  saveState();
  els.consoleStatus.textContent = "Ready";
  els.consoleStatus.className = "console-status";
  els.consoleOutput.textContent = "Starter code restored.";
  els.consoleFeedback.textContent = "";
  els.nextSuccessButton.classList.remove("show");
  updateLineNumbers();
  showToast("Starter code restored");
}

function updateLineNumbers() {
  const count = Math.max(1, els.codeEditor.value.split("\n").length);
  els.lineGutter.innerHTML = Array.from({ length: count }, (_, i) => `<span>${i + 1}</span>`).join("");
  els.lineGutter.scrollTop = els.codeEditor.scrollTop;
}

function handleEditorKeydown(event) {
  if (event.key === "Tab") {
    event.preventDefault();
    const start = els.codeEditor.selectionStart;
    const end = els.codeEditor.selectionEnd;
    els.codeEditor.setRangeText("  ", start, end, "end");
    saveDraft();
    updateLineNumbers();
  }
}

function runChallenge() {
  clearTimeout(runTimeout);
  els.editorCard.classList.remove("is-passed", "is-failed");
  els.editorCard.classList.add("is-running");
  const challenge = activeChallenge();
  els.consoleStatus.textContent = "Running";
  els.consoleStatus.className = "console-status running";
  els.consoleOutput.textContent = "Checking your solution…";
  els.consoleFeedback.textContent = "";
  els.nextSuccessButton.classList.remove("show");
  playChime("run");
  runTimeout = setTimeout(() => {
    let result;
    try {
      result = challenge.check(els.codeEditor.value);
    } catch {
      result = fail("This solution could not be checked. Review the challenge and try again.");
    }
    els.editorCard.classList.remove("is-running");
    els.editorCard.classList.add(result.success ? "is-passed" : "is-failed");
    els.consoleOutput.textContent = result.output;
    if (result.success) {
      els.consoleStatus.textContent = "Passed";
      els.consoleStatus.className = "console-status pass";
      els.consoleOutput.className = "console-output pass";
      els.consoleFeedback.textContent = result.message;
      els.consoleFeedback.className = "console-feedback success";
      els.nextSuccessButton.classList.toggle("show", state.activeIndex[state.activeLanguage] < CHALLENGES[state.activeLanguage].length - 1);
      els.consoleStatus.classList.add("celebrating");
      celebrateProgress();
      burstSparkles();
      playChime("pass");
      completeChallenge(challenge);
    } else {
      playChime("try");
      els.consoleStatus.textContent = "Try again";
      els.consoleStatus.className = "console-status fail";
      els.consoleOutput.className = "console-output";
      els.consoleFeedback.textContent = result.message;
      els.consoleFeedback.className = "console-feedback error";
    }
  }, 260);
}

function completeChallenge(challenge) {
  if (state.completed[challenge.id]) {
    completeDailyQuestStep("challenge");
    els.completionMark.classList.add("complete");
    return;
  }
  state.completed[challenge.id] = true;
  state.xp += challenge.xp;
  updateDailyStreak();
  state.lastSolvedDate = todayKey();
  completeDailyQuestStep("challenge");
  els.completionMark.classList.add("complete");
  els.completionMark.setAttribute("aria-label", "Completed");
  saveState();
  renderProgress();
  renderDrawer();
  showToast(`Challenge complete · +${challenge.xp} XP`);
}

function updateDailyStreak() {
  const today = todayKey();
  if (state.lastActiveDate !== today) {
    if (state.lastActiveDate) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const expected = dateKey(yesterday);
      state.streak = state.lastActiveDate === expected ? state.streak + 1 : 1;
    } else {
      state.streak = 1;
    }
    state.lastActiveDate = today;
  }
}

function getLevelInfo(xp) {
  let level = 1;
  let start = 0;
  let needed = 50;
  while (xp >= start + needed) {
    start += needed;
    level += 1;
    needed = 50 + (level - 1) * 25;
  }
  return { level, start, next: start + needed, progress: clamp(((xp - start) / needed) * 100, 0, 100) };
}

function toggleHint() {
  const open = els.hintButton.getAttribute("aria-expanded") !== "true";
  playChime("select");
  els.hintButton.setAttribute("aria-expanded", String(open));
  els.hintContent.classList.toggle("open", open);
}

function toggleSolutionReveal() {
  const revealed = els.revealSolution.getAttribute("aria-expanded") !== "true";
  const challenge = activeChallenge();
  playChime("select");
  els.revealSolution.setAttribute("aria-expanded", String(revealed));
  els.revealSolution.textContent = revealed ? "Hide Solution" : "Reveal Solution";
  els.solutionReveal.hidden = !revealed;
  els.solutionReveal.textContent = revealed ? challenge.solution : "";
}

function celebrateProgress() {
  els.xpPill.classList.remove("xp-celebrating");
  void els.xpPill.offsetWidth;
  els.xpPill.classList.add("xp-celebrating");
  els.levelRing.classList.remove("progress-celebrating");
  void els.levelRing.offsetWidth;
  els.levelRing.classList.add("progress-celebrating");
  setTimeout(() => {
    els.xpPill.classList.remove("xp-celebrating");
    els.levelRing.classList.remove("progress-celebrating");
  }, 1350);
}

function burstSparkles() {
  const positions = [
    ["-16px", "-10px"], ["-9px", "-19px"], ["2px", "-22px"],
    ["13px", "-17px"], ["20px", "-7px"], ["9px", "4px"]
  ];
  positions.forEach(([x, y], index) => {
    const sparkle = document.createElement("span");
    sparkle.className = "pass-sparkle";
    sparkle.setAttribute("aria-hidden", "true");
    sparkle.style.setProperty("--spark-x", x);
    sparkle.style.setProperty("--spark-y", y);
    sparkle.style.setProperty("--spark-delay", `${index * 55}ms`);
    els.consoleStatus.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1250);
  });
}

function openDrawer() {
  clearTimeout(drawerCloseTimer);
  renderDrawer();
  els.drawerScrim.hidden = false;
  els.drawerScrim.classList.add("open");
  els.challengeDrawer.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => els.challengeDrawer.classList.add("open"));
  els.closeDrawer.focus();
}

function closeDrawer() {
  if (!els.challengeDrawer.classList.contains("open")) return;
  els.challengeDrawer.classList.remove("open");
  els.challengeDrawer.setAttribute("aria-hidden", "true");
  els.drawerScrim.classList.remove("open");
  const closeDuration = state.motionMode === "reduced" || matchMedia("(prefers-reduced-motion: reduce)").matches ? 20 : 780;
  drawerCloseTimer = setTimeout(() => {
    if (!els.challengeDrawer.classList.contains("open")) els.drawerScrim.hidden = true;
    drawerCloseTimer = null;
  }, closeDuration);
  els.challengesButton.focus();
}

function toggleCustomize() {
  if (els.customizePopover.classList.contains("open")) closeCustomize();
  else openCustomize();
}

function openCustomize() {
  els.popoverBackdrop.hidden = false;
  els.customizePopover.setAttribute("aria-hidden", "false");
  els.customizeButton.setAttribute("aria-expanded", "true");
  els.customizePopover.classList.add("open");
  renderSettings();
  els.closeCustomize.focus();
}

function closeCustomize() {
  if (!els.customizePopover.classList.contains("open")) return;
  els.customizePopover.classList.remove("open");
  els.customizePopover.setAttribute("aria-hidden", "true");
  els.customizeButton.setAttribute("aria-expanded", "false");
  els.popoverBackdrop.hidden = true;
  els.customizeButton.focus();
}

function changeSetting(setting, value) {
  if (setting === "soundEnabled") value = value === "true";
  if (setting === "accent" && !["graphite","blue","sage","amber","coral","plum","custom"].includes(value)) return;
  if (setting === "glassMode" && !["soft","balanced","liquid"].includes(value)) return;
  if (setting === "theme" && !["light","dark","system"].includes(value)) return;
  if (setting === "fontScale" && !["compact","default","comfortable"].includes(value)) return;
  if (setting === "layoutMode" && !["split","focus"].includes(value)) return;
  if (setting === "motionMode" && !["fluid","reduced"].includes(value)) return;
  state[setting] = value;
  saveState();
  applyAppearance();
  renderSettings();
  if (setting === "layoutMode") els.practiceView.classList.toggle("focus-mode", value === "focus");
  if (setting === "soundEnabled" && value) playChime("toggle");
  showToast("Preference updated");
}

function activateCustomAccent() {
  if (state.accent === "custom") return;
  state.accent = "custom";
  saveState();
  applyAppearance();
  renderSettings();
}

function updateCustomAccent(value) {
  if (!/^#[\da-f]{6}$/i.test(value)) return;
  state.customAccent = value.toLowerCase();
  state.accent = "custom";
  saveState();
  applyAppearance();
  renderSettings();
}

function handleResetProgress() {
  if (els.resetProgress.classList.contains("confirming")) {
    clearTimeout(resetConfirmTimer);
    const language = state.activeLanguage;
    const activeIndex = { ...state.activeIndex };
    state = structuredClone(DEFAULT_STATE);
    state.activeLanguage = language;
    state.activeIndex = activeIndex;
    saveState();
    applyAppearance();
    els.resetProgress.textContent = "Reset";
    els.resetProgress.classList.remove("confirming");
    renderAll();
    closeCustomize();
    showToast("Progress reset");
    return;
  }
  els.resetProgress.textContent = "Confirm";
  els.resetProgress.classList.add("confirming");
  resetConfirmTimer = setTimeout(() => {
    els.resetProgress.textContent = "Reset";
    els.resetProgress.classList.remove("confirming");
  }, 3500);
}

function updateSegmentedThumb(segment) {
  if (!segment) return;
  const thumb = segment.querySelector(".segmented-thumb");
  const active = segment.querySelector(".segmented-button.active");
  if (!thumb || !active) return;
  const segmentRect = segment.getBoundingClientRect();
  const activeRect = active.getBoundingClientRect();
  thumb.style.width = `${activeRect.width}px`;
  thumb.style.transform = `translateX(${activeRect.left - segmentRect.left - 3}px)`;
}

function updateRunShortcut() {
  els.runShortcut.textContent = /Mac|iPhone|iPad/i.test(navigator.platform) ? "⌘↵" : "Ctrl↵";
}

async function copyText(text, message) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }
  showToast(message);
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span class="toast-mark"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5.5 10.5 3 3 6-7"></path></svg></span><span>${escapeHTML(message)}</span>`;
  els.toastRegion.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("leaving");
    setTimeout(() => toast.remove(), 460);
  }, 2200);
}

let audioContext = null;
function playChime(kind) {
  if (!state.soundEnabled) return;
  try {
    audioContext ??= new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === "suspended") {
      audioContext.resume().catch(error => console.warn("Audio feedback unavailable.", error));
    }
    const now = audioContext.currentTime;
    const sounds = {
      navigation: { notes: [392, 523.25], type: "sine", spacing: 0.055, duration: 0.13, volume: 0.012 },
      select: { notes: [587.33], type: "sine", spacing: 0, duration: 0.075, volume: 0.009 },
      toggle: { notes: [523.25, 659.25], type: "sine", spacing: 0.045, duration: 0.1, volume: 0.01 },
      run: { notes: [523.25], type: "sine", spacing: 0, duration: 0.09, volume: 0.008 },
      pass: { notes: [659.25, 783.99], type: "sine", spacing: 0.08, duration: 0.16, volume: 0.025 },
      game: { notes: [440, 554.37], type: "triangle", spacing: 0.065, duration: 0.12, volume: 0.014 },
      try: { notes: [392, 349.23], type: "sine", spacing: 0.065, duration: 0.11, volume: 0.009 }
    };
    const sound = sounds[kind] || sounds.select;
    visualizeSound();
    sound.notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = sound.type;
      oscillator.frequency.value = frequency;
      const start = now + index * sound.spacing;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(sound.volume, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + sound.duration);
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + sound.duration + 0.02);
    });
  } catch (error) {
    if (error.name !== "NotAllowedError" && error.name !== "InvalidStateError") console.warn("Audio feedback unavailable.", error);
  }
}

let soundVisualizerTimer = null;
function visualizeSound() {
  els.soundVisualizer.hidden = false;
  els.soundVisualizer.classList.remove("playing");
  void els.soundVisualizer.offsetWidth;
  els.soundVisualizer.classList.add("playing");
  clearTimeout(soundVisualizerTimer);
  soundVisualizerTimer = setTimeout(() => {
    els.soundVisualizer.classList.remove("playing");
    els.soundVisualizer.hidden = true;
  }, 720);
}

function pass(output, message) { return { success: true, output, message }; }
function fail(message) { return { success: false, output: "No output match yet.", message }; }

function hasCodeSnippets(code, snippets) {
  const normalize = value => String(value)
    .replace(/\/\/.*$/gm, "")
    .replace(/\s+/g, " ")
    .trim();
  const source = normalize(code);
  return snippets.every(snippet => source.includes(normalize(snippet)));
}

function getLanguageStarter(language) {
  if (language.id === "php") return "<?php\n// Write your solution here\n?>";
  if (["ruby", "bash", "r"].includes(language.id)) return "# Write your solution here";
  if (language.id === "sql") return "-- Write your solution here";
  return `// Write your ${language.name} solution here`;
}

function extractLuaStrings(code) {
  return (code.match(/["']([^"']*)["']/g) || []).map(value => value.slice(1, -1));
}
function extractPythonStrings(code) {
  return (code.match(/(?:f)?["']([^"']*)["']/g) || []).map(value => value.replace(/^f["']|["']$/g, ""));
}
function extractJSStrings(code) {
  return (code.match(/["'`]([^"'`]*)["'`]/g) || []).map(value => value.slice(1, -1));
}

function todayKey() {
  return dateKey(new Date());
}
function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[character]);
}
