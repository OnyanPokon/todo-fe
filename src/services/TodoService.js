/* eslint-disable no-unused-vars */
import { Todo } from '@/models';
import api from '@/utils/api';

export default class TodoService {
  /**
   * @param {string} token
   * @returns {Promise<{
   *  code: HTTPStatusCode;
   *  status: boolean;
   *  message: string;
   *  data?: Todo[];
   * }>}
   * */
  static async getAll({ ...filters }) {
    const params = Object.fromEntries(Object.entries(filters).filter(([_, value]) => value !== null && value !== undefined && value !== ''));
    const response = await api.get('/todo', { params });
    if (!response.data) return response;
    return { ...response, data: Todo.fromApiData(response.data) };
  }

  /**
   * @param {Todo} data
   * @param {string} token
   * @returns {Promise<{
   *  code: HTTPStatusCode;
   *  status: boolean;
   *  message: string;
   *  errors?: { [key: string]: string[] };
   * }}
   */
  static async store(data) {
    return await api.post('/todo', { body: Todo.toApiData(data) });
  }

  /**
   * @param {number} id
   * @param {Todo} data
   * @param {string} token
   * @returns {Promise<{
   *  code: HTTPStatusCode;
   *  status: boolean;
   *  message: string;
   *  errors?: { [key: string]: string[] };
   * }>}
   */
  static async update(id, data) {
    return await api.put(`/todo/${id}`, { body: Todo.toApiData(data) });
  }

  /**
   * @param {number} id
   * @param {string} token
   * @returns {Promise<{
   *  code: HTTPStatusCode;
   *  status: boolean;
   *  message: string;
   * }>}
   */
  static async delete(id) {
    return await api.delete(`/todo/${id}`);
  }
}
