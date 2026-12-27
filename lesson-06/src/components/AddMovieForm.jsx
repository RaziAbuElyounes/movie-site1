import { useState } from "react";
import { useNavigate } from "react-router";
import "./AddMovieForm.css";

const emptyForm = {
  title: "",
  year: "",
  duration: "",
  genre: "Action",
  rating: "",
  available: false,
};

function AddMovieForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (form.title.trim() === "") {
      setError("כתבו את שם הסרט");
      return;
    }

    const newMovie = {
      id: Date.now(),
      title: form.title.trim(),
      year: Number(form.year),
      duration: Number(form.duration),
      genre: form.genre,
      rating: Number(form.rating),
      poster: "/posters/placeholder.svg",
      available: form.available,
    };

    onAdd(newMovie);
    navigate(`/movies/${newMovie.id}`);
  }
}