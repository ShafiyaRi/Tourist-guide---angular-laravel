import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ToasterAlertService {

  constructor(private toastr: ToasterAlertService) {}

  success(message: string, title?: string) {
    this.toastr.success(message, title);
  }

  error(message: string, title?: string) {
    this.toastr.error(message, title);
  }

  warning(message: string, title?: string) {
    this.toastr.warning(message, title);
  }

  info(message: string, title?: string) {
    this.toastr.info(message, title);
  }
}