"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function BookCard({ book }) {
  return (
    <Card className="group overflow-hidden transition-colors hover:bg-accent/50">
      {/* Book cover */}
      <div className="relative aspect-[2/3] overflow-hidden bg-muted">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
          style={{
            backgroundImage: book.cover
              ? `url(${book.cover})`
              : `linear-gradient(135deg, ${book.accentColor}15 0%, ${book.accentColor}30 100%)`,
          }}
        />
        {!book.cover && (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/40">
            <svg
              className="h-16 w-16"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
              />
            </svg>
          </div>
        )}
        <Badge
          className="absolute right-2 top-2 border-0 font-medium"
          style={{
            backgroundColor: book.accentColor,
            color: "white",
          }}
        >
          {book.status === "read" && "Read"}
          {book.status === "reading" && "Reading"}
          {book.status === "want" && "Want to read"}
        </Badge>
      </div>

      <CardContent className="p-4">
        <h3 className="line-clamp-2 font-serif text-base font-semibold leading-tight">
          {book.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{book.author}</p>
        {book.rating && book.status === "read" && (
          <div className="mt-3 flex items-center gap-1.5">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={cn(
                  "text-sm",
                  i < book.rating ? "text-amber-500" : "text-muted-foreground/30"
                )}
              >
                ★
              </span>
            ))}
            <span className="ml-1 text-xs text-muted-foreground">
              {book.rating}/5
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
