import fs from "fs";
import path from "path";

export const deleteUploadedImage = (imageUrl: string | null) => {
  try {
    if (!imageUrl) return;

    // Convert "/uploads/doctors/xxxx.jpeg" → absolute path
    const absolutePath = path.join(process.cwd(), imageUrl);

    // Check file exists before deleting
    if (fs.existsSync(absolutePath)) {
      fs.unlinkSync(absolutePath);
      console.log("🗑️ Deleted:", absolutePath);
    } else {
      console.log("⚠️ File not found:", absolutePath);
    }
  } catch (err) {
    console.log("❌ Error deleting file:", err);
  }
}
