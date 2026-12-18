<script setup></script>
<template>
    <section class="userInfo">
        <section class="userNav">
            <router-link to="/user" class="userNavBtn">Об аккаунте</router-link>
            <router-link to="/user/cart" class="userNavBtn">Корзина</router-link>
            <router-link to="/userOrderHistory" class="userNavBtn">Мои заказы</router-link>
            <router-link to="/userSettings" class="userNavBtn">Настройки</router-link>
            <router-link v-if="true" to="/DelivererPage" class="userNavBtn">Доставки</router-link>
            <router-link v-if="false" to="/admin" class="userNavBtn">Админ-панель</router-link>
        </section>
            <router-view></router-view>
    </section>
    <section class="userCart"></section>
    <section class="userOrders"></section>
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