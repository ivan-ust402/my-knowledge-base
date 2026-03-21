import { type FC, type ReactNode, useState } from 'react';
import { Helmet } from 'react-helmet';
import { MenuFoldOutlined, MenuUnfoldOutlined } from '@ant-design/icons';
import styled from '@emotion/styled';
import { Button, Layout, theme } from 'antd';
import { Content, Header } from 'antd/es/layout/layout';

import CustomSider from './components/CustomSider';

interface Props {
  children: ReactNode;
}

const MainLayout: FC<Props> = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer },
  } = theme.useToken();
  return (
    <>
      <Helmet>
        <meta name='viewport' content='width=device-width, initial-scale=1' />
      </Helmet>
      <StyledLayout>
        <CustomSider collapsed={collapsed} />
        <Layout>
          <StyledHeader colorBg={colorBgContainer}>
            <StyledButton
              type='text'
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
            />
          </StyledHeader>
          <StyledContent>{children}</StyledContent>
        </Layout>
      </StyledLayout>
    </>
  );
};

const StyledButton = styled(Button)`
  font-size: 16px;
  width: 64px;
  height: 64px;
`;

const StyledHeader = styled(Header)<{ colorBg: string }>`
  padding: 0;
  background: ${({ colorBg }) => colorBg};
`;

const StyledContent = styled(Content)`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`;
const StyledLayout = styled(Layout)``;

export default MainLayout;
