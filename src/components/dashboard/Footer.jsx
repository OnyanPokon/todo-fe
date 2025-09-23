import { Footer as AntdFooter } from 'antd/es/layout/layout';

const Footer = () => {
  return (
    <AntdFooter style={{ textAlign: 'center' }}>
      ©{new Date().getFullYear()} Created by <a href="">Rafiq Daud</a>
    </AntdFooter>
  );
};

export default Footer;
