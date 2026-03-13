const fs = require("fs");
const dotenv = require("dotenv");
const path = require("path");

module.exports = async function envCheck() {
  const envPath = path.resolve(".env");
  const exampleEnvPath = path.resolve(".env.example");

  if (fs.existsSync(envPath)) {
    console.log(".env file already exists.");
    return true;
  }

  if (!fs.existsSync(exampleEnvPath)) {
    console.error(".env.example file not found!");
    process.exit(1);
  }

  fs.copyFileSync(exampleEnvPath, envPath);
  console.log(".env file created from .env.example.");

  const envConfig = dotenv.parse(fs.readFileSync(envPath));

  const inquirer = (await import("inquirer")).default;
  const questions = Object.keys(envConfig).map((key) => ({
    type: "input",
    name: key,
    message: `Enter value for ${key}:`,
    default: envConfig[key],
  }));

  const answers = await inquirer.prompt(questions);
  const newEnvContent = Object.entries(answers)
    .map(([key, value]) => `${key}=${value}`)
    .join("\n");
  fs.writeFileSync(envPath, newEnvContent);
  console.log(".env file updated successfully!");

  return true;
};
