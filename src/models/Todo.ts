import Model from './Model';

export interface IncomingApiData {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  due_date?: string;
  category?: {
    id: number;
    name: string;
  };
  created_at: string;
  updated_at: string;
}

export interface OutgoingApiData {
  title?: string;
  description?: string | null;
  completed?: boolean;
  due_date?: string | null;
  category_id?: number;
}

interface FormValue {
  judul?: string;
  deskripsi?: string;
  selesai?: boolean;
  berakhir?: string;
  kategori?: number;
}

type ReturnType<S, From, To> = S extends From[] ? To[] : To;

export default class Todo extends Model {
  constructor(
    public id: number,
    public judul: string,
    public deskripsi?: string,
    public selesai: boolean = false,
    public berakhir?: string,
    public kategori?: { id: number; nama: string },
    public created_at: string = '',
    public updated_at: string = ''
  ) {
    super();
  }

  public static fromApiData<T extends IncomingApiData | IncomingApiData[]>(apiData: T): ReturnType<T, IncomingApiData, Todo> {
    if (Array.isArray(apiData)) return apiData.map((object) => this.fromApiData(object)) as ReturnType<T, IncomingApiData, Todo>;
    return new Todo(
      apiData.id,
      apiData.title,
      apiData.description ?? undefined,
      apiData.completed,
      apiData.due_date ?? undefined,
      apiData.category
        ? {
            id: apiData.category?.id,
            nama: apiData.category?.name
          }
        : undefined,
      apiData.created_at,
      apiData.updated_at
    ) as ReturnType<T, IncomingApiData, Todo>;
  }

  public static toApiData<T extends FormValue | FormValue[]>(todo: T): ReturnType<T, FormValue, OutgoingApiData> {
    if (Array.isArray(todo)) return todo.map((object) => this.toApiData(object)) as ReturnType<T, FormValue, OutgoingApiData>;
    const apiData: OutgoingApiData = {
      ...(todo.judul ? { title: todo.judul } : {}),
      ...(todo.deskripsi ? { description: todo.deskripsi } : {}),
      ...(typeof todo.selesai === 'boolean' ? { completed: todo.selesai } : {}),
      ...(todo.berakhir ? { due_date: todo.berakhir } : {}),
      ...(todo.kategori ? { category_id: todo.kategori } : {})
    };

    return apiData as ReturnType<T, FormValue, OutgoingApiData>;
  }
}
