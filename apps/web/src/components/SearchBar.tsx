"use client";

import { useRef, useState } from "react";
import { mapSearchResult } from "@/features/graphology/graphology.mappers";
import type { GraphologySearchResult } from "@/features/graphology/graphology.types";

type SearchResult = GraphologySearchResult;

type SearchBarProps = {
  onSelectResult?: (result: SearchResult) => void;
};

const SEARCH_ENTITIES_QUERY = /* GraphQL */ `
  query FrontendSearchEntities($query: String!, $types: [String!], $limit: Int) {
    searchEntities(query: $query, types: $types, limit: $limit) {
      id
      type
      label
      description
      score
    }
  }
`;

export function SearchBar({ onSelectResult }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const requestIdRef = useRef(0);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setResults([]);
      setError(null);
      return;
    }

    abortControllerRef.current?.abort();

    const requestId = requestIdRef.current + 1;
    const abortController = new AbortController();

    requestIdRef.current = requestId;
    abortControllerRef.current = abortController;
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/graphql", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: SEARCH_ENTITIES_QUERY,
          variables: {
            query: trimmedQuery,
            limit: 30,
          },
        }),
        signal: abortController.signal,
      });

      if (!response.ok) {
        throw new Error("Search request failed");
      }

      const payload = (await response.json()) as {
        data?: {
          searchEntities?: Array<{
            id: string;
            type: string;
            label: string;
            description?: string | null;
            score?: number | null;
          }> | null;
        };
        errors?: Array<{ message?: string }>;
      };

      if (payload.errors?.length) {
        throw new Error(payload.errors[0]?.message ?? "Search request failed");
      }

      if (requestId === requestIdRef.current) {
        setResults((payload.data?.searchEntities ?? []).map(mapSearchResult));
      }
    } catch (searchError) {
      if (searchError instanceof DOMException && searchError.name === "AbortError") {
        return;
      }

      if (requestId !== requestIdRef.current) {
        return;
      }

      setError(
        searchError instanceof Error ? searchError.message : "Search failed",
      );
      setResults([]);
    } finally {
      if (requestId === requestIdRef.current) {
        setIsLoading(false);
      }
    }
  }

  return (
    <div className="pointer-events-auto w-full">
      <form
        className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#0d111c]/90 p-2 shadow-2xl backdrop-blur"
        onSubmit={handleSubmit}
      >
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search materials, processes, facilities..."
          className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-slate-500"
        />
        <button
          type="submit"
          className="shrink-0 rounded-md bg-cyan-400 px-3 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={isLoading}
        >
          {isLoading ? "Searching" : "Search"}
        </button>
      </form>

      {(error || results.length > 0) && (
        <div className="mt-2 max-h-72 overflow-auto rounded-lg border border-white/10 bg-[#0d111c]/95 p-2 shadow-2xl backdrop-blur">
          {error ? (
            <p className="px-3 py-2 text-sm text-red-300">{error}</p>
          ) : (
            <div className="space-y-1">
              {results.map((result) => (
                <button
                  key={`${result.type}:${result.id}`}
                  type="button"
                  className="block w-full rounded-md px-3 py-2 text-left transition hover:bg-white/10"
                  onClick={() => onSelectResult?.(result)}
                >
                  <span className="text-xs uppercase tracking-[0.14em] text-slate-500">
                    {result.type}
                  </span>
                  <span className="mt-1 block text-sm font-medium text-white">
                    {result.label}
                  </span>
                  {result.description && (
                    <span className="mt-1 line-clamp-2 block text-xs leading-5 text-slate-400">
                      {result.description}
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
