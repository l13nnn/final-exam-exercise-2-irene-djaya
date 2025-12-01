import { Modal, Form, Input, InputNumber, Select, message } from 'antd';

const { Option } = Select;

export const BookEditModal = ({ visible, onClose, onSave, initialValues }) => {
  const [form] = Form.useForm();
  
  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      onSave(values); 
      form.resetFields(); 
    } catch (errorInfo) {
      message.error('Validation Failed: Please check the form fields.');
    }
  };

  if (visible && initialValues) {
    form.setFieldsValue(initialValues);
  }

  return (
    <Modal
      title={`Edit Book: ${initialValues?.title}`}
      open={visible}
      onOk={handleOk}
      onCancel={onClose}
      okText="Save Changes"
      cancelText="Cancel"
    >
      <Form
        form={form}
        layout="vertical"
        name="book_edit_form"
        initialValues={initialValues} 
      >
        <Form.Item
          name="title"
          label="Title"
          rules={[{ required: true, message: 'Please input the book title!' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="price"
          label="Price ($)"
          rules={[{ required: true, message: 'Please input the price!' }]}
        >
          <InputNumber min={0.01} step={0.01} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item
          name="discountPercentage"
          label="Discount (%)"
          rules={[{ required: true, message: 'Please input the discount percentage!' }]}
        >
          <InputNumber min={0} max={100} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item
          name="description"
          label="Description"
        >
          <Input.TextArea rows={4} />
        </Form.Item>
        <Form.Item
          name="category"
          label="Category"
        >
          <Input readOnly />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default BookEditModal;