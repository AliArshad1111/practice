import connectDB from "./db";
import Book from "@/models/Book";

export async function getBooksByUserId(userId) {
  await connectDB();
  const books = await Book.find({ userId }).sort({ createdAt: -1 });
  return books.map((b) => ({
    id: b._id.toString(),
    title: b.title,
    author: b.author,
    status: b.status,
    rating: b.rating ?? null,
    cover: b.cover ?? null,
    accentColor: b.accentColor || "#6b7280",
  }));
}
