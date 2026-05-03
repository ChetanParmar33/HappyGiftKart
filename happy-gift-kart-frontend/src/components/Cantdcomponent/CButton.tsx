import React from 'react';
import { Button, type ButtonProps } from 'antd';

const CButton: React.FC<ButtonProps> = (props) => {
  return <Button {...props} />;
};

export default CButton;
