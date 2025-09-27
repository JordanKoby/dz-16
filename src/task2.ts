if (confirm("Почати тестування?")) {
  /**
   * Клас TMoney — для роботи з грошовими сумами в доларах та гривнях.
   */
  class TMoney {
    private _dollars: number = 0;
    private _exchangeRate: number = 0;
    /**
     * Створює новий гаманець.
     * @param initialDollars Початкова сума в доларах (≥ 0).
     * @param initExchangeRate Початковий курс долара (> 0).
     */
    constructor(initialDollars: number, initExchangeRate: number) {
      this.Dollars = initialDollars;
      this.ExchangeRate = initExchangeRate;
    }
    /** Поточний курс долара (грн за 1 USD) */
    public get ExchangeRate(): number {
      return this._exchangeRate;
    }
    /**
     * Встановити новий курс долара.
     * @throws Помилка, якщо курс ≤ 0.
     */
    public set ExchangeRate(newRate: number) {
      if (newRate <= 0) {
        throw new Error("The course should be positive");
      }
      this._exchangeRate = newRate;
    }
    /** Поточна сума в доларах */
    public get Dollars(): number {
      return this._dollars;
    }
    /**
     * Встановити нову суму в доларах.
     * @throws Помилка, якщо сума < 0.
     */
    public set Dollars(newAmount: number) {
      if (newAmount < 0) {
        throw new Error("The amount cannot be negative");
      }
      this._dollars = newAmount;
    }
    /**
     * Додати суму в гривнях до балансу.
     * @param uah Сума в гривнях.
     */
    public addUAH(uah: number): void {
      this.Dollars += uah / this.ExchangeRate;
    }
    /**
     * Вилучити суму в гривнях з балансу.
     * @param uah Сума в гривнях.
     * @throws Помилка, якщо недостатньо коштів.
     */
    public removeUAH(uah: number): void {
      const dollarsToRemove = uah / this.ExchangeRate;
      if (dollarsToRemove > this.Dollars) {
        throw new Error("Insufficient money");
      }
      this.Dollars -= dollarsToRemove;
    }
    /**
     * Отримати еквівалент суми в гривнях.
     * @returns Сума в гривнях.
     */
    public getUAH(): number {
      return +(this.Dollars * this.ExchangeRate);
    }
    /**
     * Знайти курс долара, при якому сума в гривнях збільшиться на 100.
     * @returns Новий курс долара.
     */
    public rateForPlus100(): number {
      const currentUAH = this.Dollars * this.ExchangeRate;
      const targetUAH = currentUAH + 100;
      const newRate = targetUAH / this.Dollars;
      return +newRate;
    }
    /**
     * Отримати текстове представлення балансу.
     * @returns Рядок з інформацією про баланс.
     */
    public toString(): string {
      return `Баланс: ${this.Dollars.toFixed(2)} USD (${this.getUAH().toFixed(
        2
      )} грн за курсом ${this.ExchangeRate})`;
    }
  }
  try {
    const wallet = new TMoney(100, 40);
    document.write(`${wallet.toString()}<br>`);
    wallet.addUAH(1000);
    document.write(`${wallet.toString()}<br>`);
    wallet.removeUAH(2000);
    document.write(`${wallet.toString()}<br>`);
    const sumUAH = wallet.Dollars * wallet.ExchangeRate;
    document.write(
      `Курс долара, при якому ${sumUAH} збільшиться на 100: ${wallet
        .rateForPlus100()
        .toFixed(2)}<br>`
    );
  } catch (error: any) {
    console.log(error.message);
  }
}
