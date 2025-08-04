import React from "react";
import { useDispatch } from "react-redux";
import styled from "styled-components";
import { fetchMovies } from "../store"; // ✅ use the correct action

export default function SelectGenre({ genres, type }) {
  const dispatch = useDispatch();

  const handleChange = (e) => {
    dispatch(fetchMovies({ genre: e.target.value }));
  };

  return (
    <Select className="flex" onChange={handleChange}>
      {genres.map((genre) => (
        <option value={genre} key={genre}>
          {genre}
        </option>
      ))}
    </Select>
  );
}

const Select = styled.select`
  margin-left: 5rem;
  cursor: pointer;
  font-size: 1.4rem;
  background-color: rgba(0, 0, 0, 0.4);
  color: white;
`;
