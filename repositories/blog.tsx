/* eslint-disable import/no-anonymous-default-export */
import HttpRequest, { RequestBody, RequestParams } from "@/config/http-request";
import { API } from "@/constant/api-constant";

class BlogRepositories extends HttpRequest {
  constructor() {
    super();
    this.apiUrl = API.domain;
  }

  getListBlog(params: string) {
    return this.get(`metadata/booking/blog/get-list?${params}`);
  }

  getDetailBlog(id: string) {
    return this.get(`metadata/booking/blog/get-one/${id}`);
  }
}

export default new BlogRepositories();
