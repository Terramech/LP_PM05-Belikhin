<script setup>
</script>
<template>
    <section class="adminContent">
        <nav class="adminNav">
            <router-link to="/admin/statistics" class="adminNavBtn">Статистика</router-link>
            <router-link to="/admin/product_control" class="adminNavBtn">Товары</router-link>
            <router-link to="/admin/order_control" class="adminNavBtn">Заказы</router-link>
            <router-link to="/admin/user_control" class="adminNavBtn">Пользователи</router-link>
        </nav>
        <router-view></router-view>
    </section>
</template>
<style scoped>
.adminContent {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    height: 100%;
}
.adminNav {
    display: flex;
    justify-content: space-evenly;
    width: 80%;
    min-width: 400px;
    border-bottom: 1px solid forestgreen;
    margin-bottom: 50px;
}
.adminNavBtn {
    font-size: 20px;
    width: auto;
    height: 30px;
}
</style>