<script setup>
import DeliveryOrderItem from '../../components/deliveryOrderItem.vue';
</script>
<template>
    <h2 class="deliveryHeader">Активные заказы</h2>
    <section class="deliveriesList">
        <DeliveryOrderItem />
        <DeliveryOrderItem />
        <DeliveryOrderItem />
        <DeliveryOrderItem />
    </section>
</template>
<style scoped>
.deliveryHeader {
    width: 600px;
    text-align: start;
    color: forestgreen;
}
</style>