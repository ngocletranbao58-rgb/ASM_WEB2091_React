export interface IProduct {
  id: string;
  name: string;
  price: number;
  descript: string;
  category: string;
  image: string;
}
export type AddProduct = Omit<IProduct,"id">
export type ICategory = Pick<IProduct,"id"|"name">
export type AddCategory = Pick<IProduct,"name">