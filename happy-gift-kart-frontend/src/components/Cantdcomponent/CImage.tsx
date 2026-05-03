import React from 'react';
import { Image, type ImageProps } from 'antd';

const CImage: React.FC<ImageProps> = (props) => {
  return <Image {...props} />;
};

export default CImage;
