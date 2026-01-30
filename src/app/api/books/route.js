import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Book from "@/models/Book";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();
    if (!session?.userId) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in." },
        { status: 401 }
      );
    }

    await connectDB();

    const books = await Book.find({ userId: session.userId }).sort({
      createdAt: -1,
    });

    const formatted = books.map((b) => ({
      id: b._id.toString(),
      title: b.title,
      author: b.author,
      status: b.status,
      rating: b.rating ?? null,
      cover: b.cover ?? null,
      accentColor: b.accentColor || "#6b7280",
    }));

    return NextResponse.json(formatted);
  } catch (error) {
    console.error("Get books error:", error);
    return NextResponse.json(
      { error: "Failed to fetch books" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const session = await getSession();
    if (!session?.userId) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { title, author, status, rating, cover, accentColor } = body;

    if (!title || !author || !status) {
      return NextResponse.json(
        { error: "Title, author, and status are required" },
        { status: 400 }
      );
    }

    if (!["read", "reading", "want"].includes(status)) {
      return NextResponse.json(
        { error: "Status must be read, reading, or want" },
        { status: 400 }
      );
    }

    await connectDB();

    const book = await Book.create({
      userId: session.userId,
      title: title.trim(),
      author: author.trim(),
      status,
      rating: rating && status === "read" ? Math.min(5, Math.max(1, rating)) : null,
      cover: cover || null,
      accentColor: accentColor || "#6b7280",
    });

    return NextResponse.json({
      id: book._id.toString(),
      title: book.title,
      author: book.author,
      status: book.status,
      rating: book.rating,
      cover: book.cover,
      accentColor: book.accentColor,
    });
  } catch (error) {
    console.error("Create book error:", error);
    if (error.name === "ValidationError") {
      const msg = Object.values(error.errors)[0]?.message || "Validation failed";
      return NextResponse.json({ error: msg }, { status: 400 });
    }
    return NextResponse.json(
      { error: "Failed to create book" },
      { status: 500 }
    );
  }
}
