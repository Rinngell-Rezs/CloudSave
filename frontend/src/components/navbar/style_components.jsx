import styled from "styled-components";

const Navbar = {
  Wrapper: styled.nav`
    width: 100%;
    height: 100%;
    display: flex;

    align-self: flex-start;

    padding: 2vw 2vw;

    justify-content: space-between;
    align-items: center;

    background-color: white;
    box-shadow: 1px 1px 10px 1px grey;

    top: 0;
    right: 0;
    left: 0;
    z-index: 1030;
  `,
  Logo: styled.h1`
    border: none;
    padding: 0.5vw 1vw;
  `,
  Items: styled.ul`
    display: flex;
    flex-grow: 1 !important;
    flex-shrink: 1 !important;
    flex-basis: auto !important;
    list-style: none;
    align-content: center;
    padding-left: 0;
    margin-bottom: 0;
  `,
  Item: styled.li`
    display: flex;
    padding: 0 2vw;
    cursor: pointer;
    align-content: center;
  `,
};

const MobileNavbar = {
  Wrapper: styled(Navbar.Wrapper)`
    height: 15vw;
    box-shadow: None

    // 40em == 640px
    @media only screen and (max-width: 40em) {
      position: fixed;
      width: 100vw;
      bottom: 0;
    }
  `,
  SubWrapper: styled(Navbar.Wrapper)`
    position: fixed; 

    top: 15vw;
    height: 12.5vw;
 
    box-shadow: 0px 10px 10px 0px grey;
    border-top: 1px solid #0000002d;
    z-index: 10;
    
  `,
  Logo: styled(Navbar.Logo)`
    flex: 1;
    width: 30%;
    height: auto;
  `,
  Items: styled(Navbar.Items)`
    justify-content: start;

    @media only screen and (max-width: 40em) {
      position: fixed;
      right: 0;
      left: 0;
      top: 0;
      z-index: 1031;

      height: 100%;

      flex-direction: column;
      align-content: start;

      background-color: white;
      padding: 1rem 2rem;

      transition: 0.5s ease-out;

      transform: ${({ openDrawer }) =>
        openDrawer ? `translateX(0)` : `translateX(100%)`};
    }
  `,
  Item: styled.button`
    display: flex;
    padding: 0 2rem;
    cursor: pointer;
    flex: 1;
    flex-direction: row;
    text-align: start;
    align-items: center;
    height: 180vh;
    background-color: white;
    border-style: none;
    font-size: 3.5vw;
  `,
};

export { Navbar, MobileNavbar };