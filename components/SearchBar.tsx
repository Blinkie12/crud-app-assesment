"use client";

import { useState, useEffect } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface SearchBarProps {
    onSearch: (query: string) => void;
    totalResults?: number;
    placeholder?: string;
}

export default function SearchBar({
    onSearch,
    totalResults,
    placeholder = "Search posts by title or content..."
}: SearchBarProps) {
    const [query, setQuery] = useState("");
    const [isFocused, setIsFocused] = useState(false);

    useEffect(() => {
        const debounceTimer = setTimeout(() => {
            onSearch(query);
        }, 300);

        return () => clearTimeout(debounceTimer);
    }, [query, onSearch]);

    const handleClear = () => {
        setQuery("");
        onSearch("");
    };

    return (
        <div className="relative w-full">
            <div className={`
        relative transition-all duration-300
        ${isFocused ? "scale-[1.01]" : "scale-100"}
      `}>
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <Search className={`
            h-5 w-5 transition-colors duration-200
            ${isFocused ? "text-blue-500" : "text-gray-400"}
          `} />
                </div>

                <Input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder={placeholder}
                    className={`
            h-12 pl-11 pr-24 rounded-xl
            border-2 transition-all duration-200
            bg-white
            ${isFocused
                            ? "border-blue-500 shadow-lg shadow-blue-500/10"
                            : "border-gray-200 hover:border-gray-300"
                        }
          `}
                />

                {query && (
                    <button
                        onClick={handleClear}
                        className="absolute inset-y-0 right-14 flex items-center pr-2"
                    >
                        <div className="rounded-full p-1 hover:bg-gray-100 transition-colors">
                            <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                        </div>
                    </button>
                )}

                <div className="absolute inset-y-0 right-0 flex items-center pr-2">
                    <Button
                        size="sm"
                        onClick={() => onSearch(query)}
                        className="h-8 px-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-md transition-all"
                    >
                        Search
                    </Button>
                </div>
            </div>

            {totalResults !== undefined && query && (
                <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                            {totalResults} {totalResults === 1 ? "result" : "results"}
                        </Badge>
                        <span className="text-xs text-gray-500">
                            for "{query}"
                        </span>
                    </div>
                    <button
                        onClick={handleClear}
                        className="text-xs text-gray-400 hover:text-gray-600 transition-colors"
                    >
                        Clear search
                    </button>
                </div>
            )}
        </div>
    );
}