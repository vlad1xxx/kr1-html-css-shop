// Данные интернет-магазина.
// Файл подключается раньше main.js, потому что main.js использует объект product.

// Объект товара: свойства разных типов данных.
const product = {
  id: 2,                          // number — уникальный идентификатор
  title: 'Смарт-часы TimeFit',    // string — название
  category: 'gadgets',            // string — категория
  price: 8990,                    // number — цена без скидки, руб.
  discountPercent: 10,            // number — скидка в процентах
  rating: 4.7,                    // number — рейтинг (дробное число)
  stock: 3,                       // number — остаток на складе, шт.
  isAvailable: true,              // boolean — есть ли товар в наличии
  isNew: false,                   // boolean — новинка или нет
};
