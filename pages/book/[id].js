import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { Button, Row, Col, Typography, Card, Skeleton, message, Modal, notification, Space } from 'antd';
import { ArrowLeftOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import BookDetailContent from '../../components/BookDetailContent';
import BookEditModal from '../components/BookEditModal';

const { Title } = Typography;

export async function getStaticPaths() {
  const res = await fetch('https://dummyjson.com/products?limit=100');
  const data = await res.json();
  const paths = data.products.map((product) => ({
    params: { id: product.id.toString() },
  }));

  return { paths, fallback: true }; 
}

export async function getStaticProps({ params }) {
  const { id } = params;
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  
  if (!res.ok) {
    return { notFound: true }; 
  }

  const book = await res.json();
  return {
    props: { book },
    revalidate: 60 * 60 * 24, 
  };
}

const BookDetailPage = ({ book }) => {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [currentBook, setCurrentBook] = useState(book);

  if (router.isFallback) {
    return (
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Skeleton active title={{ width: '50%' }} paragraph={{ rows: 1 }} />
        </Col>
        <Col md={10} xs={24}>
          <Skeleton.Image style={{ width: '100%', height: 300 }} />
        </Col>
        <Col md={14} xs={24}>
          <Skeleton active paragraph={{ rows: 6 }} />
        </Col>
      </Row>
    );
  }
  
  const handleDelete = () => {
    Modal.confirm({
      title: `Confirm Deletion`,
      content: `Are you sure you want to delete "${currentBook.title}"?`,
      okText: 'Delete',
      okType: 'danger',
      onOk() {
        notification.success({
          message: 'Book Deleted.',
          description: `The book "${currentBook.title}" has been removed from the local view.`,
          placement: 'topRight',
        });
        router.push('/book');
      },
    });
  };

  const handleEdit = (values) => {
    message.loading({ content: 'Saving changes...', key: 'update' });
    setTimeout(() => {
      setCurrentBook(prev => ({ ...prev, ...values })); 
      setModalVisible(false);
      message.success({ content: 'Book Updated', key: 'update', duration: 2 });
    }, 1000);
  };
  
  BookDetailPage.displayName = 'BookDetailPage';

  return (
    <>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Title level={2}>{currentBook.title}</Title>
        <Space>
          <Button onClick={() => router.push('/book')} icon={<ArrowLeftOutlined />}>
            Back
          </Button>
          <Button type="primary" icon={<EditOutlined />} onClick={() => setModalVisible(true)}>
            Edit Book
          </Button>
          <Button type="dashed" danger icon={<DeleteOutlined />} onClick={handleDelete}>
            Delete Book
          </Button>
        </Space>
      </Row>
      
      <BookDetailContent book={currentBook} />

      <BookEditModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={handleEdit}
        initialValues={currentBook}
      />
    </>
  );
};

export default BookDetailPage;