import styled from "styled-components";

const SWrapBlogDetail = styled.div`
  .cover {
    height: 70vh;
    position: relative;
    margin-bottom: 24px;
    .title {
      position: absolute;
      top: 10%;
      left: 5%;
      color: white;
      width: 50%;
      line-height: 46px;
    }
    .ant-skeleton {
      width: 100%;
    }
    img {
      object-fit: cover;
    }
  }
`;

const SWrapBlogContent = styled.div`
  width: 80%;
  margin: 0 auto;
  overflow: hidden;
  p {
    font-family: Open Sans !important;
  }
  .title {
    margin-top: 32px;
    font-size: 52px;
    font-weight: 400;
    text-align: center;
    font-family: Oswald;
  },
`;

export { SWrapBlogDetail, SWrapBlogContent };
