/* eslint-disable import/no-anonymous-default-export */
import HttpRequest, { RequestBody, RequestParams } from "@/config/http-request";
import { API } from "@/constant/api-constant";

class BlogRepositories extends HttpRequest {
  constructor() {
    super();
    this.apiUrl = API.domain;
  }

  getListBlog(params: string) {
    return this.get(`blog/get-list?${params}`)
  }

  getDetailBlog(params: string) {
    console.log(params);
    return this.get(`blog/get-list?${params}`)
  }
}

export default new BlogRepositories();
