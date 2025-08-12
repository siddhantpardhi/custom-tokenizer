import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

class CustomTokenizer {
  encode(text) {
    if (typeof text !== "string") return [];
    return text.split("").map((char) => char.charCodeAt(0));
  }

  decode(ids) {
    if (!Array.isArray(ids)) return "";
    const validIds = ids.filter((id) => !isNaN(id) && id !== null);
    return String.fromCharCode(...validIds);
  }
}

const runTokenizer = async () => {
  const customTokenizer = new CustomTokenizer();

  const rl = readline.createInterface({ input, output });

  console.log("--- ES6 ASCII customTokenizer ---");
  const textToProcess = await rl.question(
    "Please enter the text you want to process: "
  );

  const encodedOutput = customTokenizer.encode(textToProcess);
  console.log("🚀 ~ runTokenizer ~ encodedOutput:", encodedOutput);

  const decodedOutput = customTokenizer.decode(encodedOutput);
  console.log("🚀 ~ runTokenizer ~ decodedOutput:", decodedOutput);

  rl.close();
};

runTokenizer();
