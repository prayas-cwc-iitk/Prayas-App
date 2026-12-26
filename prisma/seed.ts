import "dotenv/config";
import { getDb } from "../src/lib/db";
const db = getDb();
async function seed() {
  for (const [id, title, content] of [
    ["demo-1", "Reading circle", "Bring two sample storybooks."],
    [
      "demo-2",
      "Activity supplies",
      "Prepare paper and pencils for the workshop.",
    ],
  ]) {
    await db.exampleNote.upsert({
      where: { id },
      update: {},
      create: { id, title, content, createdByRole: "MANAGER" },
    });
  }
}
seed()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
