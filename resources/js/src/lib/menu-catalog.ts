export type Insumo = {
  id: string;
  nombre: string;
  cantidad: number;
  unidad: string;
  costo: number;
};

export type Plato = {
  id: string;
  nombre: string;
  categoria: string;
  insumos: Insumo[];
};

export type MenuCourse = "Sopa" | "Segundo" | "Bebida" | "Postre";

export const menuCourses: MenuCourse[] = ["Sopa", "Segundo", "Bebida", "Postre"];

export const defaultMenuSelection: Record<MenuCourse, string> = {
  Sopa: "sopa-criolla",
  Segundo: "arroz-con-pollo",
  Bebida: "chicha-morada",
  Postre: "mazamorra-morada",
};

export const initialPlatos: Plato[] = [
  {
    id: "1",
    nombre: "Lomo Saltado Clásico",
    categoria: "Segundo",
    insumos: [
      { id: "a", nombre: "Lomo de res", cantidad: 180, unidad: "g", costo: 7.2 },
      { id: "b", nombre: "Arroz", cantidad: 150, unidad: "g", costo: 1.1 },
      { id: "c", nombre: "Papas", cantidad: 200, unidad: "g", costo: 1.4 },
      { id: "d", nombre: "Cebolla / tomate", cantidad: 1, unidad: "porción", costo: 1.8 },
      { id: "e", nombre: "Aceite y condimentos", cantidad: 1, unidad: "porción", costo: 1.0 },
    ],
  },
  {
    id: "2",
    nombre: "Ceviche de Pescado",
    categoria: "Entrada",
    insumos: [
      { id: "a", nombre: "Pescado del día", cantidad: 200, unidad: "g", costo: 11.0 },
      { id: "b", nombre: "Limón", cantidad: 6, unidad: "u", costo: 2.4 },
      { id: "c", nombre: "Cebolla roja", cantidad: 1, unidad: "porción", costo: 0.8 },
      { id: "d", nombre: "Camote y choclo", cantidad: 1, unidad: "porción", costo: 0.8 },
    ],
  },
  {
    id: "3",
    nombre: "Ají de Gallina",
    categoria: "Segundo",
    insumos: [
      { id: "a", nombre: "Pollo deshilachado", cantidad: 150, unidad: "g", costo: 4.5 },
      { id: "b", nombre: "Ají amarillo / crema", cantidad: 1, unidad: "porción", costo: 2.2 },
      { id: "c", nombre: "Pan remojado", cantidad: 50, unidad: "g", costo: 0.5 },
      { id: "d", nombre: "Arroz y guarnición", cantidad: 1, unidad: "porción", costo: 1.0 },
    ],
  },
  {
    id: "sopa-criolla",
    nombre: "Sopa Criolla",
    categoria: "Sopa",
    insumos: [
      { id: "a", nombre: "Carne y fideos", cantidad: 1, unidad: "porción", costo: 0.9 },
      { id: "b", nombre: "Huevo", cantidad: 1, unidad: "u", costo: 0.4 },
      { id: "c", nombre: "Leche y condimentos", cantidad: 1, unidad: "porción", costo: 0.2 },
    ],
  },
  {
    id: "caldo-gallina",
    nombre: "Caldo de Gallina",
    categoria: "Sopa",
    insumos: [
      { id: "a", nombre: "Pollo", cantidad: 1, unidad: "porción", costo: 1.0 },
      { id: "b", nombre: "Fideos y papa", cantidad: 1, unidad: "porción", costo: 0.5 },
      { id: "c", nombre: "Huevo y caldo", cantidad: 1, unidad: "porción", costo: 0.4 },
    ],
  },
  {
    id: "arroz-con-pollo",
    nombre: "Arroz con Pollo",
    categoria: "Segundo",
    insumos: [
      { id: "a", nombre: "Pollo", cantidad: 1, unidad: "porción", costo: 2.5 },
      { id: "b", nombre: "Arroz", cantidad: 1, unidad: "porción", costo: 0.6 },
      { id: "c", nombre: "Verduras", cantidad: 1, unidad: "porción", costo: 0.5 },
      { id: "d", nombre: "Aderezo y condimentos", cantidad: 1, unidad: "porción", costo: 0.4 },
    ],
  },
  {
    id: "tallarines-rojos",
    nombre: "Tallarines Rojos",
    categoria: "Segundo",
    insumos: [
      { id: "a", nombre: "Pasta", cantidad: 1, unidad: "porción", costo: 0.8 },
      { id: "b", nombre: "Pollo y salsa", cantidad: 1, unidad: "porción", costo: 2.8 },
      { id: "c", nombre: "Queso y condimentos", cantidad: 1, unidad: "porción", costo: 0.8 },
    ],
  },
  {
    id: "chicha-morada",
    nombre: "Chicha Morada (vaso)",
    categoria: "Bebida",
    insumos: [
      { id: "a", nombre: "Maíz morado", cantidad: 1, unidad: "porción", costo: 0.3 },
      { id: "b", nombre: "Azúcar y fruta", cantidad: 1, unidad: "porción", costo: 0.2 },
    ],
  },
  {
    id: "refresco-cebada",
    nombre: "Refresco de Cebada",
    categoria: "Bebida",
    insumos: [
      { id: "a", nombre: "Cebada", cantidad: 1, unidad: "porción", costo: 0.3 },
      { id: "b", nombre: "Azúcar y limón", cantidad: 1, unidad: "porción", costo: 0.2 },
    ],
  },
  {
    id: "mazamorra-morada",
    nombre: "Mazamorra Morada",
    categoria: "Postre",
    insumos: [
      { id: "a", nombre: "Maíz morado", cantidad: 1, unidad: "porción", costo: 0.4 },
      { id: "b", nombre: "Fécula y fruta", cantidad: 1, unidad: "porción", costo: 0.2 },
      { id: "c", nombre: "Azúcar", cantidad: 1, unidad: "porción", costo: 0.1 },
    ],
  },
  {
    id: "arroz-leche",
    nombre: "Arroz con Leche",
    categoria: "Postre",
    insumos: [
      { id: "a", nombre: "Arroz y leche", cantidad: 1, unidad: "porción", costo: 0.6 },
      { id: "b", nombre: "Azúcar y canela", cantidad: 1, unidad: "porción", costo: 0.2 },
    ],
  },
];
