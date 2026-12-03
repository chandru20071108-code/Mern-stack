
import bcrypt from "bcrypt";

const password = "rahul123";

const hashedPassword = await bcrypt.hash(password, 12);

console.log("Original Password:", password);
console.log("Hashed Password:", hashedPassword);

const isMatch = await bcrypt.compare("rahul13", hashedPassword);

console.log("Password Match:", isMatch);