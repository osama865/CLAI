import dotenv from "dotenv";
import fs from "fs";
import OpenAI from "openai";

dotenv.config();


async function readFileContent(filePath) {
  try {
    if (filePath) {
      const content = fs.readFileSync(filePath, "utf-8");
      return content;
    } else {
      return "";
    }
  } catch (error) {
    console.error("Error:", error);
    return null;
  }
}

function writeToFile(filePath, content) {
  try {
    if (filePath) {
      fs.writeFileSync(filePath, content, { flag: "w" });
      console.log("File created and written successfully.");
    } else {
      console.log("file not specified")
    }
  } catch (error) {
    console.error("Error writing file:", error);
  }
}

async function main() {
  try {
    const prompt = process.argv[2];
    const filePath = process.argv[3];
    const writeToFilePath = process.argv[4];
    const fileContent = (await readFileContent(filePath)) || "";
    console.log("Prompt:", prompt + "\n" + fileContent, writeToFilePath);

    const chatCompletion = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt + "\n" + fileContent }],
      model: "gpt-3.5-turbo",
    });

    const completion = chatCompletion.choices[0].message.content.trim();
    console.log("Completion:", completion);

    writeToFile(writeToFilePath, completion);
    console.log("Output written to " + writeToFilePath);
  } catch (error) {
    console.error("Error:", error);
  }
}

main();
