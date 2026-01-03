import {Console} from "@woowacourse/mission-utils";

export const result = { strike: 0, ball: 0 };

export async function compareNumber(number, computer) {
  const numberArray = number.split('').map(Number);

  if (numberArray.length !== 3) {
    throw new Error('[ERROR]숫자 3개를 입력해야 합니다.');
  }

  if (numberArray.some(value => !Number.isInteger(value))) {
    throw new Error('[ERROR]0~9사이 숫자를 입력해야 합니다.');
  }

  if (!numberArray.every(value => value >= 1 && value <= 9)) {
    throw new Error('[ERROR]0~9사이 숫자를 입력해야 합니다.')
  }

  for (let i = 0; i < 3; i++) {
    if (numberArray[i] !== computer[i] && computer.includes(numberArray[i])) {
      result.ball += 1;
    }
    if (numberArray[i] === computer[i]) {
      result.strike += 1;
    }
  }

  if (result.ball > 0 && result.strike > 0) {
    Console.print(`${result.ball}볼 ${result.strike}스트라이크`);
  } else if (result.ball > 0 && result.strike === 0) {
    Console.print(`${result.ball}볼`);
  } else if (result.ball === 0 && result.strike > 0) {
    Console.print(`${result.strike}스트라이크`);
  } else {
    Console.print(`낫싱`);
  }
}
