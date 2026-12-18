<script setup>
import UserCartItem from '@/components/userCartItem.vue';
</script>
<template>
    <section class="userCartTitle"></section>
    <section class="userCart">
        <section class="userCartContent">
            <userCartItem />
            <userCartItem />
            <userCartItem />
        </section>
        <section class="userCartCheckout">

        </section>
    </section> 
</template>
<style scoped>
.userCart {
    width: 80%;
    gap: 20px;
    display: grid;
    grid-template-columns: 2fr 1fr;
}
.userCartContent {
    gap: 20px;
    display: flex;
    flex-direction: column;
    width: 100%;
    height: auto;
}
.userCartCheckout {
    width: 100%;
    height: auto;
    box-shadow: 0px 1px 2px 2px rgba(0, 0, 0, 0.25);
    border-radius: 20px;
}

</style>