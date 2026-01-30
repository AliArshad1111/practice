"use client";

import BookCard from "./BookCard";

export default function BookSection({ title, books, icon, description }) {
  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            {icon}
          </div>
          <h2 className="font-serif text-xl font-semibold tracking-tight">
            {title}
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">
          {description || `${books.length} ${books.length === 1 ? "book" : "books"}`}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}
