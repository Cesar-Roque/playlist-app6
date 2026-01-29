import { AppInput, AppButton } from "./styles";
import { useDispatch, useSelector } from "react-redux";
import { fetchSongs } from "../../redux/slices/searchSlice";

const SearchBar = ({ searchParams, setSearchParams }) => {
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.search.loading);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(fetchSongs(searchParams));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchParams((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const { artist, track } = searchParams;

  return (
    <form onSubmit={handleSubmit}>
      <AppInput
        name="artist"
        placeholder="Artista"
        value={artist}
        onChange={handleInputChange}
      />

      <AppInput
        name="track"
        placeholder="Canción"
        value={track}
        onChange={handleInputChange}
      />

      <AppButton
        type="submit"
        disabled={loading || !artist.trim() || !track.trim()}
      >
        {loading ? "⏳" : "🔍"}
      </AppButton>
    </form>
  );
};

export default SearchBar;
