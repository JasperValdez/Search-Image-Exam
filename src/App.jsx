import { useEffect, useRef, useState, useCallback } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import SearchSection from "./components/SearchSection";
import ImageGrid from "./components/ImageGrid";
import "./App.css";

export default function App() {
  const API_URL = "https://api.unsplash.com/search/photos";
  const IMAGES_PER_PAGE = 24;

  const [query, setQuery] = useState("unsplash");
  const [images, setImages] = useState([]);
  const [totalResults, setTotalResults] = useState(0);

  const inputRef = useRef(null);

  const handleSearch = useCallback(async () => {
    if (!query.trim()) return;

    try {
      const res = await axios.get(API_URL, {
        params: {
          query,
          page: 1,
          per_page: IMAGES_PER_PAGE,
        },
        headers: {
          Authorization: `Client-ID ${import.meta.env.VITE_ACCESS_KEY}`,
        },
      });

      setImages(res.data.results);
      setTotalResults(res.data.total);
    } catch (error) {
      console.error("Unsplash API error:", error);
    }
  }, [query]);

  useEffect(() => {
    inputRef.current?.focus();
    handleSearch();
  }, [handleSearch]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0b1d2e] via-[#07111c] to-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <Navbar />

        <SearchSection
          query={query}
          setQuery={setQuery}
          handleSearch={handleSearch}
          inputRef={inputRef}
          totalResults={totalResults}
        />

        <ImageGrid images={images} />
      </div>
    </div>
  );
}
