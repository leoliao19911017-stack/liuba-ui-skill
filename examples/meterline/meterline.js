'use strict';

const loadProfile = [21, 20, 19, 22, 25, 29, 35, 43, 54, 61, 64, 70, 64, 70, 75, 79, 86.4, 80, 75, 63, 52, 44, 35, 28, 22];
const whole = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 });
const decimal = new Intl.NumberFormat('en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const weekdays = ['Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed'];
const ranges = {
  today: { days: 1, interval: 0.25, description: '15-minute readings' },
  week: { days: 7, interval: 1, description: 'Hourly readings' },
  month: { days: 30, interval: 6, description: '6-hour readings' },
};

const eventData = [
  { id: 'peak', name: 'Peak demand exceeded', zone: 'Main building', age: 0, time: 'Today, 16:07', status: 'open' },
  { id: 'link', name: 'Meter connection interrupted', zone: 'Plant room', age: 0, time: 'Today, 11:24', status: 'open' },
  { id: 'load', name: 'Scheduled load reduction', zone: 'East wing', age: 0, time: 'Today, 06:00', status: 'acknowledged' },
  { id: 'return', name: 'Submeter readings resumed', zone: 'West wing', age: 2, time: 'Mon, 08:18', status: 'acknowledged' },
  { id: 'drift', name: 'After-hours load reviewed', zone: 'Main building', age: 10, time: '10 days ago', status: 'acknowledged' },
];

const rangeControls = Array.from(document.querySelectorAll('[data-range]'));
const filterControls = Array.from(document.querySelectorAll('[data-filter]'));
const eventRows = document.querySelector('#event-rows');
const emptyEvents = document.querySelector('#empty-events');
const confirmation = document.querySelector('#confirmation');
const chart = document.querySelector('#chart');
const plot = document.querySelector('#demand-plot');
const readout = document.querySelector('#chart-readout');
const cursor = document.querySelector('#chart-cursor');
const grid = document.querySelector('#chart-grid');
const threshold = document.querySelector('#chart-threshold');

let rangeKey = 'today';
let filter = 'all';
let values = [];
let pointIndex = null;
let plotWidth = 0;
let bounds;

function readingAt(hour) {
  const start = Math.floor(hour);
  const fraction = hour - start;
  return loadProfile[start] + (loadProfile[start + 1] - loadProfile[start]) * fraction;
}

function readings(key) {
  const { days, interval } = ranges[key];
  if (key === 'today') {
    const samples = Array.from({ length: 96 }, (_, index) =>
      Math.min(86.4, readingAt(index / 4) + Math.sin(index * 1.63) * 1.55)
    );
    samples[64] = 86.4;
    const average = samples.reduce((sum, value) => sum + value, 0) / samples.length;
    const scale = (86.4 - 52) / (86.4 - average);
    return samples.map(value => 86.4 - (86.4 - value) * scale);
  }
  const count = (days * 24) / interval;
  return Array.from({ length: count }, (_, index) => {
    const elapsed = index * interval;
    const day = Math.floor(elapsed / 24);
    const hour = elapsed % 24;
    const weekend = (day + 4) % 7 >= 5;
    // Average quarter-hour samples over the plotted interval.
    const profile = Array.from({ length: interval * 4 }, (_, sample) => readingAt(hour + sample / 4));
    const mean = profile.reduce((sum, value) => sum + value, 0) / profile.length;
    return mean * (weekend ? 0.65 : 1 + Math.sin(day * 1.17) * 0.13) + Math.cos(index * 1.31) * 1.8;
  });
}

function setMetric(id, number, unit) {
  const element = document.getElementById(id);
  element.textContent = number;
  const suffix = document.createElement('span');
  suffix.className = 'metric-unit';
  suffix.textContent = ' ' + unit;
  element.append(suffix);
}

function eventsInRange() {
  return eventData.filter(event => event.age < ranges[rangeKey].days);
}

function renderMetrics() {
  const total = values.reduce((sum, value) => sum + value, 0) * ranges[rangeKey].interval;
  setMetric('metric-energy', whole.format(total), 'kWh');
  setMetric('metric-peak', decimal.format(Math.max(...values)), 'kW');
  document.querySelector('#metric-alerts').textContent =
    eventsInRange().filter(event => event.status === 'open').length;
}

function cell(className, text) {
  const element = document.createElement('td');
  element.setAttribute('role', 'cell');
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function renderEvents() {
  const visible = eventsInRange().filter(event => filter === 'all' || event.status === filter);
  eventRows.replaceChildren();
  for (const event of visible) {
    const row = document.createElement('tr');
    row.id = 'event-' + event.id;
    row.dataset.status = event.status;
    row.setAttribute('role', 'row');
    row.tabIndex = -1;

    const status = document.createElement('span');
    status.className = 'event-status';
    status.textContent = event.status === 'open' ? 'Open' : 'Acknowledged';

    const state = cell();
    state.append(status);
    const action = cell();
    if (event.status === 'open') {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'acknowledge';
      button.textContent = 'Acknowledge';
      button.setAttribute('aria-label', 'Acknowledge ' + event.name);
      button.addEventListener('click', () => acknowledge(event));
      action.append(button);
    }
    row.append(cell('event-name', event.name), cell('', event.zone), cell('', event.time), state, action);
    eventRows.append(row);
  }
  emptyEvents.hidden = visible.length > 0;
  if (!emptyEvents.hidden) {
    emptyEvents.textContent = filter === 'open'
      ? 'No open alerts for this range.'
      : 'No ' + (filter === 'acknowledged' ? 'acknowledged ' : '') + 'events for this range.';
  }
}

function acknowledge(event) {
  event.status = 'acknowledged';
  renderMetrics();
  renderEvents();
  confirmation.textContent = event.name + ' acknowledged.';
  const sameRow = document.getElementById('event-' + event.id);
  const next = sameRow || eventRows.querySelector('button') || filterControls.find(button => button.dataset.filter === filter);
  next.focus();
}

function svgElement(name, attributes, content) {
  const element = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  if (content !== undefined) element.textContent = content;
  return element;
}

function xAt(fraction) {
  return bounds.left + fraction * (bounds.right - bounds.left);
}

function yAt(value) {
  return bounds.bottom - value / 100 * (bounds.bottom - bounds.top);
}

function timeLabel(hours) {
  return String(Math.floor(hours)).padStart(2, '0') + ':' + String((hours % 1) * 60).padStart(2, '0');
}

function axisStops(compact) {
  if (rangeKey === 'today') {
    const count = compact ? 4 : 12;
    return Array.from({ length: count + 1 }, (_, index) => ({
      fraction: index / count,
      label: timeLabel(index * 24 / count),
    }));
  }
  if (rangeKey === 'week') {
    return weekdays.map((label, index) => ({ fraction: index / 7, label }))
      .filter((_, index) => !compact || index % 2 === 0);
  }
  return [0, 5, 10, 15, 20, 25, 30]
    .filter((_, index) => !compact || index % 2 === 0)
    .map(day => ({ fraction: day / 30, label: 'Day ' + (day === 30 ? 30 : day + 1) }));
}

function renderChart() {
  if (!values.length) return;
  const { width, height } = chart.getBoundingClientRect();
  if (!width || !height) return;
  plotWidth = width;
  const compact = width <= 600;
  bounds = { left: compact ? 28 : 38, right: width - (compact ? 19 : 2), top: 10, bottom: height - 28 };
  plot.setAttribute('viewBox', '0 0 ' + width + ' ' + height);
  document.querySelector('#chart-title').textContent =
    'Power demand, ' + ranges[rangeKey].description.toLowerCase() + ', peak ' + decimal.format(Math.max(...values)) +
    ' kilowatts, threshold 80 kilowatts.';
  grid.replaceChildren();
  const step = compact ? 20 : 10;
  for (let value = 0; value <= 100; value += step) {
    const y = yAt(value);
    grid.append(
      svgElement('line', { x1: bounds.left, x2: bounds.right, y1: y, y2: y, class: value === 0 ? 'axis' : '' }),
      svgElement('text', { x: bounds.left - 10, y: y + 4, 'text-anchor': 'end' }, value)
    );
  }
  grid.append(svgElement('line', { x1: bounds.left, x2: bounds.left, y1: bounds.top, y2: bounds.bottom, class: 'axis' }));
  for (const stop of axisStops(compact)) {
    const x = xAt(stop.fraction);
    grid.append(
      svgElement('line', { x1: x, x2: x, y1: bounds.top, y2: bounds.bottom + 5 }),
      svgElement('text', {
        x, y: bounds.bottom + 21,
        'text-anchor': stop.fraction === 1 ? 'end' : 'middle',
      }, stop.label)
    );
  }

  const points = values.map((value, index) => xAt(index / values.length).toFixed(1) + ',' + yAt(value).toFixed(1));
  points.push(bounds.right.toFixed(1) + ',' + yAt(values.at(-1)).toFixed(1));
  const line = 'M' + points.join('L');
  document.querySelector('#demand-line').setAttribute('d', line);
  document.querySelector('#demand-area').setAttribute('d', line + 'L' + bounds.right + ',' + bounds.bottom +
    'L' + bounds.left + ',' + bounds.bottom + 'Z');
  const limit = yAt(80);
  threshold.replaceChildren(
    svgElement('line', { x1: bounds.left, x2: bounds.right, y1: limit, y2: limit }),
    svgElement('text', { x: bounds.right - 2, y: limit - 8, 'text-anchor': 'end' }, '80 kW threshold')
  );
  if (pointIndex !== null) showReading(pointIndex);
}

function showReading(index) {
  if (!bounds) return;
  pointIndex = Math.min(values.length - 1, Math.max(0, index));
  const x = xAt(pointIndex / values.length);
  const y = yAt(values[pointIndex]);
  const cursorLine = document.querySelector('#cursor-line');
  cursorLine.setAttribute('x1', x);
  cursorLine.setAttribute('x2', x);
  cursorLine.setAttribute('y1', bounds.top);
  cursorLine.setAttribute('y2', bounds.bottom);
  document.querySelector('#cursor-dot').setAttribute('cx', x);
  document.querySelector('#cursor-dot').setAttribute('cy', y);
  cursor.setAttribute('opacity', '1');

  const elapsedHours = pointIndex * ranges[rangeKey].interval;
  const day = Math.floor(elapsedHours / 24);
  const time = timeLabel(elapsedHours % 24);
  const when = rangeKey === 'today' ? time : (rangeKey === 'week' ? weekdays[day] : 'Day ' + (day + 1)) + ' ' + time;
  readout.textContent = when + ' · ' + decimal.format(values[pointIndex]) + ' kW';
  readout.hidden = false;
  readout.style.setProperty('--cursor-left', Math.min(plotWidth - 89, Math.max(89, x)) + 'px');
}

function hideReading() {
  pointIndex = null;
  cursor.setAttribute('opacity', '0');
  readout.hidden = true;
}

chart.addEventListener('pointermove', event => {
  if (!bounds || event.pointerType === 'touch') return;
  const x = event.clientX - chart.getBoundingClientRect().left;
  showReading(Math.floor((x - bounds.left) * values.length / (bounds.right - bounds.left)));
});
chart.addEventListener('pointerleave', () => {
  if (document.activeElement !== chart) hideReading();
});
chart.addEventListener('focus', () => showReading(pointIndex ?? 0));
chart.addEventListener('blur', hideReading);
chart.addEventListener('keydown', event => {
  const index = pointIndex ?? 0;
  const moves = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: values.length - 1 };
  if (!Object.hasOwn(moves, event.key)) return;
  event.preventDefault();
  showReading(moves[event.key]);
});

function changeRange(key) {
  rangeKey = key;
  rangeControls.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.range === key)));
  values = readings(key);
  document.querySelector('#resolution').textContent = ranges[key].description + ' · kW';
  hideReading();
  renderMetrics();
  renderChart();
  renderEvents();
}

rangeControls.forEach(button => button.addEventListener('click', () => changeRange(button.dataset.range)));
filterControls.forEach(button => button.addEventListener('click', () => {
  filter = button.dataset.filter;
  filterControls.forEach(control => control.setAttribute('aria-pressed', String(control === button)));
  renderEvents();
}));
new ResizeObserver(renderChart).observe(chart);
changeRange('today');
