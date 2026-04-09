import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { UploadInitiateRequest } from "../models/initiate-upload.model";
 import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UploadService {

  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:8080/api/v1/file/storage';

 

async initiate(request: UploadInitiateRequest): Promise<any> {
  return await firstValueFrom(
    this.http.post(`${this.baseUrl}/multipart/initiate`, request)
  );
}

 async getUrl(uploadId: string, partNumber: number, key: string): Promise<string> {
  return await firstValueFrom(
    this.http.get(`${this.baseUrl}/multipart/pre-signed/url`, {
      params: { key, uploadId, partNumber },
      responseType: 'text'
    })
  );
}

  async complete(data: any) {
    return await this.http.post(`${this.baseUrl}/multipart/complete`, data).toPromise();
  }
}