// ===============================
// 1. Основы JavaScript: товар, операторы и функции (ПР №15)
//    Объект product объявлен в js/data.js.
// ===============================

console.log('Файл main.js подключён');
console.table(product);

// --- Типы данных: строки, числа, логические значения и объект ---
console.group('Типы данных');
console.log('title:', product.title, '→', typeof product.title);             // string
console.log('price:', product.price, '→', typeof product.price);             // number
console.log('rating:', product.rating, '→', typeof product.rating);          // number
console.log('isAvailable:', product.isAvailable, '→', typeof product.isAvailable); // boolean
console.log('product →', typeof product);                                    // object
console.groupEnd();

// --- Арифметические операторы ---
console.group('Арифметические операторы');
const quantity = 2;
console.log('Сумма за 2 шт. (price * quantity):', product.price * quantity);
console.log('Цена + доставка 300 руб. (price + 300):', product.price + 300);
console.log('Размер скидки (price * discountPercent / 100):', product.price * product.discountPercent / 100);
console.log('Цена без 500 руб. (price - 500):', product.price - 500);
console.log('Остаток от деления stock на 2 (stock % 2, 1 — нечётное):', product.stock % 2);
console.groupEnd();

// --- Операторы сравнения ---
console.group('Операторы сравнения');
console.log('Дороже 5000 руб. (price > 5000):', product.price > 5000);
console.log('Цена ровно 8990 (price === 8990):', product.price === 8990);
console.log('Цена не равна 0 (price !== 0):', product.price !== 0);
console.log('Высокий рейтинг (rating >= 4.5):', product.rating >= 4.5);
console.log('Мало на складе (stock <= 3):', product.stock <= 3);
console.groupEnd();

// --- Логические операторы ---
console.group('Логические операторы');
const canBuy = product.isAvailable && product.stock > 0;
const isPromoted = product.rating >= 4.5 || product.isNew;
const isOldModel = !product.isNew;
console.log('Можно купить (isAvailable && stock > 0):', canBuy);
console.log('Показать в подборке (rating >= 4.5 || isNew):', isPromoted);
console.log('Не новинка (!isNew):', isOldModel);
console.groupEnd();

// --- Функции ---

// Форматирование цены: 8091.0 → "8 091 руб."
function formatPrice(price) {
  const roundedPrice = Math.round(price);
  return `${roundedPrice.toLocaleString('ru-RU')} руб.`;
}

// Размер скидки в рублях. Некорректный процент (меньше 0 или больше 100) не применяется.
function calculateDiscount(price, discountPercent) {
  const isValidPercent = discountPercent > 0 && discountPercent <= 100;

  if (!isValidPercent) {
    return 0;
  }

  return price * discountPercent / 100;
}

// Итоговая цена со скидкой. Формула скидки хранится в одном месте — calculateDiscount.
function calculateFinalPrice(price, discountPercent) {
  const discountValue = calculateDiscount(price, discountPercent);
  return price - discountValue;
}

// Статус товара по наличию и остатку на складе.
function getProductStatus(product) {
  if (!product.isAvailable || product.stock === 0) {
    return 'Нет в наличии';
  }

  if (product.stock <= 3) {
    return 'Осталось мало';
  }

  return 'В наличии';
}

// Краткое текстовое описание товара для карточки.
function createProductSummary(product) {
  const finalPrice = calculateFinalPrice(product.price, product.discountPercent);
  const status = getProductStatus(product);
  const hasDiscount = finalPrice < product.price;

  if (hasDiscount) {
    return `${product.title}: ${formatPrice(finalPrice)} вместо ${formatPrice(product.price)} `
      + `(скидка ${product.discountPercent}%). Статус: ${status}.`;
  }

  return `${product.title}: ${formatPrice(finalPrice)}. Статус: ${status}.`;
}

// --- Результат работы функций ---
console.group('Результат работы функций');
console.log('formatPrice(product.price):', formatPrice(product.price));
console.log('calculateDiscount(product.price, product.discountPercent):',
  calculateDiscount(product.price, product.discountPercent));
console.log('calculateFinalPrice(product.price, product.discountPercent):',
  calculateFinalPrice(product.price, product.discountPercent));
console.log('getProductStatus(product):', getProductStatus(product));
console.log('createProductSummary(product):', createProductSummary(product));

// Проверка граничных случаев
console.log('Скидка 0% →', formatPrice(calculateFinalPrice(1000, 0)));
console.log('Некорректная скидка 150% →', formatPrice(calculateFinalPrice(1000, 150)));
console.log('Товар закончился →', getProductStatus({ isAvailable: true, stock: 0 }));
console.log('Товара нет в наличии →', getProductStatus({ isAvailable: false, stock: 10 }));
console.log('Товара много →', getProductStatus({ isAvailable: true, stock: 25 }));
console.groupEnd();

// ===============================
// 2. Модальное окно и форма заявки
// ===============================

// Модальное окно есть только на главной странице.
// На странице order.html та же форма работает без диалога.
const orderDialog = document.getElementById('order-dialog');
const orderButtons = document.querySelectorAll('.product-card__button');
const closeDialogButton = document.getElementById('close-order-dialog');
const selectedProductInput = document.getElementById('selected-product');

// Открытие модального окна по кнопке «Заказать» в карточке товара.
if (orderDialog) {
  orderButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const productName = button.dataset.product;

      if (selectedProductInput) {
        selectedProductInput.value = productName;
      }

      orderDialog.showModal();
    });
  });
}

// Закрытие модального окна по кнопке «Закрыть».
if (closeDialogButton && orderDialog) {
  closeDialogButton.addEventListener('click', () => {
    orderDialog.close();
  });
}

// Форма заявки: используется и в модальном окне, и на странице order.html.
const orderForm = document.getElementById('order-form');
const successMessage = document.getElementById('success-message');

if (orderForm) {
  orderForm.addEventListener('submit', (event) => {
    // Отменяем стандартную отправку формы,
    // потому что backend пока не подключён.
    event.preventDefault();

    const formElements = Array.from(orderForm.elements);

    formElements.forEach((element) => {
      if (element.willValidate) {
        element.removeAttribute('aria-invalid');
      }
    });

    // Проверяем встроенные HTML-ограничения формы.
    if (!orderForm.checkValidity()) {
      formElements.forEach((element) => {
        if (element.willValidate && !element.checkValidity()) {
          element.setAttribute('aria-invalid', 'true');
        }
      });

      orderForm.reportValidity();
      return;
    }

    if (successMessage) {
      successMessage.hidden = false;
    }

    orderForm.reset();

    if (orderDialog) {
      orderDialog.close();
    }
  });
}
