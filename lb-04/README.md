# Лабораторна робота №4. Apache JMeter

План `lab4_performance_test.jmx` читає `data.csv` з тієї самої папки.
Запуск без додаткових параметрів робить один цикл із двох запитів до JSONPlaceholder.

```sh
jmeter -n -t lab4_performance_test.jmx -l smoke.jtl
```

Для порівняння навантаження запустіть локальний тестовий API в окремому терміналі.

```sh
python local_api.py
```

Запуски записують результати в окремі JTL-файли. Для повторного запуску виберіть нові імена вихідних файлів.

```sh
jmeter -n -t lab4_performance_test.jmx -Jhost=127.0.0.1 -Jprotocol=http -Jport=18765 -Jusers=10 -Jramp=10 -Jduration=60 -Jloops=-1 -l local-10.jtl
jmeter -n -t lab4_performance_test.jmx -Jhost=127.0.0.1 -Jprotocol=http -Jport=18765 -Jusers=25 -Jramp=10 -Jduration=60 -Jloops=-1 -l local-25.jtl
jmeter -n -t lab4_performance_test.jmx -Jhost=127.0.0.1 -Jprotocol=http -Jport=18765 -Jusers=50 -Jramp=20 -Jduration=60 -Jloops=-1 -l local-50.jtl
```
