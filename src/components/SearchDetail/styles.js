import styled from "styled-components";
import { Link } from "react-router-dom";

/* CONTENEDOR PRINCIPAL */
const DetailContainer = styled.div`
  max-width: 800px;
  margin: 2rem auto;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

/* ESTADOS */
const ErrorSong = styled.p`
  font-family: "Bitcount Grid Single", system-ui;
  color: #f20d0dff;
  font-size: 20px;
  text-align: center;
`;

const LoadingDetails = styled.p`
  font-family: "Bitcount Grid Single", system-ui;
  color: #000;
  font-size: 20px;
  text-align: center;
`;

/* LINK */
const SongLink = styled(Link)`
  font-family: "Bitcount Grid Single", system-ui;
  font-size: 18px;
  text-decoration: none;
  color: #000;
  width: fit-content;

  &:hover {
    text-decoration: underline;
  }
`;

/* TITULO */
const H2Song = styled.h2`
  font-family: "Bitcount Grid Single", system-ui;
  font-size: 26px;
  margin-top: 1rem;
`;

/* INFO */
const InfoText = styled.p`
  font-family: "Bitcount Grid Single", system-ui;
  font-size: 20px;
`;

/* IMAGEN */
const ImgAlbum = styled.img`
  width: 250px;
  align-self: center;
  box-shadow: 0 10px 10px rgba(0, 0, 0, 0.3);
`;

/* LINK EXTERNO */
const Refence = styled.a`
  font-family: "Bitcount Grid Single", system-ui;
  font-size: 18px;
  color: #000;
`;

/* DESCRIPCIÓN */
const DescriptionSong = styled.p`
  font-family: "Bitcount Grid Single", system-ui;
  font-size: 18px;
  line-height: 1.6;
  margin-top: 1rem;
`;

/* ERROR */
const ErrorText = styled.p`
  font-family: "Bitcount Grid Single", system-ui;
  font-size: 18px;
  line-height: 1.6;
  margin-top: 1rem;
  color: #f20d0d;
`;

/* LOADING */
const LoadingText = styled.p`
  font-family: "Bitcount Grid Single", system-ui;
  font-size: 18px;
  margin-top: 1rem;
`;

/* TITLE */
const Title = styled.h2`
  font-family: "Bitcount Grid Single", system-ui;
  font-size: 22px;
  margin-bottom: 0.5rem;
`;

export {
  DetailContainer,
  ErrorSong,
  LoadingDetails,
  SongLink,
  H2Song,
  InfoText,
  ImgAlbum,
  Refence,
  DescriptionSong,
  ErrorText,
  LoadingText,
  Title,

};