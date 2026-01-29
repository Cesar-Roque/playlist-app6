import { useDispatch, useSelector } from "react-redux";
import { addSong } from "../../redux/slices/librarySlice";
import { BtnAdd, LinkDetails, InfoSong, LoadingSong, ErrorText, ErrorSong } from "./styles.js";

const SearchResults = () => {
  const dispatch = useDispatch();
  const { results, loading, error } = useSelector((state) => state.search);
  const library = useSelector((state) => state.library.songs);

  const handleAddSong = (song) => {
    dispatch(
      addSong({
        id: song.idTrack,
        title: song.strTrack,
        artist: song.strArtist,
        album: song.strAlbum,
      })
    );
  };

  if (loading) {
    return <LoadingSong>Cargando…</LoadingSong>;
  }

  if (error) {
    return <ErrorText>{error}</ErrorText>;
  }


  if (results.length === 0) {
  return <ErrorSong>No se encontraron canciones.</ErrorSong>;
}


  return (
    <ul>
      {results.map((song) => {
        const exists = library.some(
          (s) => s.id === song.idTrack
        );

        return (
          <li key={song.idTrack}>
            <InfoSong>{song.strTrack}</InfoSong> – {song.strArtist}
            <br />
            <LinkDetails to={`/song/${song.idTrack}`}>Ver detalles</LinkDetails>
            <br />

            <BtnAdd
              disabled={exists}
              onClick={() => handleAddSong(song)}
            >
              {exists ? "Ya en biblioteca" : "Agregar a biblioteca"}
            </BtnAdd>
          </li>
        );
      })}
    </ul>
  );
};

export default SearchResults;
