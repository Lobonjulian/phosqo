import {
  MdColorize,
  MdDiversity2,
  MdOutlineEnergySavingsLeaf,
  MdOutlineRecycling,
} from "react-icons/md";
import type { HomeFeature } from "../model/types";

export const features: readonly HomeFeature[] = [
  {
    id: "formulas",
    title: "Fórmulas Mágicas",
    text: "Ingredientes de alta cosmética mineral y biodegradable diseñados para brindar productos de alta calidad.",
    icon: MdColorize,
  },
  {
    id: "diversion",
    title: "Diversión Nocturna",
    text: "Resistencia al sudor y al movimiento prolongado durante festivales, fiestas y noches de diversión",
    icon: MdDiversity2,
  },
  {
    id: "energy",
    title: "Energía Alternativa",
    text: "Espectro fluorescente brillante. El maquillaje resplandece a la luz negra y recarga su luminosidad con efectos fluorescentes.",
    icon: MdOutlineEnergySavingsLeaf,
  },
  {
    id: "echo",
    title: "Eco Friendly",
    text: "Envases reutilizables de aluminio reciclado y glitter elaborado con celulosa vegetal biodegradable.",
    icon: MdOutlineRecycling,
  },
];
