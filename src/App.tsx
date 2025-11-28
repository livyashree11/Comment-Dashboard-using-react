import{ useEffect, useMemo, useState } from "react";
import type { NewComment,Comment } from "./types";
import CommentForm from "./Components/CommentForm";
import CommentList from "./Components/CommentList";
import Pagination from "./Components/Pagination";
import SearchBar from "./Components/SearchBar";


const COMMENTS_API_URL = "https://jsonplaceholder.typicode.com/comments";
const LOCAL_STORAGE_KEY = "customComments";
const PAGE_SIZE = 10;

const App = () => {
  const [apiComments, setApiComments] = useState<Comment[]>([]);
  const [localComments, setLocalComments] = useState<Comment[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      try {
        const parsed: Comment[] = JSON.parse(stored);
        setLocalComments(parsed);
      } catch (err) {
        console.error("Failed to parse local comments", err);
      }
    }
  }, []);

  
  useEffect(() => {
    const fetchComments = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(COMMENTS_API_URL);
        if (!response.ok) throw new Error("Network response was not ok");

        const data: Comment[] = await response.json();
        setApiComments(data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch comments. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, []);

  
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localComments));
  }, [localComments]);

 
  const allComments = useMemo(
    () => [...localComments, ...apiComments],
    [localComments, apiComments]
  );

 
  const filteredComments = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    if (!term) return allComments;

    return allComments.filter(
      (comment) =>
        comment.name.toLowerCase().includes(term) ||
        comment.email.toLowerCase().includes(term)
    );
  }, [allComments, searchTerm]);


  const totalPages = useMemo(() => {
    if (filteredComments.length === 0) return 1;
    return Math.ceil(filteredComments.length / PAGE_SIZE);
  }, [filteredComments.length]);

  
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

 
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const currentPageComments = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE;
    return filteredComments.slice(start, end);
  }, [filteredComments, currentPage]);


  const handleAddComment = (data: NewComment) => {
    const newComment: Comment = {
      id: Date.now(),
      ...data,
      isLocal: true,
    };
    setLocalComments((prev) => [newComment, ...prev]);
    setCurrentPage(1);
  };

  return (
    <div
      className="min-h-screen bg-blue-100 text-slate-900"
      style={{
        fontFamily:
          'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <div className="mx-auto max-w-5xl px-4 py-8">
        <header className="mb-6 text-center">
          <h1 className="text-3xl font-bold">Comments Dashboard</h1>
          
        </header>

        <div className="grid gap-6 md:grid-cols-[2fr,3fr]">
          
          <section className="rounded-xl bg-white p-4 shadow md:p-6">
            <h2 className="mb-4 text-lg font-semibold">Add New Comment</h2>
            <CommentForm onAdd={handleAddComment} />
          </section>

      
          <section className="rounded-xl bg-white p-4 shadow md:p-6">
            <div className="mb-4 space-y-3">
              <SearchBar
                value={searchTerm}
                onChange={(value) => setSearchTerm(value)}
              />

              {loading && (
                <div className="text-sm text-blue-600 animate-pulse">
                  Loading comments...
                </div>
              )}

              {error && (
                <div className="rounded-md border border-red-200 bg-red-50 p-2 text-xs text-red-700">
                  {error}
                </div>
              )}

              <div className="flex justify-between text-[11px] text-slate-500">
                <span>Total comments: {filteredComments.length}</span>
                <span>
                  Page {currentPage} of {totalPages || 1}
                </span>
              </div>
            </div>

            {filteredComments.length === 0 && !loading ? (
              <div className="py-10 text-center text-sm text-slate-500">
                No comments found
                {searchTerm && (
                  <>
                    {" "}
                    for{" "}
                    <span className="font-semibold">&quot;{searchTerm}&quot;</span>
                  </>
                )}
                .
              </div>
            ) : (
              <>
                <CommentList comments={currentPageComments} />
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={(page) => setCurrentPage(page)}
                />
              </>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default App;


