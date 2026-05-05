const { calculateTicketPrice } = require("./ticketPrice");

describe("Стоимость авиабилета", () => {


  // ПОЗИТИВНЫЕ СЦЕНАРИИ


  test("эконом без перевеса", () => {
    expect(calculateTicketPrice(1000, 10, "economy")).toBe(1000);
  });

  test("эконом с перевесом", () => {
    expect(calculateTicketPrice(1000, 25, "economy")).toBe(2000);
  });

  test("бизнес без перевеса", () => {
    expect(calculateTicketPrice(1000, 10, "business")).toBe(1500);
  });

  test("бизнес с перевесом", () => {
    expect(calculateTicketPrice(1000, 25, "business")).toBe(3000);
  });

  test("минимальная базовая стоимость (500)", () => {
    expect(calculateTicketPrice(500, 0, "economy")).toBe(500);
  });


  test("ровно 20 кг багажа — без доплаты", () => {
    expect(calculateTicketPrice(1000, 20, "economy")).toBe(1000);
  });

  test("бизнес + 20 кг (без доплаты)", () => {
    expect(calculateTicketPrice(1000, 20, "business")).toBe(1500);
  });

  test("эконом с очень большим перевесом", () => {
    expect(calculateTicketPrice(1000, 100, "economy")).toBe(2000);
  });

  test("бизнес с очень большим перевесом", () => {
    expect(calculateTicketPrice(1000, 100, "business")).toBe(3000);
  });

  test("проверка дробного багажа (19.5 кг — без доплаты)", () => {
    expect(calculateTicketPrice(1000, 19.5, "economy")).toBe(1000);
  });


  // ГРАНИЧНЫЕ СЛУЧАИ
 

  test("бизнес с базовой ценой 500 и перевесом", () => {
    expect(calculateTicketPrice(500, 25, "business")).toBe(2250);
  });

  test("эконом с базовой ценой 500 и перевесом", () => {
    expect(calculateTicketPrice(500, 25, "economy")).toBe(1500);
  });


  // НЕГАТИВНЫЕ СЦЕНАРИИ


  test("ошибка: базовая цена меньше 500", () => {
    expect(() =>
      calculateTicketPrice(400, 10, "economy")
    ).toThrow("Базовая стоимость не может быть меньше 500");
  });

  test("ошибка: базовая цена = 0", () => {
    expect(() =>
      calculateTicketPrice(0, 10, "economy")
    ).toThrow("Базовая стоимость не может быть меньше 500");
  });

  test("ошибка: отрицательный багаж", () => {
    expect(() =>
      calculateTicketPrice(1000, -1, "economy")
    ).toThrow("Вес багажа не может быть отрицательным");
  });

  test("ошибка: отрицательный багаж (большой минус)", () => {
    expect(() =>
      calculateTicketPrice(1000, -50, "business")
    ).toThrow("Вес багажа не может быть отрицательным");
  });

  test("ошибка: некорректный класс (vip)", () => {
    expect(() =>
      calculateTicketPrice(1000, 10, "vip")
    ).toThrow('Класс обслуживания должен быть "economy" или "business"');
  });

  test("ошибка: пустая строка класса", () => {
    expect(() =>
      calculateTicketPrice(1000, 10, "")
    ).toThrow('Класс обслуживания должен быть "economy" или "business"');
  });

  test("ошибка: undefined класс", () => {
    expect(() =>
      calculateTicketPrice(1000, 10, undefined)
    ).toThrow('Класс обслуживания должен быть "economy" или "business"');
  });

});