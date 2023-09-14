import { useEffect, useState } from "react";
import BlogRepositories from "../repositories/blog";

function useBlogs({
  customParams,
  enabled = true,
}: {
  customParams?: string;
  enabled?: boolean;
}) {
  const [page, setPage] = useState(1);
  const [blogs, setBlogs] = useState([]);
  const [isLastPage, setIsLastPage] = useState(false);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);

  function removeDuplicates(array: any, key: string) {
    return array.reduce((arr: any, item: any) => {
      const removed = arr.filter((i: any) => i[key] !== item[key]);
      return [...removed, item];
    }, []);
  }

  const getListBlog = async () => {
    try {
      if (page > 1 && page > totalPages) return;
      setLoading(true);
      const params = `page=${page}&page_size=${2}&${customParams}`;
      const resp = await BlogRepositories.getListBlog(params);
      setBlogs(
        page > 1
          ? removeDuplicates([...blogs, ...resp.data?.data], "id")
          : resp.data?.data || []
      );
      setIsLastPage(page < (resp.data?.meta?.total_pages || 0) ? false : true);
      setTotalPages(resp.data?.meta?.total_pages || 0);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!enabled) return;
    getListBlog();
  }, [page, enabled]);

  return { blogs, isLastPage, loading, setPage };
}

export default useBlogs;
