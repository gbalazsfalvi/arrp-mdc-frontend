import { HttpEvent, HttpResponse, HttpEventType, HttpProgressEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { scan, distinctUntilChanged } from 'rxjs/operators';

function isHttpResponse<T>(event: HttpEvent<T>): event is HttpResponse<T> {
  return event.type === HttpEventType.Response;
}

function isHttpProgressEvent(
  event: HttpEvent<unknown>
): event is HttpProgressEvent {
  return (
    event.type === HttpEventType.DownloadProgress ||
    event.type === HttpEventType.UploadProgress
  );
}

export interface Download {
  content: Blob | null;
  progress: number;
  totalSize?: number;
  totalSizeLabel?: string;
  loadedSize?: number;
  loadedSizeLabel?: string;
  state: 'PENDING' | 'IN_PROGRESS' | 'DONE';
}

export function download(
  saver?: (b: Blob, fileName?: string) => void
): (source: Observable<HttpEvent<Blob>>) => Observable<Download> {
  return (source: Observable<HttpEvent<Blob>>) =>
    source.pipe(
      scan(
        (download: Download, event): Download => {
          if (isHttpProgressEvent(event)) {
            if (event.type === HttpEventType.DownloadProgress) {
              const progressEvent = event.total
                ? Math.round((100 * event.loaded) / event.total)
                : download.progress;
              return {
                progress: progressEvent,
                state: 'IN_PROGRESS',
                totalSize: event.total,
                totalSizeLabel: getHumanReadableSize(event.total),
                loadedSize: event.loaded,
                loadedSizeLabel: getHumanReadableSize(event.loaded),
                content: null
              };
            } else {
              return {
                state: 'PENDING', progress: 0,
                totalSize: 0,
                loadedSize: 0,
                content: null
              };
            }
          }
          if (isHttpResponse(event)) {
            if (saver) {
              const contentDisposition = event.headers.get('content-disposition') || '';
              const matches = /filename=([^;]+)/ig.exec(contentDisposition);
              let fileName: string = (matches[1] || 'untitled').trim();
              fileName = fileName.split('"').join('');
              saver(event.body, fileName);
            }


            return {
              progress: 100,
              state: 'DONE',
              totalSize: event.body?.size,
              totalSizeLabel: getHumanReadableSize(event.body?.size),
              loadedSize: event.body?.size,
              loadedSizeLabel: getHumanReadableSize(event.body?.size),
              content: event.body
            };
          }
          return download;
        },
        {
          state: 'PENDING', progress: 0,
          totalSize: 0,
          totalSizeLabel: getHumanReadableSize(0),
          loadedSize: 0,
          loadedSizeLabel: getHumanReadableSize(0),
          content: null
        }
      ),
      distinctUntilChanged((a, b) => a.state === b.state
        && a.progress === b.progress
        && a.content === b.content
      )
    );
}

function getHumanReadableSize(bytesValue: number) {
  if (bytesValue >= unitMultiplier.G) {
    return `${Math.round(bytesValue / unitMultiplier.G)} ${unitName.G}`;
  } else if (bytesValue >= unitMultiplier.M) {
    return `${Math.round(bytesValue / unitMultiplier.M)} ${unitName.M}`;
  } else if (bytesValue >= unitMultiplier.K) {
    return `${Math.round(bytesValue / unitMultiplier.K)} ${unitName.K}`;
  } else if (bytesValue > 0) {
    return `${(bytesValue)} byte`;
  } else {
    return `0`;
  }
}

const unitMultiplier = {
  K: 1024,
  M: 1024 * 1024,
  G: 1024 * 1024 * 1024,
};

const unitName = {
  K: 'KB',
  M: 'MB',
  G: 'GB',
};
