import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  DetailContainer,
  ErrorSong,
  LoadingDetails,
  SongLink,
  H2Song,
  InfoText,
  ImgAlbum,
  Refence,
  DescriptionSong,
  ErrorText
} from "./styles";

const SongDetail = () => {
  const { id } = useParams();

  const [song, setSong] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSongDetail = async () => {
      try {
        setLoading(true);
        setError(null);

        const proxyUrl = "https://api.allorigins.win/raw?url=";
        const apiUrl = `https://theaudiodb.com/api/v1/json/523532/track.php?h=${id}`;

        const response = await fetch(
          proxyUrl + encodeURIComponent(apiUrl)
        );

        const data = await response.json();

        if (data?.track?.length) {
          setSong(data.track[0]);
        } else {
          setError("No se encontró la canción.");
        }
      } catch (err) {
        setError("Error al cargar detalles.");
      } finally {
        setLoading(false);
      }
    };

    fetchSongDetail();
  }, [id]);

  // 🔄 Loading
  if (loading) {
    return <LoadingDetails>Cargando detalles…</LoadingDetails>;
  }

  // ❌ Error
  if (error) {
    return <ErrorText>{error}</ErrorText>;
  }

  // ❌ Seguridad extra
  if (!song) {
    return <ErrorSong>No se encontró la canción.</ErrorSong>;
  }

  return (
    <DetailContainer>
      <SongLink to="/">← Volver</SongLink>

      <H2Song>{song.strTrack}</H2Song>

      <InfoText>
        <strong>Artista:</strong> {song.strArtist}
      </InfoText>

      <InfoText>
        <strong>Álbum:</strong> {song.strAlbum}
      </InfoText>

      {song.strGenre && (
        <InfoText>
          <strong>Género:</strong> {song.strGenre}
        </InfoText>
      )}

      {song.intYearReleased && (
        <InfoText>
          <strong>Año:</strong> {song.intYearReleased}
        </InfoText>
      )}

      {song.strTrackThumb && (
        <ImgAlbum
          src={song.strTrackThumb}
          alt={song.strTrack}
          width="250"
        />
      )}

      {song.strMusicVid && (
        <Refence
          href={song.strMusicVid}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ver videoclip
        </Refence>
      )}

      {song.strDescriptionEN && (
        <DescriptionSong>
          {song.strDescriptionEN}
        </DescriptionSong>
      )}
    </DetailContainer>
  );
};

export default SongDetail;