import {Console} from "@woowacourse/mission-utils";

export async function inputNumber() {
  return Console.readLineAsync('숫자를 입력해주세요 : ');
}

export async function inputRestart() {
  return Console.readLineAsync('게임을 새로 시작하려면 1, 종료하려면 2를 입력하세요.\n');
}