import { Pipe, PipeTransform, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

/** Só para URLs fixas e confiáveis do próprio código (ex.: embed do Google Maps). */
@Pipe({ name: 'safeUrl' })
export class SafeUrlPipe implements PipeTransform {
  private readonly sanitizer = inject(DomSanitizer);

  transform(url: string): SafeResourceUrl {
    if (!url.startsWith('https://www.google.com/maps')) throw new Error('URL não permitida');
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
