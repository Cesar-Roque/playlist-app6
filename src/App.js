import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SearchBar from "./components/SearchBar/SearchBar";
import SearchResults from "./components/SearchResults/SearchResults";
import SongDetail from "./components/SearchDetail/SongDetail";

const App = () => {
  const [searchParams, setSearchParams] = useState({
    artist: "",
    track: "",
  });

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1>Buscador de Canciones 🎵</h1>
              <SearchBar
                searchParams={searchParams}
                setSearchParams={setSearchParams}
              />
              <SearchResults />
            </>
          }
        />
        <Route path="/song/:id" element={<SongDetail />} />
      </Routes>
    </Router>
  );
};

export default App;