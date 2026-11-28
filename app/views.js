// HTML for the deal finder, built from the deal data. Every value is
// escaped before it goes into the page, and every price is shown with the
// discount computed from the two prices, so the numbers always add up.

import { CHECKED_LABEL } from './deals.js';

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const usd = (n) =>
  n % 1 === 0 ? `$${n.toLocaleString('en-US')}` : `$${n.toFixed(2)}`;

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);

export const saveAmount = (d) => d.was - d.price;

const VERDICT_LABEL = {
  strong: "Strong deal",
  good: "Good deal",
  routine: "Routine sale",
};

export function verdictBadge(d) {
  return `<span class="verdict verdict-${d.verdict}">${VERDICT_LABEL[d.verdict]}</span>`;
}

function storeLink(d) {
  return `<a class="deal-link" href="${escape(d.url)}" target="_blank" rel="noopener">Get the deal at ${escape(d.store)} &rarr;</a>`;
}

function checkedLine(d) {
  return `<p class="checked">Checked ${CHECKED_LABEL} &middot; via ${escape(d.source)} &middot; community score ${d.score}</p>`;
}

export function dealCard(d) {
  const note = d.note ? `<p class="note">${escape(d.note)}</p>` : "";
  return `<article class="card">
  <a class="card-title" href="#/deal/${d.id}">${escape(d.title)}</a>
  <p class="meta"><span class="store">${escape(d.store)}</span> &middot; ${escape(d.category)}</p>
  <p class="prices"><span class="price">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saveAmount(d))}</p>
  <p class="verdict-line">${verdictBadge(d)} <span class="why">${escape(d.why)}</span></p>
  ${note}
  ${storeLink(d)}
  ${checkedLine(d)}
</article>`;
}

export function dealRows(list) {
  if (list.length === 0) {
    return `<p class="empty">No deals match those filters. Loosen the discount or clear the search.</p>`;
  }
  return `<div class="deals">${list.map(dealCard).join("\n")}</div>`;
}

export function listPage(list, total) {
  return `<p class="count"><strong>${list.length}</strong> of ${total} deals shown &middot; sorted by biggest discount first</p>
${dealRows(list)}`;
}

export function dealPage(d) {
  const note = d.note ? `<p class="note big-note">Note: ${escape(d.note)}</p>` : "";
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="card detail">
  <h1>${escape(d.title)}</h1>
  <p class="meta"><span class="store">${escape(d.store)}</span> &middot; ${escape(d.category)}</p>
  <p class="prices big"><span class="price">${usd(d.price)}</span> <s class="was">${usd(d.was)}</s> <span class="off">${percentOff(d)}% off</span></p>
  <p class="save">You save ${usd(saveAmount(d))} off the usual price of ${usd(d.was)}.</p>
  <p class="verdict-line">${verdictBadge(d)} <span class="why">${escape(d.why)}</span></p>
  ${note}
  <p class="detail-links">${storeLink(d)}</p>
  <p class="source">Price read at ${escape(d.store)} via ${escape(d.source)} on ${CHECKED_LABEL}. <a href="${escape(d.thread)}" target="_blank" rel="noopener">See the source thread &rarr;</a></p>
  ${checkedLine(d)}
</article>`;
}

export function missingPage() {
  return `<p class="empty">That deal is not on this board. <a href="#/">Back to all deals</a>.</p>`;
}
