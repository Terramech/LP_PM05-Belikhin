<script setup>
import OrderStatComponent from '@/components/admin/orderStatComponent.vue';
</script>
<template>
    <section class="adminStats">
            <article class="adminStat newOrders">
                <div class="adminStatHeader">
                    <p class="adminStatTitle">Новые заказы <span id="adminNewOrdersCount">14</span></p>
                </div>
                <div>
                    <p>за сегодня: 2</p>
                    <p>за месяц: 13</p>
                </div>
            </article>
            <article class="adminStat activeOrders">
                <div class="adminStatHeader">
                    <p class="adminStatTitle">Активные заказы <span id="adminActiveOrdersCount">5</span></p>
                </div>
            </article>
           <article class="adminStat completeOrders">
                <div class="adminStatHeader">
                    <p class="adminStatTitle">Доставлено <span id="adminDeliveredOrdersCount">8</span></p>
                </div>
            </article>
           <article class="adminStat canceledOrders">
                <div class="adminStatHeader">
                    <p class="adminStatTitle">Отменено <span id="adminCanceledOrdersCount">1</span></p>
                </div>
            </article>
        </section>
</template>
<style scoped>
.adminStats {
    gap: 20px;
    display: grid;
    grid-template-columns: repeat(auto-fit, 300px);
    justify-content: center;
    height: 650px;
    width: 80%;
    grid-column: span 2;
}
.adminStat {
    width: 100%;
    max-height: 300px;
    border-radius: 15px;
    background: rgb(236, 236, 236);
}
.adminStatHeader {
    display: flex;
    align-items: center;
    border: forestgreen 1px solid;
    justify-content: flex-start;
    border-radius: 15px;
    background-color: white;
    height: 40px;
}
.adminStatTitle {
    display: flex;
    justify-content: space-between;
    font-size: larger;
    width: 100%;
    padding: 10px;
}
.newOrders {
    .adminStatHeader {
        border-color: green;
    }
    span {
        font-size: x-large;
        color: green
    }
}
.activeOrders {
    .adminStatHeader {
        border-color: orange;
    }
    span {
        font-size: x-large;
        color: orange
    }
}
.completeOrders {
    .adminStatHeader {
        border-color: blue;
    }
    span {
        font-size: x-large;
        color: blue
    }
}
.canceledOrders {
    .adminStatHeader {
        border-color:red;
    }
    span {
        font-size: x-large;
        color: red
    }
}
</style>