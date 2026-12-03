# Практична робота №3. Playwright і Page Object Model

П’ять незалежних тестів навчального магазину Swag Labs. Селектори розміщено в `pages/`, сценарії та спільні фікстури — в `tests/`.

```sh
npm ci
npx playwright install chromium
npx playwright test
npx playwright test --repeat-each=3
npx playwright show-report
```

Щоб запускати тести у вже встановленому Chrome, задай змінну `PW_CHROME=1` перед командою Playwright. Сценарій оформлення працює лише із синтетичними даними в навчальному магазині.
