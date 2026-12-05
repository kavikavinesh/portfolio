import { Component, computed, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { DOWNLOADS } from '../../data/portfolio-data';
import { ResumePreviewService } from '../../services/resume-preview.service';

@Component({
  selector: 'app-resume-preview',
  standalone: true,
  imports: [DialogModule, ButtonModule],
  templateUrl: './resume-preview.component.html',
  styleUrl: './resume-preview.component.scss'
})
export class ResumePreviewComponent {
  private readonly sanitizer = inject(DomSanitizer);
  readonly preview = inject(ResumePreviewService);
  readonly downloads = DOWNLOADS;

  readonly src = computed(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(`${this.downloads.resume.href}#toolbar=0&navpanes=0`)
  );

  onVisibleChange(value: boolean): void {
    this.preview.visible.set(value);
  }
}
