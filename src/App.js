import {printEnd, printStart} from "./view/outputView.js";
import {inputNumber, inputRestart} from "./view/inputView.js";
import {getRandomNumber} from "./utils/getRandomNumber.js";
import {compareNumber, result} from "./utils/compareNumber.js";
import {resetResult} from "./utils/resetResult.js";

class App {
  async play() {
    await printStart();
    while (true) {
      const computer = await getRandomNumber();
      await resetResult();

      while (result.strike !== 3) {
        await resetResult();
        const number = await inputNumber();
        await compareNumber(number, computer);
      }
      await printEnd();
      const restart = await inputRestart();
      if (restart === '2') break;
    }
  }
}

export default App;
