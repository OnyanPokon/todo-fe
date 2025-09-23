import Modul from '@/constants/Modul';
import { useCrudModal, useNotification, usePagination, useService } from '@/hooks';
import { CategoryService, TodoService } from '@/services';
import { dateToday } from '@/utils/dateToday';
import { DeleteOutlined, EditOutlined, PlusOutlined, WarningOutlined } from '@ant-design/icons';
import { Button, Card, Checkbox, Input, List, Skeleton, Spin, Tabs, Tag, Typography } from 'antd';
import React from 'react';
import { categoryFormFields, todoFormFields } from './FormFields';
import dateFormatter from '@/utils/dateFormatter';
import dayjs from 'dayjs';

const Todos = () => {
  const { execute: getTodo, ...getAllTodos } = useService(TodoService.getAll);
  const { execute: getCategory, ...getAllCategory } = useService(CategoryService.getAll);
  const storeTodo = useService(TodoService.store);
  const updateTodo = useService(TodoService.update);
  const deleteTodo = useService(TodoService.delete);
  const storeCategory = useService(CategoryService.store);
  const deleteCategory = useService(CategoryService.delete);
  const [activeKey, setActiveKey] = React.useState();
  const [filterValues, setFilterValues] = React.useState({ search: '' });
  const pagination = usePagination({ totalData: getAllTodos.totalData });

  const modal = useCrudModal();
  const { success, error } = useNotification();

  const fetchTodos = React.useCallback(() => {
    getTodo({
      page: pagination.page,
      per_page: pagination.per_page,
      search: filterValues.search,
      category_id: activeKey
    });
  }, [activeKey, filterValues.search, getTodo, pagination.page, pagination.per_page]);

  const fetchCategory = React.useCallback(() => {
    getCategory({
      page: pagination.page,
      per_page: pagination.per_page
    });
  }, [getCategory, pagination.page, pagination.per_page]);

  React.useEffect(() => {
    fetchTodos();
    fetchCategory();
  }, [fetchCategory, fetchTodos]);

  const todos = getAllTodos.data ?? [];
  const categories = getAllCategory.data ?? [];

  console.log(activeKey);

  const handleEditTabs = (targetKey, action) => {
    if (action === 'add') {
      modal.create({
        title: `Tambah ${Modul.CATEGORY}`,
        formFields: categoryFormFields,
        onSubmit: async (values) => {
          const { message, isSuccess } = await storeCategory.execute(values);
          if (isSuccess) {
            success('Berhasil', message);
            fetchCategory({ page: pagination.page, per_page: pagination.per_page });
          } else {
            error('Gagal', message);
          }
          return isSuccess;
        }
      });
    } else {
      modal.delete.default({
        title: `Delete ${Modul.CATEGORY}`,
        onSubmit: async () => {
          const { isSuccess, message } = await deleteCategory.execute(targetKey);
          if (isSuccess) {
            success('Berhasil', message);
            fetchCategory({ page: pagination.page, per_page: pagination.per_page });
          } else {
            error('Gagal', message);
          }
          return isSuccess;
        }
      });
    }
  };

  return (
    <div className="flex w-full flex-col gap-y-6 p-6">
      <div className="flex flex-row items-end justify-between gap-y-8 px-4">
        <div className="flex flex-col gap-y-2">
          <Typography.Title level={4} style={{ margin: 0 }}>
            Hai, Selamat Datang 👋
          </Typography.Title>
          <Typography.Text>{dateToday()}</Typography.Text>
        </div>
      </div>
      <Card>
        <div className="flex flex-col gap-y-4">
          <Spin spinning={getAllCategory.isLoading}>
            <Tabs onEdit={handleEditTabs} type="editable-card" onChange={(key) => setActiveKey(key)} activeKey={activeKey}>
              <Tabs.TabPane tab="Semua" key="" closable={false} />
              {categories.map((item) => (
                <Tabs.TabPane key={item.id} tab={item.nama} />
              ))}
            </Tabs>
          </Spin>
          <div className="flex items-center justify-end gap-x-2">
            <Input.Search placeholder="Cari Todo" className="max-w-sm" onSearch={(values) => setFilterValues({ ...filterValues, search: values })} />
            <Button
              variant="solid"
              color="primary"
              icon={<PlusOutlined />}
              onClick={() => {
                modal.create({
                  title: `Tambah ${Modul.TODO}`,
                  formFields: todoFormFields({ options: { category: categories } }),
                  onSubmit: async (values) => {
                    const { message, isSuccess } = await storeTodo.execute({
                      ...values,
                      ...(values.berakhir ? { berakhir: dateFormatter(values.berakhir) } : {})
                    });
                    if (isSuccess) {
                      success('Berhasil', message);
                      fetchTodos({ page: pagination.page, per_page: pagination.per_page });
                    } else {
                      error('Gagal', message);
                    }
                    return isSuccess;
                  }
                });
              }}
            >
              Baru
            </Button>
          </div>
          <div className="px-4">
            <List
              loading={getAllTodos.isLoading}
              itemLayout="horizontal"
              dataSource={todos}
              pagination={{
                current: pagination.page,
                pageSize: pagination.per_page,
                total: getAllTodos.totalData,
                onChange: (page, pageSize) => {
                  pagination.page(page);
                  pagination.per_page(pageSize);
                }
              }}
              renderItem={(item) => (
                <List.Item
                  actions={[
                    <Button
                      key="list-edit"
                      variant="link"
                      color="primary"
                      size="small"
                      icon={<EditOutlined />}
                      onClick={() => {
                        console.log(item);
                        modal.edit({
                          title: `Edit ${Modul.TODO}`,
                          data: { ...item, berakhir: item.berakhir ? dayjs(item.berakhir) : undefined, kategori: item.kategori ? item.kategori.id : undefined },
                          formFields: todoFormFields({ options: { category: categories } }),
                          onSubmit: async (values) => {
                            const { message, isSuccess } = await updateTodo.execute(item.id, { ...values, berakhir: dateFormatter(values.berakhir) });
                            if (isSuccess) {
                              success('Berhasil', message);
                              fetchTodos({ page: pagination.page, per_page: pagination.per_page });
                            } else {
                              error('Gagal', message);
                            }
                            return isSuccess;
                          }
                        });
                      }}
                    >
                      Sunting
                    </Button>,
                    <Button
                      key="list-more"
                      variant="link"
                      color="danger"
                      size="small"
                      loading={deleteTodo.isLoading}
                      icon={<DeleteOutlined />}
                      onClick={() => {
                        modal.delete.default({
                          title: `Delete ${Modul.TODO}`,
                          onSubmit: async () => {
                            const { isSuccess, message } = await deleteTodo.execute(item.id);
                            if (isSuccess) {
                              success('Berhasil', message);
                              fetchTodos({ page: pagination.page, per_page: pagination.per_page });
                            } else {
                              error('Gagal', message);
                            }
                            return isSuccess;
                          }
                        });
                      }}
                    >
                      hapus
                    </Button>
                  ]}
                >
                  <Skeleton title={false} loading={getAllTodos.isLoading} active>
                    <Checkbox
                      checked={item.selesai}
                      className="me-6"
                      onChange={async (e) => {
                        const { message, isSuccess } = await updateTodo.execute(item.id, { selesai: e.target.checked });
                        if (isSuccess) {
                          success('Berhasil', message);
                          fetchTodos({ page: pagination.page, per_page: pagination.per_page });
                        } else {
                          error('Gagal', message);
                        }
                        return isSuccess;
                      }}
                    />
                    <List.Item.Meta
                      style={{ width: '100%' }}
                      title={
                        <Typography.Title style={{ margin: 0 }} level={5}>
                          {item.judul}{' '}
                        </Typography.Title>
                      }
                      description={item.deskripsi && item.deskripsi}
                    />
                    {item.berakhir && (
                      <Tag color="#f50" className="inline-flex items-center gap-x-2">
                        <WarningOutlined />
                        {dateFormatter(item.berakhir)}
                      </Tag>
                    )}
                    {item.kategori && (
                      <Tag color="#2db7f5" className="inline-flex items-center gap-x-2">
                        {item.kategori?.nama}
                      </Tag>
                    )}
                  </Skeleton>
                </List.Item>
              )}
            />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Todos;
