<script setup>
import App from '../App.vue'
</script>
<template>
    <section class="userInfo">
        <section class="userNav">
            <router-link to="/user" class="userNavBtn">Об аккаунте</router-link>
            <router-link to="/user/cart" class="userNavBtn">Корзина</router-link>
            <router-link to="/user/orderHistory" class="userNavBtn">Мои заказы</router-link>
            <router-link to="/user/settings" class="userNavBtn">Настройки</router-link>
            <router-link v-if="true" to="/user/delivery_account" class="userNavBtn">Доставки</router-link>
            <router-link v-if="true" to="/admin" class="userNavBtn">Админ-панель</router-link>
        </section>
            <router-view></router-view>
    </section>
</template>
<style scoped>

.userInfo {
    width: 100%;
    height: 100%;
    justify-items: center;
}
.userNav {
    display: flex;
    justify-content: space-evenly;
    justify-self: center;
    width: 80%;
    min-width: 400px;
    border-bottom: 1px solid forestgreen;
    margin-bottom: 50px;
}
.userNavBtn {
    font-size: 20px;
    width: auto;
    height: 30px;
}
</style>