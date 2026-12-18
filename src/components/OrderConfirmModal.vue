<script setup>
const emit = defineEmits(['closeModal'])
</script>

<template>
  <div class="modalOverlay">
    <section class="modalCard">
      <header class="modalHeader">
        <h2>Подтверждение заказа</h2>
        <button class="closeBtn" v-on:click="$emit('closeModal')">X</button>
      </header>

      <div class="order">
        <p>
          <span>Номер заказа: 213</span>
        </p>
      </div>

      <div class="orderItemsSection">
        <h3>Заказ:</h3>
        <ul class="orderItemsList">
          <li class="orderItemRow">
            <span class="itemName">Pepperoni Pizza × 1 шт.</span>
            <span class="itemPrice">649 р.</span>
          </li>
          <li class="orderItemRow">
            <span class="itemName">Double Cheeseburger × 2 шт.</span>
            <span class="itemPrice">400 р.</span>
          </li>
          <li class="orderItemRow">
            <span class="itemName">Berry Lemonade × 3 шт.</span>
            <span class="itemPrice">270 р.</span>
          </li>
        </ul>
      </div>

      <div class="orderTotalRow">
        <span>к оплате:</span>
        <strong>1121.15 р.</strong>
      </div>

      <footer class="modalFooter">
        <button class="primaryBtn">Подтвердить заказ</button>
      </footer>
    </section>
  </div>
</template>

<style scoped>
.modalOverlay {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  padding: 16px;
}

.modalCard {
  box-sizing: border-box;
  width: 100%;
  max-width: 460px;
  background-color: white;
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.modalHeader {
  display: flex;
  justify-content: space-between;
  align-items: center;

  h2 {
    margin: 0;
    font-size: 22px;
    color: rgb(24, 104, 24);
  }
}

.closeBtn {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 8px;
  background-color: rgb(245, 245, 245);
  color: rgb(90, 90, 90);
  font-size: 16px;
  cursor: pointer;
}


.order {
  background-color: rgb(246, 248, 246);
  border-radius: 12px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  p {
    width: 100%;
    margin: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 15px;
  }
}

.modalOrderStatus {
  padding: 5px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  color: rgb(24, 104, 24);
}

.orderItemsSection {
  h3 {
    margin: 0 0 10px 0;
    font-size: 16px;
    color: rgb(70, 70, 70);
  }
}

.orderItemsList {
  list-style: none;
  max-height: 200px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.orderItemRow {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  padding-bottom: 6px;
  border-bottom: 1px solid rgb(240, 240, 240);
}

.itemName {
  color: rgb(40, 40, 40);
}

.itemPrice {
  font-weight: 600;
  flex-shrink: 0;
  margin-left: 12px;
}

.orderTotalRow {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 8px;
  border-top: 2px solid rgb(235, 235, 235);
  font-size: 18px;

  strong {
    color: forestgreen;
    font-size: 20px;
  }
}

.modalFooter {
  display: flex;
  justify-content: center;
  margin-top: 4px;
}

.primaryBtn {
  width: 100%;
  height: 44px;
  border: none;
  border-radius: 12px;
  background-color: rgb(24, 104, 24);
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.primaryBtn:hover {
  background-color: forestgreen;
}
</style>