import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Book from "@/models/Book";
import { getSession } from "@/lib/auth";

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const session = await getSession();
    if (!session?.userId) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in." },
        { status: 401 }
      );
    }

    await connectDB();

    const book = await Book.findOne({
      _id: id,
      userId: session.userId,
    });

    if (!book) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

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
    console.error("Get book error:", error);
    return NextResponse.json(
      { error: "Failed to fetch book" },
      { status: 500 }
    );
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const session = await getSession();
    if (!session?.userId) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { title, author, status, rating, cover, accentColor } = body;

    await connectDB();

    const current = await Book.findOne({ _id: id, userId: session.userId });
    if (!current) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

    const newStatus = status ?? current.status;
    const update = {};
    if (title !== undefined) update.title = title.trim();
    if (author !== undefined) update.author = author.trim();
    if (status !== undefined && ["read", "reading", "want"].includes(status)) update.status = status;
    if (rating !== undefined) {
      update.rating = newStatus === "read" ? Math.min(5, Math.max(1, rating)) : null;
    }
    if (cover !== undefined) update.cover = cover;
    if (accentColor !== undefined) update.accentColor = accentColor;

    const book = await Book.findByIdAndUpdate(id, update, { new: true });

    if (!book) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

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
    console.error("Update book error:", error);
    return NextResponse.json(
      { error: "Failed to update book" },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const session = await getSession();
    if (!session?.userId) {
      return NextResponse.json(
        { error: "Unauthorized. Please sign in." },
        { status: 401 }
      );
    }

    await connectDB();

    const book = await Book.findOneAndDelete({
      _id: id,
      userId: session.userId,
    });

    if (!book) {
      return NextResponse.json({ error: "Book not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Delete book error:", error);
    return NextResponse.json(
      { error: "Failed to delete book" },
      { status: 500 }
    );
  }
}
