import Model from './Model';

export interface IncomingApiData {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface OutgoingApiData {
  name: string;
}

interface FormValue {
  nama: string;
}

type ReturnType<S, From, To> = S extends From[] ? To[] : To;

export default class Category extends Model {
  constructor(
    public id: number,
    public nama: string,
    public created_at: string,
    public updated_at: string
  ) {
    super();
  }

  public static fromApiData<T extends IncomingApiData | IncomingApiData[]>(apiData: T): ReturnType<T, IncomingApiData, Category> {
    if (Array.isArray(apiData)) return apiData.map((object) => this.fromApiData(object)) as ReturnType<T, IncomingApiData, Category>;
    return new Category(apiData.id, apiData.name, apiData.created_at, apiData.updated_at) as ReturnType<T, IncomingApiData, Category>;
  }

  public static toApiData<T extends FormValue | FormValue[]>(category: T): ReturnType<T, FormValue, OutgoingApiData> {
    if (Array.isArray(category)) return category.map((object) => this.toApiData(object)) as ReturnType<T, FormValue, OutgoingApiData>;
    const apiData: OutgoingApiData = {
      name: category.nama
    };

    return apiData as ReturnType<T, FormValue, OutgoingApiData>;
  }
}
