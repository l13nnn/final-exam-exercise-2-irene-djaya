import { Table, Button, Tag, Space } from 'antd';
import Link from 'next/link';

export const BookTable = ({ data, loading }) => {
  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      sorter: (a, b) => a.title.localeCompare(b.title),
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `$${price.toFixed(2)}`,
      sorter: (a, b) => a.price - b.price,
    },
    {
      title: 'Brand',
      dataIndex: 'brand',
      key: 'brand',
      filters: [...new Set(data.map(item => item.brand))]
          .sort()
          .map(brand => ({ text: brand, value: brand })),
      onFilter: (value, record) => record.brand === value,
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (category) => <Tag color="blue">{category}</Tag>,
      sorter: (a, b) => a.category.localeCompare(b.category),
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space>
          <Link href={`/book/${record.id}`}>
            <Button type="primary" size="small">View Details</Button>
          </Link>
        </Space>
      ),
    },
  ];

  return (
    <Table 
      columns={columns} 
      dataSource={data.map(item => ({ ...item, key: item.id }))} 
      loading={loading}
      pagination={{ 
        pageSizeOptions: [10, 25, 50], 
        showSizeChanger: true,
        showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`
      }}
      rowKey="id"
    />
  );
};

export default BookTable;