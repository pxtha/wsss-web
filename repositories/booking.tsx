/* eslint-disable import/no-anonymous-default-export */
import HttpRequest, { RequestBody, RequestParams } from "@/config/http-request";
import { API } from "@/constant/api-constant";


class BookingRepositories extends HttpRequest {
    constructor() {
      super();
      this.apiUrl = API.domain;
    }
    
    createBooking(data: RequestBody) {
        return this.post('metadata/booking', data);
    }

    getSlotBooking(date: RequestParams | undefined) {
        return this.get(`metadata/booking/slot?date=${date}`)
    }
    
    getBlockingDate() {
        return this.get(`metadata/booking/slot/blocking`)
    }
  }
  
  export default new BookingRepositories();