import {Console} from "@woowacourse/mission-utils";

export async function printStart() {
  Console.print('숫자 야구 게임을 시작합니다.');
}

export async function printEnd() {
  Console.print('3개의 숫자를 모두 맞히셨습니다! 게임 종료');
}
