import { Component, inject } from "@angular/core";
import { UploadService } from "../services/upload.service";
import { UploadInitiateRequest } from "../models/initiate-upload.model";
import { uploadConfig } from "../app.config";

@Component({
  standalone: true,
  templateUrl: './upload.component.html',
  styleUrls: ['./upload.component.css']
})
export class UploadComponent {

  private service = inject(UploadService);

  file!: File;
  progress = 0;

  onSelect(e: any) {
    this.file = e.target.files[0];
  }

  async upload() {

    const request: UploadInitiateRequest = {
      fileName: this.file.name,
      folderName: uploadConfig.folderName,
      size: this.file.size
    };

    const res = await this.service.initiate(request);

    const { uploadId, fileId, key } = res;

    const chunkSize = 10 * 1024 * 1024;
    const totalParts = Math.ceil(this.file.size / chunkSize);

    let uploaded = 0;
    const parts: any[] = [];

    for (let i = 1; i <= totalParts; i++) {

      const start = (i - 1) * chunkSize;
      const end = Math.min(start + chunkSize, this.file.size);
      const chunk = this.file.slice(start, end);

      const url = await this.service.getUrl(uploadId, i, key);

      const response = await fetch(url, {
        method: 'PUT',
        body: chunk
      });

      const rawEtag = response.headers.get('ETag');

      if (!rawEtag) {
        throw new Error('ETag missing ❌');
      }

      parts.push({
        partNumber: i,
        etag: rawEtag.replaceAll('"', '')
      });

      uploaded += chunk.size;
      this.progress = Math.round((uploaded / this.file.size) * 100);
    }

    await this.service.complete({
      fileId,
      uploadId,
      key,
      parts
    });

    alert('Upload complete 🚀');
  }
}