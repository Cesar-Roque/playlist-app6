import styled from "styled-components";
import { Link } from "react-router-dom";

const InfoSong = styled.span`
  font-family: "Bitcount Grid Single", system-ui;
  font-size: 18px;
  margin-top: 1rem;
  padding: 0.5rem 1.2rem;
`

const LinkDetails = styled(Link)`
  font-family: "Bitcount Grid Single", system-ui;
  font-size: 18px;
  margin-top: 1rem;
  padding: 0.5rem 1.2rem;
  cursor: pointer;
  border: none;
`

const BtnAdd = styled.button`
  font-family: "Bitcount Grid Single", system-ui;
  font-size: 18px;
  border-radius: 25px;
  margin-top: 1rem;
  padding: 0.5rem 1.2rem;
  cursor: pointer;
  border: none;
  background: #ffffff;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);

  &:hover {
    transform: scale(1.05);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ErrorText = styled.p`
  font-family: "Bitcount Grid Single", system-ui;
  font-size: 18px;
  line-height: 1.6;
  margin-top: 1rem;
  color: #f20d0d;
`;

const LoadingSong = styled.p`
  font-family: "Bitcount Grid Single", system-ui;
  font-size: 18px;
  line-height: 1.6;
  margin-top: 1rem;
  color: #20d700;
`;

const ErrorSong = styled.p`
  font-family: "Bitcount Grid Single", system-ui;
  font-size: 18px;
  line-height: 1.6;
  margin-top: 1rem;
  color: #f20d0d;
`;

export {
    BtnAdd,
    LinkDetails,
    InfoSong,
    ErrorText,
    LoadingSong,
    ErrorSong,

}