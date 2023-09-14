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
  .title {
    margin-top: 32px;
    font-size: 52px;
    font-weight: 400;
    text-align: center;
    font-family: Oswald;
  }
  ,
  .blogs-wrapper {
    width: 88%;
    margin: 0 auto !important;
    margin-top: 56px;
    margin-bottom: 24px;
    h1 {
      font-family: Oswald;
      font-weight: 300;
      cursor: pointer;
      margin-bottom: 8px;
    }
    p {
      font-family: "Open Sans", sans-serif;
      font-weight: 300;
      font-size: 16px;
      margin-bottom: 0px;
    }
    .blog-description {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      word-break: break-word;
      line-height: initial;
    }
  }
`;

export { SWrapBlogDetail, SWrapBlogContent };
