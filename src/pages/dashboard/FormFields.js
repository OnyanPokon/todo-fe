import { InputType } from '@/constants';
import Modul from '@/constants/Modul';

export const todoFormFields = ({ options }) => [
  {
    label: `Judul ${Modul.TODO}`,
    name: 'judul',
    type: InputType.TEXT,
    rules: [
      {
        required: true,
        message: `Judul ${Modul.TODO} harus diisi`
      }
    ]
  },
  {
    label: `Deskripsi ${Modul.TODO}`,
    name: 'deskripsi',
    type: InputType.LONGTEXT
  },
  {
    label: `Kategori ${Modul.TODO}`,
    name: 'kategori',
    type: InputType.SELECT,
    options: options.category.map((item) => ({
      label: item.nama,
      value: item.id
    }))
  },
  {
    label: `Deadline ${Modul.TODO}`,
    name: 'berakhir',
    type: InputType.DATE
  }
];

export const categoryFormFields = () => [
  {
    label: `Nama ${Modul.CATEGORY}`,
    name: 'nama',
    type: InputType.TEXT,
    rules: [
      {
        required: true,
        message: `Nama ${Modul.CATEGORY} harus diisi`
      }
    ]
  }
];
