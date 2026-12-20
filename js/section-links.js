/**
 * @file
 * APEX SaaS: a link to its own section on each documentation heading.
 *
 * Every h2 and h3 with an id in the main content's formatted text gets one
 * link to `#id`, placed inside the heading at its end. The link is a real
 * link: it moves to the section and puts it in the address bar like any
 * other. A plain click also copies the section's full address, through the
 * parent's one copy routine (apex/js/apex-clipboard.js, library
 * apex/clipboard), which shows the check glyph and announces the result.
 *
 * Only the heading is read and changed. Headings inside Paragraphs Bundles
 * tab panels get their link the same way, and the tab markup around them is
 * never read or touched. Without JavaScript the headings are as they are.
 *
 * @license   SPDX-License-Identifier: GPL-2.0-or-later
 *
 * @param {Object} Drupal
 *   The Drupal global object.
 * @param {Function} once
 *   Core's once() function, which marks elements so a behavior runs once each.
 */

(function (Drupal, once) {
  /**
   * The headings that get a link: those an author gave an id, in body text.
   *
   * @const {string}
   */
  const HEADINGS = 'main .apex-field--text-formatted :is(h2, h3)[id]';

  /**
   * The full address of a section: this page with the heading's id as hash.
   *
   * @param {string} id
   *   The heading's id.
   *
   * @return {string}
   *   The absolute URL.
   */
  const sectionUrl = (id) => {
    const url = new URL(window.location.href);
    url.hash = id;
    return url.href;
  };

  Drupal.behaviors.apexSaasSectionLinks = {
    attach(context) {
      const clipboard = Drupal.apex && Drupal.apex.clipboard;
      if (!clipboard) {
        return;
      }
      once('apex-section-link', HEADINGS, context).forEach((heading) => {
        const { id } = heading;
        // Read before the link is added, so its hidden text is not included.
        const title = heading.textContent.replace(/\s+/g, ' ').trim();
        if (!id || !title) {
          return;
        }
        const link = document.createElement('a');
        link.className = 'apex-saas-section-link';
        link.setAttribute('href', `#${id}`);
        const icon = document.createElement('span');
        icon.className = 'apex-copy__icon';
        icon.setAttribute('aria-hidden', 'true');
        const text = document.createElement('span');
        text.className = 'visually-hidden';
        // "!" passes the title through unescaped: it is written with
        // textContent, so it stays text and an "&" is not shown as "&amp;".
        text.textContent = Drupal.t('Link to section: !title', {
          '!title': title,
        });
        link.append(icon, text);
        link.addEventListener('click', (event) => {
          // A new-tab or new-window click only opens the link.
          if (
            event.button !== 0 ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
          ) {
            return;
          }
          // No preventDefault: the browser still moves to the section and
          // updates the hash.
          clipboard.copy(link, sectionUrl(id), {
            done: Drupal.t('Section link copied'),
            failed: Drupal.t('Could not copy the section link'),
          });
        });
        heading.append(link);
      });
    },
  };
})(Drupal, once);
