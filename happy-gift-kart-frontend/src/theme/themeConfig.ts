import type { ThemeConfig } from 'antd';

const themeConfig: ThemeConfig = {
  token: {
    colorPrimary: '#F80A4A',
    colorBgBase: '#FFFFFF',
    colorTextBase: '#1F1F1F',
    colorBorder: '#EEEEEE',
    borderRadius: 10,
    controlHeight: 42,
    fontFamily: "'Poppins', sans-serif",
    colorTextSecondary: '#666666',
  },
  components: {
    Button: {
      colorPrimary: '#F80A4A',
      colorPrimaryHover: '#D0083E',
      colorPrimaryActive: '#A80632',
      borderRadius: 25,
      fontWeight: 600,
    },
    Input: {
      activeBorderColor: '#F80A4A',
      hoverBorderColor: '#F80A4A',
      paddingBlock: 8,
      paddingInline: 16,
    },
    Select: {
      colorPrimaryHover: '#F80A4A',
      colorPrimary: '#F80A4A',
    },
    Table: {
      headerBg: '#FFF0F5',
      headerColor: '#1F1F1F',
      rowHoverBg: '#FFF5F8',
      borderRadius: 10,
    },
    Card: {
      borderRadius: 16,
    }
  }
};

export default themeConfig;
