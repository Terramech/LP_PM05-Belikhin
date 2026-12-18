<script setup></script>
<template>
    <section class="order">
        <p class="deliveryOrderId">Заказ #1041</p>
        <p class="deliveryOrderStatus">Назначен</p>
        <p class="deliveryOrderDeadline">До 14:30</p>
        <p class="deliveryOrderAdress">ул. Пушкина, д. колотушкина</p>
        <p class="deliveryOrderContents">Pepperoni Pizza × 1, Berry Lemonade × 4</p>
        <div class="deliveryOrderButtons">
            <button class="deliveryAcceptBtn">Взять в работу</button>
            <button class="deliveryConfirmBtn" disabled>подтвердить доставку</button>
        </div>
        
    </section>
</template>
<style scoped>
.order {
    border: 1px solid forestgreen;
    justify-content: space-between;
    box-sizing: border-box;
    width: 100%;
    background: white;
    border-radius: 15px;
    padding: 18px 22px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.14);
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    align-items: center;
}
p {
    margin: 0;
}
.orderId {
    font-size: 18px;
    font-weight: 700;
}
.orderStatus {
    justify-self: end;
    padding: 4px 12px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 600;
    background: rgb(225, 245, 225);
    color: rgb(24, 104, 24);
}
.orderDeadline {
    color: rgb(120, 120, 120);
    font-size: 14px;
}
.orderAdress {
    font-weight: 600;
}
.orderContents {
    grid-column: span 2;
    color: rgb(90, 90, 90);
    padding-bottom: 6px;
    border-bottom: 1px solid rgb(235, 235, 235);
}
button {
    height: 38px;
    border-radius: 10px;
    font-weight: 600;
    cursor: pointer;
    width: 100%;
}
.deliveryOrderButtons {
    width: 100%;
    grid-column: span 2;
    display: flex;
    justify-content: space-between;
}
.btnAccept {
    background: forestgreen;
    color: white;
}
.btnConfirm {
    border: none;
    background: rgb(24, 104, 24);
    color: white;
}
button:disabled {
    border: none;
    background: rgb(220, 220, 220);
    color: rgb(145, 145, 145);
}

</style>