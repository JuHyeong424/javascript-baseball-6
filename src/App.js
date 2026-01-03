import {printStart} from "./view/outputView.js";
import {inputNumber, inputRestart} from "./view/inputView.js";
import {getRandomNumber} from "./utils/getRandomNumber.js";
import {compareNumber, result} from "./utils/compareNumber.js";
import {resetResult} from "./utils/resetResult.js";

class App {
  async play() {
    await printStart();
    while (true) {
      const computer = await getRandomNumber();

      while (result.strike !== 3) {
        await resetResult();
        const number = await inputNumber();
        await compareNumber(number, computer);
      }

      const restart = await inputRestart();
      if (restart === '2') break;
      await resetResult();
    }
  }
}

export default App;
