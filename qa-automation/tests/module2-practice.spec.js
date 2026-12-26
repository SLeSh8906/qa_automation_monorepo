import { test } from '@playwright/test';

const loginEmails = [
  'user@example.com',
  'admin@gmail.com',
  'userexample.com',
  'user@',
  ''
];

test('тестові дані для перевірки логіну', async () => {
  // Копіюю масив, щоб не змінити адреси для іншого тесту
  const testEmails = loginEmails.slice();

  console.log('До push:', testEmails);
  testEmails.push('another@example.com');
  console.log('Після push:', testEmails);

  // Тут let, бо будемо збільшувати лічильник
  let checksPassed = 0;
  console.log('Перевірено адрес:', checksPassed);
});

test('перевірка кількості знайдених рецептів', async () => {
  const recipesFoundText = '12';
  const recipesFound = Number(recipesFoundText);

  if (recipesFound === 0) {
    console.log('Рецептів не знайдено');
  } else if (recipesFound === 12) {
    console.log('Знайшли 12 рецептів, як і очікували');
  } else {
    console.log('Очікували 12, а знайшли', recipesFound);
  }

  const recipeAuthor = null;
  console.log(recipeAuthor || 'Автор невідомий');
});

test('перебір email через continue і break', async () => {
  const testEmails = loginEmails.slice();
  testEmails.push('another@example.com', 'last@example.com');

  let checksPassed = 0;

  for (const email of testEmails) {
    if (email === '') {
      console.log('Порожню адресу пропускаємо');
      continue;
    }

    checksPassed++;
    console.log('Перевіряємо', email);

    if (email === 'another@example.com') {
      console.log('Знайшли потрібний email');
      break;
    }
  }

  console.log('Перевірено адрес:', checksPassed);
});

test('зменшення часу приготування через цикли', async () => {
  let cookingTime = 90;

  while (cookingTime >= 30) {
    cookingTime -= 10;
    console.log('while:', cookingTime);
  }

  cookingTime = 90;

  // Якщо на старті менше 30 хвилин, while пропустить цикл, а do...while виконається раз.
  do {
    cookingTime -= 10;
    console.log('do...while:', cookingTime);
  } while (cookingTime >= 30);
});
