import axios from "axios";

export interface Bebida {
  id: string;
  nombre: string;
  imagen: string;
  instrucciones: string;
}

const API_URL = "https://www.thecocktaildb.com/api/json/v1/1/search.php";

export const obtenerBebidas = async (busqueda: string): Promise<Bebida[]> => {
  try {
    const respuesta = await axios.get(API_URL, {
      params: { s: busqueda }
    });

    if (!respuesta.data.drinks) return [];

    return respuesta.data.drinks.map((item: any) => ({
      id: item.idDrink,
      nombre: item.strDrink,
      imagen: item.strDrinkThumb,
      instrucciones: item.strInstructions,
    }));
  } catch (error) {
    console.error("Error al obtener bebidas:", error);
    return [];
  }
};
