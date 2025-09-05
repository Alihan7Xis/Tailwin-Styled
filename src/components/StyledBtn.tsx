import styled from "styled-components";

const StyledBtn = () => {
  const BtnStyled = styled.button`
    margin: 20px;
    background-color: #2ab930;
    color: white;
    font-weight: bold;
    padding: 10px 20px;
    border-radius: 7px;
    cursor: pointer;

    &:hover {
      background-color: #31cf38;
    }
    &:active {
      background-color: #08af10;
    }
  `;
  return <BtnStyled>SAVE</BtnStyled>;
};

export default StyledBtn;
