if (confirm("Почати тестування?")) {
  type Product = {
    name: string;
    quantity: number;
    price: number;
  };
  class Shop {
    private _stock: Product[];
    private _revenue: number;
    /**
     * Створює новий магазин із початковим складом.
     * @param initialStock Масив товарів, кожен з яких має name, quantity і price.
     */
    constructor(initialStock: Product[] = []) {
      this._stock = initialStock;
      this._revenue = 0;
    }
    /**
     * Повертає загальний дохід магазину.
     * @returns Рядок з сумою доходу.
     */
    get Revenue(): string {
      return `наторгував на ${this._revenue} грн.<br>`;
    }
    /**
     * Повертає опис поточного складу товарів.
     * @returns Рядок з переліком товарів, кількістю та ціною.
     */
    get Stock(): string {
      return this._stock
        .map((item) => `${item.name}: ${item.quantity} шт. (₴${item.price})`)
        .join(", ");
    }
    /**
     * Продає товар, якщо він є в наявності та в достатній кількості.
     * @param productName Назва товару.
     * @param productQuantity Кількість одиниць для продажу.
     * @throws Якщо товар не знайдено, закінчився або недостатня кількість.
     */
    sellingProduct(productName: string, productQuantity: number): void {
      const product = this._stock.find((p) => p.name === productName);
      if (!product) {
        throw new Error("The item is out of stock");
      }

      if (product.quantity < productQuantity) {
        throw new Error("Not enough quantity in stock");
      }
      product.quantity -= productQuantity;
      this._revenue += product.price * productQuantity;
      console.log(
        `Продано: ${productName} x${productQuantity}. Залишилось: ${product.quantity}`
      );
    }
    public toString(): string {
      const stockList = this._stock
        .map(
          (item) => `${item.name}: ${item.quantity} шт. по (${item.price}) грн.`
        )
        .join("<br>");
      return `Залишок на складі: <br>${stockList}<br>${this.Revenue}`;
    }
  }
  const shopProducts = new Shop([
    { name: "Хліб", quantity: 10, price: 20 },
    { name: "Молоко", quantity: 5, price: 30 },
    { name: "Банан", quantity: 20, price: 15 },
  ]);
  try {
    shopProducts.sellingProduct("Хліб", 5);
  } catch (error) {
    console.log(`Помилка: ${(error as Error).message}<br>`);
  }
  try {
    shopProducts.sellingProduct("Молоко", 5);
  } catch (error) {
    console.log(`Помилка: ${(error as Error).message}<br>`);
  }
  try {
    shopProducts.sellingProduct("Банан", 20);
  } catch (error) {
    console.log(`Помилка: ${(error as Error).message}<br>`);
  }
  try {
    shopProducts.sellingProduct("Сир", 2); // не існує
  } catch (error) {
    console.log(`Помилка: ${(error as Error).message}<br>`);
  }
  // Виводимо дохід після всіх продажів
  document.write(shopProducts.toString());
}
