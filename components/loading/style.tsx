import styled from "styled-components";

const SLoading = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  .container {
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
  }

  .loading {
    display: flex;
    flex-direction: row;
  }
  .loading__letter {
    font-size: 54px;
    font-weight: normal;
    letter-spacing: -1px;
    text-transform: uppercase;
    font-family: "Oswald", sans-serif;
    color: #000000;
  }

  .loading__letter_primary {
    font-size: 60px;
    font-weight: normal;
    text-transform: uppercase;
    font-family: "Oswald", sans-serif;
    color: #ffffff;
    animation-name: bounce;
    animation-duration: 1s;
    animation-iteration-count: infinite;
    display: flex;
    align-items: end;
  }

  .loading__letter_primary span {
    font-size: unset;
    width: 4px;
    display: flex;
    align-items: end;
    height: 4px;
    background-color: #000000;
    border-radius: 50%;
    letter-spacing: 4px;
    margin-right: 4px;
    margin-bottom: 8px;
  }
  .loading__letter:nth-child(2) {
    padding-right: 12px;
  }
  .loading__letter:nth-child(6) {
    padding-right: 12px;
  }
  .loading__letter:nth-child(11) {
    padding-right: 12px;
  }
  .loading__letter:nth-child(15) {
    padding-right: 16px;
  }
  .loading__letter_primary:nth-child(16) {
    animation-delay: 0.1s;
  }
  .loading__letter_primary:nth-child(17) {
    animation-delay: 0.2s;
  }
  .loading__letter_primary:nth-child(18) {
    animation-delay: 0.3s;
  }

  @keyframes bounce {
    0% {
      transform: translateY(0px);
    }
    40% {
      transform: translateY(-25px);
    }
    80%,
    100% {
      transform: translateY(0px);
    }
  }

  @media (max-width: 700px) {
    .loading__letter {
      font-size: 50px;
      font-weight: 400;
    }
  }

  @media (max-width: 340px) {
    .loading__letter {
      font-size: 40px;
    }
  }

  @media only screen and (max-width: 450px) {
    .loading__letter {
      font-size: 26px;
    }
    .loading__letter_primary {
      font-size: 26px;
    }
  }
`;

export { SLoading };
