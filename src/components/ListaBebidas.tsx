import React, { useEffect, useState } from "react";
import { obtenerBebidas, Bebida } from "../service/bebidasServicio";

const ListaBebidas: React.FC = () => {
  const [bebidas, setBebidas] = useState<Bebida[]>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarBebidas = async () => {
      const data = await obtenerBebidas("margarita"); 
      setBebidas(data);
      setCargando(false);
    };

    cargarBebidas();
  }, []);

  if (cargando) return <p>Cargando bebidas...</p>;

  return (
    <div>
      <h2>Listado de Bebidas</h2>
      <ul>
        {bebidas.map((bebida) => (
          <li key={bebida.id}>
            <h3>{bebida.nombre}</h3>
            <img src={bebida.imagen} alt={bebida.nombre} width={150} />
            <p>{bebida.instrucciones}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListaBebidas;
