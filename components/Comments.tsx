"use client";

import { useState } from "react";
import { Star, ThumbsUp } from "lucide-react";
import StarRating from "./StartRating";

type Comment = {
  id: number;
  author: string;
  when: string;
  rating: number;
  text: string;
  helpful: number;
};

const seed: Comment[] = [
  {
    id: 1,
    author: "Aysel M.",
    when: "2 days ago",
    rating: 5,
    text: "Amazing performance! Battery life is great and the display is stunning.",
    helpful: 24,
  },
  {
    id: 2,
    author: "Elvin K.",
    when: "4 days ago",
    rating: 4,
    text: "Very good product, but a bit expensive.",
    helpful: 8,
  },
  {
    id: 3,
    author: "Nigar R.",
    when: "1 week ago",
    rating: 5,
    text: "Perfect for development. Next.js and Docker run smoothly!",
    helpful: 15,
  },
];

const distribution = [72, 16, 7, 3, 2]; 

type Props = { baseRating: number; baseCount: number };

export default function Comments({ baseRating, baseCount }: Props) {
  const [comments, setComments] = useState<Comment[]>(seed);
  const [text, setText] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [error, setError] = useState("");
  const [liked, setLiked] = useState<number[]>([]);

  const added = comments.length - seed.length;
  const addedSum = comments.slice(0, added).reduce((s, c) => s + c.rating, 0);
  const total = baseCount + added;
  const average = ((baseRating * baseCount + addedSum) / total).toFixed(1);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() || rating === 0) {
      setError("Please write a comment and choose a rating.");
      return;
    }
    setError("");
    setComments((prev) => [
      {
        id: Date.now(),
        author: "You",
        when: "just now",
        rating,
        text: text.trim(),
        helpful: 0,
      },
      ...prev,
    ]);
    setText("");
    setRating(0);
  }

  function markHelpful(id: number) {
    if (liked.includes(id)) return;
    setLiked((l) => [...l, id]);
    setComments((prev) =>
      prev.map((c) => (c.id === id ? { ...c, helpful: c.helpful + 1 } : c)),
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-8">
        <div>
          <h3 className="font-semibold">Comments ({total})</h3>
          <div className="mt-2 flex items-center gap-3">
            <span className="text-4xl font-bold">{average}</span>
            <div>
              <StarRating value={Number(average)} size={16} />
              <p className="text-xs text-slate-500">/ 5</p>
            </div>
          </div>
        </div>

        <div className="min-w-60 flex-1 space-y-1">
          {distribution.map((pct, i) => (
            <div key={i} className="flex items-center gap-2 text-xs text-slate-500">
              <span className="flex w-6 items-center gap-0.5">
                {5 - i}
                <Star size={10} className="fill-amber-400 text-amber-400" />
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full bg-blue-600" style={{ width: `${pct}%` }} />
              </div>
              <span className="w-8 text-right">{pct}%</span>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={submit} className="mt-8">
        <h4 className="mb-2 text-sm font-semibold">Write a comment</h4>
        <div className="flex flex-wrap items-start gap-4">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Share your experience with this product..."
            rows={3}
            className="min-w-60 flex-1 rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-blue-500"
          />
          <div>
            <p className="mb-1 text-xs text-slate-500">Your rating</p>
            <div className="flex" onMouseLeave={() => setHover(0)}>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-label={`${n} stars`}
                  onMouseEnter={() => setHover(n)}
                  onClick={() => setRating(n)}
                >
                  <Star
                    size={20}
                    className={
                      n <= (hover || rating)
                        ? "fill-amber-400 text-amber-400"
                        : "text-slate-300"
                    }
                  />
                </button>
              ))}
            </div>
            <button
              type="submit"
              className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Post Comment
            </button>
          </div>
        </div>
        {error && <p className="mt-2 text-sm text-rose-600">{error}</p>}
      </form>

      <ul className="mt-8 divide-y divide-slate-100">
        {comments.map((c) => (
          <li key={c.id} className="flex gap-3 py-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
              {c.author[0]}
            </span>
            <div className="flex-1">
              <div className="flex items-center gap-2 text-sm">
                <span className="font-semibold">{c.author}</span>
                <span className="text-xs text-slate-400">{c.when}</span>
              </div>
              <StarRating value={c.rating} size={12} />
              <p className="mt-1 text-sm text-slate-700">{c.text}</p>
              <button
                type="button"
                onClick={() => markHelpful(c.id)}
                className={`mt-2 inline-flex items-center gap-1 text-xs ${
                  liked.includes(c.id) ? "text-blue-600" : "text-slate-500"
                }`}
              >
                <ThumbsUp size={12} /> Helpful ({c.helpful})
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}