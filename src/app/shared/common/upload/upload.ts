import { HttpEvent, HttpEventType, HttpProgressEvent, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { distinctUntilChanged, scan } from 'rxjs/operators';

function isHttpResponse<T>(event: HttpEvent<T>): event is HttpResponse<T> {
  return event.type === HttpEventType.Response;
}

function isHttpProgressEvent(
  event: HttpEvent<unknown>
): event is HttpProgressEvent {
  return (
    event.type === HttpEventType.UploadProgress
  );
}

export interface Upload {
  progress: number;
  totalSize?: number;
  totalSizeLabel?: string;
  loadedSize?: number;
  loadedSizeLabel?: string;
  state: 'PENDING' | 'IN_PROGRESS' | 'DONE';
}


export function upload(): (
  source: Observable<HttpEvent<any>>
) => Observable<Upload> {
  return (source: Observable<HttpEvent<any>>) =>
    source.pipe(
      scan(
        (upload: Upload, event): Upload => {
          if (isHttpProgressEvent(event)) {
            if (event.type === HttpEventType.UploadProgress) {
              const progressEvent = event.total
                ? Math.round((100 * event.loaded) / event.total)
                : upload.progress;
              return {
                progress: progressEvent,
                state: 'IN_PROGRESS',
                totalSize: event.total,
                totalSizeLabel: getHumanReadableSize(event.total),
                loadedSize: event.loaded,
                loadedSizeLabel: getHumanReadableSize(event.loaded),
              };

            } else {
              return {
                state: 'PENDING', progress: 0,
                totalSize: 0,
                loadedSize: 0,
              };
            }
          }
          if (isHttpResponse(event)) {
            return {
              progress: 100,
              state: 'DONE',
              totalSize: event.body?.size,
              totalSizeLabel: getHumanReadableSize(event.body?.size),
              loadedSize: event.body?.size,
              loadedSizeLabel: getHumanReadableSize(event.body?.size),
            };
          }
          return upload;
        },
        {
          state: 'PENDING', progress: 0,
          totalSize: 0,
          totalSizeLabel: getHumanReadableSize(0),
          loadedSize: 0,
          loadedSizeLabel: getHumanReadableSize(0),
        }
      ),
      distinctUntilChanged((a, b) => a.state === b.state
        && a.progress === b.progress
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
