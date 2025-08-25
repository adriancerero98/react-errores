import React, { useState, useEffect } from "react";
import StarshipCard from "./StarshipCard";

export default function Starships() {
  const [starships, setStarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://swapi.dev/api/starships/")
      .then((res) => {
        if (!res.ok) throw new Error("Error al cargar naves");
        return res.json();
      })
      .then((data) => setStarships(data.results))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Cargando...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {starships.map((ship: any) => (
        <StarshipCard
          key={ship.name}
          name={ship.name}
          model={ship.model}
          starship_class={ship.starship_class}
        />
      ))}
    </div>
  );
}
