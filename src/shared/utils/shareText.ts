import { Platform, Share } from 'react-native';

import { logger } from './logger';

/** `copied`: no share sheet was available, so the text went to the clipboard. */
export type ShareOutcome = 'shared' | 'copied' | 'dismissed' | 'failed';

async function shareOnWeb(title: string, message: string): Promise<ShareOutcome> {
  const nav = globalThis.navigator;
  if (typeof nav.share === 'function') {
    try {
      await nav.share({ title, text: message });
      return 'shared';
    } catch {
      return 'dismissed';
    }
  }
  if (nav.clipboard !== undefined) {
    await nav.clipboard.writeText(message);
    return 'copied';
  }
  return 'failed';
}

/** Opens the system share sheet with plain text; on the web, copies it if it cannot share. */
export async function shareText(title: string, message: string): Promise<ShareOutcome> {
  try {
    if (Platform.OS === 'web') {
      return await shareOnWeb(title, message);
    }
    const result = await Share.share({ title, message }, { subject: title });
    return result.action === Share.dismissedAction ? 'dismissed' : 'shared';
  } catch (error) {
    logger.warn('Could not share the text', error);
    return 'failed';
  }
}
