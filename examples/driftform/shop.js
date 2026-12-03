const unitPrice = 84;
const quantityLimit = 99;
const storageKey = 'driftform-bag-v1';
const orderForm = document.getElementById('order-form');
const selectedGlaze = document.getElementById('selected-glaze');
const orderQuantity = document.getElementById('order-quantity');
const decreaseOrder = document.getElementById('order-decrease');
const increaseOrder = document.getElementById('order-increase');
const openBag = document.getElementById('open-bag');
const closeBag = document.getElementById('close-bag');
const bag = document.getElementById('bag-panel');
const bagItems = document.getElementById('bag-items');
const bagStatus = document.getElementById('bag-status');
const bagTotal = document.getElementById('bag-total');
const subtotal = document.getElementById('subtotal');
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const glazes = Array.from(orderForm.querySelectorAll('input[name="glaze"]'), input => input.value);
let orderCount = 1;
let bagEntries = readBag();
let previousFocus = null;

function readBag() {
  const entries = new Map();
  try {
    const savedBag = JSON.parse(localStorage.getItem(storageKey) || '{}');
    for (const glaze of glazes) {
      const count = savedBag?.[glaze];
      if (Number.isInteger(count) && count > 0 && count <= quantityLimit) entries.set(glaze, count);
    }
  } catch {
    // The current page can still carry an in-memory bag with storage blocked.
  }
  return entries;
}

function saveBag() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(bagEntries)));
  } catch {
    // A local file or a private session may disable storage.
  }
}

function makeStepperButton(glaze, delta, count) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = delta < 0 ? '−' : '+';
  button.setAttribute('aria-label', delta < 0 && count === 1 ? `Remove ${glaze}` : `${delta < 0 ? 'Decrease' : 'Increase'} ${glaze} quantity`);
  button.disabled = delta > 0 && count === quantityLimit;
  button.addEventListener('click', () => updateBagEntry(glaze, count + delta, delta));
  return button;
}

function makeBagItem(glaze, count) {
  const item = document.createElement('li');
  item.className = 'bag-item';
  item.dataset.glaze = glaze;
  const copy = document.createElement('div');
  const title = document.createElement('h3');
  title.textContent = 'Rill Pour-over Set';
  const variant = document.createElement('p');
  variant.textContent = glaze;

  const controls = document.createElement('div');
  controls.className = 'stepper';
  controls.setAttribute('role', 'group');
  controls.setAttribute('aria-label', `${glaze} quantity`);
  const quantity = document.createElement('output');
  quantity.setAttribute('aria-label', `${glaze} item count`);
  quantity.value = count;
  controls.append(makeStepperButton(glaze, -1, count), quantity, makeStepperButton(glaze, 1, count));
  copy.append(title, variant, controls);

  const linePrice = document.createElement('span');
  linePrice.className = 'bag-item-price';
  linePrice.textContent = currency.format(unitPrice * count);
  item.append(copy, linePrice);
  return item;
}

function renderBag() {
  const count = Array.from(bagEntries.values()).reduce((sum, value) => sum + value, 0);
  openBag.textContent = `Bag (${count})`;
  bagItems.replaceChildren(...Array.from(bagEntries, ([glaze, quantity]) => makeBagItem(glaze, quantity)));
  bagTotal.hidden = count === 0;
  subtotal.value = currency.format(unitPrice * count);
}

function updateBagEntry(glaze, count, delta) {
  if (count === 0) {
    bagEntries.delete(glaze);
  } else {
    bagEntries.set(glaze, count);
  }
  saveBag();
  renderBag();
  bagStatus.textContent = count ? `${glaze} quantity updated to ${count}.` : `${glaze} removed from your bag.`;
  const item = Array.from(bagItems.children).find(row => row.dataset.glaze === glaze);
  const buttons = item ? item.querySelectorAll('button') : [];
  const preferred = buttons[delta < 0 || count === quantityLimit ? 0 : 1];
  (preferred || bagItems.querySelector('button') || closeBag).focus();
}

function updateOrderCount(next) {
  orderCount = Math.max(1, Math.min(quantityLimit, next));
  orderQuantity.value = orderCount;
  decreaseOrder.disabled = orderCount === 1;
  increaseOrder.disabled = orderCount === quantityLimit;
}

function showBag(trigger, message) {
  previousFocus = trigger;
  renderBag();
  bagStatus.textContent = message || (bagEntries.size ? '' : 'Your bag is empty.');
  bag.showModal();
  closeBag.focus();
}

orderForm.addEventListener('change', event => {
  if (event.target.matches('input[name="glaze"]')) selectedGlaze.textContent = event.target.value;
});
decreaseOrder.addEventListener('click', () => updateOrderCount(orderCount - 1));
increaseOrder.addEventListener('click', () => updateOrderCount(orderCount + 1));
orderForm.addEventListener('submit', event => {
  event.preventDefault();
  const glaze = new FormData(orderForm).get('glaze');
  const previous = bagEntries.get(glaze) || 0;
  const added = Math.min(orderCount, quantityLimit - previous);
  bagEntries.set(glaze, previous + added);
  saveBag();
  const message = added ? `${added} × ${glaze} added to your bag.` : `Your bag already contains ${quantityLimit} × ${glaze}.`;
  showBag(event.submitter || document.getElementById('add-to-bag'), message);
});
openBag.addEventListener('click', () => showBag(openBag));
closeBag.addEventListener('click', () => bag.close());
document.getElementById('keep-shopping').addEventListener('click', () => bag.close());
bag.addEventListener('close', () => previousFocus?.focus());
renderBag();
