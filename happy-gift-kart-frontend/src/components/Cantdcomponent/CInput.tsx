import React from 'react';
import { Input, type InputProps } from 'antd';

const CInput: React.FC<InputProps> = (props) => {
  return <Input {...props} />;
};

export default CInput;
