import styled, { createGlobalStyle } from "styled-components";
import React from "react";


const Main = {
  Wrapper: styled.main`
    display: flex;
    position: absolute;
    flex-direction: column;
    text-align: center;
    align-items: center;
    justify-content: center;
    background-color:rgb(255, 255, 255);
    height: 100%;
    width: 100%;
    overflow-y: scroll;
  `,
  Header: styled.header`
    height: 10vh;
    position: fixed;
    flex-flow: column;
    width: 100%;
    background: white;
    top: 0;
    right: 0; 
    left: 0; 
    align-content: center;
    box-shadow: 1px 1px 10px 1px grey;
    z-index: 3090; 
  `,
  Content: styled.div`
    position: absolute;
    height: 82vh;
    width: auto;
    text-align: center;
    color: black;
    top: 10vh;
    bottom: 5vh;
    left: 0vw;
    right: 0vw;
    clear: both;
    margin-top: 5vh;
  `,
  Footer: styled.footer`
    display: flex;
    position: fixed;
    height: 6vh;
    background-color: white;
    bottom: 0;
    right: 0;
    left: 0;
    flex-flow: column;
    width: 100%;
    z-index: 3090; 
  `,
};
const CSSReset = createGlobalStyle`
    *,
    *::before, 
    *::after {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body, main, html {
      box-sizing: border-box;    
      font-family: roboto;  
      font-size: 1.7vh;
    }`;

const Icon = styled.i`
    aspect-ratio: 1/1 !important;
    max-height: 4.5vh;
    font-family: 'Material Symbols Outlined';
    font-weight: normal;
    font-style: normal;
    font-size: 2.8vh;
    line-height: 100%;
    letter-spacing: normal;
    text-transform: none;
    display: inline;
    white-space: nowrap;
    direction: ltr;
    text-rendering: optimizeLegibility;
    margin: .25vh !important;
    padding: .25vh !important;
    vertical-align: middle;
    pointer-events: none;

    *::after,
    *::before {
      display: none;
    }`;

const CloseStyle = {
  Wrapper: styled.button`
      height: 3rem;
      width: 3rem;
      position: fixed;
      right: 0;
      font-size: 4vh;

      margin-right: 5%;

      display: none;

      @media only screen and (max-width: 40em) {
          display: block;
      }

      /* Remove default button styles */
      border: none;
      background: transparent;
      outline: none;

      cursor: pointer;

      &:after {
          content: "";
          display: block;
          position: absolute;
          height: 100%;
          width: 100%;
          top: -25%;
          left: -25%;
      }
  `
};

const CloseButton = ({ callback, value }) => {
  return (
    <CloseStyle.Wrapper as="button" onClick={() => callback(value)}><Icon>close</Icon></CloseStyle.Wrapper>
  );
};

const VerticalLine = styled.div`
  width: 1px; 
  background-color: #ced4da; 
  height: 1fr; 
  float: left;
  margin: .7vh;
  padding: unset;
`;

const Row = ({ children, style, ...kwargs }) => {
  const [gridTemplateColumns, setGridTemplateColumns] = React.useState(["auto"]);

  React.useEffect(() => {
    setGridTemplateColumns(
      children ?
        children.props || { ...children[0] }.props ?
          (Array.isArray(children) ?
            children.map(child => (
              /*Checks if the child is a generator Array, 
              so the generated elements can be taken in account
              when creating the grid layout, instead of the whole
              Array as a child*/
              Array.isArray(child) ?
                child.map(
                  grandchild => ({ ...{ ...grandchild }.props }.width || "auto")
                ).join(" ")
                :
                { ...{ ...child }.props }.width || "auto"))
            :
            [children.props.width] || ["auto"])
          :
          ["auto"]
        :
        ['auto']
    )
  }, [children])

  return (
    <div id="grid" style={{
      ...style,
      display: 'grid',
      justifyContent: 'stretch',
      alignItems: 'center',
      position: 'relative',
      gridTemplateColumns: `${style?.gridTemplateColumns ? style?.gridTemplateColumns : gridTemplateColumns.join(' ')}`,
    }} {...kwargs}>{children}</div>
  )
}

const Col = ({ children, style, ...kwargs }) => {
  const [gridTemplateRows, setGridTemplateRows] = React.useState(["auto"]);

  React.useEffect(() => {
    setGridTemplateRows(
      children ?
        children.props || { ...children[0] }.props ?
          (Array.isArray(children) ?
            children.map(child => (
              /*Checks if the child is a generator Array, 
              so the generated elements can be taken in account
              when creating the grid layout, instead of the whole
              Array as a child*/
              Array.isArray(child) ?
                child.map(
                  grandchild => ({ ...{ ...grandchild }.props }.height || "auto")
                ).join(" ")
                :
                { ...{ ...child }.props }.height || "auto"))
            :
            [children.props.height] || ["auto"])
          :
          ["auto"]
        :
        ['auto']
    )
  }, [children])

  return (
    <div id="grid" style={{
      ...style,
      display: 'grid',
      justifyContent: 'center',
      alignItems: 'stretch',
      position: 'relative',
      gridTemplateRows: `${style?.gridTemplateRows ? style?.gridTemplateRows : gridTemplateRows.join(' ')}`,
    }} {...kwargs}>{children}</div>
  )
}

const FixedHeightDiv = styled.div`
  display: grid;
  text-align: center;
  vertical-align: middle;
  border: none;
  width: 100%;
  word-wrap: break-word;
  *::after,
  *::before {
    display: none;
  }
`;

const RoundDiv = styled(FixedHeightDiv)`
  aspect-ratio: 1/1;
  border-radius: 100% !important;
  font-size: 2.1vh;
  width: 6vh;
  max-width: 10vh;
  color: white !important;
  line-height: 1.42857;
  background-color: #FF5722;
  margin-left: 0%;
`;

const VerticalCenterSpan = styled(Row)`
  align-content: center;
  align-items: center;
  justify-content: center;
  word-wrap: break-word;
  line-break: anywhere;
  white-space: initial;
  line-height: normal;
`;

const TextBlock = ({ children, round, ...kwargs }) => {
  return (
    <>{round ?
      <RoundDiv {...kwargs}>
        <VerticalCenterSpan>
          {children}
        </VerticalCenterSpan>
      </RoundDiv>
      :
      <FixedHeightDiv {...kwargs}>
        <VerticalCenterSpan>
          {children}
        </VerticalCenterSpan>
      </FixedHeightDiv>
    }</>
  )
};

const IterGroup = ({ children }) => <>{children}</>

const SlideIn = styled.div`
    justify-content: stretch;
    height: 84vh;
    margin-top: 1vh;
    position: fixed;
    right: 0;
    left:0;
    top: 9vh;
    bottom: 6vh;
    z-index: 1035;

    overflow-y: scroll;

    flex-direction: column;
    align-content: start;

    background-color: white;
    padding: 0vh 5vw;

    transition: 0.5s ease-out;

    transform: ${({ visible }) =>
    visible ? `translateX(0)` : `translateX(100%)`};
  `;

const SlideInPanel = ({ data, children, ...kwargs }) => {
  return (
    <SlideIn id="SlideIn" visible={data ? "true" : undefined} {...kwargs}>
      {children}
    </SlideIn>
  )
}

export { Main, CSSReset, Icon, CloseButton, TextBlock, VerticalLine, Row, Col, IterGroup, SlideInPanel };
