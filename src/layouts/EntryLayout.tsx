import { type FC, type ReactNode } from 'react';
import { Helmet } from 'react-helmet';
import styled from 'node_modules/@emotion/styled/dist/declarations/src';

interface Props {
  children: ReactNode;
}

const EntryLayout: FC<Props> = ({ children }) => {
  return (
    <>
      <Helmet>
        <meta name='viewport' content='width=device-width, initial-scale=1' />
      </Helmet>
      <StyledEntryLayout>
        <StyledEntryLayoutBackgroundImg>
          {/* <img src={Back} alt='' /> */}
        </StyledEntryLayoutBackgroundImg>
        <StyledEntryLayoutLogo>
          {/* <LogoIcon /> */}
          <p>Личный кабинет базы знаний</p>
        </StyledEntryLayoutLogo>
        {children}
      </StyledEntryLayout>
    </>
  );
};
const StyledEntryLayout = styled.div`
  position: relative;
  z-index: 1;
  flex-grow: 1;
  padding: 55px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(299.54deg, #EEF4FF 8.85%, rgba(238, 254, 255, 0.92) 91.34%);
  //background: linear-gradient(135deg, #E0FAFC 20%, rgba(238, 254, 255, 0.92) 50%, rgba(221, 216, 255, 0.40) 77%);
  //background: linear-gradient(135deg, green 8.85%, red 40%, black 60%);

  @media (min-width: 480px) {
    padding: 55px 29px 62px;
  }
`;
const StyledEntryLayoutBackgroundImg = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  z-index: -1;
  width: 100%;
  height: 100%;
  overflow: hidden;

  img {
    position: relative;
    z-index: 1;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }

  &::before,
  &::after {
    position: absolute;
    z-index: 2;
    display: block;
    width: 850px;
    height: 1460px;
    border-radius: 50%;
    filter: blur(80px);
    transform: rotate(35deg);
    opacity: 0.5;
    content: '';
  }

  &::before {
    top: -606px;
    left: -187px;
    background-color:  #E0FAFC;
  }

  &::after {
    bottom: -509px;
    right: -287px;
    background-color: rgba(221, 216, 255, 0.40);
  }
`;
const StyledEntryLayoutLogo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 20px;

  .anticon {
    width: 224px;
    height: 37.25px;

    svg {
      width: 100%;
      height: 100%;
    }
  }

  & > * + * {
    margin-top: 8px;
  }
`;

export default EntryLayout;
