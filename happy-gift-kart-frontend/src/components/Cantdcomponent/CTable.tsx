import React from 'react';
import { Table, type TableProps } from 'antd';

const CTable = <RecordType extends object = any>(props: TableProps<RecordType>) => {
  return <Table<RecordType> {...props} />;
};

export default CTable;
