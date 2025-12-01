import React, { useState, useMemo, useEffect } from 'react';
import { Table, Input, Select, Space, Typography, notification, message } from 'antd';
import { SearchOutlined, FilterOutlined, BookOutlined } from '@ant-design/icons';
import { useAppContext } from '../../context/AppContext';
import BookTable from '../../components/BookTable';

const { Title } = Typography;
const { Option } = Select;

export async function getServerSideProps() {
  const [booksRes, categoriesRes] = await Promise.all([
    fetch('https://dummyjson.com/products?limit=100'), 
    fetch('https://dummyjson.com/products/categories'),
  ]);

  if (!booksRes.ok || !categoriesRes.ok) {
    return { props: { books: [], categories: [] } };
  }

  const booksData = await booksRes.json();
  const categoriesData = await categoriesRes.json();

  return {
    props: {
      initialBooks: booksData.products || [],
      categories: categoriesData || [],
    },
  };
}

const BookListPage = ({ initialBooks, categories }) => {
  const { selectedCategory, setSelectedCategory, theme } = useAppContext();
  
  const [searchText, setSearchText] = useState('');
  const [categoryFilter, setCategoryFilter] = useState(selectedCategory);
  
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setCategoryFilter(selectedCategory);
  }, [selectedCategory]);


  const filteredBooks = useMemo(() => {
    let list = initialBooks;
    
    if (categoryFilter) {
      list = list.filter(book => book.category === categoryFilter);
    }
    
    if (searchText) {
      list = list.filter(book => 
        book.title.toLowerCase().includes(searchText.toLowerCase())
      );
    }
    
    return list;
  }, [initialBooks, categoryFilter, searchText]);


  const handleCategoryChange = (value) => {
    setCategoryFilter(value);
    setSelectedCategory(value); 
    message.info(`Filtering by category: ${value || 'All'}`);
  };

  const handleSearch = (e) => {
    setSearchText(e.target.value);
  };
  
  BookListPage.displayName = 'BookListPage'; 

  return (
    <>
      <Title level={2}><BookOutlined /> Book List</Title>

      <Space style={{ marginBottom: 16 }}>
        <Input
          placeholder="Search by Title"
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={handleSearch}
          style={{ width: 250 }}
        />
        
        <Select
          style={{ width: 200 }}
          placeholder={<Space><FilterOutlined /> Filter by Category</Space>}
          allowClear
          value={categoryFilter}
          onChange={handleCategoryChange}
        >
          {categories.map(cat => (
            <Option key={cat.slug || cat} value={cat.slug || cat}>
              {cat.name || cat}
            </Option>
          ))}
        </Select>
      </Space>

      <BookTable 
        data={filteredBooks} 
        loading={loading}
      />
    </>
  );
};

export default BookListPage;