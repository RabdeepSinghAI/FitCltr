import { Injectable, Logger } from '@nestjs/common';
import { ImageAnnotatorClient } from '@google-cloud/vision';

export interface AutoTagResult {
  labels: string[];
  suggestedColor: string | null;
}

@Injectable()
export class VisionService {
  private readonly logger = new Logger(VisionService.name);
  private readonly client = new ImageAnnotatorClient();

  async autoTag(buffer: Buffer): Promise<AutoTagResult> {
    try {
      const [labelResult] = await this.client.labelDetection({ image: { content: buffer } });
      const labels =
        labelResult.labelAnnotations
          ?.map((annotation) => annotation.description)
          .filter((description): description is string => !!description) ?? [];

      const [colorResult] = await this.client.imageProperties({ image: { content: buffer } });
      const dominant = colorResult.imagePropertiesAnnotation?.dominantColors?.colors?.[0]?.color;
      const suggestedColor = dominant ? this.rgbToName(dominant) : null;

      return { labels, suggestedColor };
    } catch (error) {
      this.logger.warn(`Vision auto-tagging failed, continuing without AI tags: ${error}`);
      return { labels: [], suggestedColor: null };
    }
  }

  private rgbToName(color: { red?: number | null; green?: number | null; blue?: number | null }): string {
    const r = color.red ?? 0;
    const g = color.green ?? 0;
    const b = color.blue ?? 0;
    return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
  }
}
