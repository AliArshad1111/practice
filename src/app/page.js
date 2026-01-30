import { redirect } from "next/navigation";
import BookSection from "@/components/BookSection";
import { getSession } from "@/lib/auth";
import { getBooksByUserId } from "@/lib/books";
import { books as fallbackBooks } from "@/data/books";
import { HomeClient } from "./HomeClient";

function BookIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

function BookOpenIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

function BookmarkIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export default async function Home() {
  const session = await getSession();
  let books = fallbackBooks;

  if (session?.userId) {
    try {
      books = await getBooksByUserId(session.userId);
    } catch (err) {
      console.error("Failed to fetch books:", err);
    }
  }

  const readBooks = books.filter((b) => b.status === "read");
  const readingBooks = books.filter((b) => b.status === "reading");
  const wantToReadBooks = books.filter((b) => b.status === "want");

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <div>
            <h1 className="font-serif text-2xl font-bold tracking-tight sm:text-3xl">
              My Library
            </h1>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Track your reading journey — past, present, and future
            </p>
          </div>
          <HomeClient session={session} />
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 md:px-8 md:py-12">
        {!session && (
          <p className="rounded-lg border border-border bg-muted/50 px-4 py-3 text-sm text-muted-foreground">
            You&apos;re viewing sample books.{" "}
            <a href="/signup" className="font-medium text-primary underline-offset-4 hover:underline">
              Sign up
            </a>{" "}
            or{" "}
            <a href="/signin" className="font-medium text-primary underline-offset-4 hover:underline">
              sign in
            </a>{" "}
            to manage your own library.
          </p>
        )}
        <BookSection
          title="Books I've Read"
          books={readBooks}
          icon={<BookIcon />}
          description={`${readBooks.length} completed ${readBooks.length === 1 ? "book" : "books"}`}
        />
        <BookSection
          title="Currently Reading"
          books={readingBooks}
          icon={<BookOpenIcon />}
          description={`${readingBooks.length} ${readingBooks.length === 1 ? "book" : "books"} in progress`}
        />
        <BookSection
          title="Want to Read"
          books={wantToReadBooks}
          icon={<BookmarkIcon />}
          description={`${wantToReadBooks.length} ${wantToReadBooks.length === 1 ? "book" : "books"} in your queue`}
        />
      </main>
    </div>
  );
}
