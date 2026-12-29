// The same line in Pi Roam. Pi Roam draws it, as how long ago it was, and shows the moment at a press; this says which
// moment and in what form. Nothing is stored: the messages have their times, so old chats have the line too.
import { defineFacet } from '@earendil-works/pi-roam/v1';
import { turnTime } from '@earendil-works/pi-roam/v1/web/transcript';
import { fmtUtc, stampOf } from './stamps.ts';

export default defineFacet((_host, self) => {
  turnTime(self, { part: 'pi-timestamps', of: stampOf, stamp: fmtUtc });
});
