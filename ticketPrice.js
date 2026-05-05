function calculateTicketPrice(basePrice, baggageWeight, serviceClass) {
  if (basePrice < 500) {
    throw new Error("Базовая стоимость не может быть меньше 500");
  }

  if (baggageWeight < 0) {
    throw new Error("Вес багажа не может быть отрицательным");
  }

  if (serviceClass !== "economy" && serviceClass !== "business") {
    throw new Error('Класс обслуживания должен быть "economy" или "business"');
  }

  let total = basePrice;

  if (baggageWeight > 20) {
    total += 1000;
  }

  if (serviceClass === "business") {
    total *= 1.5;
  }

  return total;
}

module.exports = { calculateTicketPrice };