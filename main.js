window.onload = function () {
    //1

    function calculator(number) {
        return Promise.resolve(number)
            .then(value => {
                return value + 10;
            })
            .then(value => {
                return value * 5;
            })
            .then(value => {
                return value - 10;
            })
            .catch(error => {
                console.log(error);
            })
    }
    calculator(5)
        .then(result => {
            console.log(result);
        })




    //2 
    function text(str) {
        return new Promise((resolve, reject) => {
            if (typeof str !== 'string') {
                reject('error');
                return
            }
            setTimeout(() => {
                resolve(str.toUpperCase());
            }, 2000);

        });
    }
    text('bob')
        .then(result => {
            console.log("Результат:", result);
        })
        .catch(error => {
            console.log("Ошибка:", error);
        });

//3;

function num(a, b) {
  return new Promise((resolve, reject) => {
    if (a > b) {
      resolve(`${a} : больше ${b}`);
    } else if (a < b) {
      resolve(`${b} : больше ${a}`);
    } else {
      reject("Числа равны");
    }
  });
}


num(4, 5)
  .then(result => {
    console.log("Результат:", result);
  })
  .catch(error => {
    console.log("Ошибка:", error);
  });
};

/* Задание 1.

Цепочка promise: Напишите цепочку promise,
где первый promise прибавляет число к входному параметру,
второй умножает его, а третий вычитает 10 из полученного числа.
Каждая операция должна выполняться в отдельном then.

Используйте catch для отлова ошибок.

Задание 2.

Преобразование текста: Создайте функцию,
которая принимает строку и возвращает promise.
Promise должен преобразовывать строку в верхний регистр
после задержки в 2 секунды.
Используйте setTimeout для создания задержки.
После завершения используйте then для вывода результата
и catch для обработки ошибок.

Задание 3.

Напишите функцию, которая принимает два числа в качестве аргументов
и возвращает promise.
Promise должен выполняться (resolve) с сообщением о том,
какое из чисел больше,
или отклоняться (reject), если числа равны,
с сообщением "Числа равны".
*/
