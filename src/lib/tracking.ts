/**
 * Conversion tracking preparation for Google Analytics 4 (GA4) and Meta Pixel.
 *
 * Leave IDs empty until official production measurement IDs are configured via
 * VITE_GA4_MEASUREMENT_ID / VITE_META_PIXEL_ID or src/config/vipConfig.ts.
 * No dummy or hardcoded tracking scripts are injected when IDs are absent.
 */
import { GA4_MEASUREMENT_ID, META_PIXEL_ID } from '../config/vipConfig';

export type VipClickSource =
  | 'hero_primary_cta'
  | 'middle_how_it_works_cta'
  | 'final_cta'
  | 'mobile_sticky_cta'
  | 'mobile_floating_whatsapp'
  | 'header_cta';

export interface TrackingConfig {
  ga4MeasurementId: string;
  metaPixelId: string;
}

export const TRACKING_CONFIG: TrackingConfig = {
  ga4MeasurementId: GA4_MEASUREMENT_ID.trim(),
  metaPixelId: META_PIXEL_ID.trim(),
};

type FbqFunction = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  push?: (...args: unknown[]) => void;
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: FbqFunction;
    _fbq?: unknown;
  }
}

let isTrackingInitialized = false;

/**
 * Dynamically initializes GA4 and Meta Pixel only when valid official IDs are supplied.
 */
export function initTracking(): void {
  if (typeof window === 'undefined' || isTrackingInitialized) return;
  isTrackingInitialized = true;

  const { ga4MeasurementId, metaPixelId } = TRACKING_CONFIG;

  if (ga4MeasurementId) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga4MeasurementId);

    const gaScript = document.createElement('script');
    gaScript.async = true;
    gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ga4MeasurementId)}`;
    document.head.appendChild(gaScript);
  }

  if (metaPixelId) {
    if (!window.fbq) {
      const fbqFn: FbqFunction = function (...args: unknown[]) {
        if (fbqFn.callMethod) {
          fbqFn.callMethod(...args);
        } else {
          fbqFn.queue?.push(args);
        }
      };
      fbqFn.push = fbqFn;
      fbqFn.loaded = true;
      fbqFn.version = '2.0';
      fbqFn.queue = [];
      window.fbq = fbqFn;
      window._fbq = fbqFn;

      const fbScript = document.createElement('script');
      fbScript.async = true;
      fbScript.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(fbScript);
    }

    window.fbq('init', metaPixelId);
    window.fbq('track', 'PageView');
  }
}

const EVENT_LABEL_BY_SOURCE: Record<VipClickSource, string> = {
  hero_primary_cta: 'Botão Principal (Hero)',
  middle_how_it_works_cta: 'Botão Seção Intermediária (Como Funciona)',
  final_cta: 'Botão Chamada Final',
  mobile_sticky_cta: 'Botão Fixo Mobile',
  mobile_floating_whatsapp: 'Botão Flutuante WhatsApp Mobile',
  header_cta: 'Botão Cabeçalho',
};

/**
 * Fires identifiable conversion events to GA4 and Meta Pixel when configured,
 * and pushes to window.dataLayer for GTM compatibility.
 */
export function trackVipJoinClick(source: VipClickSource): void {
  if (typeof window === 'undefined') return;

  const label = EVENT_LABEL_BY_SOURCE[source];

  // Push structured event into dataLayer for Google Tag Manager readiness
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: 'vip_group_click',
    cta_source: source,
    cta_label: label,
  });

  // Google Analytics 4 event
  if (typeof window.gtag === 'function' && TRACKING_CONFIG.ga4MeasurementId) {
    window.gtag('event', 'join_vip_whatsapp_click', {
      event_category: 'conversion',
      event_label: label,
      cta_source: source,
    });
  }

  // Meta Pixel Lead / Custom event
  if (typeof window.fbq === 'function' && TRACKING_CONFIG.metaPixelId) {
    window.fbq('track', 'Lead', {
      content_name: 'Via Casa VIP WhatsApp',
      content_category: source,
    });
    window.fbq('trackCustom', 'JoinViaCasaVipClick', {
      cta_source: source,
      cta_label: label,
    });
  }
}
