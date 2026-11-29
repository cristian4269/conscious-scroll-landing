'use strict';

// Session demo, plan dialog and optional feedback link. Nothing is sent anywhere, and nothing is stored.

const form = document.querySelector('#session-form');
const preview = document.querySelector('#preview-content');
const status = document.querySelector('#demo-status');
const initialPreview = preview.innerHTML;
let session = null;

function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', `#${name}`);
  svg.append(use);
  return svg;
}

function addText(tag, text, className = '') {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  preview.append(element);
  return element;
}

function previewFrame(eyebrow, heading, body, symbol = 'pause') {
  preview.replaceChildren();
  const mark = document.createElement('span');
  mark.className = 'preview-symbol';
  mark.setAttribute('aria-hidden', 'true');
  mark.append(icon(symbol));
  preview.append(mark);
  addText('p', eyebrow, 'preview-eyebrow');
  const title = addText('h2', heading);
  title.tabIndex = -1;
  addText('p', body);
  return title;
}

function addButton(text, handler, className = 'button') {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = text;
  button.addEventListener('click', handler);
  preview.append(button);
  return button;
}

function announceAndFocus(message, heading) {
  // Clear first and announce shortly after, so the live region is read once and not alongside the focus move.
  status.textContent = '';
  setTimeout(() => { status.textContent = message; }, 150);
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: 'nearest', behavior: 'auto' });
}

function resetPreview() {
  preview.innerHTML = initialPreview;
  session = null;
  status.textContent = 'Preview reset. You can plan another example break.';
  document.querySelector('#purpose').focus();
}

function showReminder() {
  const title = previewFrame(
    'Your planned break is complete',
    'Ready for your next chapter?',
    `You planned ${session.duration} minutes to ${session.purpose.toLowerCase()}. Next up: ${session.activity}.`
  );
  addButton(`Return to ${session.activity}`, finishPreview);
  addButton('Choose 5 more minutes', confirmExtension, 'reminder-link');
  addButton('Plan a different break', resetPreview, 'reminder-link');
  announceAndFocus('Stopping reminder preview ready. Choose whether to return to your activity or deliberately extend your break.', title);
}

function confirmExtension() {
  const title = previewFrame(
    'A moment to choose',
    'A little more time?',
    `Your next activity is still ${session.activity}. Would you deliberately add another 5 minutes to this break?`,
    'clock'
  );
  addButton('Confirm a 5-minute extension', () => {
    const confirmation = previewFrame(
      'Extension preview',
      'Five more minutes. On purpose.',
      `In the proposed app, your next reminder would arrive after the extra time. Your plan to return to ${session.activity} stays in view.`,
      'clock'
    );
    addButton('Preview the next reminder', showReminder);
    addButton('Plan a different break', resetPreview, 'reminder-link');
    announceAndFocus('Extension confirmed in the preview. No real timer has started.', confirmation);
  });
  addButton('Keep my original plan', showReminder, 'reminder-link');
  announceAndFocus('Choose whether to confirm the extension or keep your original plan.', title);
}

function finishPreview() {
  const title = previewFrame(
    'Your next chapter',
    'Back to what matters.',
    `You chose ${session.activity}. In the proposed app, this is where you would return to that activity.`,
    'check'
  );
  addButton('Plan another example break', resetPreview);
  const feedbackLink = document.createElement('a');
  feedbackLink.href = '#feedback';
  feedbackLink.className = 'preview-feedback-link';
  feedbackLink.textContent = 'Would you try this? Share your view';
  preview.append(feedbackLink);
  announceAndFocus('Session example complete. No other apps were opened or restricted.', title);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const activityInput = document.querySelector('#next-activity');
  const activity = activityInput.value.trim();
  if (!activity) {
    activityInput.setCustomValidity('Add an activity you would like to return to.');
    activityInput.reportValidity();
    return;
  }
  activityInput.setCustomValidity('');
  const data = new FormData(form);
  session = { purpose: String(data.get('purpose')), duration: String(data.get('duration')), activity };
  showReminder();
});

document.querySelector('#next-activity').addEventListener('input', (event) => event.target.setCustomValidity(''));

// Plan dialog
const dialog = document.querySelector('#plan-dialog');
const dialogTitle = document.querySelector('#plan-dialog-title');
const dialogDescription = document.querySelector('#plan-dialog-description');
const planDescriptions = {
  Free: 'The proposed free core includes session planning, stopping reminders, scheduled restrictions (proposed and not yet tested) and one saved routine. Its purpose is to make the basic experience accessible.',
  Premium: 'The proposed Premium plan adds additional saved routines and personal break planning to the free core. Its price has not been set; the team is exploring whether these extras provide enough value.'
};

document.querySelectorAll('[data-plan]').forEach((button) => {
  button.addEventListener('click', () => {
    const plan = button.dataset.plan;
    dialogTitle.textContent = `Explore the ${plan} concept`;
    dialogDescription.textContent = planDescriptions[plan];
    dialog.showModal();
  });
});

document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
document.querySelector('#dialog-demo-link').addEventListener('click', () => {
  dialog.close();
  document.querySelector('#purpose').focus({ preventScroll: true });
});

dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});

document.querySelectorAll('a[href="#funding"]').forEach((link) => {
  link.addEventListener('click', () => { document.querySelector('#funding').open = true; });
});

// Feedback: show the button only when a feedback form link (https) has been configured in js/config.js.
// Without one, the page keeps its plain "cannot send answers" message, so it never claims to collect responses.
const feedbackUrl = (window.CS_CONFIG && window.CS_CONFIG.feedbackFormUrl) || '';
if (/^https:\/\//i.test(feedbackUrl)) {
  document.querySelector('#feedback-link').href = feedbackUrl;
  document.querySelector('#feedback-live').hidden = false;
  document.querySelector('#feedback-fallback').hidden = true;
}
