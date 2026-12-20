/**
 * @file
 * APEX SaaS: a "Copy code" button after each code sample in the main content.
 *
 * Copying, the copied state and the announcement are the parent's one routine
 * (apex/js/apex-clipboard.js, library apex/clipboard): this file only finds
 * the samples, places the button and hands it the text. The button goes after
 * the `pre`, never inside it, and nothing around the sample is read or
 * changed, so the Paragraphs Bundles tabs that hold the samples keep working
 * as they do. Without JavaScript the sample is plain selectable text.
 *
 * A sample whose lines are wider than its box scrolls sideways; such a `pre`
 * gets tabindex="0" so a keyboard can scroll it. Its size is watched, because
 * a sample in a hidden tab has no size until the tab is opened.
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
   * The `pre` elements this file made focusable, so only those lose it again.
   *
   * @type {WeakSet<HTMLElement>}
   */
  const madeFocusable = new WeakSet();

  /**
   * Makes a scrolling sample reachable by keyboard, and undoes that when it
   * no longer scrolls. A tabindex the page set itself is never touched.
   *
   * @param {HTMLElement} pre
   *   The code sample.
   */
  const syncFocusable = (pre) => {
    const scrolls = pre.scrollWidth > pre.clientWidth;
    if (scrolls && !pre.hasAttribute('tabindex')) {
      pre.setAttribute('tabindex', '0');
      madeFocusable.add(pre);
    } else if (!scrolls && madeFocusable.has(pre)) {
      pre.removeAttribute('tabindex');
      madeFocusable.delete(pre);
    }
  };

  /**
   * One observer for every sample on the page; absent in browsers without
   * ResizeObserver, where the check runs once at attach.
   *
   * @type {ResizeObserver|null}
   */
  const observer =
    typeof ResizeObserver === 'function'
      ? new ResizeObserver((entries) => {
          entries.forEach((entry) => syncFocusable(entry.target));
        })
      : null;

  Drupal.behaviors.apexSaasCodeCopy = {
    attach(context) {
      const clipboard = Drupal.apex && Drupal.apex.clipboard;
      if (!clipboard) {
        return;
      }
      once('apex-code-copy', 'main pre', context).forEach((pre) => {
        const code = pre.querySelector(':scope > code');
        if (!code) {
          return;
        }
        const button = clipboard.createButton(Drupal.t('Copy code'));
        button.classList.add('apex-saas-code-copy');
        button.addEventListener('click', () => {
          // Read at click time, so the copy is what the sample shows now.
          clipboard.copy(button, code.textContent, {
            done: Drupal.t('Copied'),
            failed: Drupal.t('Could not copy the code'),
          });
        });
        pre.after(button);
        if (observer) {
          observer.observe(pre);
        } else {
          syncFocusable(pre);
        }
      });
    },
    detach(context, settings, trigger) {
      if (trigger !== 'unload' || !observer) {
        return;
      }
      once.filter('apex-code-copy', 'main pre', context).forEach((pre) => {
        observer.unobserve(pre);
      });
    },
  };
})(Drupal, once);
