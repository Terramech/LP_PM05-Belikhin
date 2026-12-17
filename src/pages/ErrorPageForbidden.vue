<script setup></script>
<template>
    <article class="error403Message">
        <h1>Ошибка 403: Доступ запрещен</h1>
        <router-link to="/" class="errorPageReturnBtn">Вернуться на главную</router-link>
    </article>
    
        
    
    
</template>
<style scoped>
.error403Message {
    position:absolute;
    margin: 0;
    text-align: center;
    align-content: center;
    width: 100%;
    height: 100%;
     .errorPageReturnBtn {
        display: inline-flex;
        cursor: pointer;
        background-color: forestgreen;
        color: white;
        width: 160px;
        height: 50px;
        border: none;
        border-radius: 15px;
        font-size: large;
    }
}
</style>