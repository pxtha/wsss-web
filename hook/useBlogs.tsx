import { useEffect, useState } from "react";
import BlogRepositories from "../repositories/blog";

function useBlogs() {
  const [page, setPage] = useState(1);
  const [blogs, setBlogs] = useState([]);
  const [isLastPage, setIsLastPage] = useState(false);

  function removeDuplicates(array: any, key: string) {
    return array.reduce((arr: any, item: any) => {
      const removed = arr.filter((i: any) => i[key] !== item[key]);
      return [...removed, item];
    }, []);
  }

  const getListBlog = async () => {
    try {
      const params = `page=${page}&page_size=${2}&is_publish=true`
      const resp = await BlogRepositories.getListBlog(params);
      setBlogs(
        page > 1
          ? removeDuplicates([...blogs, ...resp.data?.data], "id")
          : resp.data?.data || []
      );
      setIsLastPage(page < (resp.data?.meta?.total_pages || 0) ? false : true);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getListBlog();
  }, [page]);

  return { blogs, isLastPage, setPage };
}

export default useBlogs;
