import {Console, Random} from "@woowacourse/mission-utils";

export async function getRandomNumber() {
  const computer = [];

  while (computer.length < 3) {
    const number = Random.pickNumberInRange(1, 9);

    if (!computer.includes(number)) {
      computer.push(number);
    }
  }
  Console.print(computer);
  return computer;
}
